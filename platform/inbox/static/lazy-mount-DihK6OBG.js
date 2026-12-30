import { s as Be, B as ve, b as jt, c as Ne, d as Te, f as he, R as Ct, k as wn, e as De, Q as Mt, z as ot, g as Ge, T as nt, C as Ti, K as _t, v as Gn, V as An, q as Pi, p as Fi, M as Ln, h as Rt, i as Mi, F as _i, j as zn, m as Vi, Y as Di, n as Ei, I as ji, D as Ri, x as en, S as Ni, O as Ki, L as Ui, o as Hi, $ as Wi, J as Gi, r as tt, u as qi, t as Zi, w as Yi, P as Ji } from "./wc-runtime-DwoJldyZ.js";
import { openBlock as l, createElementBlock as c, mergeProps as g, createElementVNode as y, renderSlot as M, createTextVNode as le, toDisplayString as L, resolveComponent as be, resolveDirective as Ot, withDirectives as we, createBlock as R, resolveDynamicComponent as Oe, withCtx as se, createCommentVNode as S, normalizeClass as Y, Transition as qn, createVNode as B, normalizeStyle as Qi, toHandlers as Vt, Fragment as ne, renderList as Ie, normalizeProps as Xi, createSlots as eo, withModifiers as on, defineComponent as Nt, ref as E, watch as Le, onUnmounted as Kt, unref as C, computed as q, onMounted as to, nextTick as Zn, vShow as Dt, vModelText as no, vModelSelect as Bn } from "vue";
import { Icon as te } from "@iconify/vue";
import { api as Ee, loadByTagName as rn, on as io } from "@wippy-fe/proxy";
var Ut = {
  name: "SpinnerIcon",
  extends: Be
};
function oo(e) {
  return lo(e) || so(e) || ao(e) || ro();
}
function ro() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ao(e, t) {
  if (e) {
    if (typeof e == "string") return an(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? an(e, t) : void 0;
  }
}
function so(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function lo(e) {
  if (Array.isArray(e)) return an(e);
}
function an(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function uo(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), oo(t[0] || (t[0] = [y("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ut.render = uo;
var co = `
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
`, po = {
  root: function(t) {
    var n = t.props, i = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ne(n.value) && String(n.value).length === 1,
      "p-badge-dot": jt(n.value) && !i.$slots.default,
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
}, fo = ve.extend({
  name: "badge",
  style: co,
  classes: po
}), bo = {
  name: "BaseBadge",
  extends: Te,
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
  style: fo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function bt(e) {
  "@babel/helpers - typeof";
  return bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, bt(e);
}
function Tn(e, t, n) {
  return (t = ho(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ho(e) {
  var t = mo(e, "string");
  return bt(t) == "symbol" ? t : t + "";
}
function mo(e, t) {
  if (bt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (bt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Yn = {
  name: "Badge",
  extends: bo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return he(Tn(Tn({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, vo = ["data-p"];
function go(e, t, n, i, r, o) {
  return l(), c("span", g({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [M(e.$slots, "default", {}, function() {
    return [le(L(e.value), 1)];
  })], 16, vo);
}
Yn.render = go;
var yo = `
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
function ht(e) {
  "@babel/helpers - typeof";
  return ht = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ht(e);
}
function Ve(e, t, n) {
  return (t = ko(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ko(e) {
  var t = xo(e, "string");
  return ht(t) == "symbol" ? t : t + "";
}
function xo(e, t) {
  if (ht(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (ht(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wo = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-button p-component", Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve({
      "p-button-icon-only": n.hasIcon && !i.label && !i.badge,
      "p-button-vertical": (i.iconPos === "top" || i.iconPos === "bottom") && i.label,
      "p-button-loading": i.loading,
      "p-button-link": i.link || i.variant === "link"
    }, "p-button-".concat(i.severity), i.severity), "p-button-raised", i.raised), "p-button-rounded", i.rounded), "p-button-text", i.text || i.variant === "text"), "p-button-outlined", i.outlined || i.variant === "outlined"), "p-button-sm", i.size === "small"), "p-button-lg", i.size === "large"), "p-button-plain", i.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", Ve({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, $o = ve.extend({
  name: "button",
  style: yo,
  classes: wo
}), Io = {
  name: "BaseButton",
  extends: Te,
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
  style: $o,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function mt(e) {
  "@babel/helpers - typeof";
  return mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, mt(e);
}
function xe(e, t, n) {
  return (t = So(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function So(e) {
  var t = Co(e, "string");
  return mt(t) == "symbol" ? t : t + "";
}
function Co(e, t) {
  if (mt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (mt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ze = {
  name: "Button",
  extends: Io,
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
      return g(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return jt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return he(xe(xe(xe(xe(xe(xe(xe(xe(xe(xe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return he(xe(xe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return he(xe(xe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Ut,
    Badge: Yn
  },
  directives: {
    ripple: Ct
  }
}, Oo = ["data-p"], Ao = ["data-p"];
function Lo(e, t, n, i, r, o) {
  var s = be("SpinnerIcon"), d = be("Badge"), m = Ot("ripple");
  return e.asChild ? M(e.$slots, "default", {
    key: 1,
    class: Y(e.cx("root")),
    a11yAttrs: o.a11yAttrs
  }) : we((l(), R(Oe(e.as), g({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP
  }, o.attrs), {
    default: se(function() {
      return [M(e.$slots, "default", {}, function() {
        return [e.loading ? M(e.$slots, "loadingicon", g({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (l(), c("span", g({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (l(), R(s, g({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : M(e.$slots, "icon", g({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (l(), c("span", g({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": o.dataIconP
          }, e.ptm("icon")), null, 16, Oo)) : S("", !0)];
        }), e.label ? (l(), c("span", g({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": o.dataLabelP
        }), L(e.label), 17, Ao)) : S("", !0), e.badge ? (l(), R(d, {
          key: 3,
          value: e.badge,
          class: Y(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : S("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[m]]);
}
ze.render = Lo;
var zo = {
  root: function(t) {
    var n = t.instance, i = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": i.disabled
    }];
  }
}, Bo = ve.extend({
  name: "tab",
  classes: zo
}), To = {
  name: "BaseTab",
  extends: Te,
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
  style: Bo,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Jn = {
  name: "Tab",
  extends: To,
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
      return i ? Mt(i, "data-p-disabled") || Mt(i, "data-pc-section") === "activebar" ? this.findNextTab(i) : ot(i, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, i = n ? t : t.previousElementSibling;
      return i ? Mt(i, "data-p-disabled") || Mt(i, "data-pc-section") === "activebar" ? this.findPrevTab(i) : ot(i, '[data-pc-name="tab"]') : null;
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
      De(n), this.scrollInView(n);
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
      return wn((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return g(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return he({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Ct
  }
};
function Po(e, t, n, i, r, o) {
  var s = Ot("ripple");
  return e.asChild ? M(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: Y(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : we((l(), R(Oe(e.as), g({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: se(function() {
      return [M(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[s]]);
}
Jn.render = Po;
var Qn = {
  name: "ChevronLeftIcon",
  extends: Be
};
function Fo(e) {
  return Do(e) || Vo(e) || _o(e) || Mo();
}
function Mo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _o(e, t) {
  if (e) {
    if (typeof e == "string") return sn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? sn(e, t) : void 0;
  }
}
function Vo(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Do(e) {
  if (Array.isArray(e)) return sn(e);
}
function sn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Eo(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Fo(t[0] || (t[0] = [y("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qn.render = Eo;
var Xn = {
  name: "ChevronRightIcon",
  extends: Be
};
function jo(e) {
  return Uo(e) || Ko(e) || No(e) || Ro();
}
function Ro() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function No(e, t) {
  if (e) {
    if (typeof e == "string") return ln(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ln(e, t) : void 0;
  }
}
function Ko(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Uo(e) {
  if (Array.isArray(e)) return ln(e);
}
function ln(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Ho(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), jo(t[0] || (t[0] = [y("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xn.render = Ho;
var Wo = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Go = ve.extend({
  name: "tablist",
  classes: Wo
}), qo = {
  name: "BaseTabList",
  extends: Te,
  props: {},
  style: Go,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, ei = {
  name: "TabList",
  extends: qo,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), i = Ge(t) - n, r = Math.abs(t.scrollLeft), o = i * 0.8, s = r - o, d = Math.max(s, 0);
      t.scrollLeft = An(t) ? -1 * d : d;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), i = Ge(t) - n, r = Math.abs(t.scrollLeft), o = i * 0.8, s = r + o, d = t.scrollWidth - i, m = Math.min(s, d);
      t.scrollLeft = An(t) ? -1 * m : m;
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
      var n = this.$refs.content, i = ot(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var o = ot(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (i.style.height = Ti(o) + "px", i.style.top = _t(o).top - _t(r).top + "px") : (i.style.width = Gn(o) + "px", i.style.left = _t(o).left - _t(r).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, i = t.content, r = i.scrollTop, o = i.scrollWidth, s = i.scrollHeight, d = i.offsetWidth, m = i.offsetHeight, h = Math.abs(i.scrollLeft), x = [Ge(i), nt(i)], O = x[0], w = x[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = r !== 0, this.isNextButtonEnabled = n.offsetHeight >= m && parseInt(r) !== s - w) : (this.isPrevButtonEnabled = h !== 0, this.isNextButtonEnabled = n.offsetWidth >= d && parseInt(h) !== o - O);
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
      return he({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Qn,
    ChevronRightIcon: Xn
  },
  directives: {
    ripple: Ct
  }
}, Zo = ["data-p"], Yo = ["aria-label", "tabindex"], Jo = ["data-p"], Qo = ["aria-orientation"], Xo = ["aria-label", "tabindex"];
function er(e, t, n, i, r, o) {
  var s = Ot("ripple");
  return l(), c("div", g({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && r.isPrevButtonEnabled ? we((l(), c("button", g({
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
  }), [(l(), R(Oe(o.templates.previcon || "ChevronLeftIcon"), g({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Yo)), [[s]]) : S("", !0), y("div", g({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [y("div", g({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [M(e.$slots, "default"), y("span", g({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Qo)], 16, Jo), o.showNavigators && r.isNextButtonEnabled ? we((l(), c("button", g({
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
  }), [(l(), R(Oe(o.templates.nexticon || "ChevronRightIcon"), g({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Xo)), [[s]]) : S("", !0)], 16, Zo);
}
ei.render = er;
var tr = `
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
`, nr = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, ir = ve.extend({
  name: "tabs",
  style: tr,
  classes: nr
}), or = {
  name: "BaseTabs",
  extends: Te,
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
  style: ir,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, ti = {
  name: "Tabs",
  extends: or,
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
function rr(e, t, n, i, r, o) {
  return l(), c("div", g({
    class: e.cx("root")
  }, e.ptmi("root")), [M(e.$slots, "default")], 16);
}
ti.render = rr;
var Ht = {
  name: "TimesIcon",
  extends: Be
};
function ar(e) {
  return dr(e) || ur(e) || lr(e) || sr();
}
function sr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function lr(e, t) {
  if (e) {
    if (typeof e == "string") return un(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? un(e, t) : void 0;
  }
}
function ur(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function dr(e) {
  if (Array.isArray(e)) return un(e);
}
function un(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function cr(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ar(t[0] || (t[0] = [y("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ht.render = cr;
var pr = `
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
`, fr = {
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
}, br = ve.extend({
  name: "message",
  style: pr,
  classes: fr
}), hr = {
  name: "BaseMessage",
  extends: Te,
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
  style: br,
  provide: function() {
    return {
      $pcMessage: this,
      $parentInstance: this
    };
  }
};
function vt(e) {
  "@babel/helpers - typeof";
  return vt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vt(e);
}
function Pn(e, t, n) {
  return (t = mr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function mr(e) {
  var t = vr(e, "string");
  return vt(t) == "symbol" ? t : t + "";
}
function vr(e, t) {
  if (vt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (vt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Et = {
  name: "Message",
  extends: hr,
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
      return he(Pn(Pn({
        outlined: this.variant === "outlined",
        simple: this.variant === "simple"
      }, this.severity, this.severity), this.size, this.size));
    }
  },
  directives: {
    ripple: Ct
  },
  components: {
    TimesIcon: Ht
  }
};
function gt(e) {
  "@babel/helpers - typeof";
  return gt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gt(e);
}
function Fn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Mn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fn(Object(n), !0).forEach(function(i) {
      gr(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function gr(e, t, n) {
  return (t = yr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function yr(e) {
  var t = kr(e, "string");
  return gt(t) == "symbol" ? t : t + "";
}
function kr(e, t) {
  if (gt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (gt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xr = ["data-p"], wr = ["data-p"], $r = ["data-p"], Ir = ["aria-label", "data-p"], Sr = ["data-p"];
function Cr(e, t, n, i, r, o) {
  var s = be("TimesIcon"), d = Ot("ripple");
  return l(), R(qn, g({
    name: "p-message",
    appear: ""
  }, e.ptmi("transition")), {
    default: se(function() {
      return [r.visible ? (l(), c("div", g({
        key: 0,
        class: e.cx("root"),
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        "data-p": o.dataP
      }, e.ptm("root")), [y("div", g({
        class: e.cx("contentWrapper")
      }, e.ptm("contentWrapper")), [e.$slots.container ? M(e.$slots, "container", {
        key: 0,
        closeCallback: o.close
      }) : (l(), c("div", g({
        key: 1,
        class: e.cx("content"),
        "data-p": o.dataP
      }, e.ptm("content")), [M(e.$slots, "icon", {
        class: Y(e.cx("icon"))
      }, function() {
        return [(l(), R(Oe(e.icon ? "span" : null), g({
          class: [e.cx("icon"), e.icon],
          "data-p": o.dataP
        }, e.ptm("icon")), null, 16, ["class", "data-p"]))];
      }), e.$slots.default ? (l(), c("div", g({
        key: 0,
        class: e.cx("text"),
        "data-p": o.dataP
      }, e.ptm("text")), [M(e.$slots, "default")], 16, $r)) : S("", !0), e.closable ? we((l(), c("button", g({
        key: 1,
        class: e.cx("closeButton"),
        "aria-label": o.closeAriaLabel,
        type: "button",
        onClick: t[0] || (t[0] = function(m) {
          return o.close(m);
        }),
        "data-p": o.dataP
      }, Mn(Mn({}, e.closeButtonProps), e.ptm("closeButton"))), [M(e.$slots, "closeicon", {}, function() {
        return [e.closeIcon ? (l(), c("i", g({
          key: 0,
          class: [e.cx("closeIcon"), e.closeIcon],
          "data-p": o.dataP
        }, e.ptm("closeIcon")), null, 16, Sr)) : (l(), R(s, g({
          key: 1,
          class: [e.cx("closeIcon"), e.closeIcon],
          "data-p": o.dataP
        }, e.ptm("closeIcon")), null, 16, ["class", "data-p"]))];
      })], 16, Ir)), [[d]]) : S("", !0)], 16, wr))], 16)], 16, xr)) : S("", !0)];
    }),
    _: 3
  }, 16);
}
Et.render = Cr;
var Or = `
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
`, Ar = {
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
}, Lr = ve.extend({
  name: "tag",
  style: Or,
  classes: Ar
}), zr = {
  name: "BaseTag",
  extends: Te,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Lr,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function yt(e) {
  "@babel/helpers - typeof";
  return yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yt(e);
}
function Br(e, t, n) {
  return (t = Tr(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Tr(e) {
  var t = Pr(e, "string");
  return yt(t) == "symbol" ? t : t + "";
}
function Pr(e, t) {
  if (yt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (yt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var it = {
  name: "Tag",
  extends: zr,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return he(Br({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Fr = ["data-p"];
function Mr(e, t, n, i, r, o) {
  return l(), c("span", g({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (l(), R(Oe(e.$slots.icon), g({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (l(), c("span", g({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : S("", !0), e.value != null || e.$slots.default ? M(e.$slots, "default", {
    key: 2
  }, function() {
    return [y("span", g({
      class: e.cx("label")
    }, e.ptm("label")), L(e.value), 17)];
  }) : S("", !0)], 16, Fr);
}
it.render = Mr;
var $n = {
  name: "CheckIcon",
  extends: Be
};
function _r(e) {
  return jr(e) || Er(e) || Dr(e) || Vr();
}
function Vr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Dr(e, t) {
  if (e) {
    if (typeof e == "string") return dn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dn(e, t) : void 0;
  }
}
function Er(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function jr(e) {
  if (Array.isArray(e)) return dn(e);
}
function dn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Rr(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), _r(t[0] || (t[0] = [y("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$n.render = Rr;
var ni = {
  name: "MinusIcon",
  extends: Be
};
function Nr(e) {
  return Wr(e) || Hr(e) || Ur(e) || Kr();
}
function Kr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ur(e, t) {
  if (e) {
    if (typeof e == "string") return cn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? cn(e, t) : void 0;
  }
}
function Hr(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Wr(e) {
  if (Array.isArray(e)) return cn(e);
}
function cn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function Gr(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Nr(t[0] || (t[0] = [y("path", {
    d: "M13.2222 7.77778H0.777778C0.571498 7.77778 0.373667 7.69584 0.227806 7.54998C0.0819442 7.40412 0 7.20629 0 7.00001C0 6.79373 0.0819442 6.5959 0.227806 6.45003C0.373667 6.30417 0.571498 6.22223 0.777778 6.22223H13.2222C13.4285 6.22223 13.6263 6.30417 13.7722 6.45003C13.9181 6.5959 14 6.79373 14 7.00001C14 7.20629 13.9181 7.40412 13.7722 7.54998C13.6263 7.69584 13.4285 7.77778 13.2222 7.77778Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ni.render = Gr;
var qr = {
  name: "BaseEditableHolder",
  extends: Te,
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
      return n.find(Ne);
    }
  },
  computed: {
    $filled: function() {
      return Ne(this.d_value);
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
}, At = {
  name: "BaseInput",
  extends: qr,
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
}, Zr = `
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
`, Yr = {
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
}, Jr = ve.extend({
  name: "checkbox",
  style: Zr,
  classes: Yr
}), Qr = {
  name: "BaseCheckbox",
  extends: At,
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
  style: Jr,
  provide: function() {
    return {
      $pcCheckbox: this,
      $parentInstance: this
    };
  }
};
function kt(e) {
  "@babel/helpers - typeof";
  return kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, kt(e);
}
function Xr(e, t, n) {
  return (t = ea(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ea(e) {
  var t = ta(e, "string");
  return kt(t) == "symbol" ? t : t + "";
}
function ta(e, t) {
  if (kt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (kt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function na(e) {
  return aa(e) || ra(e) || oa(e) || ia();
}
function ia() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oa(e, t) {
  if (e) {
    if (typeof e == "string") return pn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pn(e, t) : void 0;
  }
}
function ra(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function aa(e) {
  if (Array.isArray(e)) return pn(e);
}
function pn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
var ii = {
  name: "Checkbox",
  extends: Qr,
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
          return !wn(o, n.value);
        }) : r = i ? [].concat(na(i), [this.value]) : [this.value], this.d_indeterminate && (this.d_indeterminate = !1, this.$emit("update:indeterminate", this.d_indeterminate)), this.$pcCheckboxGroup ? this.$pcCheckboxGroup.writeValue(r, t) : this.writeValue(r, t), this.$emit("change", t);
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
      return this.d_indeterminate ? !1 : this.binary ? t === this.trueValue : Pi(this.value, t);
    },
    dataP: function() {
      return he(Xr({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  },
  components: {
    CheckIcon: $n,
    MinusIcon: ni
  }
}, sa = ["data-p-checked", "data-p-indeterminate", "data-p-disabled", "data-p"], la = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "required", "aria-labelledby", "aria-label", "aria-invalid"], ua = ["data-p"];
function da(e, t, n, i, r, o) {
  var s = be("CheckIcon"), d = be("MinusIcon");
  return l(), c("div", g({
    class: e.cx("root")
  }, o.getPTOptions("root"), {
    "data-p-checked": o.checked,
    "data-p-indeterminate": r.d_indeterminate || void 0,
    "data-p-disabled": e.disabled,
    "data-p": o.dataP
  }), [y("input", g({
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
  }, o.getPTOptions("input")), null, 16, la), y("div", g({
    class: e.cx("box")
  }, o.getPTOptions("box"), {
    "data-p": o.dataP
  }), [M(e.$slots, "icon", {
    checked: o.checked,
    indeterminate: r.d_indeterminate,
    class: Y(e.cx("icon")),
    dataP: o.dataP
  }, function() {
    return [o.checked ? (l(), R(s, g({
      key: 0,
      class: e.cx("icon")
    }, o.getPTOptions("icon"), {
      "data-p": o.dataP
    }), null, 16, ["class", "data-p"])) : r.d_indeterminate ? (l(), R(d, g({
      key: 1,
      class: e.cx("icon")
    }, o.getPTOptions("icon"), {
      "data-p": o.dataP
    }), null, 16, ["class", "data-p"])) : S("", !0)];
  })], 16, ua)], 16, sa);
}
ii.render = da;
var oi = {
  name: "AngleDownIcon",
  extends: Be
};
function ca(e) {
  return ha(e) || ba(e) || fa(e) || pa();
}
function pa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fa(e, t) {
  if (e) {
    if (typeof e == "string") return fn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fn(e, t) : void 0;
  }
}
function ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ha(e) {
  if (Array.isArray(e)) return fn(e);
}
function fn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function ma(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ca(t[0] || (t[0] = [y("path", {
    d: "M3.58659 4.5007C3.68513 4.50023 3.78277 4.51945 3.87379 4.55723C3.9648 4.59501 4.04735 4.65058 4.11659 4.7207L7.11659 7.7207L10.1166 4.7207C10.2619 4.65055 10.4259 4.62911 10.5843 4.65956C10.7427 4.69002 10.8871 4.77074 10.996 4.88976C11.1049 5.00877 11.1726 5.15973 11.1889 5.32022C11.2052 5.48072 11.1693 5.6422 11.0866 5.7807L7.58659 9.2807C7.44597 9.42115 7.25534 9.50004 7.05659 9.50004C6.85784 9.50004 6.66722 9.42115 6.52659 9.2807L3.02659 5.7807C2.88614 5.64007 2.80725 5.44945 2.80725 5.2507C2.80725 5.05195 2.88614 4.86132 3.02659 4.7207C3.09932 4.64685 3.18675 4.58911 3.28322 4.55121C3.37969 4.51331 3.48305 4.4961 3.58659 4.5007Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
oi.render = ma;
var ri = {
  name: "AngleUpIcon",
  extends: Be
};
function va(e) {
  return xa(e) || ka(e) || ya(e) || ga();
}
function ga() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ya(e, t) {
  if (e) {
    if (typeof e == "string") return bn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bn(e, t) : void 0;
  }
}
function ka(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xa(e) {
  if (Array.isArray(e)) return bn(e);
}
function bn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function wa(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), va(t[0] || (t[0] = [y("path", {
    d: "M10.4134 9.49931C10.3148 9.49977 10.2172 9.48055 10.1262 9.44278C10.0352 9.405 9.95263 9.34942 9.88338 9.27931L6.88338 6.27931L3.88338 9.27931C3.73811 9.34946 3.57409 9.3709 3.41567 9.34044C3.25724 9.30999 3.11286 9.22926 3.00395 9.11025C2.89504 8.99124 2.82741 8.84028 2.8111 8.67978C2.79478 8.51928 2.83065 8.35781 2.91338 8.21931L6.41338 4.71931C6.55401 4.57886 6.74463 4.49997 6.94338 4.49997C7.14213 4.49997 7.33276 4.57886 7.47338 4.71931L10.9734 8.21931C11.1138 8.35994 11.1927 8.55056 11.1927 8.74931C11.1927 8.94806 11.1138 9.13868 10.9734 9.27931C10.9007 9.35315 10.8132 9.41089 10.7168 9.44879C10.6203 9.48669 10.5169 9.5039 10.4134 9.49931Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = wa;
var $a = `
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
`, Ia = {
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
}, Sa = ve.extend({
  name: "inputtext",
  style: $a,
  classes: Ia
}), Ca = {
  name: "BaseInputText",
  extends: At,
  style: Sa,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function xt(e) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xt(e);
}
function Oa(e, t, n) {
  return (t = Aa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Aa(e) {
  var t = La(e, "string");
  return xt(t) == "symbol" ? t : t + "";
}
function La(e, t) {
  if (xt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (xt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Wt = {
  name: "InputText",
  extends: Ca,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return g(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return he(Oa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, za = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Ba(e, t, n, i, r, o) {
  return l(), c("input", g({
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
  }, o.attrs), null, 16, za);
}
Wt.render = Ba;
var Ta = `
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
`, Pa = {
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
}, Fa = ve.extend({
  name: "inputnumber",
  style: Ta,
  classes: Pa
}), Ma = {
  name: "BaseInputNumber",
  extends: At,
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
  style: Fa,
  provide: function() {
    return {
      $pcInputNumber: this,
      $parentInstance: this
    };
  }
};
function wt(e) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, wt(e);
}
function _n(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Vn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? _n(Object(n), !0).forEach(function(i) {
      hn(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _n(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function hn(e, t, n) {
  return (t = _a(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function _a(e) {
  var t = Va(e, "string");
  return wt(t) == "symbol" ? t : t + "";
}
function Va(e, t) {
  if (wt(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (wt(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Da(e) {
  return Na(e) || Ra(e) || ja(e) || Ea();
}
function Ea() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ja(e, t) {
  if (e) {
    if (typeof e == "string") return mn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? mn(e, t) : void 0;
  }
}
function Ra(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Na(e) {
  if (Array.isArray(e)) return mn(e);
}
function mn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
var ai = {
  name: "InputNumber",
  extends: Ma,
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
        this.d_modelValue = t, (n = this.$refs.clearIcon) !== null && n !== void 0 && (n = n.$el) !== null && n !== void 0 && n.style && (this.$refs.clearIcon.$el.style.display = jt(t) ? "none" : "block");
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
      var t = Da(new Intl.NumberFormat(this.locale, {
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
      var t = new Intl.NumberFormat(this.locale, Vn(Vn({}, this.getOptions()), {}, {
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
      var i = t.toString(), r = n.toString(), o = i.includes(".") ? i.split(".")[1].length : 0, s = r.includes(".") ? r.split(".")[1].length : 0, d = Math.max(o, s), m = Math.pow(10, d);
      return Math.round((t + n) * m) / m;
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
        var n = t.target.selectionStart, i = t.target.selectionEnd, r = i - n, o = t.target.value, s = null, d = t.code || t.key;
        switch (d) {
          case "ArrowUp":
            this.spin(t, 1), t.preventDefault();
            break;
          case "ArrowDown":
            this.spin(t, -1), t.preventDefault();
            break;
          case "ArrowLeft":
            if (r > 1) {
              var m = this.isNumeralChar(o.charAt(n)) ? n + 1 : n + 2;
              this.$refs.input.$el.setSelectionRange(m, m);
            } else this.isNumeralChar(o.charAt(n - 1)) || t.preventDefault();
            break;
          case "ArrowRight":
            if (r > 1) {
              var h = i - 1;
              this.$refs.input.$el.setSelectionRange(h, h);
            } else this.isNumeralChar(o.charAt(n)) || t.preventDefault();
            break;
          case "Tab":
          case "Enter":
          case "NumpadEnter":
            s = this.validateValue(this.parseValue(o)), this.$refs.input.$el.value = this.formatValue(s), this.$refs.input.$el.setAttribute("aria-valuenow", s), this.updateModel(t, s);
            break;
          case "Backspace": {
            if (t.preventDefault(), n === i) {
              n >= o.length && this.suffixChar !== null && (n = o.length - this.suffixChar.length, this.$refs.input.$el.setSelectionRange(n, n));
              var x = o.charAt(n - 1), O = this.getDecimalCharIndexes(o), w = O.decimalCharIndex, k = O.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(x)) {
                var I = this.getDecimalLength(o);
                if (this._group.test(x))
                  this._group.lastIndex = 0, s = o.slice(0, n - 2) + o.slice(n - 1);
                else if (this._decimal.test(x))
                  this._decimal.lastIndex = 0, I ? this.$refs.input.$el.setSelectionRange(n - 1, n - 1) : s = o.slice(0, n - 1) + o.slice(n);
                else if (w > 0 && n > w) {
                  var T = this.isDecimalMode() && (this.minFractionDigits || 0) < I ? "" : "0";
                  s = o.slice(0, n - 1) + T + o.slice(n);
                } else k === 1 ? (s = o.slice(0, n - 1) + "0" + o.slice(n), s = this.parseValue(s) > 0 ? s : "") : s = o.slice(0, n - 1) + o.slice(n);
              }
              this.updateValue(t, s, null, "delete-single");
            } else
              s = this.deleteRange(o, n, i), this.updateValue(t, s, null, "delete-range");
            break;
          }
          case "Delete":
            if (t.preventDefault(), n === i) {
              var F = o.charAt(n), K = this.getDecimalCharIndexes(o), V = K.decimalCharIndex, z = K.decimalCharIndexWithoutPrefix;
              if (this.isNumeralChar(F)) {
                var A = this.getDecimalLength(o);
                if (this._group.test(F))
                  this._group.lastIndex = 0, s = o.slice(0, n) + o.slice(n + 2);
                else if (this._decimal.test(F))
                  this._decimal.lastIndex = 0, A ? this.$refs.input.$el.setSelectionRange(n + 1, n + 1) : s = o.slice(0, n) + o.slice(n + 1);
                else if (V > 0 && n > V) {
                  var ue = this.isDecimalMode() && (this.minFractionDigits || 0) < A ? "" : "0";
                  s = o.slice(0, n) + ue + o.slice(n + 1);
                } else z === 1 ? (s = o.slice(0, n) + "0" + o.slice(n + 1), s = this.parseValue(s) > 0 ? s : "") : s = o.slice(0, n) + o.slice(n + 1);
              }
              this.updateValue(t, s, null, "delete-back-single");
            } else
              s = this.deleteRange(o, n, i), this.updateValue(t, s, null, "delete-range");
            break;
          case "Home":
            t.preventDefault(), Ne(this.min) && this.updateModel(t, this.min);
            break;
          case "End":
            t.preventDefault(), Ne(this.max) && this.updateModel(t, this.max);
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
        var o = this.$refs.input.$el.selectionStart, s = this.$refs.input.$el.selectionEnd, d = this.$refs.input.$el.value.trim(), m = this.getCharIndexes(d), h = m.decimalCharIndex, x = m.minusCharIndex, O = m.suffixCharIndex, w = m.currencyCharIndex, k;
        if (i.isMinusSign) {
          var I = x === -1;
          (o === 0 || o === w + 1) && (k = d, (I || s !== 0) && (k = this.insertText(d, n, 0, s)), this.updateValue(t, k, n, "insert"));
        } else if (i.isDecimalSign)
          h > 0 && o === h ? this.updateValue(t, d, n, "insert") : h > o && h < s ? (k = this.insertText(d, n, o, s), this.updateValue(t, k, n, "insert")) : h === -1 && this.maxFractionDigits && (k = this.insertText(d, n, o, s), this.updateValue(t, k, n, "insert"));
        else {
          var T = this.numberFormat.resolvedOptions().maximumFractionDigits, F = o !== s ? "range-insert" : "insert";
          if (h > 0 && o > h) {
            if (o + n.length - (h + 1) <= T) {
              var K = w >= o ? w - 1 : O >= o ? O : d.length;
              k = d.slice(0, o) + n + d.slice(o + n.length, K) + d.slice(K), this.updateValue(t, k, n, F);
            }
          } else
            k = this.insertText(d, n, o, s), this.updateValue(t, k, n, F);
        }
      }
    },
    insertText: function(t, n, i, r) {
      var o = n === "." ? n : n.split(".");
      if (o.length === 2) {
        var s = t.slice(i, r).search(this._decimal);
        return this._decimal.lastIndex = 0, s > 0 ? t.slice(0, i) + this.formatValue(n) + t.slice(r) : this.formatValue(n) || t;
      } else return r - i === t.length ? this.formatValue(n) : i === 0 ? n + t.slice(r) : r === t.length ? t.slice(0, i) + n : t.slice(0, i) + n + t.slice(r);
    },
    deleteRange: function(t, n, i) {
      var r;
      return i - n === t.length ? r = "" : n === 0 ? r = t.slice(i) : i === t.length ? r = t.slice(0, n) : r = t.slice(0, n) + t.slice(i), r;
    },
    initCursor: function() {
      var t = this.$refs.input.$el.selectionStart, n = this.$refs.input.$el.value, i = n.length, r = null, o = (this.prefixChar || "").length;
      n = n.replace(this._prefix, ""), t = t - o;
      var s = n.charAt(t);
      if (this.isNumeralChar(s))
        return t + o;
      for (var d = t - 1; d >= 0; )
        if (s = n.charAt(d), this.isNumeralChar(s)) {
          r = d + o;
          break;
        } else
          d--;
      if (r !== null)
        this.$refs.input.$el.setSelectionRange(r + 1, r + 1);
      else {
        for (d = t; d < i; )
          if (s = n.charAt(d), this.isNumeralChar(s)) {
            r = d + o;
            break;
          } else
            d++;
        r !== null && this.$refs.input.$el.setSelectionRange(r, r);
      }
      return r || 0;
    },
    onInputClick: function() {
      var t = this.$refs.input.$el.value;
      !this.readonly && t !== Ln() && this.initCursor();
    },
    isNumeralChar: function(t) {
      return t.length === 1 && (this._numeral.test(t) || this._decimal.test(t) || this._group.test(t) || this._minusSign.test(t)) ? (this.resetRegex(), !0) : !1;
    },
    resetRegex: function() {
      this._numeral.lastIndex = 0, this._decimal.lastIndex = 0, this._group.lastIndex = 0, this._minusSign.lastIndex = 0;
    },
    updateValue: function(t, n, i, r) {
      var o = this.$refs.input.$el.value, s = null;
      n != null && (s = this.parseValue(n), s = !s && !this.allowEmpty ? 0 : s, this.updateInput(s, i, r, n), this.handleOnInput(t, o, s));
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
      var s = this.$refs.input.$el.value, d = this.formatValue(t), m = s.length;
      if (d !== r && (d = this.concatValues(d, r)), m === 0) {
        this.$refs.input.$el.value = d, this.$refs.input.$el.setSelectionRange(0, 0);
        var h = this.initCursor(), x = h + n.length;
        this.$refs.input.$el.setSelectionRange(x, x);
      } else {
        var O = this.$refs.input.$el.selectionStart, w = this.$refs.input.$el.selectionEnd;
        this.$refs.input.$el.value = d;
        var k = d.length;
        if (i === "range-insert") {
          var I = this.parseValue((s || "").slice(0, O)), T = I !== null ? I.toString() : "", F = T.split("").join("(".concat(this.groupChar, ")?")), K = new RegExp(F, "g");
          K.test(d);
          var V = n.split("").join("(".concat(this.groupChar, ")?")), z = new RegExp(V, "g");
          z.test(d.slice(K.lastIndex)), w = K.lastIndex + z.lastIndex, this.$refs.input.$el.setSelectionRange(w, w);
        } else if (k === m)
          i === "insert" || i === "delete-back-single" ? this.$refs.input.$el.setSelectionRange(w + 1, w + 1) : i === "delete-single" ? this.$refs.input.$el.setSelectionRange(w - 1, w - 1) : (i === "delete-range" || i === "spin") && this.$refs.input.$el.setSelectionRange(w, w);
        else if (i === "delete-back-single") {
          var A = s.charAt(w - 1), ue = s.charAt(w), G = m - k, P = this._group.test(ue);
          P && G === 1 ? w += 1 : !P && this.isNumeralChar(A) && (w += -1 * G + 1), this._group.lastIndex = 0, this.$refs.input.$el.setSelectionRange(w, w);
        } else if (s === "-" && i === "insert") {
          this.$refs.input.$el.setSelectionRange(0, 0);
          var j = this.initCursor(), re = j + n.length + 1;
          this.$refs.input.$el.setSelectionRange(re, re);
        } else
          w = w + (k - m), this.$refs.input.$el.setSelectionRange(w, w);
      }
      this.$refs.input.$el.setAttribute("aria-valuenow", t), (o = this.$refs.clearIcon) !== null && o !== void 0 && (o = o.$el) !== null && o !== void 0 && o.style && (this.$refs.clearIcon.$el.style.display = jt(d) ? "none" : "block");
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
      this.focused = !0, !this.disabled && !this.readonly && this.$refs.input.$el.value !== Ln() && this.highlightOnFocus && t.target.select(), this.$emit("focus", t);
    },
    onInputBlur: function(t) {
      var n, i;
      this.focused = !1;
      var r = t.target, o = this.validateValue(this.parseValue(r.value));
      this.$emit("blur", {
        originalEvent: t,
        value: r.value
      }), (n = (i = this.formField).onBlur) === null || n === void 0 || n.call(i, t), r.value = this.formatValue(o), r.setAttribute("aria-valuenow", o), this.updateModel(t, o), !this.disabled && !this.readonly && this.highlightOnFocus && Fi();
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
      return he(hn(hn({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size), this.buttonLayout, this.showButtons && this.buttonLayout));
    }
  },
  components: {
    InputText: Wt,
    AngleUpIcon: ri,
    AngleDownIcon: oi,
    TimesIcon: Ht
  }
}, Ka = ["data-p"], Ua = ["data-p"], Ha = ["disabled", "data-p"], Wa = ["disabled", "data-p"], Ga = ["disabled", "data-p"], qa = ["disabled", "data-p"];
function Za(e, t, n, i, r, o) {
  var s = be("InputText"), d = be("TimesIcon");
  return l(), c("span", g({
    class: e.cx("root")
  }, e.ptmi("root"), {
    "data-p": o.dataP
  }), [B(s, {
    ref: "input",
    id: e.inputId,
    name: e.$formName,
    role: "spinbutton",
    class: Y([e.cx("pcInputText"), e.inputClass]),
    style: Qi(e.inputStyle),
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
  }, null, 8, ["id", "name", "class", "style", "defaultValue", "aria-valuemin", "aria-valuemax", "aria-valuenow", "inputmode", "disabled", "readonly", "placeholder", "aria-labelledby", "aria-label", "required", "size", "invalid", "variant", "onInput", "onKeydown", "onKeypress", "onPaste", "onClick", "onFocus", "onBlur", "pt", "unstyled", "data-p"]), e.showClear && e.buttonLayout !== "vertical" ? M(e.$slots, "clearicon", {
    key: 0,
    class: Y(e.cx("clearIcon")),
    clearCallback: o.onClearClick
  }, function() {
    return [B(d, g({
      ref: "clearIcon",
      class: [e.cx("clearIcon")],
      onClick: o.onClearClick
    }, e.ptm("clearIcon")), null, 16, ["class", "onClick"])];
  }) : S("", !0), e.showButtons && e.buttonLayout === "stacked" ? (l(), c("span", g({
    key: 1,
    class: e.cx("buttonGroup")
  }, e.ptm("buttonGroup"), {
    "data-p": o.dataP
  }), [M(e.$slots, "incrementbutton", {
    listeners: o.upButtonListeners
  }, function() {
    return [y("button", g({
      class: [e.cx("incrementButton"), e.incrementButtonClass]
    }, Vt(o.upButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("incrementButton"), {
      "data-p": o.dataP
    }), [M(e.$slots, e.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(l(), R(Oe(e.incrementIcon || e.incrementButtonIcon ? "span" : "AngleUpIcon"), g({
        class: [e.incrementIcon, e.incrementButtonIcon]
      }, e.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ha)];
  }), M(e.$slots, "decrementbutton", {
    listeners: o.downButtonListeners
  }, function() {
    return [y("button", g({
      class: [e.cx("decrementButton"), e.decrementButtonClass]
    }, Vt(o.downButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("decrementButton"), {
      "data-p": o.dataP
    }), [M(e.$slots, e.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(l(), R(Oe(e.decrementIcon || e.decrementButtonIcon ? "span" : "AngleDownIcon"), g({
        class: [e.decrementIcon, e.decrementButtonIcon]
      }, e.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, Wa)];
  })], 16, Ua)) : S("", !0), M(e.$slots, "incrementbutton", {
    listeners: o.upButtonListeners
  }, function() {
    return [e.showButtons && e.buttonLayout !== "stacked" ? (l(), c("button", g({
      key: 0,
      class: [e.cx("incrementButton"), e.incrementButtonClass]
    }, Vt(o.upButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("incrementButton"), {
      "data-p": o.dataP
    }), [M(e.$slots, e.$slots.incrementicon ? "incrementicon" : "incrementbuttonicon", {}, function() {
      return [(l(), R(Oe(e.incrementIcon || e.incrementButtonIcon ? "span" : "AngleUpIcon"), g({
        class: [e.incrementIcon, e.incrementButtonIcon]
      }, e.ptm("incrementIcon"), {
        "data-pc-section": "incrementicon"
      }), null, 16, ["class"]))];
    })], 16, Ga)) : S("", !0)];
  }), M(e.$slots, "decrementbutton", {
    listeners: o.downButtonListeners
  }, function() {
    return [e.showButtons && e.buttonLayout !== "stacked" ? (l(), c("button", g({
      key: 0,
      class: [e.cx("decrementButton"), e.decrementButtonClass]
    }, Vt(o.downButtonListeners, !0), {
      disabled: e.disabled,
      tabindex: -1,
      "aria-hidden": "true",
      type: "button"
    }, e.ptm("decrementButton"), {
      "data-p": o.dataP
    }), [M(e.$slots, e.$slots.decrementicon ? "decrementicon" : "decrementbuttonicon", {}, function() {
      return [(l(), R(Oe(e.decrementIcon || e.decrementButtonIcon ? "span" : "AngleDownIcon"), g({
        class: [e.decrementIcon, e.decrementButtonIcon]
      }, e.ptm("decrementIcon"), {
        "data-pc-section": "decrementicon"
      }), null, 16, ["class"]))];
    })], 16, qa)) : S("", !0)];
  })], 16, Ka);
}
ai.render = Za;
var Ya = `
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
`, Ja = {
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
}, Qa = ve.extend({
  name: "textarea",
  style: Ya,
  classes: Ja
}), Xa = {
  name: "BaseTextarea",
  extends: At,
  props: {
    autoResize: Boolean
  },
  style: Qa,
  provide: function() {
    return {
      $pcTextarea: this,
      $parentInstance: this
    };
  }
};
function $t(e) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, $t(e);
}
function es(e, t, n) {
  return (t = ts(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ts(e) {
  var t = ns(e, "string");
  return $t(t) == "symbol" ? t : t + "";
}
function ns(e, t) {
  if ($t(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if ($t(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var si = {
  name: "Textarea",
  extends: Xa,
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
      return g(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return he(es({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, is = ["value", "name", "disabled", "aria-invalid", "data-p"];
function os(e, t, n, i, r, o) {
  return l(), c("textarea", g({
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.invalid || void 0,
    "data-p": o.dataP,
    onInput: t[0] || (t[0] = function() {
      return o.onInput && o.onInput.apply(o, arguments);
    })
  }, o.attrs), null, 16, is);
}
si.render = os;
var li = {
  name: "BlankIcon",
  extends: Be
};
function rs(e) {
  return us(e) || ls(e) || ss(e) || as();
}
function as() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ss(e, t) {
  if (e) {
    if (typeof e == "string") return vn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vn(e, t) : void 0;
  }
}
function ls(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function us(e) {
  if (Array.isArray(e)) return vn(e);
}
function vn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function ds(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), rs(t[0] || (t[0] = [y("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
li.render = ds;
var ui = {
  name: "ChevronDownIcon",
  extends: Be
};
function cs(e) {
  return hs(e) || bs(e) || fs(e) || ps();
}
function ps() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fs(e, t) {
  if (e) {
    if (typeof e == "string") return gn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? gn(e, t) : void 0;
  }
}
function bs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hs(e) {
  if (Array.isArray(e)) return gn(e);
}
function gn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function ms(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), cs(t[0] || (t[0] = [y("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = ms;
var di = {
  name: "SearchIcon",
  extends: Be
};
function vs(e) {
  return xs(e) || ks(e) || ys(e) || gs();
}
function gs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ys(e, t) {
  if (e) {
    if (typeof e == "string") return yn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yn(e, t) : void 0;
  }
}
function ks(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xs(e) {
  if (Array.isArray(e)) return yn(e);
}
function yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function ws(e, t, n, i, r, o) {
  return l(), c("svg", g({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), vs(t[0] || (t[0] = [y("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = ws;
var $s = `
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
`, Is = {
  root: "p-iconfield"
}, Ss = ve.extend({
  name: "iconfield",
  style: $s,
  classes: Is
}), Cs = {
  name: "BaseIconField",
  extends: Te,
  style: Ss,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "IconField",
  extends: Cs,
  inheritAttrs: !1
};
function Os(e, t, n, i, r, o) {
  return l(), c("div", g({
    class: e.cx("root")
  }, e.ptmi("root")), [M(e.$slots, "default")], 16);
}
ci.render = Os;
var As = {
  root: "p-inputicon"
}, Ls = ve.extend({
  name: "inputicon",
  classes: As
}), zs = {
  name: "BaseInputIcon",
  extends: Te,
  style: Ls,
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
  extends: zs,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Bs(e, t, n, i, r, o) {
  return l(), c("span", g({
    class: o.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [M(e.$slots, "default")], 16);
}
pi.render = Bs;
var Ts = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Ps = `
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
`, Dn = ve.extend({
  name: "virtualscroller",
  css: Ps,
  style: Ts
}), Fs = {
  name: "BaseVirtualScroller",
  extends: Te,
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
  style: Dn,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Dn.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function It(e) {
  "@babel/helpers - typeof";
  return It = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, It(e);
}
function En(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function dt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? En(Object(n), !0).forEach(function(i) {
      fi(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : En(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function fi(e, t, n) {
  return (t = Ms(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ms(e) {
  var t = _s(e, "string");
  return It(t) == "symbol" ? t : t + "";
}
function _s(e, t) {
  if (It(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (It(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bi = {
  name: "VirtualScroller",
  extends: Fs,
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
      Rt(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = Ge(this.element), this.defaultHeight = nt(this.element), this.defaultContentWidth = Ge(this.content), this.defaultContentHeight = nt(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var n = this, i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", r = this.isBoth(), o = this.isHorizontal(), s = r ? t.every(function(P) {
        return P > -1;
      }) : t > -1;
      if (s) {
        var d = this.first, m = this.element, h = m.scrollTop, x = h === void 0 ? 0 : h, O = m.scrollLeft, w = O === void 0 ? 0 : O, k = this.calculateNumItems(), I = k.numToleratedItems, T = this.getContentPosition(), F = this.itemSize, K = function() {
          var j = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, re = arguments.length > 1 ? arguments[1] : void 0;
          return j <= re ? 0 : j;
        }, V = function(j, re, J) {
          return j * re + J;
        }, z = function() {
          var j = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, re = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: j,
            top: re,
            behavior: i
          });
        }, A = r ? {
          rows: 0,
          cols: 0
        } : 0, ue = !1, G = !1;
        r ? (A = {
          rows: K(t[0], I[0]),
          cols: K(t[1], I[1])
        }, z(V(A.cols, F[1], T.left), V(A.rows, F[0], T.top)), G = this.lastScrollPos.top !== x || this.lastScrollPos.left !== w, ue = A.rows !== d.rows || A.cols !== d.cols) : (A = K(t, I), o ? z(V(A, F, T.left), x) : z(w, V(A, F, T.top)), G = this.lastScrollPos !== (o ? w : x), ue = A !== d), this.isRangeChanged = ue, G && (this.first = A);
      }
    },
    scrollInView: function(t, n) {
      var i = this, r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var o = this.isBoth(), s = this.isHorizontal(), d = o ? t.every(function(F) {
          return F > -1;
        }) : t > -1;
        if (d) {
          var m = this.getRenderedRange(), h = m.first, x = m.viewport, O = function() {
            var K = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, V = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return i.scrollTo({
              left: K,
              top: V,
              behavior: r
            });
          }, w = n === "to-start", k = n === "to-end";
          if (w) {
            if (o)
              x.first.rows - h.rows > t[0] ? O(x.first.cols * this.itemSize[1], (x.first.rows - 1) * this.itemSize[0]) : x.first.cols - h.cols > t[1] && O((x.first.cols - 1) * this.itemSize[1], x.first.rows * this.itemSize[0]);
            else if (x.first - h > t) {
              var I = (x.first - 1) * this.itemSize;
              s ? O(I, 0) : O(0, I);
            }
          } else if (k) {
            if (o)
              x.last.rows - h.rows <= t[0] + 1 ? O(x.first.cols * this.itemSize[1], (x.first.rows + 1) * this.itemSize[0]) : x.last.cols - h.cols <= t[1] + 1 && O((x.first.cols + 1) * this.itemSize[1], x.first.rows * this.itemSize[0]);
            else if (x.last - h <= t + 1) {
              var T = (x.first + 1) * this.itemSize;
              s ? O(T, 0) : O(0, T);
            }
          }
        }
      } else
        this.scrollToIndex(t, r);
    },
    getRenderedRange: function() {
      var t = function(O, w) {
        return Math.floor(O / (w || O));
      }, n = this.first, i = 0;
      if (this.element) {
        var r = this.isBoth(), o = this.isHorizontal(), s = this.element, d = s.scrollTop, m = s.scrollLeft;
        if (r)
          n = {
            rows: t(d, this.itemSize[0]),
            cols: t(m, this.itemSize[1])
          }, i = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var h = o ? m : d;
          n = t(h, this.itemSize), i = n + this.numItemsInViewport;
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
      var t = this.isBoth(), n = this.isHorizontal(), i = this.itemSize, r = this.getContentPosition(), o = this.element ? this.element.offsetWidth - r.left : 0, s = this.element ? this.element.offsetHeight - r.top : 0, d = function(w, k) {
        return Math.ceil(w / (k || w));
      }, m = function(w) {
        return Math.ceil(w / 2);
      }, h = t ? {
        rows: d(s, i[0]),
        cols: d(o, i[1])
      } : d(n ? o : s, i), x = this.d_numToleratedItems || (t ? [m(h.rows), m(h.cols)] : m(h));
      return {
        numItemsInViewport: h,
        numToleratedItems: x
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), i = this.first, r = this.calculateNumItems(), o = r.numItemsInViewport, s = r.numToleratedItems, d = function(x, O, w) {
        var k = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(x + O + (x < w ? 2 : 3) * w, k);
      }, m = n ? {
        rows: d(i.rows, o.rows, s[0]),
        cols: d(i.cols, o.cols, s[1], !0)
      } : d(i, o, s);
      this.last = m, this.numItemsInViewport = o, this.d_numToleratedItems = s, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: o.rows
      }).map(function() {
        return Array.from({
          length: o.cols
        });
      }) : Array.from({
        length: o
      })), this.lazy && Promise.resolve().then(function() {
        var h;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: i.cols
          } : 0 : i,
          last: Math.min(t.step ? t.step : m, ((h = t.items) === null || h === void 0 ? void 0 : h.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), i = t.isHorizontal(), r = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var o = [Ge(t.element), nt(t.element)], s = o[0], d = o[1];
          (n || i) && (t.element.style.width = s < t.defaultWidth ? s + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || r) && (t.element.style.height = d < t.defaultHeight ? d + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), i = this.isHorizontal(), r = this.element.parentElement, o = this.scrollWidth || "".concat(this.element.offsetWidth || r.offsetWidth, "px"), s = this.scrollHeight || "".concat(this.element.offsetHeight || r.offsetHeight, "px"), d = function(h, x) {
          return t.element.style[h] = x;
        };
        n || i ? (d("height", s), d("width", o)) : d("height", s);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var i = this.isBoth(), r = this.isHorizontal(), o = this.getContentPosition(), s = function(m, h, x) {
          var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = dt(dt({}, t.spacerStyle), fi({}, "".concat(m), (h || []).length * x + O + "px"));
        };
        i ? (s("height", n, this.itemSize[0], o.y), s("width", this.columns || n[1], this.itemSize[1], o.x)) : r ? s("width", this.columns || n, this.itemSize, o.x) : s("height", n, this.itemSize, o.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var i = this.isBoth(), r = this.isHorizontal(), o = t ? t.first : this.first, s = function(x, O) {
          return x * O;
        }, d = function() {
          var x = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = dt(dt({}, n.contentStyle), {
            transform: "translate3d(".concat(x, "px, ").concat(O, "px, 0)")
          });
        };
        if (i)
          d(s(o.cols, this.itemSize[1]), s(o.rows, this.itemSize[0]));
        else {
          var m = s(o, this.itemSize);
          r ? d(m, 0) : d(0, m);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, i = t.target, r = this.isBoth(), o = this.isHorizontal(), s = this.getContentPosition(), d = function(Z, _) {
        return Z ? Z > _ ? Z - _ : Z : 0;
      }, m = function(Z, _) {
        return Math.floor(Z / (_ || Z));
      }, h = function(Z, _, U, ie, de, pe) {
        return Z <= de ? de : pe ? U - ie - de : _ + de - 1;
      }, x = function(Z, _, U, ie, de, pe, fe, ee) {
        if (Z <= pe) return 0;
        var je = Math.max(0, fe ? Z < _ ? U : Z - pe : Z > _ ? U : Z - 2 * pe), qe = n.getLast(je, ee);
        return je > qe ? qe - de : je;
      }, O = function(Z, _, U, ie, de, pe) {
        var fe = _ + ie + 2 * de;
        return Z >= de && (fe += de + 1), n.getLast(fe, pe);
      }, w = d(i.scrollTop, s.top), k = d(i.scrollLeft, s.left), I = r ? {
        rows: 0,
        cols: 0
      } : 0, T = this.last, F = !1, K = this.lastScrollPos;
      if (r) {
        var V = this.lastScrollPos.top <= w, z = this.lastScrollPos.left <= k;
        if (!this.appendOnly || this.appendOnly && (V || z)) {
          var A = {
            rows: m(w, this.itemSize[0]),
            cols: m(k, this.itemSize[1])
          }, ue = {
            rows: h(A.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], V),
            cols: h(A.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], z)
          };
          I = {
            rows: x(A.rows, ue.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], V),
            cols: x(A.cols, ue.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], z, !0)
          }, T = {
            rows: O(A.rows, I.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: O(A.cols, I.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, F = I.rows !== this.first.rows || T.rows !== this.last.rows || I.cols !== this.first.cols || T.cols !== this.last.cols || this.isRangeChanged, K = {
            top: w,
            left: k
          };
        }
      } else {
        var G = o ? k : w, P = this.lastScrollPos <= G;
        if (!this.appendOnly || this.appendOnly && P) {
          var j = m(G, this.itemSize), re = h(j, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, P);
          I = x(j, re, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, P), T = O(j, I, this.last, this.numItemsInViewport, this.d_numToleratedItems), F = I !== this.first || T !== this.last || this.isRangeChanged, K = G;
        }
      }
      return {
        first: I,
        last: T,
        isRangeChanged: F,
        scrollPos: K
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), i = n.first, r = n.last, o = n.isRangeChanged, s = n.scrollPos;
      if (o) {
        var d = {
          first: i,
          last: r
        };
        if (this.setContentPosition(d), this.first = i, this.last = r, this.lastScrollPos = s, this.$emit("scroll-index-change", d), this.lazy && this.isPageChanged(i)) {
          var m, h, x = {
            first: this.step ? Math.min(this.getPageByFirst(i) * this.step, (((m = this.items) === null || m === void 0 ? void 0 : m.length) || 0) - this.step) : i,
            last: Math.min(this.step ? (this.getPageByFirst(i) + 1) * this.step : r, ((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0)
          }, O = this.lazyLoadState.first !== x.first || this.lazyLoadState.last !== x.last;
          O && this.$emit("lazy-load", x), this.lazyLoadState = x;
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
        if (Rt(t.element)) {
          var n = t.isBoth(), i = t.isVertical(), r = t.isHorizontal(), o = [Ge(t.element), nt(t.element)], s = o[0], d = o[1], m = s !== t.defaultWidth, h = d !== t.defaultHeight, x = n ? m || h : r ? m : i ? h : !1;
          x && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = s, t.defaultHeight = d, t.defaultContentWidth = Ge(t.content), t.defaultContentHeight = nt(t.content), t.init());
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
      return dt({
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
      this.content = t || this.content || ot(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Ut
  }
}, Vs = ["tabindex"];
function Ds(e, t, n, i, r, o) {
  var s = be("SpinnerIcon");
  return e.disabled ? (l(), c(ne, {
    key: 1
  }, [M(e.$slots, "default"), M(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: o.loadedColumns
  })], 64)) : (l(), c("div", g({
    key: 0,
    ref: o.elementRef,
    class: o.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    })
  }, e.ptmi("root")), [M(e.$slots, "content", {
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
    return [y("div", g({
      ref: o.contentRef,
      class: o.contentClass,
      style: r.contentStyle
    }, e.ptm("content")), [(l(!0), c(ne, null, Ie(o.loadedItems, function(d, m) {
      return M(e.$slots, "item", {
        key: m,
        item: d,
        options: o.getOptions(m)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (l(), c("div", g({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: r.spacerStyle
  }, e.ptm("spacer")), null, 16)) : S("", !0), !e.loaderDisabled && e.showLoader && r.d_loading ? (l(), c("div", g({
    key: 1,
    class: o.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (l(!0), c(ne, {
    key: 0
  }, Ie(r.loaderArr, function(d, m) {
    return M(e.$slots, "loader", {
      key: m,
      options: o.getLoaderOptions(m, o.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : S("", !0), M(e.$slots, "loadingicon", {}, function() {
    return [B(s, g({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : S("", !0)], 16, Vs));
}
bi.render = Ds;
var Es = `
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
`, js = {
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
    var n = t.instance, i = t.props, r = t.state, o = t.option, s = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(o) && i.highlightOnSelect,
      "p-focus": r.focusedOptionIndex === s,
      "p-disabled": n.isOptionDisabled(o)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, Rs = ve.extend({
  name: "select",
  style: Es,
  classes: js
}), Ns = {
  name: "BaseSelect",
  extends: At,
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
  style: Rs,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function St(e) {
  "@babel/helpers - typeof";
  return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, St(e);
}
function Ks(e) {
  return Gs(e) || Ws(e) || Hs(e) || Us();
}
function Us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Hs(e, t) {
  if (e) {
    if (typeof e == "string") return kn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? kn(e, t) : void 0;
  }
}
function Ws(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Gs(e) {
  if (Array.isArray(e)) return kn(e);
}
function kn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, i = Array(t); n < t; n++) i[n] = e[n];
  return i;
}
function jn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(e);
    t && (i = i.filter(function(r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Rn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? jn(Object(n), !0).forEach(function(i) {
      Ye(e, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jn(Object(n)).forEach(function(i) {
      Object.defineProperty(e, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return e;
}
function Ye(e, t, n) {
  return (t = qs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function qs(e) {
  var t = Zs(e, "string");
  return St(t) == "symbol" ? t : t + "";
}
function Zs(e, t) {
  if (St(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(e, t);
    if (St(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var hi = {
  name: "Select",
  extends: Ns,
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
      return this.optionLabel ? tt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? tt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? tt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? tt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return tt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return tt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(i) {
        return n.isOptionGroup(i);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && De(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, i = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && De(n.$refs.focusInput);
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
          !i && Gi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && De(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var i = this.searchOptions(t, n);
      !i && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Ne(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Hi(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      De(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Ui(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      De(n);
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
      Ki.emit("overlay-click", {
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (De(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      en.set("overlay", t, this.$primevue.config.zIndex.overlay), Ni(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && De(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && De(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      en.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? ji(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Gn(this.$el) + "px", Ri(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Ei(this.$refs.container, function() {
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
        n && Rt(n) && (this.labelClickListener = function() {
          De(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Rt(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Vi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Ne(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return wn(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return zn(this.visibleOptions, function(n) {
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
      var n = this, i = t > 0 ? zn(this.visibleOptions.slice(0, t), function(r) {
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
      return Ne(this.searchValue) && (r = this.visibleOptions.findIndex(function(s) {
        return i.isOptionExactMatched(s);
      }), r === -1 && (r = this.visibleOptions.findIndex(function(s) {
        return i.isOptionStartsWith(s);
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
        var i = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, r = ot(t.list, 'li[id="'.concat(i, '"]'));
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
        var s = n.getOptionGroupChildren(r);
        return s && s.forEach(function(d) {
          return i.push(d);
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
        var i = _i.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var r = this.options || [], o = [];
          return r.forEach(function(s) {
            var d = t.getOptionGroupChildren(s), m = d.filter(function(h) {
              return i.includes(h);
            });
            m.length > 0 && o.push(Rn(Rn({}, s), {}, Ye({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Ks(m))));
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
      return Ne(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return he(Ye({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return he(Ye(Ye({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return he(Ye({}, this.size, this.size));
    },
    overlayDataP: function() {
      return he(Ye({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: Ct
  },
  components: {
    InputText: Wt,
    VirtualScroller: bi,
    Portal: Mi,
    InputIcon: pi,
    IconField: ci,
    TimesIcon: Ht,
    ChevronDownIcon: ui,
    SpinnerIcon: Ut,
    SearchIcon: di,
    CheckIcon: $n,
    BlankIcon: li
  }
}, Ys = ["id", "data-p"], Js = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Qs = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Xs = ["data-p"], el = ["id"], tl = ["id"], nl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function il(e, t, n, i, r, o) {
  var s = be("SpinnerIcon"), d = be("InputText"), m = be("SearchIcon"), h = be("InputIcon"), x = be("IconField"), O = be("CheckIcon"), w = be("BlankIcon"), k = be("VirtualScroller"), I = be("Portal"), T = Ot("ripple");
  return l(), c("div", g({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return o.onContainerClick && o.onContainerClick.apply(o, arguments);
    }),
    "data-p": o.containerDataP
  }, e.ptmi("root")), [e.editable ? (l(), c("input", g({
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
  }, e.ptm("label")), null, 16, Js)) : (l(), c("span", g({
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
  }, e.ptm("label")), [M(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var F;
    return [le(L(o.label === "p-emptylabel" ? " " : (F = o.label) !== null && F !== void 0 ? F : "empty"), 1)];
  })], 16, Qs)), o.isClearIconVisible ? M(e.$slots, "clearicon", {
    key: 2,
    class: Y(e.cx("clearIcon")),
    clearCallback: o.onClearClick
  }, function() {
    return [(l(), R(Oe(e.clearIcon ? "i" : "TimesIcon"), g({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: o.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : S("", !0), y("div", g({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? M(e.$slots, "loadingicon", {
    key: 0,
    class: Y(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (l(), c("span", g({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (l(), R(s, g({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : M(e.$slots, "dropdownicon", {
    key: 1,
    class: Y(e.cx("dropdownIcon"))
  }, function() {
    return [(l(), R(Oe(e.dropdownIcon ? "span" : "ChevronDownIcon"), g({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": o.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), B(I, {
    appendTo: e.appendTo
  }, {
    default: se(function() {
      return [B(qn, g({
        name: "p-anchored-overlay",
        onEnter: o.onOverlayEnter,
        onAfterEnter: o.onOverlayAfterEnter,
        onLeave: o.onOverlayLeave,
        onAfterLeave: o.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: se(function() {
          return [r.overlayVisible ? (l(), c("div", g({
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
          }, e.ptm("overlay")), [y("span", g({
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
          }), null, 16), M(e.$slots, "header", {
            value: e.d_value,
            options: o.visibleOptions
          }), e.filter ? (l(), c("div", g({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [B(x, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: se(function() {
              return [B(d, {
                ref: "filterInput",
                type: "text",
                value: r.filterValue,
                onVnodeMounted: o.onFilterUpdated,
                onVnodeUpdated: o.onFilterUpdated,
                class: Y(e.cx("pcFilter")),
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), B(h, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: se(function() {
                  return [M(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (l(), c("span", g({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (l(), R(m, Xi(g({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), y("span", g({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), L(o.filterResultMessageText), 17)], 16)) : S("", !0), y("div", g({
            class: e.cx("listContainer"),
            style: {
              "max-height": o.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [B(k, g({
            ref: o.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: o.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: o.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), eo({
            content: se(function(F) {
              var K = F.styleClass, V = F.contentRef, z = F.items, A = F.getItemOptions, ue = F.contentStyle, G = F.itemSize;
              return [y("ul", g({
                ref: function(j) {
                  return o.listRef(j, V);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), K],
                style: ue,
                role: "listbox"
              }, e.ptm("list")), [(l(!0), c(ne, null, Ie(z, function(P, j) {
                return l(), c(ne, {
                  key: o.getOptionRenderKey(P, o.getOptionIndex(j, A))
                }, [o.isOptionGroup(P) ? (l(), c("li", g({
                  key: 0,
                  id: e.$id + "_" + o.getOptionIndex(j, A),
                  style: {
                    height: G ? G + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [M(e.$slots, "optiongroup", {
                  option: P.optionGroup,
                  index: o.getOptionIndex(j, A)
                }, function() {
                  return [y("span", g({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), L(o.getOptionGroupLabel(P.optionGroup)), 17)];
                })], 16, tl)) : we((l(), c("li", g({
                  key: 1,
                  id: e.$id + "_" + o.getOptionIndex(j, A),
                  class: e.cx("option", {
                    option: P,
                    focusedOption: o.getOptionIndex(j, A)
                  }),
                  style: {
                    height: G ? G + "px" : void 0
                  },
                  role: "option",
                  "aria-label": o.getOptionLabel(P),
                  "aria-selected": o.isSelected(P),
                  "aria-disabled": o.isOptionDisabled(P),
                  "aria-setsize": o.ariaSetSize,
                  "aria-posinset": o.getAriaPosInset(o.getOptionIndex(j, A)),
                  onMousedown: function(J) {
                    return o.onOptionSelect(J, P);
                  },
                  onMousemove: function(J) {
                    return o.onOptionMouseMove(J, o.getOptionIndex(j, A));
                  },
                  onClick: t[8] || (t[8] = on(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && o.isSelected(P),
                  "data-p-focused": r.focusedOptionIndex === o.getOptionIndex(j, A),
                  "data-p-disabled": o.isOptionDisabled(P)
                }, {
                  ref_for: !0
                }, o.getPTItemOptions(P, A, j, "option")), [e.checkmark ? (l(), c(ne, {
                  key: 0
                }, [o.isSelected(P) ? (l(), R(O, g({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (l(), R(w, g({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : S("", !0), M(e.$slots, "option", {
                  option: P,
                  selected: o.isSelected(P),
                  index: o.getOptionIndex(j, A)
                }, function() {
                  return [y("span", g({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), L(o.getOptionLabel(P)), 17)];
                })], 16, nl)), [[T]])], 64);
              }), 128)), r.filterValue && (!z || z && z.length === 0) ? (l(), c("li", g({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [M(e.$slots, "emptyfilter", {}, function() {
                return [le(L(o.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (l(), c("li", g({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [M(e.$slots, "empty", {}, function() {
                return [le(L(o.emptyMessageText), 1)];
              })], 16)) : S("", !0)], 16, el)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: se(function(F) {
              var K = F.options;
              return [M(e.$slots, "loader", {
                options: K
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), M(e.$slots, "footer", {
            value: e.d_value,
            options: o.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (l(), c("span", g({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), L(o.emptyMessageText), 17)) : S("", !0), y("span", g({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), L(o.selectedMessageText), 17), y("span", g({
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
          }), null, 16)], 16, Xs)) : S("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Ys);
}
hi.render = il;
function ol(e) {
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
function mi(e, t) {
  const n = ol(e);
  if (n === null) return "";
  const i = t?.now ?? Date.now(), r = t?.suffix ?? !0, o = t?.maxUnit ?? "day", s = t?.future ?? !1, d = 6e4, m = 60 * d, h = 24 * m, x = 30 * h, O = 365 * h, w = i - n;
  if (s && w < 0) {
    const T = -w;
    return T < d ? "in <1m" : T < m ? `in ${Math.floor(T / d)}m` : T < h ? `in ${Math.floor(T / m)}h` : `in ${Math.floor(T / h)}d`;
  }
  const k = Math.max(0, w);
  if (k < d) return "just now";
  const I = r ? " ago" : "";
  return k < m ? `${Math.floor(k / d)}m${I}` : k < h ? `${Math.floor(k / m)}h${I}` : o === "year" ? k < x ? `${Math.floor(k / h)}d${I}` : k < O ? `${Math.floor(k / x)}mo${I}` : `${Math.floor(k / O)}y${I}` : `${Math.floor(k / h)}d${I}`;
}
function rl(e) {
  const t = e || "";
  return t.startsWith("image/") ? "tabler:photo" : t === "application/pdf" ? "tabler:file-type-pdf" : t.includes("word") || t.includes("opendocument.text") || t === "application/rtf" ? "tabler:file-type-doc" : t.includes("sheet") || t.includes("excel") || t.includes("spreadsheet") || t === "text/csv" ? "tabler:file-type-xls" : t.includes("presentation") || t.includes("powerpoint") ? "tabler:file-type-ppt" : t === "application/epub+zip" ? "tabler:book" : t.startsWith("text/") || t === "application/json" || t === "application/xml" ? "tabler:file-text" : "tabler:file";
}
function al(e) {
  if (!e) return "0 B";
  const t = ["B", "KB", "MB", "GB"], n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1);
  return `${(e / Math.pow(1024, n)).toFixed(n ? 1 : 0)} ${t[n]}`;
}
const ct = "data-kx-cut-title";
function sl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function tn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && sl(e))
    e.hasAttribute(ct) || e.setAttribute(ct, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(ct)) {
    const i = e.getAttribute(ct) ?? "";
    i ? e.setAttribute("title", i) : e.removeAttribute("title"), e.removeAttribute(ct);
  }
}
const ll = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => tn(e, n.text)), n.observer.observe(e)), tn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), tn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function We(e, t) {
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
function ft(e) {
  return Ce(e) ? ["id", "item_type", "title", "priority", "status"].every((t) => typeof e[t] == "string") && ["content", "action", "file_version"].every((t) => e[t] === void 0 || typeof e[t] == "string") && ["created_at", "resolved_at", "read_at", "archived_at"].every((t) => e[t] === void 0 || typeof e[t] == "number") && ["is_read", "is_archived"].every((t) => e[t] === void 0 || typeof e[t] == "boolean") && (e.file_count === void 0 || Number.isInteger(e.file_count) && Number(e.file_count) >= 0) && (e.files === void 0 || Array.isArray(e.files) && e.files.every((t) => Ce(t) && typeof t.locked == "boolean" && ["filename", "content_type", "view_url"].every((n) => t[n] === void 0 || typeof t[n] == "string") && (t.size === void 0 || typeof t.size == "number" && Number.isFinite(t.size) && t.size >= 0))) && ["metadata", "form"].every((t) => e[t] === void 0 || Ce(e[t])) : !1;
}
const ul = {
  class: "kx-files",
  "aria-label": "Attached files"
}, dl = {
  key: 0,
  role: "status"
}, cl = { key: 1 }, pl = { role: "alert" }, fl = { class: "kx-file-list" }, bl = {
  key: 0,
  class: "kx-file-row kx-file-locked",
  "data-testid": "inbox-file-locked"
}, hl = { class: "kx-file-row" }, ml = { class: "kx-file-label" }, vl = { class: "kx-file-name kx-cut" }, gl = {
  key: 0,
  class: "kx-file-size"
}, yl = ["href"], kl = { class: "kx-sr-only" }, xl = {
  key: 0,
  class: "kx-file-preview"
}, wl = {
  key: 0,
  role: "status"
}, $l = {
  key: 1,
  role: "alert"
}, Il = ["content-type", "filename", "source-url"], Sl = /* @__PURE__ */ Nt({
  __name: "ItemFiles",
  props: {
    itemId: {},
    files: {},
    count: {},
    version: {}
  },
  setup(e) {
    const t = e, n = E([]), i = E(!1), r = E("");
    let o = 0;
    const s = E(null), d = E(!1), m = E("");
    async function h() {
      const w = ++o;
      if (s.value = null, n.value = t.files || [], r.value = "", i.value = !1, t.files === void 0) {
        i.value = !0;
        try {
          const { data: k } = await Ee.get(
            `/api/v1/inbox?id=${encodeURIComponent(t.itemId)}&status=all&limit=1`
          );
          if (w !== o) return;
          const I = k?.items?.[0];
          if (!k?.success || !ft(I) || I.id !== t.itemId) throw new Error("Attached files are unavailable");
          n.value = I.files || [];
        } catch (k) {
          w === o && (r.value = We(k, "Attached files are unavailable"));
        } finally {
          w === o && (i.value = !1);
        }
      }
    }
    Le(() => [t.itemId, t.files, t.count, t.version], () => {
      h();
    }, { immediate: !0 }), Kt(() => {
      o += 1;
    });
    function x(w) {
      if (w)
        return /^(https?:\/\/|\/(?!\/))/i.test(w) ? w : void 0;
    }
    async function O(w) {
      if (s.value === w) {
        s.value = null;
        return;
      }
      s.value = w, d.value = !0, m.value = "";
      try {
        await rn("wc-resource-view", { timeoutMs: 8e3 });
      } catch (k) {
        m.value = k instanceof Error ? k.message : String(k);
      } finally {
        d.value = !1;
      }
    }
    return (w, k) => (l(), c("section", ul, [
      k[2] || (k[2] = y("h3", null, "Files", -1)),
      i.value ? (l(), c("p", dl, "Loading attached files…")) : r.value ? (l(), c("div", cl, [
        y("p", pl, L(r.value), 1),
        B(C(ze), {
          type: "button",
          size: "small",
          text: "",
          severity: "secondary",
          label: "Retry files",
          onClick: h
        })
      ])) : S("", !0),
      y("ul", fl, [
        (l(!0), c(ne, null, Ie(n.value, (I, T) => (l(), c("li", { key: T }, [
          I.locked ? (l(), c("div", bl, [
            B(C(te), {
              icon: "tabler:lock",
              "aria-hidden": "true"
            }),
            k[0] || (k[0] = y("span", null, "Locked file", -1))
          ])) : (l(), c(ne, { key: 1 }, [
            y("div", hl, [
              B(C(te), {
                icon: C(rl)(I.content_type || ""),
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              y("div", ml, [
                we((l(), c("span", vl, [
                  le(L(I.filename || "File"), 1)
                ])), [
                  [C(ll)]
                ]),
                I.size !== void 0 ? (l(), c("span", gl, L(C(al)(I.size)), 1)) : S("", !0)
              ]),
              B(C(ze), {
                type: "button",
                size: "small",
                text: "",
                severity: "secondary",
                "data-testid": "inbox-file-preview",
                label: s.value === T ? "Close preview" : "Preview",
                "aria-expanded": s.value === T,
                onClick: (F) => O(T)
              }, null, 8, ["label", "aria-expanded", "onClick"]),
              x(I.view_url) ? (l(), c("a", {
                key: 0,
                href: x(I.view_url),
                target: "_blank",
                rel: "noopener noreferrer",
                "data-testid": "inbox-file-open"
              }, [
                k[1] || (k[1] = le("Open", -1)),
                y("span", kl, L(I.filename || "file"), 1)
              ], 8, yl)) : S("", !0)
            ]),
            s.value === T ? (l(), c("div", xl, [
              d.value ? (l(), c("p", wl, "Loading preview…")) : m.value ? (l(), c("p", $l, L(m.value), 1)) : (l(), c("wc-resource-view", {
                key: 2,
                "content-type": I.content_type || "",
                filename: I.filename || "",
                "source-url": `/api/v1/inbox/${encodeURIComponent(t.itemId)}/files/${T + 1}`
              }, null, 8, Il))
            ])) : S("", !0)
          ], 64))
        ]))), 128))
      ])
    ]));
  }
}), Nn = {
  item_count: "integer",
  pending_count: "integer",
  resolved_count: "integer",
  archived_count: "integer",
  unread_count: "integer",
  urgent_count: "integer",
  high_count: "integer"
}, Cl = {
  pending: "Pending",
  resolved: "Resolved",
  approved: "Approved",
  rejected: "Rejected",
  dismissed: "Dismissed"
};
function xn(e) {
  const t = e.status || "", n = t === "pending" ? "" : e.metadata?.status_label;
  return (typeof n == "string" ? n.replace(/\s+/g, " ").trim() : "") || Cl[t] || t;
}
function Ol(e) {
  const t = (e || "").trim();
  return t ? t.replace(/[._-]+/g, " ").replace(/\b\w/g, (n) => n.toUpperCase()) : "";
}
const Al = 80, Ll = /* @__PURE__ */ new Set(["id", "url", "uri", "api", "http", "https", "html", "json", "pdf", "sql", "sso", "mcp", "csv"]);
function Je(e) {
  const t = e.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[._-]+/g, " ").replace(/\s+/g, " ").trim();
  return t ? t.split(" ").map((n) => {
    if (!n) return n;
    const i = n.toLowerCase();
    return Ll.has(i) ? i.toUpperCase() : n[0].toUpperCase() + n.slice(1);
  }).join(" ") : e;
}
function vi(e, t) {
  if (t > 2) return null;
  const n = Object.entries(e);
  if (!n.length) return null;
  const i = "  ".repeat(t - 1), r = [];
  for (const [o, s] of n)
    if (s != null)
      if (typeof s == "string" || typeof s == "number" || typeof s == "boolean")
        r.push(`${i}${Je(o)}: ${String(s)}`);
      else if (Array.isArray(s) && s.every((d) => typeof d == "string" || typeof d == "number" || typeof d == "boolean"))
        r.push(`${i}${Je(o)}: ${s.map(String).join(", ")}`);
      else if (typeof s == "object" && !Array.isArray(s) && t < 2) {
        const d = vi(s, t + 1);
        if (!d) return null;
        r.push(`${i}${Je(o)}:`), r.push(d);
      } else
        return null;
  return r.length ? r.join(`
`) : null;
}
function Kn(e) {
  if (e == null) return "";
  if (typeof e == "string") return e;
  if (typeof e == "number" || typeof e == "boolean") return String(e);
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = vi(e, 1);
    if (t) return t;
  }
  return JSON.stringify(e, null, 2);
}
function nn(e) {
  if (e == null || e === "") return { kind: "empty" };
  if (typeof e == "string") return { kind: "text", text: e };
  if (typeof e == "object" && !Array.isArray(e)) {
    const t = Object.entries(e).map(([n, i]) => {
      const r = Kn(i);
      return { key: n, label: Je(n), value: r, long: r.length > Al || r.includes(`
`) };
    });
    return t.length ? { kind: "rows", rows: t } : { kind: "empty" };
  }
  return { kind: "text", text: Kn(e) };
}
function gi(e) {
  return typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
function zl(e, t, n) {
  const i = t.default;
  return e === "checkbox" ? typeof i == "boolean" ? i : void 0 : e === "number" ? typeof i != "number" || !Number.isFinite(i) || t.type === "integer" && !Number.isInteger(i) ? void 0 : i : e === "select" ? gi(i) && n.includes(i) ? i : void 0 : typeof i == "string" ? i : void 0;
}
function Bl(e) {
  return Array.isArray(e.enum) ? "select" : e.type === "number" || e.type === "integer" ? "number" : e.type === "boolean" ? "checkbox" : e.type === "string" ? e.format === "textarea" ? "textarea" : "text" : null;
}
function Tl(e) {
  if (e && typeof e == "object" && !Array.isArray(e)) {
    const t = e, n = t.properties;
    if (!n || typeof n != "object" || Array.isArray(n)) return [];
    const i = new Set(Array.isArray(t.required) ? t.required.filter((r) => typeof r == "string") : []);
    return Object.entries(n).flatMap(([r, o]) => {
      if (!o || typeof o != "object" || Array.isArray(o)) return [];
      const s = o, d = Bl(s);
      if (!d) return [];
      const m = d === "select" && Array.isArray(s.enum) ? s.enum.filter(gi) : [], h = zl(d, s, m);
      return [{
        key: r,
        label: typeof s.title == "string" && s.title ? s.title : Je(r),
        type: d,
        required: i.has(r),
        options: m,
        ...h === void 0 ? {} : { default: h }
      }];
    });
  }
  return [];
}
function Un(e) {
  const t = {};
  for (const n of e) t[n.key] = n.default ?? (n.type === "checkbox" ? !1 : "");
  return t;
}
function Pl(e, t) {
  return e.some((n) => {
    if (!n.required) return !1;
    const i = t[n.key];
    return n.type === "checkbox" ? i !== !0 : i == null || String(i).trim() === "";
  });
}
const Fl = { class: "kx-detail" }, Ml = { class: "kx-detail-head" }, _l = { class: "kx-detail-title-block" }, Vl = { class: "kx-detail-title" }, Dl = { class: "kx-detail-meta" }, El = ["title"], jl = { class: "kx-detail-tools" }, Rl = {
  key: 0,
  class: "kx-step-count"
}, Nl = {
  key: 0,
  class: "kx-wc-wrap"
}, Kl = {
  key: 0,
  class: "kx-wc-loading",
  role: "status",
  "data-testid": "inbox-wc-loading"
}, Ul = {
  key: 1,
  class: "kx-native-body"
}, Hl = ["source"], Wl = ["source"], Gl = {
  key: 2,
  class: "kx-fields"
}, ql = ["source"], Zl = { key: 4 }, Yl = {
  key: 0,
  "data-testid": "decision-outcome"
}, Jl = {
  key: 1,
  class: "kx-form-hint",
  "data-testid": "decision-closing-note"
}, Ql = {
  key: 2,
  "data-testid": "decision-submitted-form",
  class: "kx-fields"
}, Xl = {
  key: 0,
  class: "kx-checkbox-row"
}, eu = ["for"], tu = {
  key: 0,
  class: "kx-required"
}, nu = ["for"], iu = {
  key: 0,
  class: "kx-required"
}, ou = {
  key: 0,
  class: "kx-form-hint"
}, ru = {
  key: 2,
  class: "kx-native-body kx-notice-body"
}, au = ["source"], su = {
  key: 1,
  class: "kx-fields"
}, lu = { class: "kx-detail-foot" }, uu = { class: "kx-resolved" }, du = { key: 0 }, cu = /* @__PURE__ */ Nt({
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
    stateBusy: { type: Boolean },
    position: {},
    count: {}
  },
  emits: ["resolve", "delete", "mark-read", "archive", "refresh", "step"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = E(null), o = E(null), s = E(null), d = E(!1), m = E(!1);
    let h = null, x = null, O = 0;
    const w = q(() => n.item.status === "pending"), k = q(() => n.item.is_read === !0 || n.item.read_at !== void 0), I = q(() => n.item.is_archived === !0 || n.item.archived_at !== void 0), T = q(() => !n.position || n.position <= 1), F = q(() => !!n.position && n.position >= (n.count ?? 0)), K = { approve: "Approve", reject: "Reject", dismiss: "Dismiss" }, V = q(() => (Array.isArray(n.actions) ? n.actions : []).filter((p) => typeof p == "string" && p.length > 0));
    function z(b) {
      const p = n.item.metadata;
      return b === "approve" && typeof p?.approve_label == "string" && p.approve_label ? p.approve_label : b === "reject" && typeof p?.reject_label == "string" && p.reject_label ? p.reject_label : K[b] || Je(b);
    }
    function A(b) {
      if (b == null) return "";
      if (typeof b == "string" || typeof b == "number" || typeof b == "boolean") return String(b);
      if (Array.isArray(b) && b.every((v) => typeof v == "string" || typeof v == "number" || typeof v == "boolean"))
        return b.map(String).join(", ");
      const p = nn(b);
      return p.kind === "rows" ? p.rows.map((v) => `${v.label}: ${v.value}`).join(`
`) : p.kind === "text" ? p.text : "";
    }
    const ue = q(() => {
      const b = n.item.metadata?.fields;
      return Array.isArray(b) ? b.map((p) => {
        const v = A(p.value);
        return {
          label: String(p.label ?? (typeof p.key == "string" ? Je(p.key) : "")),
          value: v,
          long: v.length > 80 || v.includes(`
`)
        };
      }) : [];
    }), G = q(() => n.item.item_type === "flow_decision"), P = q(() => {
      const b = n.item.metadata?.prompt;
      return typeof b == "string" && b !== n.item.title ? b : "";
    }), j = q(() => {
      const b = n.item.metadata?.closing_note;
      return typeof b == "string" ? b.trim() : "";
    }), re = q(() => G.value ? nn(n.item.metadata?.context) : { kind: "empty" }), J = q(() => G.value ? Tl(n.item.metadata?.form) : []), Z = q(() => {
      const b = nn(n.item.form);
      return b.kind !== "rows" ? [] : b.rows.map((p) => ({ ...p, label: J.value.find((v) => v.key === p.key)?.label || p.label }));
    }), _ = E(Un(J.value)), U = q(() => !Pl(J.value, _.value));
    function ie(b) {
      return w.value && (b !== "approve" || U.value);
    }
    function de(b) {
      return typeof b == "string" ? b : void 0;
    }
    function pe(b) {
      return typeof b == "number" ? b : void 0;
    }
    function fe(b) {
      if (n.resolving || n.stateBusy || !ie(b)) return;
      const p = { id: n.item.id, action: b };
      J.value.length && (p.form = { ..._.value }), i("resolve", p);
    }
    const ee = q(() => n.typeLabel || Ol(n.item.item_type));
    function je(b) {
      return b ? new Date(b * 1e3).toLocaleString() : "";
    }
    function qe(b) {
      return mi(b, { maxUnit: "year" });
    }
    function $e(b) {
      return `kx-priority-${b === "urgent" || b === "high" || b === "low" ? b : "normal"}`;
    }
    function Ze(b) {
      return b === "urgent" ? "danger" : b === "high" ? "warn" : b === "low" ? "secondary" : "info";
    }
    function rt(b) {
      if (n.resolving || n.stateBusy) return;
      const p = b.detail;
      p && typeof p == "object" && typeof p.action == "string" && p.action && i("resolve", { id: typeof p.id == "string" && p.id ? p.id : n.item.id, action: p.action, form: p.form });
    }
    function Lt(b) {
      if (n.resolving || n.stateBusy) return;
      const p = b.detail, v = typeof p == "boolean" ? p : p && typeof p == "object" && typeof p.read == "boolean" ? p.read : !0, N = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("mark-read", { id: N, read: v });
    }
    function zt(b) {
      if (n.resolving || n.stateBusy) return;
      const p = b.detail, v = typeof p == "boolean" ? p : p && typeof p == "object" && typeof p.archived == "boolean" ? p.archived : !0, N = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("archive", { id: N, archived: v });
    }
    function Ae(b) {
      if (n.resolving || n.stateBusy) return;
      const p = b.detail, v = p && typeof p == "object" && typeof p.id == "string" && p.id ? p.id : n.item.id;
      i("delete", v);
    }
    function Pe() {
      i("refresh");
    }
    function Q(b, p, v) {
      v !== void 0 && v !== "" ? b.setAttribute(p, v) : b.removeAttribute(p);
    }
    function X(b, p, v) {
      try {
        b[p] = v;
      } catch {
      }
    }
    function Ke(b) {
      const p = n.item;
      b.setAttribute("item-id", p.id), b.setAttribute("item-type", p.item_type), b.setAttribute("content", p.content || ""), b.tagName.toLowerCase() !== "kickside-inbox-notice" ? Q(b, "title", p.title) : b.removeAttribute("title"), Q(b, "item-title", p.title), Q(b, "data-meta", p.metadata ? JSON.stringify(p.metadata) : void 0), Q(b, "status", p.status), Q(b, "data-status", p.status), Q(b, "action", p.action), Q(b, "data-action", p.action), Q(b, "priority", p.priority), b.setAttribute("data-read", k.value ? "true" : "false"), b.setAttribute("data-archived", I.value ? "true" : "false"), Q(b, "data-created-at", p.created_at ? String(p.created_at) : void 0), Q(b, "data-resolved-at", p.resolved_at ? String(p.resolved_at) : void 0), Q(b, "data-resolving", n.resolving ? "true" : void 0), X(b, "item", p), X(b, "itemId", p.id), X(b, "itemType", p.item_type), X(b, "itemTitle", p.title), X(b, "content", p.content || ""), X(b, "meta", p.metadata || {}), X(b, "status", p.status), X(b, "action", p.action), X(b, "priority", p.priority), X(b, "read", k.value), X(b, "archived", I.value), X(b, "form", p.form), X(b, "files", p.files), X(b, "createdAt", p.created_at), X(b, "resolvedAt", p.resolved_at), X(b, "resolving", !!n.resolving);
    }
    function Ue() {
      h && (h.removeEventListener("inbox-resolve", rt), h.removeEventListener("inbox-mark-read", Lt), h.removeEventListener("inbox-archive", zt), h.removeEventListener("inbox-delete", Ae), h.removeEventListener("inbox-refresh", Pe), h = null), x = null, r.value && (r.value.innerHTML = "");
    }
    async function Bt() {
      const b = ++O;
      if (Ue(), !n.tag || !r.value) {
        d.value = !1;
        return;
      }
      const p = n.tag, v = n.item.id;
      d.value = !0, m.value = !1;
      try {
        if (await rn(p, { timeoutMs: 8e3 }), b !== O || !r.value || n.tag !== p || n.item.id !== v) return;
        const N = document.createElement(p);
        N.style.display = "block", N.style.height = "100%", Ke(N), N.addEventListener("inbox-resolve", rt), N.addEventListener("inbox-mark-read", Lt), N.addEventListener("inbox-archive", zt), N.addEventListener("inbox-delete", Ae), N.addEventListener("inbox-refresh", Pe), r.value.innerHTML = "", r.value.appendChild(N), h = N, x = v, d.value = !1;
      } catch {
        b === O && (d.value = !1, m.value = !0);
      }
    }
    function Qe(b) {
      return s.value?.querySelector(
        b === "prev" ? '[data-testid="inbox-previous"]' : '[data-testid="inbox-next"]'
      ) ?? null;
    }
    function He() {
      return s.value?.getRootNode()?.activeElement ?? null;
    }
    function Tt(b) {
      const p = He(), v = Qe("prev"), N = Qe("next"), Fe = b === -1 ? v : N, Re = b === -1 ? N : v, Gt = !!Fe && p === Fe;
      i("step", b), Gt && Zn(() => {
        Fe && Fe.isConnected && !Fe.disabled ? He() !== Fe && Fe.focus() : Re && Re.isConnected && !Re.disabled && Re.focus();
      });
    }
    function at() {
      if (!o.value) return;
      o.value.scrollTop = 0;
      const b = o.value.closest(".kx-detail-pane");
      b && (b.scrollTop = 0);
    }
    return to(() => {
      at(), rn("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), Kt(() => {
      ++O, Ue();
    }), Le(() => n.item.id, () => {
      _.value = Un(J.value), m.value = !1, at();
    }), Le(() => n.tag, () => {
      m.value = !1;
    }), Le([() => n.tag, () => n.item.id, r], () => {
      if (!n.tag) {
        ++O, Ue(), d.value = !1, m.value = !1;
        return;
      }
      r.value && (!h || h.tagName.toLowerCase() !== n.tag.toLowerCase() || x !== n.item.id) && (m.value = !1, Bt());
    }, { immediate: !0, flush: "post" }), Le(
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
        h && x === n.item.id && Ke(h);
      }
    ), (b, p) => (l(), c("div", Fl, [
      y("header", Ml, [
        y("div", {
          class: Y(["kx-detail-icon", $e(e.item.priority)])
        }, [
          B(C(te), {
            icon: e.icon || "tabler:inbox",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 2),
        y("div", _l, [
          y("h2", Vl, L(e.item.title), 1),
          y("div", Dl, [
            B(C(it), {
              severity: Ze(e.item.priority),
              value: e.item.priority,
              class: "kx-pill kx-tag-sm"
            }, null, 8, ["severity", "value"]),
            y("span", null, L(ee.value), 1),
            y("span", {
              title: je(e.item.created_at)
            }, L(qe(e.item.created_at)), 9, El),
            w.value ? S("", !0) : (l(), R(C(it), {
              key: 0,
              severity: "secondary",
              value: C(xn)(e.item),
              class: "kx-pill kx-tag-sm"
            }, null, 8, ["value"])),
            I.value ? (l(), R(C(it), {
              key: 1,
              severity: "secondary",
              value: "Archived",
              class: "kx-pill kx-tag-sm"
            })) : S("", !0)
          ])
        ]),
        y("div", jl, [
          B(C(ze), {
            type: "button",
            text: "",
            rounded: "",
            size: "small",
            severity: "secondary",
            "data-testid": "inbox-toggle-read",
            disabled: e.stateBusy || e.resolving,
            "aria-label": k.value ? "Mark unread" : "Mark read",
            title: k.value ? "Mark unread" : "Mark read",
            onClick: p[0] || (p[0] = (v) => i("mark-read", { id: e.item.id, read: !k.value }))
          }, {
            icon: se(({ class: v }) => [
              B(C(te), {
                icon: k.value ? "tabler:mail" : "tabler:mail-opened",
                class: Y(v),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["disabled", "aria-label", "title"]),
          B(C(ze), {
            type: "button",
            text: "",
            rounded: "",
            size: "small",
            severity: "secondary",
            "data-testid": "inbox-toggle-archive",
            disabled: e.stateBusy || e.resolving,
            "aria-label": I.value ? "Unarchive" : "Archive",
            title: I.value ? "Unarchive" : "Archive",
            onClick: p[1] || (p[1] = (v) => i("archive", { id: e.item.id, archived: !I.value }))
          }, {
            icon: se(({ class: v }) => [
              B(C(te), {
                icon: I.value ? "tabler:archive-off" : "tabler:archive",
                class: Y(v),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"])
            ]),
            _: 1
          }, 8, ["disabled", "aria-label", "title"])
        ]),
        e.count && e.count > 1 ? (l(), c("nav", {
          key: 0,
          ref_key: "stepsNav",
          ref: s,
          class: "kx-steps",
          "aria-label": "Inbox items"
        }, [
          e.position ? (l(), c("span", Rl, L(e.position) + " of " + L(e.count), 1)) : S("", !0),
          B(C(ze), {
            type: "button",
            "data-testid": "inbox-previous",
            "aria-label": "Previous item",
            title: "Previous item",
            severity: "secondary",
            text: "",
            rounded: "",
            size: "small",
            disabled: T.value,
            onClick: p[2] || (p[2] = (v) => Tt(-1))
          }, {
            icon: se(({ class: v }) => [
              B(C(te), {
                icon: "tabler:chevron-up",
                class: Y(v),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          B(C(ze), {
            type: "button",
            "data-testid": "inbox-next",
            "aria-label": "Next item",
            title: "Next item",
            severity: "secondary",
            text: "",
            rounded: "",
            size: "small",
            disabled: F.value,
            onClick: p[3] || (p[3] = (v) => Tt(1))
          }, {
            icon: se(({ class: v }) => [
              B(C(te), {
                icon: "tabler:chevron-down",
                class: Y(v),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 512)) : S("", !0)
      ]),
      y("div", {
        ref_key: "detailBody",
        ref: o,
        class: "kx-detail-body"
      }, [
        e.tag && !m.value ? (l(), c("div", Nl, [
          d.value ? (l(), c("div", Kl, [
            B(C(te), {
              icon: "tabler:loader-2",
              class: "spin",
              "aria-hidden": "true"
            }),
            p[5] || (p[5] = y("span", null, "Loading view…", -1))
          ])) : S("", !0),
          y("div", {
            ref_key: "host",
            ref: r,
            class: "kx-wc-host"
          }, null, 512)
        ])) : G.value ? (l(), c("div", Ul, [
          P.value ? (l(), c("wc-render-markdown", {
            key: 0,
            class: "kx-md",
            source: P.value
          }, null, 8, Hl)) : S("", !0),
          re.value.kind === "text" ? (l(), c("wc-render-markdown", {
            key: 1,
            class: "kx-md",
            source: re.value.text
          }, null, 8, Wl)) : re.value.kind === "rows" ? (l(), c("dl", Gl, [
            (l(!0), c(ne, null, Ie(re.value.rows, (v) => (l(), c("div", {
              key: v.key,
              class: "kx-field-row"
            }, [
              y("dt", null, L(v.label), 1),
              y("dd", {
                class: Y({ "kx-field-long": v.long })
              }, L(v.value), 3)
            ]))), 128))
          ])) : e.item.content ? (l(), c("wc-render-markdown", {
            key: 3,
            class: "kx-md",
            source: e.item.content
          }, null, 8, ql)) : S("", !0),
          w.value ? J.value.length ? (l(), c("div", {
            key: e.item.id,
            class: "kx-decision-form"
          }, [
            (l(!0), c(ne, null, Ie(J.value, (v) => (l(), c("div", {
              key: v.key,
              class: "kx-form-field"
            }, [
              v.type === "checkbox" ? (l(), c("div", Xl, [
                B(C(ii), {
                  modelValue: _.value[v.key],
                  "onUpdate:modelValue": (N) => _.value[v.key] = N,
                  binary: "",
                  "input-id": `kx-df-${v.key}`,
                  "data-testid": `decision-${v.key}`
                }, null, 8, ["modelValue", "onUpdate:modelValue", "input-id", "data-testid"]),
                y("label", {
                  for: `kx-df-${v.key}`
                }, [
                  le(L(v.label), 1),
                  v.required ? (l(), c("span", tu, "*")) : S("", !0)
                ], 8, eu)
              ])) : (l(), c(ne, { key: 1 }, [
                y("label", {
                  class: "kx-form-label",
                  for: `kx-df-${v.key}`
                }, [
                  le(L(v.label), 1),
                  v.required ? (l(), c("span", iu, "*")) : S("", !0)
                ], 8, nu),
                v.type === "text" ? (l(), R(C(Wt), {
                  key: 0,
                  id: `kx-df-${v.key}`,
                  "model-value": de(_.value[v.key]),
                  "data-testid": `decision-${v.key}`,
                  "onUpdate:modelValue": (N) => _.value[v.key] = N
                }, null, 8, ["id", "model-value", "data-testid", "onUpdate:modelValue"])) : v.type === "textarea" ? (l(), R(C(si), {
                  key: 1,
                  id: `kx-df-${v.key}`,
                  "model-value": de(_.value[v.key]),
                  "data-testid": `decision-${v.key}`,
                  rows: "8",
                  "auto-resize": "",
                  "onUpdate:modelValue": (N) => _.value[v.key] = N
                }, null, 8, ["id", "model-value", "data-testid", "onUpdate:modelValue"])) : v.type === "number" ? (l(), R(C(ai), {
                  key: 2,
                  "model-value": pe(_.value[v.key]),
                  "input-id": `kx-df-${v.key}`,
                  "data-testid": `decision-${v.key}`,
                  "onUpdate:modelValue": (N) => _.value[v.key] = N
                }, null, 8, ["model-value", "input-id", "data-testid", "onUpdate:modelValue"])) : (l(), R(C(hi), {
                  key: 3,
                  modelValue: _.value[v.key],
                  "onUpdate:modelValue": (N) => _.value[v.key] = N,
                  options: v.options,
                  "input-id": `kx-df-${v.key}`,
                  "data-testid": `decision-${v.key}`,
                  placeholder: "Choose…"
                }, null, 8, ["modelValue", "onUpdate:modelValue", "options", "input-id", "data-testid"]))
              ], 64))
            ]))), 128)),
            U.value ? S("", !0) : (l(), c("p", ou, "Fill in the required fields to approve."))
          ])) : S("", !0) : (l(), c("div", Zl, [
            e.item.action ? (l(), c("p", Yl, "Outcome: " + L(z(e.item.action)), 1)) : j.value ? (l(), c("p", Jl, L(j.value), 1)) : S("", !0),
            Z.value.length ? (l(), c("dl", Ql, [
              (l(!0), c(ne, null, Ie(Z.value, (v) => (l(), c("div", {
                key: v.key,
                class: "kx-field-row"
              }, [
                y("dt", null, L(v.label), 1),
                y("dd", {
                  class: Y({ "kx-field-long": v.long })
                }, L(v.value), 3)
              ]))), 128))
            ])) : S("", !0)
          ]))
        ])) : (l(), c("div", ru, [
          e.item.content ? (l(), c("wc-render-markdown", {
            key: 0,
            class: "kx-md",
            source: e.item.content
          }, null, 8, au)) : S("", !0),
          ue.value.length ? (l(), c("dl", su, [
            (l(!0), c(ne, null, Ie(ue.value, (v, N) => (l(), c("div", {
              key: N,
              class: "kx-field-row"
            }, [
              y("dt", null, L(v.label), 1),
              y("dd", {
                class: Y({ "kx-field-long": v.long })
              }, L(v.value), 3)
            ]))), 128))
          ])) : S("", !0)
        ])),
        e.item.file_count || e.item.files?.length ? (l(), R(Sl, {
          key: e.item.id,
          "item-id": e.item.id,
          files: e.item.files,
          count: e.item.file_count,
          version: e.item.file_version
        }, null, 8, ["item-id", "files", "count", "version"])) : S("", !0)
      ], 512),
      y("footer", lu, [
        w.value && e.actionOwner !== "component" ? (l(!0), c(ne, { key: 0 }, Ie(V.value, (v, N) => (l(), R(C(ze), {
          key: v,
          type: "button",
          class: "kx-detail-action",
          "data-testid": "inbox-action",
          severity: N === 0 ? void 0 : "secondary",
          outlined: N !== 0,
          label: e.resolving && e.resolvingAction === v ? "Resolving…" : z(v),
          loading: e.resolving && e.resolvingAction === v,
          disabled: e.resolving || e.stateBusy || !ie(v),
          onClick: (Fe) => fe(v)
        }, null, 8, ["severity", "outlined", "label", "loading", "disabled", "onClick"]))), 128)) : w.value ? S("", !0) : (l(), c(ne, { key: 1 }, [
          y("span", uu, [
            le(L(C(xn)(e.item)), 1),
            e.item.resolved_at ? (l(), c("span", du, " · " + L(je(e.item.resolved_at)), 1)) : S("", !0)
          ]),
          B(C(ze), {
            class: "kx-detail-action",
            type: "button",
            "data-testid": "inbox-delete",
            label: "Delete",
            severity: "secondary",
            outlined: "",
            disabled: e.stateBusy,
            onClick: p[4] || (p[4] = (v) => i("delete", e.item.id))
          }, {
            icon: se(({ class: v }) => [
              B(C(te), {
                icon: "tabler:trash",
                class: Y(v)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"])
        ], 64))
      ])
    ]));
  }
});
function pt(e) {
  return !!e && typeof e == "object" && !Array.isArray(e);
}
function pu(e, t) {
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
function fu(e, t) {
  if (!t) return e;
  const n = {};
  for (const [i, r] of Object.entries(e))
    n[i] = pu(t[i], r);
  return n;
}
function bu(e, t, n) {
  if (t !== void 0 && !t) return null;
  const i = pt(e) ? e : {}, r = [
    i,
    pt(i.data) ? i.data : null,
    pt(i.payload) ? i.payload : null,
    pt(i.detail) ? i.detail : null
  ].filter(Boolean);
  for (const o of r) {
    if (o.event !== "component.meta.changed" && o.event !== "component.deleting" && o.event !== "component.deleted") continue;
    const s = String(o.component_id || ""), d = String(i.topic || o.topic || "");
    if (t === void 0) {
      if (!s && (!d.startsWith("component.") || d === "component.")) continue;
    } else if (s && s !== t || !s && d !== `component.${t}`) continue;
    const m = s || t || d.slice(10);
    return o.event === "component.deleting" && typeof o.deletion_job_id == "string" && o.deletion_job_id ? { event: o.event, component_id: m, deletion_job_id: o.deletion_job_id } : o.event !== "component.meta.changed" ? { event: o.event, component_id: m } : {
      event: "component.meta.changed",
      component_id: m,
      meta: fu(pt(o.meta) ? o.meta : {}, n),
      deleted: Array.isArray(o.deleted) ? o.deleted.map(String) : []
    };
  }
  return null;
}
function hu(e, t, n) {
  const i = bu(e, t, n);
  return i?.event === "component.meta.changed" ? i : null;
}
function mu(e, t, n) {
  if (!e) return null;
  const i = io(`component.${e}`, (r) => {
    const o = hu(r, e, n);
    o && t(o);
  });
  return typeof i == "function" ? i : null;
}
const vu = /* @__PURE__ */ Nt({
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
    const n = e, i = t, r = q(
      () => n.variant === "danger" ? "danger" : n.variant === "primary" ? void 0 : "secondary"
    );
    return (o, s) => (l(), R(C(ze), {
      type: e.type,
      severity: r.value,
      outlined: e.variant === "ghost",
      loading: e.loading,
      disabled: e.disabled || e.loading,
      size: e.small ? "small" : void 0,
      onClick: s[0] || (s[0] = (d) => i("click"))
    }, {
      default: se(() => [
        e.icon && !e.loading ? (l(), R(C(te), {
          key: 0,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : S("", !0),
        M(o.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), Hn = /^[ \t]*(?:>[ \t]?|#{1,6}(?=[ \t]|$)[ \t]*|[-*+][ \t]+|\d{1,9}[.)][ \t]+)/;
function gu(e) {
  let t = e;
  for (let n = t.replace(Hn, ""); n !== t; n = t.replace(Hn, "")) t = n;
  return t.replace(/\s+/g, " ").trim();
}
function yu(e) {
  if (!e) return "";
  for (const t of e.split(/\r?\n/)) {
    const n = gu(t);
    if (n) return n;
  }
  return "";
}
function ku(e) {
  const t = e.metadata?.preview;
  if (typeof t == "string") {
    const n = t.replace(/\s+/g, " ").trim();
    if (n) return n;
  }
  return yu(e.content);
}
const xu = () => qi(), wu = () => Zi(), $u = "This inbox item does not exist, or you cannot open it.";
function Wn(e) {
  const t = String(e ?? "").replace(/^\/+|\/+$/g, "");
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
}
function Iu(e) {
  return e.is_archived === !0 || e.archived_at !== void 0 ? "archived" : e.status === "pending" ? "pending" : "resolved";
}
function Su() {
  const e = E(null), t = E(""), n = E(!1);
  let i = 0;
  function r() {
    ++i, n.value = !1, e.value = null, t.value = "";
  }
  async function o(m) {
    const { data: h } = await Ee.get(`/api/v1/inbox?status=all&id=${encodeURIComponent(m)}`);
    if (!Ce(h) || !Array.isArray(h.items) || !h.items.every(ft))
      throw new Error("Invalid inbox item response.");
    return h.items.find((x) => x.id === m) ?? null;
  }
  async function s(m) {
    const h = i, x = await o(m);
    h === i && (e.value = x);
  }
  async function d(m) {
    r();
    const h = i;
    n.value = !0;
    try {
      const x = await o(m);
      return h !== i ? null : (x ? e.value = x : t.value = $u, x);
    } catch (x) {
      return h === i && (t.value = We(x, "Could not load this inbox item.")), null;
    } finally {
      h === i && (n.value = !1);
    }
  }
  return { linkedItem: e, linkError: t, linkPending: n, open: d, follow: s, clear: r };
}
function Cu() {
  const e = window.matchMedia("(max-width: 760px)"), t = E(e.matches), n = () => {
    t.value = e.matches;
  };
  return e.addEventListener("change", n), Kt(() => e.removeEventListener("change", n)), t;
}
const Ou = { class: "kx-inbox" }, Au = { class: "kx-head-bar" }, Lu = { class: "kx-head-row" }, zu = { class: "kx-head-icon" }, Bu = { class: "kx-head-text" }, Tu = {
  key: 0,
  class: "kx-sub"
}, Pu = {
  class: "kx-filter-bar",
  "aria-label": "Search and filter inbox"
}, Fu = {
  class: "kx-search-wrap",
  role: "search"
}, Mu = { class: "kx-filter-controls" }, _u = ["aria-pressed"], Vu = {
  key: 0,
  class: "kx-filter-badge"
}, Du = ["value"], Eu = ["value"], ju = {
  key: 2,
  class: "kx-back-bar"
}, Ru = { class: "kx-shell" }, Nu = ["role", "aria-label", "data-testid"], Ku = { class: "kx-list-head-row" }, Uu = { class: "kx-select-all-lbl" }, Hu = ["checked", "disabled"], Wu = {
  key: 0,
  class: "kx-bulk-count"
}, Gu = {
  key: 1,
  class: "kx-select-all-txt"
}, qu = ["disabled"], Zu = {
  key: 1,
  class: "kx-list-count"
}, Yu = {
  key: 0,
  class: "kx-bulk-actions"
}, Ju = ["disabled"], Qu = ["disabled"], Xu = ["disabled", "title"], ed = ["disabled"], td = ["disabled"], nd = {
  key: 1,
  class: "kx-loading"
}, id = {
  key: 2,
  class: "kx-list-empty"
}, od = ["onClick"], rd = ["data-testid", "aria-label", "checked", "onChange"], ad = ["onClick"], sd = { class: "kx-item-main" }, ld = { class: "kx-item-line" }, ud = ["title"], dd = ["title"], cd = ["title"], pd = {
  key: 1,
  class: "kx-item-badges"
}, fd = { class: "kx-detail-pane" }, bd = {
  key: 0,
  class: "kx-detail-empty",
  role: "alert",
  "data-testid": "inbox-link-error"
}, hd = {
  key: 1,
  class: "kx-detail-empty"
}, md = {
  key: 2,
  class: "kx-detail-card"
}, vd = "kickside-inbox-notice", gd = /* @__PURE__ */ Nt({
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
    ], i = E([]), r = E({}), o = E(0), s = E({}), d = E(!1), m = E(!0), h = E(""), x = E(""), O = E(""), w = E(""), k = E("pending"), I = E(!1), T = E(""), F = E(""), K = E(""), V = E(""), z = E([]), A = E(""), ue = E(""), G = E(!1), P = E(!1);
    let j = null, re = "", J = 0, Z = null, _ = !1;
    const U = /* @__PURE__ */ new Map(), ie = /* @__PURE__ */ new Map();
    let de = 0;
    const pe = /* @__PURE__ */ new Map(), fe = /* @__PURE__ */ new Map();
    let ee = 0;
    const je = xu(), qe = wu(), { linkedItem: $e, linkError: Ze, linkPending: rt, open: Lt, follow: zt, clear: Ae } = Su(), Pe = q(() => w.value === k.value), Q = q(() => i.value.find((a) => a.id === V.value) || ($e.value?.id === V.value ? $e.value : null)), X = Cu(), Ke = q(() => X.value && !!(Q.value || Ze.value || rt.value)), Ue = E(null);
    let Bt = 0;
    const Qe = q(() => new Map(i.value.map((a) => [a.id, ku(a)]))), He = (a) => s.value[a];
    function Tt(a) {
      const u = He(a.item_type)?.component_tag;
      if (u) return u;
      if (d.value && a.item_type !== "flow_decision") return vd;
    }
    const at = q(() => Object.values(s.value).sort((a, u) => a.name.localeCompare(u.name))), b = (a, u) => Object.prototype.hasOwnProperty.call(a, u), p = q(() => I.value || T.value.trim() !== "" || F.value !== "" || K.value !== ""), v = q(() => new Set(z.value)), N = q(() => i.value.length > 0 && i.value.every((a) => v.value.has(a.id))), Fe = q(() => i.value.some((a) => v.value.has(a.id) && a.status === "pending")), Re = q(() => Number(r.value.unread_count ?? 0)), Gt = q(() => p.value ? Number(o.value ?? i.value.length) : k.value === "pending" ? Number(r.value.pending_count ?? o.value ?? i.value.length) : k.value === "resolved" ? Number(r.value.resolved_count ?? o.value ?? i.value.length) : k.value === "archived" ? Number(r.value.archived_count ?? o.value ?? i.value.length) : k.value === "all" ? Number(r.value.item_count ?? o.value ?? i.value.length) : Number(o.value || i.value.length));
    function st(a) {
      return a.is_read === !0 || a.read_at !== void 0 ? !1 : a.is_read === !1 ? !0 : a.status === "pending";
    }
    function me(a) {
      return a.is_archived === !0 || a.archived_at !== void 0;
    }
    function yi(a) {
      return `kx-priority-${a === "urgent" || a === "high" || a === "low" ? a : "normal"}`;
    }
    function ki(a) {
      const u = {};
      for (const f of Object.keys(Nn)) {
        const D = a[f];
        b(a, f) && typeof D == "number" && (u[f] = D);
      }
      Object.keys(u).length && (r.value = { ...r.value, ...u });
    }
    function xi(a) {
      return mi(a, { suffix: !1 });
    }
    function wi(a) {
      return a ? new Date(a * 1e3).toLocaleString() : "";
    }
    function qt() {
      let a = "/api/v1/inbox?status=" + encodeURIComponent(k.value);
      I.value && (a += "&unread=true"), F.value && (a += "&type=" + encodeURIComponent(F.value)), K.value && (a += "&priority=" + encodeURIComponent(K.value));
      const u = T.value.trim();
      return u && (a += "&q=" + encodeURIComponent(u)), a;
    }
    async function $i() {
      try {
        const { data: a } = await Ee.get("/api/v1/inbox/item-types"), u = {};
        if (Ce(a) && Array.isArray(a.item_types))
          for (const f of a.item_types)
            Ce(f) && typeof f.value == "string" && typeof f.name == "string" && (f.icon === void 0 || typeof f.icon == "string") && (f.component_tag === void 0 || typeof f.component_tag == "string") && (f.actions === void 0 || Array.isArray(f.actions) && f.actions.every((D) => typeof D == "string")) && (f.action_owner === void 0 || f.action_owner === "component") && (u[f.value] = { value: f.value, name: f.name, icon: f.icon, component_tag: f.component_tag, actions: f.actions, action_owner: f.action_owner });
        s.value = u, d.value = !0, x.value = "";
      } catch (a) {
        x.value = We(a, "Could not load inbox item types.");
      }
    }
    function Zt(a) {
      return k.value === "all" ? !0 : k.value === "archived" ? me(a) : me(a) ? !1 : k.value === "resolved" ? a.status !== "pending" : a.status === k.value;
    }
    function lt(a) {
      return U.get(a) || i.value.find((u) => u.id === a) || ($e.value?.id === a ? $e.value : void 0);
    }
    function Xe(a) {
      return !!a && a.status !== "pending" && !me(a);
    }
    function et() {
      for (const a of U.values())
        if (!me(a)) return !0;
      return !1;
    }
    function In(a, u, f, D = !0) {
      if (D)
        for (const $ of a) {
          ($.is_read === !0 || $.read_at !== void 0) && pe.set($.id, ++de);
          const oe = U.get($.id);
          if (!oe) continue;
          const ke = ie.get($.id), Ft = ke === void 0 || st($) === !ke;
          $.status !== "pending" && Ft && me($) === me(oe) && (U.delete($.id), ie.delete($.id));
        }
      et() || (ee = 0);
      let W = 0;
      const H = /* @__PURE__ */ new Set(), ae = /* @__PURE__ */ new Map();
      for (const $ of a) {
        const oe = fe.get($.id);
        oe !== void 0 && $.is_read === !1 && $.read_at === void 0 ? (ae.set($.id, { ...$, is_read: !0, read_at: oe.readAt }), me($) || (W += 1, H.add($.id))) : ae.set($.id, $);
      }
      for (const $ of U.values()) {
        const oe = ae.has($.id);
        Zt($) ? (ae.set($.id, $), oe || (f += 1)) : ae.delete($.id) && (f -= 1);
      }
      const ye = { urgent: 4, high: 3, normal: 2, low: 1 };
      i.value = [...ae.values()].sort(($, oe) => (ye[oe.priority] || 0) - (ye[$.priority] || 0) || (oe.created_at || 0) - ($.created_at || 0));
      const ce = u.archived_count || 0, Se = Math.max(0, (u.item_count || 0) - ce), Me = Math.min(Se, Math.max(u.resolved_count || 0, ee));
      if (r.value = {
        ...u,
        archived_count: ce,
        resolved_count: Me,
        pending_count: Math.max(0, Se - Me),
        unread_count: Math.max(0, (u.unread_count || 0) - W)
      }, D) {
        let $ = u.unread_count || 0;
        for (const [oe, ke] of fe)
          H.has(oe) && $ > 0 ? (ke.appliedToStats = !0, $ -= 1) : ke.appliedToStats = !1;
      }
      o.value = f;
      const _e = new Set(i.value.map(($) => $.id));
      z.value.length && (z.value = z.value.filter(($) => _e.has($))), Sn();
    }
    function Sn() {
      !X.value && !Q.value && !rt.value && !Ze.value && (V.value = i.value[0]?.id || "");
    }
    Le(X, Sn);
    async function ge() {
      if (_) return;
      const a = ++J;
      m.value = !0;
      try {
        const { data: u } = await Ee.get(qt());
        if (a !== J || _) return;
        if (!Ce(u) || !Array.isArray(u.items) || !u.items.every(ft))
          throw new Error("Invalid inbox list response.");
        if (typeof u.component_id == "string" && Bi(u.component_id)) {
          await ge();
          return;
        }
        const f = u.items, D = Q.value;
        if (D && !U.has(D.id) && !f.some((W) => W.id === D.id)) {
          const W = i.value.some((H) => H.id === D.id);
          if (await zt(D.id), a !== J || _) return;
          W && $e.value && !p.value && f.push($e.value);
        }
        In(f, {
          item_count: Number(u.item_count ?? 0),
          pending_count: Number(u.pending_count ?? 0),
          resolved_count: Number(u.resolved_count ?? 0),
          archived_count: Number(u.archived_count ?? 0),
          unread_count: Number(u.unread_count ?? 0),
          urgent_count: Number(u.urgent_count ?? 0),
          high_count: Number(u.high_count ?? 0)
        }, Number(u.total_count ?? f.length)), w.value = k.value, O.value = "";
      } catch (u) {
        a === J && !_ && (O.value = We(u, "Could not load the inbox."));
      } finally {
        a === J && !_ && (m.value = !1);
      }
    }
    Le(k, () => {
      z.value = [], V.value = $e.value?.id || "", O.value = "", ge();
    }), Le([I, F, K], () => {
      z.value = [], ge();
    }), Le(T, () => {
      Z && clearTimeout(Z), Z = setTimeout(() => {
        Z = null, z.value = [], ge();
      }, 200);
    });
    function Pt(a, u) {
      i.value = i.value.map((f) => f.id === a ? { ...f, ...u } : f), $e.value?.id === a && ($e.value = { ...$e.value, ...u });
    }
    async function Yt(a) {
      if (!a || a.is_read !== !1 || a.read_at !== void 0 || typeof Ee.post != "function") return;
      const u = fe.get(a.id);
      if (u) return u.promise;
      const f = ++de;
      pe.set(a.id, f);
      const D = Math.floor(Date.now() / 1e3), W = !!(r.value.unread_count && r.value.unread_count > 0 && !me(a));
      Pt(a.id, { is_read: !0, read_at: D });
      const H = U.get(a.id), ae = H !== void 0, ye = H?.is_read, ce = H?.read_at, Se = ie.has(a.id), Me = ie.get(a.id);
      H && (U.set(a.id, { ...H, is_read: !0, read_at: D }), ie.set(a.id, !0)), W && (r.value = { ...r.value, unread_count: (r.value.unread_count || 1) - 1 });
      const _e = { readAt: D, seq: f, appliedToStats: W, promise: Promise.resolve() };
      return _e.promise = (async () => {
        try {
          await Ee.post(`/api/v1/inbox/${encodeURIComponent(a.id)}/state`, { read: !0 });
        } catch {
          const $ = lt(a.id);
          if (!_ && $ && pe.get(a.id) === f) {
            Pt(a.id, { is_read: !1, read_at: void 0 }), _e.appliedToStats && !me($) && (r.value = { ...r.value, unread_count: (r.value.unread_count || 0) + 1 });
            const oe = U.get(a.id);
            oe && (U.set(a.id, {
              ...oe,
              is_read: ae ? ye : !1,
              read_at: ae ? ce : void 0
            }), Se && Me !== void 0 ? ie.set(a.id, Me) : ie.delete(a.id));
          }
        } finally {
          fe.get(a.id)?.seq === f && fe.delete(a.id);
        }
      })(), fe.set(a.id, _e), _e.promise;
    }
    function Jt(a) {
      const u = Q.value;
      X.value && (Bt = Ue.value?.scrollTop || 0), Ae(), V.value = a;
      const f = i.value.find((W) => W.id === a), D = Yt(f);
      if (u && u.id !== a && !Zt(u)) {
        const W = k.value, H = qt();
        D.finally(() => {
          !_ && k.value === W && qt() === H && ge();
        });
      }
    }
    const Qt = q(() => i.value.findIndex((a) => a.id === V.value) + 1);
    function Ii(a) {
      const u = i.value[Qt.value ? Qt.value - 1 + a : 0];
      u && Jt(u.id);
    }
    function Cn() {
      const a = Q.value;
      Ae(), V.value = "", a && !Zt(a) && ge(), Zn(() => {
        Ue.value && (Ue.value.scrollTop = Bt);
      });
    }
    function Xt() {
      Cn(), qe("navigate", { path: "", back: { within: "" } });
    }
    function Si(a) {
      Ae(), k.value = a;
    }
    function Ci(a) {
      v.value.has(a) ? z.value = z.value.filter((u) => u !== a) : z.value = [...z.value, a];
    }
    function Oi() {
      N.value ? z.value = [] : z.value = i.value.map((a) => a.id);
    }
    function Ai() {
      I.value = !1, T.value = "", F.value = "", K.value = "";
    }
    Le(V, (a) => {
      a && a !== Wn(je.value.route) && qe("navigate", { path: a });
    }), Le(() => je.value.route, async (a) => {
      const u = Wn(a);
      if (!u) {
        X.value ? Cn() : Ae();
        return;
      }
      if (u === V.value && !Ze.value) return;
      V.value = "";
      const f = await Lt(u);
      f && (V.value = f.id, k.value = Iu(f), Yt(f));
    }, { immediate: !0 });
    async function On(a, u) {
      if (!(G.value || P.value || A.value !== "")) {
        h.value = "", G.value = !0;
        try {
          const f = fe.get(a);
          if (f && await f.promise, _) return;
          const D = lt(a);
          u.read !== void 0 && pe.set(a, ++de);
          const { data: W } = await Ee.post(`/api/v1/inbox/${encodeURIComponent(a)}/state`, u);
          if (_) return;
          const H = U.get(a);
          let ae;
          if (Ce(W) && ft(W.item))
            ae = W.item, Pt(a, W.item), H && (U.set(a, ae), u.read !== void 0 && ie.set(a, u.read));
          else {
            const ye = Math.floor(Date.now() / 1e3), ce = {};
            u.read !== void 0 && (ce.is_read = u.read, ce.read_at = u.read ? ye : void 0), u.archived !== void 0 && (ce.is_archived = u.archived, ce.archived_at = u.archived ? ye : void 0), Pt(a, ce), H ? (ae = { ...H, ...ce }, U.set(a, ae), u.read !== void 0 && ie.set(a, u.read)) : D && (ae = { ...D, ...ce });
          }
          Xe(D) && (!ae || !Xe(ae)) ? ee = Math.max(0, ee - 1) : D && D.status !== "pending" && me(D) && Xe(ae) && et() && (ee = Math.max(ee, r.value.resolved_count || 0) + 1), et() || (ee = 0), u.archived !== void 0 && V.value === a && (Ae(), X.value ? Xt() : V.value = ""), await ge();
        } catch (f) {
          h.value = We(f, "Could not update this item.");
        } finally {
          G.value = !1;
        }
      }
    }
    async function ut(a) {
      if (!z.value.length || P.value || G.value || A.value !== "") return;
      h.value = "", P.value = !0;
      const u = [...z.value];
      try {
        const f = u.map(($) => fe.get($)?.promise).filter(($) => !!$);
        if (f.length && await Promise.all(f), _) return;
        const D = new Map(u.map(($) => [$, lt($)]));
        if (a === "mark_read" || a === "mark_unread" || a === "delete")
          for (const $ of u) pe.set($, ++de);
        const { data: W } = await Ee.post("/api/v1/inbox/bulk", { action: a, ids: u });
        if (_) return;
        const H = Ce(W) && Array.isArray(W.failed) ? W.failed : [], ae = new Set(
          H.map(($) => Ce($) && typeof $.id == "string" ? $.id : typeof $ == "string" ? $ : "").filter(Boolean)
        ), ye = Ce(W) && Array.isArray(W.succeeded) ? W.succeeded.filter(($) => typeof $ == "string") : u.filter(($) => !ae.has($)), ce = new Set(ye), Se = Math.floor(Date.now() / 1e3), Me = r.value.resolved_count || 0, _e = a === "unarchive" && (et() || ye.some(($) => U.has($)));
        for (const $ of ye) {
          const oe = D.get($), ke = U.get($);
          if (a === "delete")
            Xe(oe) && (ee = Math.max(0, ee - 1)), U.delete($), ie.delete($);
          else if (a === "archive")
            Xe(oe) && (ee = Math.max(0, ee - 1)), ke && U.set($, { ...ke, is_archived: !0, archived_at: Se });
          else if (a === "unarchive")
            ke && U.set($, { ...ke, is_archived: !1, archived_at: void 0 }), oe && oe.status !== "pending" && me(oe) && _e && (ee = Math.max(ee, Me) + 1);
          else if (a === "mark_read" && ke)
            U.set($, { ...ke, is_read: !0, read_at: Se }), ie.set($, !0);
          else if (a === "mark_unread" && ke)
            U.set($, { ...ke, is_read: !1, read_at: void 0 }), ie.set($, !1);
          else if (a === "dismiss" && oe && oe.status === "pending") {
            const Ft = { ...oe, status: "dismissed", action: "dismiss", resolved_at: Se };
            U.set($, Ft), ie.delete($), me(Ft) || (ee = Math.max(ee, Me) + 1);
          }
        }
        et() || (ee = 0), z.value = z.value.filter(($) => !ce.has($)), (a === "archive" || a === "unarchive" || a === "dismiss" || a === "delete") && ce.has(V.value) && (Ae(), V.value = ""), H.length > 0 && (h.value = `${H.length} of ${u.length} items could not be updated.`), await ge();
      } catch (f) {
        h.value = We(f, "Could not complete bulk action.");
      } finally {
        P.value = !1;
      }
    }
    async function Li(a) {
      if (A.value !== "" || G.value || P.value) return;
      h.value = "", A.value = a.id, ue.value = a.action;
      const u = i.value.findIndex((W) => W.id === a.id), f = u < 0 ? "" : (i.value[u + 1] || i.value[u - 1])?.id || "", D = r.value.resolved_count || 0;
      try {
        const W = a.form ? { form: a.form } : void 0, { data: H } = await Ee.post(`/api/v1/inbox/${encodeURIComponent(a.id)}/${encodeURIComponent(a.action)}`, W);
        if (_) return;
        if (!Ce(H) || H.success !== !0 || !ft(H.item) || H.item.id !== a.id || H.item.status === "pending" || H.item.action !== a.action)
          throw new Error("Invalid inbox resolution response.");
        const ae = fe.get(a.id);
        if (ae && (await ae.promise.catch(() => {
        }), _))
          return;
        ++J, (H.item.is_read === !0 || H.item.read_at != null) && pe.set(a.id, ++de), Ae();
        const ye = lt(a.id), ce = H.item.is_read === void 0 ? {
          ...H.item,
          is_read: H.item.read_at != null || (ye ? !st(ye) : !1)
        } : H.item;
        let Se;
        X.value ? $e.value = ce : k.value === "pending" && V.value === a.id && f && (V.value = f, Se = i.value.find((_e) => _e.id === f));
        const Me = U.has(a.id);
        if (U.set(a.id, ce), ie.delete(a.id), !Me && !me(ce) && (ee = Math.max(ee + 1, D + 1)), In(i.value, r.value, o.value, !1), A.value === a.id && (A.value = "", ue.value = ""), Se && await Yt(Se), _) return;
        await ge();
      } catch (W) {
        h.value = We(W, "Could not resolve this item.");
      } finally {
        A.value === a.id && (A.value = "", ue.value = "");
      }
    }
    async function zi(a) {
      if (!(G.value || P.value || A.value !== "")) {
        h.value = "", G.value = !0;
        try {
          const u = fe.get(a);
          if (u && await u.promise, _) return;
          const f = lt(a);
          if (pe.set(a, ++de), await Ee.delete(`/api/v1/inbox/${encodeURIComponent(a)}`), _) return;
          Xe(f) && (ee = Math.max(0, ee - 1)), U.delete(a), ie.delete(a), et() || (ee = 0), z.value = z.value.filter((D) => D !== a), V.value === a && (Ae(), X.value ? Xt() : V.value = ""), await ge();
        } catch (u) {
          h.value = We(u, "Could not delete this item.");
        } finally {
          G.value = !1;
        }
      }
    }
    function Bi(a) {
      if (!a || re === a) return !1;
      if (j && j(), j = null, re = "", j = mu(a, (u) => {
        ki(u.meta), ge();
      }, Nn), !j) throw new Error("Could not subscribe to the inbox.");
      return re = a, !0;
    }
    return Yi(async () => {
      await Promise.all([$i(), ge()]);
    }), Kt(() => {
      _ = !0, ++J, Z && clearTimeout(Z), U.clear(), ie.clear(), pe.clear(), fe.clear(), j && j(), j = null, re = "";
    }), (a, u) => (l(), c("div", Ou, [
      we(y("header", Au, [
        y("div", Lu, [
          y("div", zu, [
            B(C(te), {
              icon: "tabler:inbox",
              "aria-hidden": "true"
            })
          ]),
          y("div", Bu, [
            u[15] || (u[15] = y("h1", { class: "kx-title" }, "Inbox", -1)),
            Pe.value && !O.value ? (l(), c("p", Tu, [
              le(L(Gt.value) + " " + L(k.value), 1),
              Re.value > 0 ? (l(), c(ne, { key: 0 }, [
                le(" · " + L(Re.value) + " unread", 1)
              ], 64)) : S("", !0),
              C(re) ? (l(), c(ne, { key: 1 }, [
                le(" · live")
              ], 64)) : S("", !0)
            ])) : S("", !0)
          ])
        ]),
        B(C(ti), {
          class: "kx-head-tabs",
          value: k.value,
          "data-kx-separator": "surface",
          "onUpdate:value": u[0] || (u[0] = (f) => Si(String(f)))
        }, {
          default: se(() => [
            B(C(ei), { pt: { tabList: { class: "kx-tabs-list", "aria-label": "Inbox folders" } } }, {
              default: se(() => [
                (l(), c(ne, null, Ie(t, (f) => B(C(Jn), {
                  class: "kx-tab",
                  key: f.key,
                  value: f.key,
                  "data-testid": `inbox-tab-${f.key}`
                }, {
                  default: se(() => [
                    B(C(te), {
                      icon: f.icon,
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    le(" " + L(f.label), 1)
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
        [Dt, !Ke.value]
      ]),
      we(y("section", Pu, [
        y("div", Fu, [
          B(C(te), {
            icon: "tabler:search",
            class: "kx-search-icon",
            "aria-hidden": "true"
          }),
          we(y("input", {
            "onUpdate:modelValue": u[1] || (u[1] = (f) => T.value = f),
            type: "search",
            class: "kx-search-input",
            "data-testid": "inbox-search",
            placeholder: "Search inbox…",
            "aria-label": "Search inbox"
          }, null, 512), [
            [no, T.value]
          ]),
          T.value ? (l(), c("button", {
            key: 0,
            type: "button",
            class: "kx-search-clear",
            "aria-label": "Clear search",
            onClick: u[2] || (u[2] = (f) => T.value = "")
          }, [
            B(C(te), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ])) : S("", !0)
        ]),
        u[19] || (u[19] = y("span", {
          class: "kx-filter-sep",
          "aria-hidden": "true"
        }, null, -1)),
        y("div", Mu, [
          y("button", {
            type: "button",
            class: Y(["kx-filter-pill", { active: I.value }]),
            "data-testid": "inbox-filter-unread",
            "aria-pressed": I.value,
            onClick: u[3] || (u[3] = (f) => I.value = !I.value)
          }, [
            B(C(te), {
              icon: I.value ? "tabler:mail-opened" : "tabler:mail",
              class: "kx-filter-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            u[16] || (u[16] = y("span", null, "Unread", -1)),
            Re.value > 0 ? (l(), c("span", Vu, L(Re.value), 1)) : S("", !0)
          ], 10, _u),
          at.value.length > 0 ? (l(), c("div", {
            key: 0,
            class: Y(["kx-select-wrap", { active: !!F.value }])
          }, [
            B(C(te), {
              icon: "tabler:category",
              class: "kx-select-ico",
              "aria-hidden": "true"
            }),
            we(y("select", {
              "onUpdate:modelValue": u[4] || (u[4] = (f) => F.value = f),
              class: "kx-filter-select",
              "data-testid": "inbox-filter-type",
              "aria-label": "Filter by type"
            }, [
              u[17] || (u[17] = y("option", { value: "" }, "All types", -1)),
              (l(!0), c(ne, null, Ie(at.value, (f) => (l(), c("option", {
                key: f.value,
                value: f.value
              }, L(f.name), 9, Du))), 128))
            ], 512), [
              [Bn, F.value]
            ]),
            B(C(te), {
              icon: "tabler:chevron-down",
              class: "kx-select-chev",
              "aria-hidden": "true"
            })
          ], 2)) : S("", !0),
          y("div", {
            class: Y(["kx-select-wrap", { active: !!K.value }])
          }, [
            B(C(te), {
              icon: "tabler:flag",
              class: "kx-select-ico",
              "aria-hidden": "true"
            }),
            we(y("select", {
              "onUpdate:modelValue": u[5] || (u[5] = (f) => K.value = f),
              class: "kx-filter-select",
              "data-testid": "inbox-filter-priority",
              "aria-label": "Filter by priority"
            }, [
              (l(), c(ne, null, Ie(n, (f) => y("option", {
                key: f.value,
                value: f.value
              }, L(f.label), 9, Eu)), 64))
            ], 512), [
              [Bn, K.value]
            ]),
            B(C(te), {
              icon: "tabler:chevron-down",
              class: "kx-select-chev",
              "aria-hidden": "true"
            })
          ], 2),
          p.value ? (l(), c("button", {
            key: 1,
            type: "button",
            class: "kx-filter-clear",
            "data-testid": "inbox-filter-clear",
            onClick: Ai
          }, [
            B(C(te), {
              icon: "tabler:x",
              "aria-hidden": "true"
            }),
            u[18] || (u[18] = y("span", null, "Reset", -1))
          ])) : S("", !0)
        ])
      ], 512), [
        [Dt, !Ke.value]
      ]),
      x.value ? (l(), R(C(Et), {
        key: 0,
        severity: "error",
        class: "kx-alert"
      }, {
        default: se(() => [
          le(L(x.value), 1)
        ]),
        _: 1
      })) : S("", !0),
      h.value ? (l(), R(C(Et), {
        key: 1,
        severity: "error",
        class: "kx-alert"
      }, {
        default: se(() => [
          le(L(h.value), 1)
        ]),
        _: 1
      })) : S("", !0),
      Ke.value ? (l(), c("div", ju, [
        B(vu, {
          variant: "ghost",
          small: "",
          icon: "tabler:arrow-left",
          "data-testid": "inbox-back",
          onClick: Xt
        }, {
          default: se(() => [...u[20] || (u[20] = [
            le("Inbox", -1)
          ])]),
          _: 1
        })
      ])) : S("", !0),
      y("main", Ru, [
        we(y("aside", {
          ref_key: "listPane",
          ref: Ue,
          class: "kx-list-pane"
        }, [
          y("div", {
            class: Y(["kx-list-head", { "is-bulk": z.value.length > 0 }]),
            role: z.value.length > 0 ? "region" : void 0,
            "aria-label": z.value.length > 0 ? "Bulk actions" : void 0,
            "data-testid": z.value.length > 0 ? "inbox-bulk-bar" : void 0
          }, [
            y("div", Ku, [
              y("label", Uu, [
                y("input", {
                  type: "checkbox",
                  class: "kx-check",
                  "data-testid": "inbox-select-all",
                  "aria-label": "Select all visible items",
                  checked: N.value,
                  disabled: !i.value.length,
                  onChange: Oi
                }, null, 40, Hu),
                z.value.length > 0 ? (l(), c("span", Wu, L(z.value.length) + " selected", 1)) : (l(), c("span", Gu, "Select all"))
              ]),
              z.value.length > 0 ? (l(), c("button", {
                key: 0,
                type: "button",
                class: "kx-bulk-clear",
                "data-testid": "inbox-bulk-clear",
                disabled: P.value || !!A.value,
                "aria-label": "Clear selection",
                onClick: u[6] || (u[6] = (f) => z.value = [])
              }, " Clear ", 8, qu)) : Pe.value ? (l(), c("span", Zu, L(i.value.length) + " " + L(i.value.length === 1 ? "item" : "items"), 1)) : S("", !0)
            ]),
            z.value.length > 0 ? (l(), c("div", Yu, [
              y("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-mark-read",
                disabled: P.value || !!A.value,
                title: "Mark read",
                onClick: u[7] || (u[7] = (f) => ut("mark_read"))
              }, [
                B(C(te), {
                  icon: "tabler:mail-opened",
                  "aria-hidden": "true"
                }),
                u[21] || (u[21] = y("span", null, "Read", -1))
              ], 8, Ju),
              y("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-mark-unread",
                disabled: P.value || !!A.value,
                title: "Mark unread",
                onClick: u[8] || (u[8] = (f) => ut("mark_unread"))
              }, [
                B(C(te), {
                  icon: "tabler:mail",
                  "aria-hidden": "true"
                }),
                u[22] || (u[22] = y("span", null, "Unread", -1))
              ], 8, Qu),
              y("button", {
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-archive",
                disabled: P.value || !!A.value,
                title: k.value === "archived" ? "Unarchive" : "Archive",
                onClick: u[9] || (u[9] = (f) => ut(k.value === "archived" ? "unarchive" : "archive"))
              }, [
                B(C(te), {
                  icon: k.value === "archived" ? "tabler:archive-off" : "tabler:archive",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                y("span", null, L(k.value === "archived" ? "Unarchive" : "Archive"), 1)
              ], 8, Xu),
              Fe.value ? (l(), c("button", {
                key: 0,
                type: "button",
                class: "kx-bulk-btn",
                "data-testid": "inbox-bulk-dismiss",
                disabled: P.value || !!A.value,
                title: "Dismiss",
                onClick: u[10] || (u[10] = (f) => ut("dismiss"))
              }, [
                B(C(te), {
                  icon: "tabler:check",
                  "aria-hidden": "true"
                }),
                u[23] || (u[23] = y("span", null, "Dismiss", -1))
              ], 8, ed)) : S("", !0),
              y("button", {
                type: "button",
                class: "kx-bulk-btn kx-bulk-danger",
                "data-testid": "inbox-bulk-delete",
                disabled: P.value || !!A.value,
                title: "Delete",
                onClick: u[11] || (u[11] = (f) => ut("delete"))
              }, [
                B(C(te), {
                  icon: "tabler:trash",
                  "aria-hidden": "true"
                }),
                u[24] || (u[24] = y("span", null, "Delete", -1))
              ], 8, td)
            ])) : S("", !0)
          ], 10, Nu),
          O.value ? (l(), R(C(Et), {
            key: 0,
            severity: "error"
          }, {
            default: se(() => [
              le(L(O.value) + " ", 1),
              B(C(ze), {
                type: "button",
                label: "Retry",
                size: "small",
                text: "",
                disabled: m.value,
                onClick: ge
              }, null, 8, ["disabled"])
            ]),
            _: 1
          })) : !Pe.value && m.value ? (l(), c("div", nd, "Loading...")) : Pe.value && !i.value.length ? (l(), c("div", id, [
            p.value ? (l(), c(ne, { key: 0 }, [
              le("No items match these filters.")
            ], 64)) : k.value === "pending" ? (l(), c(ne, { key: 1 }, [
              le("Inbox zero — nothing to review.")
            ], 64)) : k.value === "archived" ? (l(), c(ne, { key: 2 }, [
              le("No archived items.")
            ], 64)) : (l(), c(ne, { key: 3 }, [
              le("Nothing here.")
            ], 64))
          ])) : S("", !0),
          (l(!0), c(ne, null, Ie(Pe.value ? i.value : [], (f) => (l(), c("div", {
            key: f.id,
            class: Y(["kx-item", { active: V.value === f.id, unread: st(f), selected: v.value.has(f.id) }]),
            onClick: (D) => Jt(f.id)
          }, [
            y("input", {
              type: "checkbox",
              class: "kx-check",
              "data-testid": `inbox-select-${f.id}`,
              "aria-label": `Select ${f.title}`,
              checked: v.value.has(f.id),
              onClick: u[12] || (u[12] = on(() => {
              }, ["stop"])),
              onChange: (D) => Ci(f.id)
            }, null, 40, rd),
            y("button", {
              type: "button",
              class: "kx-item-btn",
              onClick: on((D) => Jt(f.id), ["stop"])
            }, [
              y("span", {
                class: Y(["kx-priority-dot", [yi(f.priority), { "kx-read-dot": !st(f) }]])
              }, null, 2),
              y("div", sd, [
                y("div", ld, [
                  y("span", {
                    class: Y(["kx-item-title", { pending: f.status === "pending", unread: st(f) }]),
                    title: f.title
                  }, L(f.title), 11, ud),
                  y("span", {
                    class: "kx-time",
                    title: wi(f.created_at)
                  }, L(xi(f.created_at)), 9, dd)
                ]),
                Qe.value.get(f.id) ? (l(), c("span", {
                  key: 0,
                  class: "kx-preview",
                  title: Qe.value.get(f.id)
                }, L(Qe.value.get(f.id)), 9, cd)) : S("", !0),
                f.status !== "pending" || me(f) ? (l(), c("div", pd, [
                  f.status !== "pending" ? (l(), R(C(it), {
                    key: 0,
                    severity: "secondary",
                    value: C(xn)(f),
                    class: "kx-status kx-tag-sm"
                  }, null, 8, ["value"])) : S("", !0),
                  me(f) ? (l(), R(C(it), {
                    key: 1,
                    severity: "secondary",
                    value: "Archived",
                    class: "kx-status kx-tag-sm"
                  })) : S("", !0)
                ])) : S("", !0)
              ])
            ], 8, ad)
          ], 10, od))), 128))
        ], 512), [
          [Dt, !Ke.value]
        ]),
        we(y("section", fd, [
          C(Ze) ? (l(), c("div", bd, L(C(Ze)), 1)) : Pe.value && i.value.length && !Q.value ? (l(), c("div", hd, " Select an item to view it. ")) : Pe.value && Q.value ? (l(), c("div", md, [
            B(cu, {
              item: Q.value,
              tag: Tt(Q.value),
              icon: He(Q.value.item_type)?.icon,
              "type-label": He(Q.value.item_type)?.name,
              actions: He(Q.value.item_type)?.actions,
              "action-owner": He(Q.value.item_type)?.action_owner,
              resolving: A.value === Q.value.id,
              "resolving-action": ue.value,
              "state-busy": G.value || P.value,
              position: Qt.value,
              count: i.value.length,
              onResolve: Li,
              onDelete: zi,
              onMarkRead: u[13] || (u[13] = ({ id: f, read: D }) => On(f, { read: D })),
              onArchive: u[14] || (u[14] = ({ id: f, archived: D }) => On(f, { archived: D })),
              onRefresh: ge,
              onStep: Ii
            }, null, 8, ["item", "tag", "icon", "type-label", "actions", "action-owner", "resolving", "resolving-action", "state-busy", "position", "count"])
          ])) : S("", !0)
        ], 512), [
          [Dt, !C(X) || Ke.value]
        ])
      ])
    ]));
  }
}), $d = {
  rootComponent: gd,
  plugins: [Ji]
};
export {
  $d as mountConfig
};
//# sourceMappingURL=lazy-mount-DihK6OBG.js.map
