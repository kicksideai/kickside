import { s as Mt, B as Ot, a as jo, b as Xt, c as on, f as dt, R as po, L as No, d as Ee, v as Yt, e as yi, U as ki, I as yo, g as wi, r as Ko, h as Si, i as qo, j as Wo, C as Ci, k as Ii, S as Go, _ as _i, x as Qt, m as $i, z as Zo, n as Tn, o as un, T as dn, F as xi, M as ko, p as Oi, q as Li, Y as zi, t as Ai, u as Ei, D as Mi, O as Ti, $ as Pi, J as Ri, w as Zt, y as Di, P as Vi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as G, createElementVNode as l, renderSlot as de, createTextVNode as O, toDisplayString as c, resolveComponent as Ae, resolveDirective as fo, withDirectives as Ke, createBlock as fe, resolveDynamicComponent as mn, withCtx as ee, createCommentVNode as m, normalizeClass as oe, computed as N, createVNode as b, Transition as Yo, Fragment as Y, renderList as le, normalizeProps as Bi, createSlots as Fi, withModifiers as Ln, defineComponent as Ut, ref as V, watch as Xe, nextTick as bn, onBeforeUnmount as mo, normalizeStyle as Ft, onUnmounted as bo, onMounted as Hn, unref as n, useId as Ui, vModelText as zn, vShow as cn, vModelCheckbox as Hi, isRef as Et, withKeys as ji } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Ni, m as hn, r as ct, a as Pn, b as tn, c as Rn, K as pt, e as Me, d as Xn, f as Ki, p as Dn, g as en, i as Vn, h as wo, j as So, k as qi, l as Bn, n as Wi, o as Gi, q as Zi, t as Yi, u as Xi, v as Xo, w as nn, x as vn, y as ho, z as Ji, A as On, B as me, C as Qi, D as es, E as ts, F as ns, G as os, H as fn, I as gn, J as Fn, L as Jt } from "./requiredSetup-QpdBD0J6.js";
import { api as jn, loadByTagName as Jo, host as Qo, on as is } from "@wippy-fe/proxy";
var Nn = {
  name: "SpinnerIcon",
  extends: Mt
};
function ss(e) {
  return us(e) || rs(e) || ls(e) || as();
}
function as() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ls(e, t) {
  if (e) {
    if (typeof e == "string") return Jn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Jn(e, t) : void 0;
  }
}
function rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function us(e) {
  if (Array.isArray(e)) return Jn(e);
}
function Jn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ds(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ss(t[0] || (t[0] = [l("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Nn.render = ds;
var cs = `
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
`, ps = {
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
}, fs = Ot.extend({
  name: "badge",
  style: cs,
  classes: ps
}), ms = {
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
  style: fs,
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
function Co(e, t, o) {
  return (t = bs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function bs(e) {
  var t = hs(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function hs(e, t) {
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
  extends: ms,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(Co(Co({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, vs = ["data-p"];
function gs(e, t, o, s, i, r) {
  return a(), u("span", G({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [de(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, vs);
}
ei.render = gs;
var ys = `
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
  return (t = ks(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ks(e) {
  var t = ws(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function ws(e, t) {
  if (kn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ss = {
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
}, Cs = Ot.extend({
  name: "button",
  style: ys,
  classes: Ss
}), Is = {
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
  style: Cs,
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
  return (t = _s(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function _s(e) {
  var t = $s(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function $s(e, t) {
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
  extends: Is,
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
}, xs = ["data-p"], Os = ["data-p"];
function Ls(e, t, o, s, i, r) {
  var f = Ae("SpinnerIcon"), h = Ae("Badge"), v = fo("ripple");
  return e.asChild ? de(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : Ke((a(), fe(mn(e.as), G({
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
          }, e.ptm("loadingIcon")), null, 16)) : (a(), fe(f, G({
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
          }, e.ptm("icon")), null, 16, xs)) : m("", !0)];
        }), e.label ? (a(), u("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": r.dataLabelP
        }), c(e.label), 17, Os)) : m("", !0), e.badge ? (a(), fe(h, {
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
  }, 16, ["class", "data-p"])), [[v]]);
}
ue.render = Ls;
var vo = {
  name: "TimesIcon",
  extends: Mt
};
function zs(e) {
  return Ts(e) || Ms(e) || Es(e) || As();
}
function As() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Es(e, t) {
  if (e) {
    if (typeof e == "string") return Qn(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Qn(e, t) : void 0;
  }
}
function Ms(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ts(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ps(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), zs(t[0] || (t[0] = [l("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
vo.render = Ps;
var ti = {
  name: "WindowMaximizeIcon",
  extends: Mt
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
    if (typeof e == "string") return eo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? eo(e, t) : void 0;
  }
}
function Bs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Fs(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Us(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Rs(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ti.render = Us;
var ni = {
  name: "WindowMinimizeIcon",
  extends: Mt
};
function Hs(e) {
  return qs(e) || Ks(e) || Ns(e) || js();
}
function js() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ns(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function Ks(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qs(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ws(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Hs(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ni.render = Ws;
var Gs = Ot.extend({
  name: "focustrap-directive"
}), Zs = yi.extend({
  style: Gs
});
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function Io(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function _o(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Io(Object(o), !0).forEach(function(s) {
      Ys(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Io(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ys(e, t, o) {
  return (t = Xs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Xs(e) {
  var t = Js(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Js(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Qs = Zs.extend("focustrap", {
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
            Ee(k(v.nextSibling));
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
        value: _o(_o({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, r = i === void 0 ? "" : i, f = s.firstFocusableSelector, h = f === void 0 ? "" : f, v = s.autoFocus, k = v === void 0 ? !1 : v, C = Yt(t, "[autofocus]".concat(this.getComputedSelector(r)));
      k && !C && (C = Yt(t, this.getComputedSelector(h))), Ee(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Yt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ee(r);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, r = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? No(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ee(r);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, r = i.tabIndex, f = r === void 0 ? 0 : r, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, x = function(j) {
        return ki("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: j?.bind(s)
        });
      }, S = x(this.onFirstHiddenElementFocus), A = x(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = A, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), A.$_pfocustrap_firsthiddenfocusableelement = S, A.$_pfocustrap_focusableselector = C, A.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(A);
    }
  }
});
function $o() {
  Si({
    variableName: Ko("scrollbar.width").name
  });
}
function xo() {
  wi({
    variableName: Ko("scrollbar.width").name
  });
}
var ea = `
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
`, ta = {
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
}, na = {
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
}, oa = Ot.extend({
  name: "dialog",
  style: ea,
  classes: na,
  inlineStyles: ta
}), ia = {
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
  style: oa,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, oi = {
  name: "Dialog",
  extends: ia,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: N(function() {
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
      this.$emit("hide"), Ee(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Ee(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? $o() : xo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && $o();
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
          var s = Wo(t.container), i = Ci(t.container), r = o.pageX - t.lastPageX, f = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + r, k = h.top + f, C = Ii(), x = getComputedStyle(t.container), S = parseFloat(x.marginLeft), A = parseFloat(x.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < C.width && (t.lastPageX = o.pageX, t.container.style.left = v - S + "px"), k >= t.minY && k + i < C.height && (t.lastPageY = o.pageY, t.container.style.top = k - A + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - S + "px", t.lastPageY = o.pageY, t.container.style.top = k - A + "px");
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
    focustrap: Qs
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
function Oo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Lo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Oo(Object(o), !0).forEach(function(s) {
      sa(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Oo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function sa(e, t, o) {
  return (t = aa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function aa(e) {
  var t = la(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function la(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ra = ["data-p"], ua = ["aria-labelledby", "aria-modal", "data-p"], da = ["id"], ca = ["data-p"];
function pa(e, t, o, s, i, r) {
  var f = Ae("Button"), h = Ae("Portal"), v = fo("focustrap");
  return a(), fe(h, {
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
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", G({
              key: 0,
              id: r.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, da)) : m("", !0)];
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
                  return [(a(), fe(mn(r.maximizeIconComponent), G({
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
                  return [(a(), fe(mn(e.closeIcon ? "span" : "TimesIcon"), G({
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
          }, Lo(Lo({}, e.contentProps), e.ptm("content"))), [de(e.$slots, "default")], 16, ca), e.footer || e.$slots.footer ? (a(), u("div", G({
            key: 1,
            ref: r.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [de(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, ua)), [[v, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ra)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
oi.render = pa;
var ii = {
  name: "BlankIcon",
  extends: Mt
};
function fa(e) {
  return va(e) || ha(e) || ba(e) || ma();
}
function ma() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ba(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function ha(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function va(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ga(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fa(t[0] || (t[0] = [l("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ii.render = ga;
var si = {
  name: "CheckIcon",
  extends: Mt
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
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ca(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ia(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ya(t[0] || (t[0] = [l("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ia;
var ai = {
  name: "ChevronDownIcon",
  extends: Mt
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
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
  }
}
function Oa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function La(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function za(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), _a(t[0] || (t[0] = [l("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ai.render = za;
var li = {
  name: "SearchIcon",
  extends: Mt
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
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function Ta(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Pa(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ra(e, t, o, s, i, r) {
  return a(), u("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Aa(t[0] || (t[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
li.render = Ra;
var Da = `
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
`, Va = {
  root: "p-iconfield"
}, Ba = Ot.extend({
  name: "iconfield",
  style: Da,
  classes: Va
}), Fa = {
  name: "BaseIconField",
  extends: on,
  style: Ba,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ri = {
  name: "IconField",
  extends: Fa,
  inheritAttrs: !1
};
function Ua(e, t, o, s, i, r) {
  return a(), u("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [de(e.$slots, "default")], 16);
}
ri.render = Ua;
var Ha = {
  root: "p-inputicon"
}, ja = Ot.extend({
  name: "inputicon",
  classes: Ha
}), Na = {
  name: "BaseInputIcon",
  extends: on,
  style: ja,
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
  extends: Na,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ka(e, t, o, s, i, r) {
  return a(), u("span", G({
    class: r.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [de(e.$slots, "default")], 16);
}
ui.render = Ka;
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
}, qa = `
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
`, Wa = {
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
}, Ga = Ot.extend({
  name: "inputtext",
  style: qa,
  classes: Wa
}), Za = {
  name: "BaseInputText",
  extends: di,
  style: Ga,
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
function Ya(e, t, o) {
  return (t = Xa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Xa(e) {
  var t = Ja(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Ja(e, t) {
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
  extends: Za,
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
      return dt(Ya({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Qa = ["value", "name", "disabled", "aria-invalid", "data-p"];
function el(e, t, o, s, i, r) {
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
  }, r.attrs), null, 16, Qa);
}
ci.render = el;
var tl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, nl = `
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
`, zo = Ot.extend({
  name: "virtualscroller",
  css: nl,
  style: tl
}), ol = {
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
function _n(e) {
  "@babel/helpers - typeof";
  return _n = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, _n(e);
}
function Ao(e, t) {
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
    t % 2 ? Ao(Object(o), !0).forEach(function(s) {
      pi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ao(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function pi(e, t, o) {
  return (t = il(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function il(e) {
  var t = sl(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function sl(e, t) {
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
  extends: ol,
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
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, x = v.scrollLeft, S = x === void 0 ? 0 : x, A = this.calculateNumItems(), M = A.numToleratedItems, j = this.getContentPosition(), H = this.itemSize, K = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 ? arguments[1] : void 0;
          return g <= $ ? 0 : g;
        }, L = function(g, $, be) {
          return g * $ + be;
        }, R = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: $,
            behavior: s
          });
        }, z = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, q = !1;
        i ? (z = {
          rows: K(t[0], M[0]),
          cols: K(t[1], M[1])
        }, R(L(z.cols, H[1], j.left), L(z.rows, H[0], j.top)), q = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = z.rows !== h.rows || z.cols !== h.cols) : (z = K(t, M), r ? R(L(z, H, j.left), C) : R(S, L(z, H, j.top)), q = this.lastScrollPos !== (r ? S : C), d = z !== h), this.isRangeChanged = d, q && (this.first = z);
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
            var K = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: K,
              top: L,
              behavior: i
            });
          }, S = o === "to-start", A = o === "to-end";
          if (S) {
            if (r)
              C.first.rows - k.rows > t[0] ? x(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && x((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var M = (C.first - 1) * this.itemSize;
              f ? x(M, 0) : x(0, M);
            }
          } else if (A) {
            if (r)
              C.last.rows - k.rows <= t[0] + 1 ? x(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - k.cols <= t[1] + 1 && x((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - k <= t + 1) {
              var j = (C.first + 1) * this.itemSize;
              f ? x(j, 0) : x(0, j);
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), r = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, A) {
        return Math.ceil(S / (A || S));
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
        var A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + x + (C < S ? 2 : 3) * S, A);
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
      var o = this, s = t.target, i = this.isBoth(), r = this.isHorizontal(), f = this.getContentPosition(), h = function(U, se) {
        return U ? U > se ? U - se : U : 0;
      }, v = function(U, se) {
        return Math.floor(U / (se || U));
      }, k = function(U, se, Z, F, ae, T) {
        return U <= ae ? ae : T ? Z - F - ae : se + ae - 1;
      }, C = function(U, se, Z, F, ae, T, B, X) {
        if (U <= T) return 0;
        var te = Math.max(0, B ? U < se ? Z : U - T : U > se ? Z : U - 2 * T), J = o.getLast(te, X);
        return te > J ? J - ae : te;
      }, x = function(U, se, Z, F, ae, T) {
        var B = se + F + 2 * ae;
        return U >= ae && (B += ae + 1), o.getLast(B, T);
      }, S = h(s.scrollTop, f.top), A = h(s.scrollLeft, f.left), M = i ? {
        rows: 0,
        cols: 0
      } : 0, j = this.last, H = !1, K = this.lastScrollPos;
      if (i) {
        var L = this.lastScrollPos.top <= S, R = this.lastScrollPos.left <= A;
        if (!this.appendOnly || this.appendOnly && (L || R)) {
          var z = {
            rows: v(S, this.itemSize[0]),
            cols: v(A, this.itemSize[1])
          }, d = {
            rows: k(z.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], L),
            cols: k(z.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          M = {
            rows: C(z.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], L),
            cols: C(z.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, j = {
            rows: x(z.rows, M.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: x(z.cols, M.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, H = M.rows !== this.first.rows || j.rows !== this.last.rows || M.cols !== this.first.cols || j.cols !== this.last.cols || this.isRangeChanged, K = {
            top: S,
            left: A
          };
        }
      } else {
        var q = r ? A : S, p = this.lastScrollPos <= q;
        if (!this.appendOnly || this.appendOnly && p) {
          var g = v(q, this.itemSize), $ = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          M = C(g, $, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), j = x(g, M, this.last, this.numItemsInViewport, this.d_numToleratedItems), H = M !== this.first || j !== this.last || this.isRangeChanged, K = q;
        }
      }
      return {
        first: M,
        last: j,
        isRangeChanged: H,
        scrollPos: K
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
}, al = ["tabindex"];
function ll(e, t, o, s, i, r) {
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
  })], 16)) : m("", !0)], 16, al));
}
fi.render = ll;
var rl = `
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
`, ul = {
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
}, dl = Ot.extend({
  name: "select",
  style: rl,
  classes: ul
}), cl = {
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
  style: dl,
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
function pl(e) {
  return hl(e) || bl(e) || ml(e) || fl();
}
function fl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ml(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ao(e, t) : void 0;
  }
}
function bl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hl(e) {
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
function Mo(e) {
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
  return (t = vl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function vl(e) {
  var t = gl(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function gl(e, t) {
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
  extends: cl,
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
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ee(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Ee(o.$refs.focusInput);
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
            o.$refs.filterInput && Ee(o.$refs.filterInput.$el);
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
      Ee(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? No(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(o);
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Ee(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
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
        o.autoFilterFocus && o.filter && Ee(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Ee(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Qt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Ei(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Wo(this.$el) + "px", Mi(this.overlay, this.$el));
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
          Ee(t.$refs.focusInput);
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
            v.length > 0 && r.push(Mo(Mo({}, f), {}, Bt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", pl(v))));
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
}, yl = ["id", "data-p"], kl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], wl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Sl = ["data-p"], Cl = ["id"], Il = ["id"], _l = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function $l(e, t, o, s, i, r) {
  var f = Ae("SpinnerIcon"), h = Ae("InputText"), v = Ae("SearchIcon"), k = Ae("InputIcon"), C = Ae("IconField"), x = Ae("CheckIcon"), S = Ae("BlankIcon"), A = Ae("VirtualScroller"), M = Ae("Portal"), j = fo("ripple");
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
  }, e.ptm("label")), null, 16, kl)) : (a(), u("span", G({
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
    return [O(c(r.label === "p-emptylabel" ? " " : (H = r.label) !== null && H !== void 0 ? H : "empty"), 1)];
  })], 16, wl)), r.isClearIconVisible ? de(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: r.onClearClick
  }, function() {
    return [(a(), fe(mn(e.clearIcon ? "i" : "TimesIcon"), G({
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
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), fe(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : de(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), fe(mn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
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
                class: oe(e.cx("pcFilter")),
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
                    }, e.ptm("filterIcon")), null, 16)) : (a(), fe(v, Bi(G({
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
          }, e.ptm("listContainer")), [b(A, G({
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
              var K = H.styleClass, L = H.contentRef, R = H.items, z = H.getItemOptions, d = H.contentStyle, q = H.itemSize;
              return [l("ul", G({
                ref: function(g) {
                  return r.listRef(g, L);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), K],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Y, null, le(R, function(p, g) {
                return a(), u(Y, {
                  key: r.getOptionRenderKey(p, r.getOptionIndex(g, z))
                }, [r.isOptionGroup(p) ? (a(), u("li", G({
                  key: 0,
                  id: e.$id + "_" + r.getOptionIndex(g, z),
                  style: {
                    height: q ? q + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [de(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: r.getOptionIndex(g, z)
                }, function() {
                  return [l("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(r.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Il)) : Ke((a(), u("li", G({
                  key: 1,
                  id: e.$id + "_" + r.getOptionIndex(g, z),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: r.getOptionIndex(g, z)
                  }),
                  style: {
                    height: q ? q + "px" : void 0
                  },
                  role: "option",
                  "aria-label": r.getOptionLabel(p),
                  "aria-selected": r.isSelected(p),
                  "aria-disabled": r.isOptionDisabled(p),
                  "aria-setsize": r.ariaSetSize,
                  "aria-posinset": r.getAriaPosInset(r.getOptionIndex(g, z)),
                  onMousedown: function(be) {
                    return r.onOptionSelect(be, p);
                  },
                  onMousemove: function(be) {
                    return r.onOptionMouseMove(be, r.getOptionIndex(g, z));
                  },
                  onClick: t[8] || (t[8] = Ln(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && r.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === r.getOptionIndex(g, z),
                  "data-p-disabled": r.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, r.getPTItemOptions(p, z, g, "option")), [e.checkmark ? (a(), u(Y, {
                  key: 0
                }, [r.isSelected(p) ? (a(), fe(x, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), fe(S, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), de(e.$slots, "option", {
                  option: p,
                  selected: r.isSelected(p),
                  index: r.getOptionIndex(g, z)
                }, function() {
                  return [l("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(r.getOptionLabel(p)), 17)];
                })], 16, _l)), [[j]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), u("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "emptyfilter", {}, function() {
                return [O(c(r.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "empty", {}, function() {
                return [O(c(r.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Cl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(H) {
              var K = H.options;
              return [de(e.$slots, "loader", {
                options: K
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
          }), null, 16)], 16, Sl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, yl);
}
An.render = $l;
const xl = 2e3;
function To(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), r = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), r), h = e.align === "right" ? e.anchor.right - f : e.anchor.left, v = Math.max(t, Math.min(h, s - t - f)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), x = k < e.requestedMaxHeight && C > k ? "above" : "below", S = x === "above" ? C : k, A = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), M = Math.min(Math.max(0, e.panelHeight ?? A), A), j = x === "above" ? e.anchor.top - o - M : e.anchor.bottom + o, H = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - H.left),
    width: Math.round(f),
    maxHeight: A,
    side: x,
    top: Math.round(j - H.top)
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
    zIndex: { default: xl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = V(null), r = V({ position: "fixed", visibility: "hidden" });
    function f() {
      const j = o.anchor, H = i.value;
      if (!j || !H) return;
      const K = j.getBoundingClientRect(), L = o.width === "anchor" ? Math.max(o.minWidth, K.width) : Math.max(o.minWidth, o.width), R = {
        anchor: K,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: L,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, z = To(R);
      Object.assign(H.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${z.width}px`,
        maxHeight: `${z.maxHeight}px`,
        visibility: "hidden"
      });
      const d = H.getBoundingClientRect(), q = To({
        ...R,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${q.left}px`,
        top: `${q.top}px`,
        width: `${q.width}px`,
        maxHeight: `${q.maxHeight}px`,
        "--anchored-panel-available-height": `${q.maxHeight}px`,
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
    Xe(() => o.open, async (j) => {
      x(), j && (r.value = { position: "fixed", visibility: "hidden" }, await bn(), f(), C());
    }, { immediate: !0 });
    function S(j) {
      if (!o.open) return;
      const H = j.composedPath();
      i.value && H.includes(i.value) || o.anchor && H.includes(o.anchor) || s("update:open", !1);
    }
    function A(j) {
      !o.open || j.key !== "Escape" || (j.preventDefault(), j.stopImmediatePropagation(), s("update:open", !1));
    }
    function M() {
      o.open && f();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", A, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), mo(() => {
      x(), document.removeEventListener("click", S), document.removeEventListener("keydown", A, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (j, H) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ft(r.value)
    }, [
      de(j.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function Ol(e) {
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
  const o = Ol(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, r = t?.maxUnit ?? "day", f = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, x = 365 * k, S = s - o;
  if (f && S < 0) {
    const j = -S;
    return j < h ? "in <1m" : j < v ? `in ${Math.floor(j / h)}m` : j < k ? `in ${Math.floor(j / v)}h` : `in ${Math.floor(j / k)}d`;
  }
  const A = Math.max(0, S);
  if (A < h) return "just now";
  const M = i ? " ago" : "";
  return A < v ? `${Math.floor(A / h)}m${M}` : A < k ? `${Math.floor(A / v)}h${M}` : r === "year" ? A < C ? `${Math.floor(A / k)}d${M}` : A < x ? `${Math.floor(A / C)}mo${M}` : `${Math.floor(A / x)}y${M}` : `${Math.floor(A / k)}d${M}`;
}
const lo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ll(e) {
  const t = e.meta?.type || "";
  return t && lo[t] ? t : e.kind;
}
function zl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Al(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function El(e, t) {
  return String(e.meta?.icon || t);
}
function ft(e, t) {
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
function Po(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((r) => r.status === "applied").length, s = t.filter((r) => r.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Tl({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: r, installedCanUninstall: f, installedIsPrivate: h }) {
  const v = V(null), k = V(null), C = V(""), x = V([]), S = V(!1), A = V("readme"), M = V([]), j = N(() => x.value.filter((Z) => Z.kind === "env.variable")), H = N(() => x.value.filter((Z) => Z.kind === "ns.requirement")), K = N(() => {
    const Z = {};
    for (const F of x.value) {
      if (F.kind === "env.variable" || F.kind === "ns.requirement") continue;
      const ae = Ll(F);
      (Z[ae] ||= []).push(F);
    }
    return Object.entries(Z).map(([F, ae]) => ({
      key: F,
      label: lo[F]?.label || F,
      icon: lo[F]?.icon || "tabler:point",
      items: ae
    })).sort((F, ae) => ae.items.length - F.items.length);
  }), L = N(() => M.value.find((Z) => Z.version === v.value?.version) || M.value[0]), R = N(() => v.value ? s(v.value.component) : void 0), z = N(() => !!(R.value && i(R.value))), d = N(() => R.value && !i(R.value) ? r(R.value) : ""), q = N(() => !!(R.value && f(R.value))), p = N(() => hn(k.value) || !!(R.value && h(R.value)));
  async function g(Z) {
    try {
      const F = t.value.find((B) => B.component === Z);
      return F?.entries ? F.entries : ((await e.listDependencies({ component: Z, includeMigrations: !1 })).dependencies || []).find((B) => B.component === Z)?.entries || [];
    } catch (F) {
      return ft("modules:entries", F), [];
    }
  }
  async function $(Z, F) {
    if (F && F.full_name) return F;
    const ae = o.value.find((T) => Rn(T, Z));
    if (ae) return ae;
    try {
      const T = Z.split("/").pop() || Z, X = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((te) => Rn(te, Z));
      if (X) return X;
    } catch {
    }
    return { full_name: Z, component: Z, latest_version: "", type: "library" };
  }
  async function be(Z) {
    const F = "component" in Z && typeof Z.component == "string" && !("full_name" in Z) ? Z.component : Pn(Z), ae = s(F), T = "full_name" in Z ? Z : void 0;
    v.value = {
      component: F,
      label: T ? tn(T) : F,
      description: T?.description || "",
      version: ae ? ct(ae) : String(T?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = T || null, C.value = "", x.value = [], M.value = [], A.value = "readme", S.value = !0;
    try {
      const [B, X, te, J] = await Promise.all([
        $(F, T),
        e.getReadme(F).then((ie) => ie.content || "").catch(() => ""),
        ae ? g(F) : Promise.resolve([]),
        e.listVersions(F).then((ie) => ie.items || []).catch(() => [])
      ]);
      k.value = B, C.value = X, x.value = te, M.value = J, v.value && (v.value = {
        ...v.value,
        label: tn(B),
        description: B.description || v.value.description,
        version: ae ? ct(ae) : String(B.latest_version || v.value.version)
      }), X || (A.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function U() {
    v.value = null;
  }
  async function se() {
    if (!v.value) return;
    const Z = v.value.component, F = s(Z);
    v.value = {
      ...v.value,
      installed: !!F,
      installedId: F?.id,
      version: F ? ct(F) : v.value.version
    }, x.value = F ? await g(Z) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: x,
    detailLoading: S,
    detailTab: A,
    detailVersions: M,
    envVars: j,
    requirements: H,
    detailGroups: K,
    versionMeta: L,
    selectedInstalledDep: R,
    selectedCanUpdate: z,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: q,
    selectedIsPrivate: p,
    loadEntriesFor: g,
    findModule: $,
    openDetail: be,
    closeDetail: U,
    refreshSelectedDetail: se
  };
}
const Pl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Rl(e, t) {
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
  const f = N(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = N(() => Math.floor(o.value / 1e3));
  return { phase: f, elapsedSec: h };
}
function Ro(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Dl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: r, refreshAll: f, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = V(!1), x = V(null), S = V("block"), A = V(!1), M = V(!1), j = V(null), H = V(null), K = V([]), L = V(null), R = V(null), z = V([]), { phase: d, elapsedSec: q } = Rl(A, Pl), p = N(() => {
    const Z = o.value;
    return !t.value?.installed || !Z || s(Z) ? "" : i(Z);
  }), g = N(() => x.value ? A.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : H.value ? Ro(H.value) : R.value && !j.value ? R.value : j.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), $ = N(() => x.value ? A.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : H.value ? Ro(H.value) : "" : "No module selected.");
  async function be(Z) {
    r(Z) && (x.value = Z, S.value = "block", L.value = null, R.value = null, z.value = [], j.value = null, H.value = null, K.value = [], C.value = !0, U());
  }
  async function U() {
    const Z = x.value;
    if (Z) {
      M.value = !0, L.value = null, R.value = null, z.value = [], j.value = null, H.value = null, K.value = [];
      try {
        const F = await e.uninstall({ id: Z.id, component: Z.component, dry_run: !0, migration_policy: S.value });
        j.value = F.preview || F.payload?.preview || null, H.value = F.applicable === !1 ? F.blocked ?? null : null, !j.value && !H.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (F) {
        if (F instanceof pt && F.code === "NOT_FOUND") {
          C.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        ft("modules:uninstall-preview", F), F instanceof pt && (L.value = F.code), R.value = Me(F, "uninstall preview failed");
      } finally {
        M.value = !1;
      }
    }
  }
  async function se() {
    const Z = x.value;
    if (!(!Z || $.value)) {
      A.value = !0, L.value = null, R.value = null, K.value = [];
      try {
        const F = await e.uninstall({ id: Z.id, component: Z.component, migration_policy: S.value });
        K.value = Xn(F), v("ok", `Module uninstalled: ${Z.id}`), k(), await f(), await h();
      } catch (F) {
        if (ft("modules:uninstall", F), F instanceof pt && (L.value = F.code, z.value = Ki(F.details), K.value = Xn(F.details), F.code === "NOT_FOUND")) {
          C.value = !1, x.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        R.value = Me(F, "uninstall failed");
      } finally {
        A.value = !1;
      }
    }
  }
  return Xe(S, () => {
    C.value && x.value && !A.value && U();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: x,
    uninstallPolicy: S,
    uninstallRunning: A,
    uninstallPreviewLoading: M,
    uninstallPreview: j,
    uninstallExecution: K,
    uninstallCode: L,
    uninstallError: R,
    uninstallRequiredBy: z,
    uninstallPhase: d,
    uninstallElapsedSec: q,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: g,
    uninstallActionBlockedReason: $,
    openUninstallDialog: be,
    previewUninstall: U,
    runUninstall: se
  };
}
const uo = "kickside/kickside", st = "keeper/keeper", go = "0.5.116", Vl = `>=${go}`, bi = { includeEntries: !1, includeMigrations: !1 };
function hi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function En(e) {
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
  if (En(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === st && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${go} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Do(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Bl(e, t) {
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
async function Fl(e, t, o) {
  const s = t.root, i = En(o) ? `>=${hi(o)}` : Vl, r = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: st, version: i, parameters: Dn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = r.plans?.[0], h = f && en(f);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = r.install_payload?.dependencies, k = v?.[0], C = f?.graph?.find((S) => S.module === st)?.version, x = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!r.applicable || r.plans?.length !== 1 || v?.length !== 1 || k?.component !== st || k.id !== s.id || k.version !== i || !Bl(s.parameters, k.parameters) || !En(C) || f?.graph?.some((S) => S.module !== st && x.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${gi}`);
  await Vn(e, r);
  for (let S = 0; S < 12; S++) {
    try {
      const A = await e.listDependencies(bi), M = vi(A), j = await e.securityProjectionStatus();
      if (M?.version && En(M.version) && j.current) return M.version;
    } catch {
    }
    S < 11 && await new Promise((A) => setTimeout(A, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Ul({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: r, notifyModulesChanged: f, refreshAll: h, refreshSelectedDetail: v }) {
  const k = V({}), C = V(!1), x = V(!1), S = V(null);
  let A = !1;
  const M = N(() => t.value.filter((T) => {
    const B = z(T);
    return s(T) && i(T) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && L(B.latestVersion, ct(T));
  }));
  function j(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function H(T, B) {
    const X = j(T), te = j(B), J = Math.max(X.length, te.length);
    for (let ie = 0; ie < J; ie++) {
      const he = X[ie] || 0, ve = te[ie] || 0;
      if (he !== ve) return he > ve ? 1 : -1;
    }
    return String(T || "").localeCompare(String(B || ""));
  }
  function K(T = []) {
    const B = T.find((X) => X.is_latest) || T[0];
    return String(B?.version || "");
  }
  function L(T, B) {
    return !!(T && B && T !== B && H(T, B) > 0);
  }
  function R(T) {
    const B = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function z(T) {
    return T?.component && k.value[T.component] || null;
  }
  function d(T, B) {
    const X = k.value[T];
    k.value = {
      ...k.value,
      [T]: {
        component: T,
        currentVersion: B.currentVersion ?? X?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? X?.latestVersion ?? "",
        status: B.status ?? X?.status ?? "current",
        message: B.message
      }
    };
  }
  function q(T) {
    const B = z(T);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(T) {
    const B = z(T)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(T) {
    const B = z(T)?.status;
    return B === "planning" || B === "updating";
  }
  async function $() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const T = {};
    let B = 0, X = 0;
    try {
      for (const te of t.value) {
        if (!s(te) || !i(te)) continue;
        const J = ct(te);
        try {
          const ie = await e.listVersions(te.component), he = K(ie.items), ve = L(he, J) ? "available" : "current";
          ve === "available" && B++, T[te.component] = { component: te.component, currentVersion: J, latestVersion: he, status: ve }, k.value = { ...T };
        } catch (ie) {
          X++, T[te.component] = {
            component: te.component,
            currentVersion: J,
            latestVersion: "",
            status: "failed",
            message: Me(ie, "version scan failed")
          }, k.value = { ...T };
        }
      }
      r("ok", `Found ${B} update${B === 1 ? "" : "s"}${X ? `, ${X} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function be(T, B) {
    const X = T.component;
    d(X, { status: "planning", message: void 0 });
    try {
      const te = await e.planInstall({ id: T.dependencyId, component: X, version: B, migration_policy: "up" }), J = en(te);
      return J ? (d(X, { status: "blocked", message: J }), null) : te;
    } catch (te) {
      const J = Me(te, "update plan failed");
      return d(X, { status: "failed", message: J }), null;
    }
  }
  async function U(T) {
    const B = k.value[st]?.latestVersion;
    d(st, { currentVersion: T.active, status: "planning" });
    try {
      const X = await Fl(e, T, B);
      d(st, { status: "updated", currentVersion: X, latestVersion: X });
    } catch (X) {
      throw d(st, { status: "failed", message: Me(X, "Keeper update failed") }), X;
    }
  }
  async function se(T) {
    if (!e || !T.component || x.value || A) return !1;
    A = !0;
    let B = !1;
    try {
      let X = z(T);
      if (!X) {
        const he = ct(T), ve = await e.listVersions(T.component), Pe = K(ve.items);
        X = {
          component: T.component,
          currentVersion: he,
          latestVersion: Pe,
          status: L(Pe, he) ? "available" : "current"
        }, d(T.component, X);
      }
      if (!X.latestVersion || !L(X.latestVersion, ct(T))) return !0;
      const te = R(X.latestVersion), J = T.component === uo ? await co(e) : null;
      let ie = await be(T, te);
      if (!ie) return !1;
      if (J && (await U(J), B = !0, ie = await be(T, te), !ie)) {
        const he = z(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Vn(e, ie), d(T.component, {
        status: "updated",
        currentVersion: X.latestVersion,
        latestVersion: X.latestVersion
      }), B || f(), !0;
    } catch (X) {
      const te = Me(X, "update failed");
      return d(T.component, { status: "failed", message: B ? `Keeper was updated. ${te}` : te }), !1;
    } finally {
      try {
        B && (f(), await Z());
      } finally {
        A = !1;
      }
    }
  }
  async function Z() {
    try {
      await h(), await v();
    } catch (T) {
      r("error", `Module status could not be refreshed: ${Me(T, "refresh failed")}`);
    }
  }
  async function F(T, B) {
    for (const J of T) d(J.component, { status: "planning" });
    const X = await e.planBatchInstall({
      dependencies: T.map((J) => ({
        id: J.dependencyId,
        component: J.component,
        version: R(z(J).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), te = /* @__PURE__ */ new Map();
    for (const J of X.plans) {
      const ie = en(J);
      ie && te.set(J.dependency?.component || "Unknown module", ie);
    }
    if (!X.applicable || te.size) {
      for (const ie of T) d(ie.component, {
        status: te.has(ie.component) ? "blocked" : "skipped",
        message: te.get(ie.component) || "Batch not applied because its plan is blocked"
      });
      const J = te.size ? [...te].map(([ie, he]) => `${ie}: ${he}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: B ? `Keeper was updated. ${J}` : J,
        code: "PLAN_NOT_APPLICABLE"
      }, r("error", S.value.message), null;
    }
    if (!X.install_payload?.dependencies?.length)
      throw new pt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return X;
  }
  async function ae() {
    if (x.value || A || M.value.length === 0) return;
    x.value = !0, S.value = null;
    let T = [...M.value], B = !1, X = !1, te = "plan";
    try {
      const J = T.some((ve) => ve.component === uo) ? await co(e) : null;
      let ie = await F(T, !1);
      if (!ie || J && (te = "install", await U(J), B = !0, T = T.filter((ve) => ve.component !== st), te = "plan", ie = await F(T, !0), !ie))
        return;
      const he = T.length + (B ? 1 : 0);
      for (const ve of T) d(ve.component, { status: "updating" });
      te = "install", await Vn(e, ie), X = !0;
      for (const ve of T) d(ve.component, { status: "updated" });
      r("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (J) {
      const ie = Me(J, "update failed"), he = B ? `Keeper was updated. ${ie}` : ie;
      for (const ve of T) d(ve.component, { status: "failed", message: he });
      S.value = {
        message: `Could not ${te} updates. ${he}`,
        code: J instanceof pt ? J.code : void 0
      }, r("error", he);
    } finally {
      try {
        (B || X) && f(), await Z();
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
    updateInfoForDep: z,
    updateStatusLabel: q,
    updateStatusIcon: p,
    updateStatusBusy: g,
    scanInstalledUpdates: $,
    updateInstalledDependency: se,
    updateAllAvailable: ae
  };
}
function Hl({ hub: e, loadCatalog: t }) {
  const o = V(!1), s = V(!1), i = V(!1), r = V(!1), f = V(null), h = V(""), v = V(!1), k = V(!1), C = V(null), x = N(() => f.value?.orgs || []), S = N(() => f.value?.username || f.value?.user_id || ""), A = N(() => !!f.value?.authenticated), M = N(() => !!(f.value?.authenticated && f.value?.expired)), j = N(() => i.value ? "tabler:key" : M.value ? "tabler:alert-triangle" : "tabler:key-off"), H = N(() => i.value ? "Hub token set" : M.value ? "Hub token expired" : "Set Hub token"), K = N(() => {
    const p = f.value?.expires_at;
    if (!p) return "";
    const g = new Date(p);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function L(p) {
    f.value = p?.authenticated ? p : null;
    const g = wo(p);
    i.value = g, r.value = g;
  }
  async function R() {
    try {
      const { data: p } = await jn.get("/api/v1/user/me");
      o.value = !!(p?.success && p?.security?.is_admin);
    } catch (p) {
      ft("modules:auth", p), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function z() {
    try {
      const p = await e.authStatus();
      L(p);
    } catch (p) {
      ft("modules:hub-auth", p);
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
      L(g), wo(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Me(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function q() {
    C.value = null;
    try {
      await e.logout();
    } catch (p) {
      C.value = Me(p, "failed to clear Hub token");
      return;
    }
    L(null), await t();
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
    hubTokenStored: A,
    hubTokenExpired: M,
    hubTokenIcon: j,
    hubTokenButtonLabel: H,
    hubExpiry: K,
    applyHubAuthStatus: L,
    loadAuth: R,
    loadHubAuth: z,
    saveHubToken: d,
    clearHubToken: q
  };
}
const jl = ["kickside", "kickside-plugin"], Vo = "kickside", Nl = "https://portal.wippy.ai/account/tokens", Kl = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", ql = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Wl() {
  const e = ho(jn), t = V(!0), o = V(null), s = Hl({ hub: e, loadCatalog: xn }), {
    isAdmin: i,
    authLoaded: r,
    hubConnected: f,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: x,
    hubError: S,
    hubOrgs: A,
    hubIdentity: M,
    hubTokenStored: j,
    hubTokenExpired: H,
    hubTokenIcon: K,
    hubTokenButtonLabel: L,
    hubExpiry: R,
    loadAuth: z,
    loadHubAuth: d,
    saveHubToken: q,
    clearHubToken: p
  } = s, g = V([]), $ = V(""), be = V("all"), U = V(!1), se = V(null), Z = V(!0), F = V([]), ae = V(!1), T = V(null), B = V(""), X = V("downloads"), te = Tl({
    hub: e,
    installed: g,
    catalog: F,
    installedDepFor: xt,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: At,
    installedIsPrivate: Lt
  }), {
    selected: J,
    selectedModule: ie,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Pe,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Tt,
    requirements: Re,
    detailGroups: jt,
    versionMeta: mt,
    selectedInstalledDep: We,
    selectedCanUpdate: bt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    openDetail: at,
    closeDetail: $e,
    refreshSelectedDetail: De
  } = te, ht = Dl({
    hub: e,
    selected: J,
    selectedInstalledDep: We,
    installedIsRoot: je,
    installedUninstallDisabledReason: qt,
    installedCanUninstall: At,
    refreshAll: Vt,
    refreshSelectedDetail: De,
    showToast: _,
    notifyModulesChanged: ro
  }), {
    uninstallDialogOpen: Ve,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: E,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: ne,
    uninstallCode: ce,
    uninstallError: pe,
    uninstallRequiredBy: Oe,
    uninstallPhase: et,
    uninstallElapsedSec: xe,
    selectedUninstallBlockedReason: vt,
    uninstallBlockedReason: gt,
    uninstallActionBlockedReason: Be,
    openUninstallDialog: ge,
    previewUninstall: yt,
    runUninstall: kt
  } = ht, ke = Ul({
    hub: e,
    installed: g,
    installedError: se,
    installedCanUpdate: $t,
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
  } = ke, Ze = N(() => {
    const P = /* @__PURE__ */ new Set();
    for (const re of g.value)
      if (re.installed !== !1)
        for (const Ie of So(re)) P.add(Ie);
    return P;
  }), wt = N(() => qi(F.value, B.value)), Ce = N(() => wt.value.filter((P) => !Gt(P))), St = N(() => B.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((P, re) => (re.total_downloads || 0) - (P.total_downloads || 0)).slice(0, 6)), Ct = N(() => new Set(St.value.map(Bn))), rn = N(() => Wi(Ce.value.filter((P) => !Ct.value.has(Bn(P))), X.value)), ot = N(() => g.value.filter((P) => P.installed !== !1).length), It = N(() => {
    const P = $.value.trim().toLowerCase(), re = be.value, Ie = g.value.filter((_e) => _e.installed === !1 || re === "root" && !je(_e) || re === "transitive" && je(_e) || re === "local" && _e.source !== "local" ? !1 : P ? [
      _e.component,
      _e.id,
      _e.name,
      _e.namespace,
      _e.version,
      _e.source,
      Ne(_e),
      zt(_e),
      Po(_e),
      ct(_e)
    ].filter(Boolean).join(" ").toLowerCase().includes(P) : !0);
    return Gi(Ie, He);
  }), rt = N(() => g.value.filter((P) => P.installed !== !1 && !!He(P.component)).length), Le = N(() => It.value.filter((P) => !!He(P.component)).length), ze = N(() => r.value && !i.value), Se = V(null), it = N(() => Se.value !== null);
  function He(P) {
    return F.value.find((re) => Rn(re, P));
  }
  function _t(P) {
    return vn({ full_name: P.component });
  }
  function Kt(P) {
    const re = He(P.component);
    return re ? nn(re) : "tabler:package";
  }
  function Lt(P) {
    return hn(He(P.component)) || hn(P);
  }
  function je(P) {
    return Zi(P || {});
  }
  function Ne(P) {
    return Yi(P);
  }
  function zt(P) {
    return Xi(P);
  }
  function qt(P) {
    if (je(P)) return "";
    const re = zt(P);
    return re ? `Installed as a dependency; ${re}` : "Installed as a dependency of another module";
  }
  function $t(P) {
    return !!(P?.component && P.source !== "local");
  }
  function Wt(P) {
    return P.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function At(P) {
    return !!(P && je(P));
  }
  function Gt(P) {
    return So(P).some((re) => Ze.value.has(re));
  }
  function xt(P) {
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
    const P = J.value && xt(J.value.component);
    P && $t(P) && W(P);
  }
  function Kn() {
    const P = J.value && xt(J.value.component);
    P && At(P) && ge(P);
  }
  async function qn() {
    U.value = !0, se.value = null;
    try {
      g.value = Ml(await e.listDependencies());
    } catch (P) {
      g.value = [], ft("modules:listDependencies", P), se.value = Me(P, "dependency graph unavailable");
    }
    U.value = !1;
  }
  async function xn() {
    ae.value = !0, T.value = null;
    try {
      F.value = (await e.fetchAllByKeyword(jl, 100, !0)).filter(Ji);
    } catch (P) {
      P instanceof pt && (P.code === "UNAUTHORIZED" || P.code === "FORBIDDEN") ? h.value = !1 : P instanceof pt && P.status === 503 ? T.value = Kl : (ft("modules:catalog", P), T.value = Me(P, `failed to load ${Vo} catalog`));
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
  function W(P) {
    $t(P) && (Se.value = {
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
      if (await z(), !i.value) return;
      await d(), await Vt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Vo,
    HUB_PORTAL: Nl,
    UNINSTALL_MIGRATION_OPTIONS: ql,
    initialLoading: t,
    accessDenied: ze,
    statusBanner: o,
    hubConnected: f,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: x,
    hubError: S,
    hubOrgs: A,
    hubIdentity: M,
    hubTokenStored: j,
    hubTokenExpired: H,
    hubTokenIcon: K,
    hubTokenButtonLabel: L,
    hubExpiry: R,
    selected: J,
    selectedModule: ie,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Pe,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Tt,
    requirements: Re,
    detailGroups: jt,
    versionMeta: mt,
    selectedCanUpdate: bt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    selectedUninstallBlockedReason: vt,
    entryName: zl,
    entryDesc: Al,
    entryIcon: El,
    installed: g,
    installedFilter: $,
    installedKindFilter: be,
    installedTotal: ot,
    updateScanLoading: Fe,
    updateAllRunning: tt,
    updateAllError: sn,
    availableUpdates: Rt,
    installedLoading: U,
    installedError: se,
    installedOpen: Z,
    catalog: F,
    catalogLoading: ae,
    catalogError: T,
    catalogInstalledTotal: rt,
    visibleCatalogInstalled: Le,
    browseFilter: B,
    sortBy: X,
    availableItems: Ce,
    featured: St,
    sortedItems: rn,
    visibleInstalled: It,
    catalogItemFor: He,
    installedAccent: _t,
    installedIcon: Kt,
    installedIsPrivate: Lt,
    installedIsRoot: je,
    installedRole: Ne,
    installedUsedBy: zt,
    installedCanUpdate: $t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: At,
    installedMigrationSummary: Po,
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
    uninstallRunning: E,
    uninstallPreviewLoading: D,
    uninstallPreview: Q,
    uninstallExecution: ne,
    uninstallCode: ce,
    uninstallError: pe,
    uninstallRequiredBy: Oe,
    uninstallBlockedReason: gt,
    uninstallActionBlockedReason: Be,
    uninstallPhase: et,
    uninstallElapsedSec: xe,
    previewUninstall: yt,
    executionStepLabel: Xo,
    openDetail: at,
    closeDetail: $e,
    detailInstall: y,
    detailUpdate: Ye,
    detailUninstall: Kn,
    refreshAll: Vt,
    saveHubToken: q,
    clearHubToken: p,
    openUpdateDialog: W,
    openUninstallDialog: ge,
    installedUninstallDisabledReason: qt,
    runUninstall: kt
  };
}
const Gl = ["aria-label", "aria-busy"], Zl = /* @__PURE__ */ Ut({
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
        class: oe(e.headerClass)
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
            O("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      l("div", {
        class: oe(e.contentClass)
      }, [
        de(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        de(h.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, Gl));
  }
}), Yl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Xl = { class: "p-select-label" }, Jl = {
  key: 0,
  class: "kx-ps-val"
}, Ql = { class: "kx-ps-val-label" }, er = {
  key: 1,
  class: "kx-ps-ph"
}, tr = { class: "p-select-dropdown" }, nr = { class: "p-select-overlay kx-ps-panel" }, or = {
  key: 0,
  class: "p-select-header"
}, ir = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], sr = ["id", "aria-label"], ar = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, lr = ["id", "aria-selected", "onClick", "onMousemove"], rr = { class: "kx-ps-opt-body" }, ur = { class: "kx-ps-opt-title" }, dr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, cr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, pr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, fr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, mr = ["disabled"], br = 8, Bo = /* @__PURE__ */ Ut({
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
    const o = e, s = t, i = V(null), r = V(null), f = V(!1), h = V(""), v = V(0), k = Ui(), C = N(() => o.remote || o.items.length > br), x = N(() => o.items.some((L) => L.group)), S = N(() => {
      const L = h.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of o.items) {
        if (!o.remote && L && ![d.title, d.subtitle, d.id, d.group].some((g) => g?.toLowerCase().includes(L))) continue;
        const q = d.group || "Other", p = R.get(q);
        p ? p.push(d) : R.set(q, [d]);
      }
      let z = 0;
      return [...R.entries()].sort((d, q) => d[0].localeCompare(q[0])).map(([d, q]) => ({ group: d, items: q.map((p) => ({ item: p, index: z++ })) }));
    }), A = N(() => S.value.flatMap((L) => L.items)), M = N(() => o.items.find((L) => L.id === o.modelValue)), j = N(() => A.value[v.value] ? `${k}-${v.value}` : void 0);
    Xe(h, () => {
      v.value = 0;
    }), Xe([f, h], ([L, R]) => {
      L && o.remote && s("search", R);
    }), Xe(() => o.disabled, (L) => {
      L && (f.value = !1);
    }), Xe(f, async (L) => {
      if (!L) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, A.value.findIndex(({ item: R }) => R.id === o.modelValue)), await bn(), r.value?.focus();
    });
    function H(L) {
      o.disabled || o.loading || (s("update:modelValue", L.id), f.value = !1);
    }
    async function K(L) {
      if (L.key === "Escape" && f.value) {
        L.preventDefault(), L.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(L.key)) return;
      if (L.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (L.key === "Enter") {
        const d = A.value[v.value];
        d && H(d.item);
        return;
      }
      const R = A.value.length - 1;
      v.value = L.key === "Home" ? 0 : L.key === "End" ? R : Math.max(0, Math.min(R, v.value + (L.key === "ArrowDown" ? 1 : -1))), await bn(), i.value?.getRootNode()?.querySelector(`[id="${j.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (L, R) => (a(), u(Y, null, [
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
        onClick: R[0] || (R[0] = (z) => f.value = !f.value),
        onKeydown: K
      }, [
        l("span", Xl, [
          M.value ? (a(), u("span", Jl, [
            M.value.icon ? (a(), fe(n(w), {
              key: 0,
              icon: M.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            l("span", Ql, c(M.value.title), 1)
          ])) : (a(), u("span", er, c(e.placeholder || "Select…"), 1))
        ]),
        l("span", tr, [
          b(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Yl),
      b(mi, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (z) => f.value = z),
        anchor: i.value
      }, {
        default: ee(() => [
          l("div", nr, [
            C.value ? (a(), u("div", or, [
              Ke(l("input", {
                ref_key: "search",
                ref: r,
                "onUpdate:modelValue": R[1] || (R[1] = (z) => h.value = z),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": j.value,
                onKeydown: K
              }, null, 40, ir), [
                [zn, h.value]
              ])
            ])) : m("", !0),
            l("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Y, null, le(S.value, (z) => (a(), u(Y, {
                key: z.group
              }, [
                x.value ? (a(), u("li", ar, c(z.group), 1)) : m("", !0),
                (a(!0), u(Y, null, le(z.items, ({ item: d, index: q }) => (a(), u("li", {
                  id: `${n(k)}-${q}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": q === v.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => H(d),
                  onMousemove: (p) => v.value = q
                }, [
                  d.icon ? (a(), fe(n(w), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  l("span", rr, [
                    l("span", ur, c(d.title), 1),
                    d.subtitle ? (a(), u("span", dr, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, lr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", cr, "Loading…")) : !A.value.length && !e.error ? (a(), u("li", pr, "No matches")) : m("", !0)
            ], 8, sr),
            e.error ? (a(), u("div", fr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), u("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (z) => s("more"))
            }, "Load more", 8, mr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Mn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function hr(e) {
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
function vr(e) {
  return e.severity === "warning";
}
function gr(e) {
  return e.severity === "info";
}
const yr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Uo(e) {
  return yr.includes(e) ? e : "clean";
}
function kr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function wr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, x = v.outcome_code === "TIMEOUT";
    x && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = (x ? [] : v.findings || []).map((A, M) => ({
      id: `${k}#${M}`,
      module: k,
      version: C,
      severity: kr(A.severity),
      title: String(A.title || "Issue"),
      detail: A.detail ? String(A.detail) : void 0,
      location: A.location ? String(A.location) : void 0
    }));
    for (const A of S) s.push(A);
    o.push({
      module: k,
      version: C,
      status: Fo(Uo(v.status), S),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const r = typeof t.total == "number" ? t.total : o.length, f = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? Fo(Uo(t.overall_status), s) : hr(s);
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
const Sr = "existing_short";
function Cr({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: r, planCurrent: f }) {
  const h = V([]), v = V({}), k = V({}), C = N(() => {
    const I = /* @__PURE__ */ new Map();
    for (const E of h.value) {
      const D = String(E.module || "");
      I.has(D) || I.set(D, []), I.get(D).push(E);
    }
    return Array.from(I.entries()).map(([E, D]) => ({ module: E, items: D, direct: !D.every((Q) => On(Q, e.component)) })).sort((E, D) => E.direct === D.direct ? E.module.localeCompare(D.module) : E.direct ? -1 : 1);
  }), x = N(() => h.value.filter((I) => !On(I, e.component))), S = N(() => h.value.filter((I) => !J(I))), A = N(() => h.value.length - x.value.length), M = N(() => h.value.filter((I) => I.missing === !0).map(me).filter(Boolean)), j = N(() => h.value.filter((I) => !g(I.value)).length), H = N(() => Tt().length), K = V(!1), L = V(null);
  let R = null;
  const z = V(0), d = V({}), q = N(() => Object.keys(d.value).length);
  let p = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function $(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function be(I) {
    if (I.expected_type) return I.expected_type;
    const E = [I.value, I.default, ...(I.suggestions || []).map((D) => D.value)];
    for (const D of E) {
      if (typeof D == "boolean" || typeof D == "number") return typeof D;
      if (Array.isArray(D)) return "array";
      if (D && typeof D == "object") return "object";
    }
    return "string";
  }
  function U(I, E) {
    if (typeof E != "string") return E;
    const D = E.trim(), Q = be(I);
    if (Q === "boolean") return /^(true|false)$/.test(D) ? D === "true" : E;
    if (Q === "number" || Q === "integer") return D && Number.isFinite(Number(D)) ? Number(D) : E;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(D);
      } catch {
        return E;
      }
    return E;
  }
  function se(I, E) {
    const D = be(I);
    return D === "array" ? Array.isArray(E) : D === "object" ? E !== null && typeof E == "object" && !Array.isArray(E) : D === "integer" ? typeof E == "number" && Number.isInteger(E) : typeof E === D && (D !== "number" || Number.isFinite(E));
  }
  function Z(I) {
    const E = k.value[me(I)];
    return E !== void 0 && !g(E) && !se(I, U(I, E));
  }
  function F(I, E) {
    const D = me(I);
    if (!D || J(I)) return;
    const Q = $(E ?? ""), ne = U(I, E ?? ""), ce = g(ne) || !se(I, ne) ? void 0 : { value: typeof ne == "string" ? ne.trim() : ne, transitive: On(I, e.component) };
    if (k.value[D] === Q && JSON.stringify(v.value[D]) === JSON.stringify(ce)) return;
    k.value = { ...k.value, [D]: Q };
    const pe = { ...v.value };
    ce ? pe[D] = ce : delete pe[D], v.value = pe, i();
  }
  function ae(I) {
    return Z(I);
  }
  function T(I) {
    const E = be(I);
    return E === "boolean" ? "expects true or false" : `expects ${E === "integer" || E === "object" || E === "array" ? "an" : "a"} ${E}`;
  }
  const B = N(() => h.value.filter(Z).map(me).filter(Boolean));
  function X(I) {
    const E = k.value[me(I)];
    return E !== void 0 ? E : $(I.value);
  }
  function te(I) {
    return I.missing === !0;
  }
  function J(I) {
    return On(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(me(I) in v.value) && !(me(I) in k.value);
  }
  function ie() {
    const I = [], E = [];
    for (const [D, Q] of Object.entries(v.value))
      (Q.transitive ? E : I).push({ name: D, value: Q.value });
    return { parameters: I, requirement_bindings: E };
  }
  function he(I) {
    const E = /* @__PURE__ */ new Set(), D = [];
    for (const Q of I.suggestions || []) {
      const ne = $(Q.value).trim();
      if (!ne || E.has(ne)) continue;
      E.add(ne);
      const ce = String(Q.label || ne).trim(), pe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      D.push({ label: ce && ce !== ne ? `${ce} (${ne})` : ne, value: ne, title: pe });
    }
    return D;
  }
  function ve(I) {
    for (const E of t.value?.recommended_parameters || [])
      if (E.name === I && $(E.value).trim() !== "") return $(E.value);
    return "";
  }
  function Pe(I) {
    const E = new Set((I.suggestions || []).filter((D) => D.source === Sr).map((D) => $(D.value).trim()).filter(Boolean));
    return E.size === 1 ? [...E][0] : "";
  }
  function qe(I) {
    const E = me(I);
    if (!E || J(I) || !g(X(I))) return "";
    const D = Pe(I);
    if (D) return D;
    const Q = ve(E).trim();
    if (Q) return Q;
    const ne = $(I.default).trim();
    if (ne) return ne;
    const ce = he(I).map((Oe) => Oe.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const pe = Ht(I);
    return pe.length && pe[0].score > 0 && (pe.length === 1 || pe[0].score > pe[1].score) ? pe[0].value : "";
  }
  function Ht(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((E) => {
      const D = $(E.value).trim(), Q = String(E.label || "").toLowerCase(), ne = String(E.description || "").toLowerCase();
      let ce = 0;
      return D || (ce -= 1e3), (Q.includes("system") || ne.includes("system") || ne.includes("internal")) && (ce -= 50), (Q.includes("admin") || ne.includes("full access") || ne.includes("assign sparingly")) && (ce -= 50), (ne.includes("signed-in") || ne.includes("authenticated")) && (ce += 30), (Q === "user" || Q === "member") && (ce += 20), { value: D, score: ce };
    }).filter((E) => E.value).sort((E, D) => D.score - E.score || E.value.localeCompare(D.value));
  }
  function Tt() {
    const I = [];
    for (const E of S.value) {
      if (!te(E)) continue;
      const D = me(E), Q = qe(E);
      D && Q && I.push({ name: D, value: Q });
    }
    return I;
  }
  function Re(I) {
    return qe(I) !== "";
  }
  function jt(I) {
    const E = me(I), D = qe(I);
    if (!E || !D) {
      s.value = "requirements", z.value++;
      return;
    }
    F(I, D);
  }
  function mt() {
    const I = Tt();
    if (!I.length) {
      s.value = "requirements", z.value++;
      return;
    }
    for (const E of I) {
      const D = h.value.find((Q) => me(Q) === E.name);
      D && F(D, String(E.value));
    }
  }
  function We() {
    return S.value.filter((I) => g(X(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || he(I).length)).map((I) => ({ name: I.full_id || me(I) }));
  }
  const bt = N(() => We().length);
  function Je(I, E) {
    return g(E) || !se(I, E) ? !1 : !I.expected_kind || !!I.suggestions?.some((D) => D.value === E);
  }
  function Qe(I) {
    const E = { ...d.value };
    for (const D of I) {
      const Q = E[D];
      Q?.value !== void 0 && (delete E[D], F(Q, Q.value));
    }
    return E;
  }
  async function Ge(I) {
    if (!f.value || K.value) return;
    const E = Qe(I), D = p;
    if (await r(), D !== p || !f.value) return;
    const Q = {};
    for (const ne of S.value) {
      const ce = me(ne), pe = E[ce];
      pe && g(X(ne)) && ne.expected_type === pe.expected_type && ne.expected_kind === pe.expected_kind && Je(ne, pe.value) && (Q[ce] = pe);
    }
    d.value = Q;
  }
  function at(I) {
    const E = { ...d.value };
    for (const D of I) delete E[D];
    d.value = E;
  }
  function $e(I) {
    !f.value || K.value || Qe(I);
  }
  async function De(I) {
    const E = We();
    if (!f.value || !E.length || K.value) return;
    Ve();
    const D = p, Q = new AbortController();
    R = Q, K.value = !0, L.value = null, d.value = {}, await new Promise((ne) => {
      let ce = !1, pe = !1;
      const Oe = (gt) => {
        if (ce) return;
        if (ce = !0, clearTimeout(et), Q.signal.aborted || D !== p || R !== Q) {
          ne();
          return;
        }
        R = null;
        const Be = gt && typeof gt == "object" ? gt : {};
        if (Be.success === !0) {
          const ge = new Set(E.map((ke) => ke.name)), yt = {}, kt = new Map((Be.requirements || []).map((ke) => [ke.full_id, ke]));
          h.value = h.value.map((ke) => ({
            ...ke,
            resolution_error: kt.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Be.parameters || []) {
            const Fe = h.value.find((tt) => (tt.full_id || me(tt)) === ke.name || me(tt) === ke.name);
            if (!Fe || !ge.has(Fe.full_id || me(Fe)) || !Je(Fe, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              L.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            yt[me(Fe)] = { ...Fe, value: ke.value, choice_reason: ke.reason };
          }
          d.value = yt, Object.keys(yt).length ? L.value = { tone: "success", message: "Review AI suggestions before applying." } : L.value || (L.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          L.value = {
            tone: "warning",
            code: Be.code,
            kind: Be.kind,
            details: Be.details,
            message: Be.error || "AI could not resolve these settings. Choose a value manually."
          };
        K.value = !1, ne();
      }, et = setTimeout(() => {
        Oe({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(et), ne());
      }, { once: !0 });
      const xe = o.value, vt = {
        component: xe?.component || e.component,
        ...xe?.version ? { version: xe.version } : {},
        ...xe?.id ? { current_id: xe.id } : {},
        parameters: xe?.parameters || [],
        requirement_bindings: xe?.requirement_bindings || [],
        requirements: E,
        signal: Q.signal,
        accept: () => {
          ce || (pe = !0);
        },
        respond: Oe
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: vt, bubbles: !0, composed: !0 })), pe || Oe({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function ht(I) {
    t.value = I, h.value = (I.requirements || []).filter((D) => D.name !== "required_setup" && D.short_name !== "required_setup");
    const E = new Set(h.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([D]) => E.has(D))), k.value = Object.fromEntries(Object.entries(k.value).filter(([D]) => {
      const Q = h.value.find((ne) => me(ne) === D);
      return Q !== void 0 && Z(Q);
    }));
  }
  function Ve() {
    R?.abort(), R = null, K.value = !1, p++, d.value = {}, L.value = null;
  }
  function Pt() {
    Ve(), h.value = [], v.value = {}, k.value = {}, K.value = !1, L.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: q,
    acceptSuggestions: Ge,
    rejectSuggestions: at,
    editSuggestions: $e,
    displayValue: $,
    requirements: h,
    requirementGroups: C,
    rootRequirements: x,
    editableRequirements: S,
    transitiveRequirementCount: A,
    missingRequirements: M,
    boundRequirementCount: j,
    autoFitCount: H,
    aiResolving: K,
    aiResolutionNotice: L,
    typeInvalidRequirements: B,
    highlightTick: z,
    aiResolvableCount: bt,
    setParameter: F,
    requirementTypeInvalid: ae,
    requirementTypeHint: T,
    requirementValue: X,
    requirementMissing: te,
    requirementReadOnly: J,
    requirementOptions: he,
    intent: ie,
    applyPlan: ht,
    recommendedValueFor: ve,
    autoFitValue: qe,
    canAutoFitRequirement: Re,
    autoFitRequirement: jt,
    autoFitRequirements: mt,
    resolveRequirementsWithAI: De,
    abortAI: Ve,
    resetRequirements: Pt
  };
}
function Zn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Ir({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = V(Mn()), r = V(/* @__PURE__ */ new Set()), f = V(!1);
  let h = 0, v = null;
  const k = N(() => i.value.findings.filter(vr)), C = N(() => i.value.findings.filter(gr)), x = N(() => k.value.filter((L) => !r.value.has(L.id)));
  function S(L) {
    const R = new Set(r.value);
    R.add(L.id), r.value = R;
  }
  function A() {
    const L = new Set(r.value);
    for (const R of k.value) L.add(R.id);
    r.value = L;
  }
  function M(L) {
    const R = L ? Zn(L) : null;
    R !== v && (h++, v = R, i.value = { ...Mn(), total: L?.length || 0 }, r.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function j() {
    const L = o.value?.install_payload;
    if (!t || !e.component || !s.value || !L) return;
    const R = o.value?.graph || [], z = Zn(R), d = ++h;
    r.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const q = await t.scan({ component: L.component, version: L.version });
      if (d !== h) return;
      const p = wr(q);
      if (Zn(p.modules) !== z)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (q) {
      if (d === h) {
        let p = "error", g = Me(q, "The reviewer did not return a result.");
        q instanceof pt && (q.code === "TIMEOUT" || q.status === 504 ? (p = "timed_out", q.code !== "TIMEOUT" && (g = "The reviewer did not respond before the deadline.")) : (q.code === "UNAVAILABLE" || q.code === "UNKNOWN" || q.code === "NETWORK" || q.status === 404 || q.status === 503) && (p = "unavailable")), i.value = { ...Mn(), status: p, total: R.length, error: g };
      }
    }
  }
  function H() {
    const L = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: L.length,
      summary: "Security scan skipped by operator."
    }, r.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function K() {
    h++;
  }
  return { scan: i, acknowledged: r, criticalConfirmed: f, softFindings: k, notes: C, unacknowledgedSoft: x, acknowledge: S, acknowledgeAllSoft: A, resetScanForPlan: M, runScanNow: j, skipScan: H, cancelScan: K };
}
const _r = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Yn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function $r(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function xr(e, t) {
  const o = ho(jn), s = V("overview"), i = V(""), r = V("pin"), f = V([]), h = V(!1), v = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), k = N(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function C() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return r.value === "track" ? `>=${W}` : W;
  }
  const x = N(() => e.installedDep ? ct(e.installedDep) : ""), S = V(""), A = V(!1), M = V(null), j = V(null), H = V(!1), K = V(!1), L = V(null), R = V(null), z = V(null), d = N(() => (M.value?.graph || []).filter((W) => W.direct || W.module === e.component)), q = N(() => (M.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = N(() => Qi(M.value?.graph || [])), g = N(() => {
    const W = [], ye = (we, P) => {
      for (const re of we)
        W.push({ ...re, level: P }), ye(re.children, P + 1);
    };
    return ye(p.value, 0), W;
  }), $ = N(() => M.value?.module_count || M.value?.graph?.length || 0), be = N(() => (M.value?.graph || []).reduce((W, ye) => W + (ye.size_bytes || 0), 0));
  function U(W) {
    return ns(W, { currentVersion: x.value, targetModule: e.component });
  }
  const se = Cr({ props: e, plan: M, plannedRequest: j, activeSection: s, invalidatePlan: y, refreshPlan: xt, planCurrent: K }), {
    pendingSuggestions: Z,
    pendingCount: F,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: X,
    requirements: te,
    requirementGroups: J,
    rootRequirements: ie,
    transitiveRequirementCount: he,
    editableRequirements: ve,
    missingRequirements: Pe,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Tt,
    aiResolving: Re,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: mt,
    highlightTick: We,
    setParameter: bt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: De,
    requirementTypeHint: ht,
    canAutoFitRequirement: Ve,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    intent: E,
    applyPlan: D,
    resetRequirements: Q,
    abortAI: ne
  } = se, ce = V("up"), pe = V([]), Oe = N(() => pe.value.length > 0), et = N({
    get: () => Oe.value ? "up" : ce.value,
    set: (W) => {
      ce.value = W;
    }
  }), xe = N(() => Oe.value ? [Yn[0]] : Yn), vt = N(() => M.value?.migrations || []), gt = N(() => M.value?.dependency?.id || M.value?.install_payload?.id || ""), Be = Ir({ props: e, hub: o, plan: M, planCurrent: K }), {
    scan: ge,
    acknowledged: yt,
    criticalConfirmed: kt,
    softFindings: ke,
    notes: Fe,
    unacknowledgedSoft: tt,
    acknowledge: sn,
    acknowledgeAllSoft: Rt,
    resetScanForPlan: Nt,
    runScanNow: nt,
    skipScan: an,
    cancelScan: Dt
  } = Be, lt = N(() => ge.value.findings.length - Fe.value.length), ln = N(() => {
    const W = H.value || Re.value ? { tone: "loading" } : F.value ? { tone: "warn", badge: String(F.value) } : Pe.value.length || $e.value.length ? { tone: "danger", badge: String(Pe.value.length + $e.value.length) } : te.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: H.value ? { tone: "loading" } : L.value ? { tone: "danger" } : M.value ? { tone: "none", badge: String($.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ye, badge: lt.value ? String(lt.value) : void 0 },
      review: vt.value.length ? { tone: "none", badge: String(vt.value.length) } : { tone: "none" }
    };
  }), Ue = V(!1), Ze = V(!1), wt = V(null), Ce = V(null), St = V(null), Ct = V(null), rn = N(() => Xn(wt.value || Ct.value)), ot = V(""), It = V(0);
  let rt = null, Le = null, ze = 0, Se = 0, it = 0;
  function He() {
    ot.value = "", It.value = 0;
    const W = Date.now();
    rt = setInterval(() => {
      It.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ye = is("keeper.hub", (we) => {
        const P = _r[$r(we)];
        P && (ot.value = P);
      });
      Le = typeof ye == "function" ? ye : null;
    } catch {
      Le = null;
    }
  }
  function _t() {
    if (rt && (clearInterval(rt), rt = null), Le) {
      try {
        Le();
      } catch {
      }
      Le = null;
    }
  }
  function Kt() {
    const { parameters: W, requirement_bindings: ye } = E(), P = [...(e.mode === "update" ? Dn(e.installedDep?.parameters) : []).filter((re) => !W.some((Ie) => Ie.name === re.name || !re.name.includes(":") && Ie.name.split(":").pop() === re.name)), ...W];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: et.value,
      parameters: P.length ? P : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Lt(W, ye) {
    const we = Qo?.toast;
    typeof we == "function" && we({ severity: W === "ok" ? "success" : "error", summary: ye });
  }
  async function je(W) {
    const ye = M.value;
    if (!o || !e.component || !ye || !K.value || en(ye) || F.value || Re.value) return;
    const we = ++it, P = () => we === it && e.open;
    W ? Ze.value = !0 : Ue.value = !0, wt.value = null, St.value = null, Ce.value = null, Ct.value = null, W || He();
    let re = !1;
    try {
      if (!W && e.mode === "update" && e.component === uo) {
        if (await co(o)) throw new Error(gi);
        if (!P()) return;
      }
      const Ie = await Vn(o, ye, W);
      if (!P() || (W || await os(o, pe.value, {
        isCurrent: P,
        onPhase: (_e) => {
          ot.value = _e;
        }
      }), !P())) return;
      if (wt.value = Ie, !W) {
        const _e = e.mode === "update" ? "updated" : "installed";
        Lt("ok", `Module ${_e}: ${Ie.dependency?.id || e.component}`), ro(), re = !0;
      }
    } catch (Ie) {
      if (!P()) return;
      ft("install:run", Ie), Ie instanceof pt && (St.value = Ie.code, Ct.value = Ie.details), Ce.value = Me(Ie, W ? "preview failed" : "install failed"), Lt("error", Ce.value);
    } finally {
      we === it && (W ? Ze.value = !1 : (Ue.value = !1, _t()));
    }
    re && t("changed");
  }
  const Ne = N(() => !M.value || L.value ? "modules" : F.value || Re.value || Pe.value.length || $e.value.length || !K.value || en(M.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !kt.value || tt.value.length ? "scan" : null), zt = N(() => Ue.value || Ze.value || H.value || !M.value || !!L.value || !K.value || F.value > 0 || Re.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), qt = N(() => {
    if (F.value) return `Review ${F.value} AI suggestion${F.value === 1 ? "" : "s"}`;
    if (Re.value) return "Resolving settings…";
    if (!K.value) return "Validating settings…";
    const W = Pe.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), $t = N(() => Ue.value || Ze.value || H.value || !M.value || !!L.value || !K.value || F.value > 0 || Re.value), Wt = N(() => Ue.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Ne.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Ne.value || Ne.value === "scan") ? Ne.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ne.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function At() {
    if (zt.value) return;
    const W = Ne.value;
    if (W === "requirements") {
      s.value = "requirements", We.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !kt.value || (Rt(), Ne.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    je(!1);
  }
  function Gt() {
    if (!M.value || !K.value || en(M.value) || F.value || Re.value || $e.value.length) {
      s.value = "requirements", We.value++;
      return;
    }
    s.value = "review", je(!0);
  }
  async function xt() {
    if (!o || !e.component) return;
    _ && (clearTimeout(_), _ = null);
    const W = ++ze;
    K.value = !1, H.value = !0, L.value = null, R.value = null, z.value = null;
    const ye = Kt();
    try {
      const we = await o.planInstall(ye);
      if (W !== ze || !e.open) return;
      const P = ts(we.requirements || []);
      if (pe.value = P, W !== ze) return;
      j.value = ye, D(we), K.value = $e.value.length === 0, Nt(we.graph || []);
    } catch (we) {
      if (W !== ze || !e.open) return;
      ft("install:plan", we), M.value = null, j.value = null, ge.value = Mn(), L.value = Me(we, "failed to plan install"), we instanceof pt && (R.value = we.code, z.value = we.details);
    } finally {
      W === ze && (H.value = !1);
    }
  }
  let _ = null;
  function y() {
    ze++, K.value = !1, ne(), Ye();
  }
  function Ye() {
    _ && clearTimeout(_), _ = setTimeout(() => {
      xt();
    }, 350);
  }
  async function Kn() {
    if (f.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const W = await o.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        ft("install:versions", W);
      } finally {
        h.value = !1;
      }
    }
  }
  async function qn() {
    if (S.value = "", !(!o || !e.component)) {
      A.value = !0;
      try {
        const W = await o.getReadme(e.component);
        S.value = W.content || "";
      } catch {
      } finally {
        A.value = !1;
      }
    }
  }
  function xn() {
    ze++, s.value = "overview", M.value = null, j.value = null, K.value = !1, H.value = !1, pe.value = [], Ue.value = !1, Ze.value = !1, L.value = null, R.value = null, z.value = null, et.value = "up", wt.value = null, Ce.value = null, St.value = null, Ct.value = null, Q(), Nt(), S.value = "", f.value = [];
  }
  async function Vt() {
    const W = ++Se;
    xn(), i.value = e.mode === "update" ? "" : e.version || "", r.value = "track", await Promise.all([Kn(), qn()]), !(!e.open || W !== Se) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await xt());
  }
  Xe(() => e.open, (W) => {
    if (W) {
      Vt();
      return;
    }
    ne(), _t(), it++, Ue.value = !1, Ze.value = !1, Se++, ze++, Dt(), _ && (clearTimeout(_), _ = null);
  }, { immediate: !0 }), Xe([i, r], () => {
    e.open && o && y();
  }, { flush: "sync" }), Xe(et, () => {
    e.open && o && (M.value || H.value) && y();
  }, { flush: "sync" }), bo(() => {
    it++, ne(), _t(), Se++, ze++, Dt(), _ && clearTimeout(_);
  });
  function Wn() {
    ne(), it++, Ue.value = !1, Ze.value = !1, _t(), t("close");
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
    readmeLoading: A,
    // plan
    plan: M,
    planCurrent: K,
    planLoading: H,
    planError: L,
    planCode: R,
    planErrorDetails: z,
    directModules: d,
    transitiveModules: q,
    planTree: p,
    planRows: g,
    moduleCount: $,
    totalSize: be,
    badgesForNode: U,
    // requirements
    requirements: te,
    requirementGroups: J,
    rootRequirements: ie,
    editableRequirements: ve,
    transitiveRequirementCount: he,
    missingRequirements: Pe,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Tt,
    aiResolving: Re,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: mt,
    pendingSuggestions: Z,
    pendingCount: F,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: X,
    highlightTick: We,
    setParameter: bt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    requirementConfiguredBy: es,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: De,
    requirementTypeHint: ht,
    canAutoFitRequirement: Ve,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: Oe,
    migrationPolicy: et,
    migrationOptions: xe,
    migrations: vt,
    destinationId: gt,
    INSTALL_MIGRATION_OPTIONS: Yn,
    // scan
    scan: ge,
    acknowledged: yt,
    criticalConfirmed: kt,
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
    result: wt,
    resultError: Ce,
    resultCode: St,
    resultErrorDetails: Ct,
    resultExecution: rn,
    executionStepLabel: Xo,
    progressPhase: ot,
    elapsedSec: It,
    requirementStatusMessage: qt,
    primaryDisabled: zt,
    previewDisabled: $t,
    primaryLabel: Wt,
    primaryAction: At,
    preview: Gt,
    refreshPlan: xt,
    close: Wn
  };
}
const Or = { class: "km-2p-head-icon" }, Lr = { class: "km-2p-head-text" }, zr = { class: "km-2p-head-title" }, Ar = { class: "km-2p-head-sub" }, Er = { class: "km-dim km-mono" }, Mr = { class: "km-2p" }, Tr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Pr = ["onClick"], Rr = { class: "km-2p-navlabel" }, Dr = { class: "km-2p-navstatus" }, Vr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Br = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Fr = {
  key: 4,
  class: "km-navbadge"
}, Ur = { class: "km-sec" }, Hr = { class: "km-ov-hero" }, jr = { class: "km-ov-icon" }, Nr = { class: "km-grow km-min0" }, Kr = { class: "km-row-wrap" }, qr = { class: "km-ov-name" }, Wr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Gr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Zr = { class: "km-ov-org km-mono" }, Yr = {
  key: 0,
  class: "km-ov-desc"
}, Xr = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, Jr = {
  key: 2,
  class: "km-hint"
}, Qr = { class: "km-field" }, eu = { class: "km-ver-row" }, tu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, nu = ["aria-pressed"], ou = ["title"], iu = ["aria-pressed"], su = { class: "km-hint" }, au = { class: "km-ov-meta" }, lu = { class: "km-meta-row" }, ru = {
  key: 0,
  class: "km-meta-row"
}, uu = {
  key: 1,
  class: "km-meta-row"
}, du = ["title"], cu = {
  key: 2,
  class: "km-meta-row"
}, pu = {
  key: 3,
  class: "km-meta-row"
}, fu = {
  key: 4,
  class: "km-meta-row"
}, mu = {
  key: 5,
  class: "km-meta-row"
}, bu = {
  key: 3,
  class: "km-loading"
}, hu = {
  key: 4,
  class: "km-ov-readme"
}, vu = { class: "km-sec" }, gu = {
  key: 1,
  class: "km-msg km-msg-err"
}, yu = {
  key: 0,
  class: "km-code"
}, ku = { class: "km-sec-title" }, wu = {
  key: 0,
  class: "km-dim"
}, Su = { class: "km-mlist" }, Cu = ["title"], Iu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, _u = { class: "km-mrow-badge kx-tag-caps" }, $u = { class: "km-mrow-name km-mono" }, xu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Ou = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Lu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, zu = { class: "km-sec" }, Au = {
  key: 1,
  class: "km-empty-inline"
}, Eu = { class: "km-sec-title" }, Mu = { class: "km-dim" }, Tu = { class: "km-req-toolbar" }, Pu = {
  key: 0,
  class: "km-code"
}, Ru = {
  key: 1,
  class: "km-code"
}, Du = {
  key: 2,
  class: "km-mono"
}, Vu = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Bu = { class: "km-grow" }, Fu = { class: "km-req-group-head" }, Uu = { class: "km-mono" }, Hu = {
  key: 0,
  class: "km-dim"
}, ju = { class: "km-req-meta" }, Nu = { class: "km-mono km-req-name" }, Ku = {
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
  class: "km-scan-run",
  role: "status"
}, bd = { class: "km-grow" }, hd = {
  key: 3,
  class: "km-empty-inline"
}, vd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, gd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, yd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, kd = {
  key: 1,
  class: "km-scan-overall"
}, wd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Sd = { class: "km-scan-mod-head" }, Cd = { class: "km-mono km-scan-mod-name" }, Id = { class: "km-chip" }, _d = {
  key: 0,
  class: "km-scan-mod-sum"
}, $d = { class: "km-grow km-min0" }, xd = { class: "km-finding-head" }, Od = { class: "km-finding-title" }, Ld = {
  key: 0,
  class: "km-finding-detail"
}, zd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Ad = ["onClick"], Ed = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Md = {
  key: 3,
  class: "km-check km-mt"
}, Td = {
  key: 7,
  class: "km-adv km-mt"
}, Pd = { class: "km-adv-body" }, Rd = { class: "km-grow km-min0" }, Dd = { class: "km-finding-head" }, Vd = { class: "km-finding-title" }, Bd = {
  key: 0,
  class: "km-finding-detail"
}, Fd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Ud = { class: "km-sec" }, Hd = { class: "km-sec-title" }, jd = { class: "km-review-grid" }, Nd = { class: "km-review-tile" }, Kd = { class: "km-review-tile" }, qd = { class: "km-review-tile" }, Wd = { class: "km-review-tile" }, Gd = { class: "km-field" }, Zd = {
  key: 0,
  class: "km-hint"
}, Yd = {
  key: 1,
  class: "km-mig-list"
}, Xd = { class: "km-mono km-trunc" }, Jd = { class: "km-chip" }, Qd = { class: "km-hint" }, ec = { class: "km-adv" }, tc = { class: "km-adv-body" }, nc = { class: "km-meta-row" }, oc = { class: "km-mono" }, ic = { class: "km-meta-row" }, sc = { class: "km-mono" }, ac = {
  key: 0,
  class: "km-panel km-panel-ok"
}, lc = { class: "km-panel-title" }, rc = {
  key: 0,
  class: "km-dim"
}, uc = {
  key: 1,
  class: "km-dim"
}, dc = {
  key: 0,
  class: "km-dim"
}, cc = {
  key: 1,
  class: "km-ledger"
}, pc = { class: "km-ledger-step" }, fc = { class: "km-grow" }, mc = { class: "km-chip" }, bc = {
  key: 0,
  class: "km-ledger-msg"
}, hc = {
  key: 2,
  class: "km-msg km-msg-err"
}, vc = {
  key: 0,
  class: "km-code"
}, gc = {
  key: 0,
  class: "km-running km-2p-progress"
}, yc = { class: "km-grow km-running-label" }, kc = { class: "km-dim" }, wc = {
  key: 0,
  class: "km-foot-note"
}, Sc = /* @__PURE__ */ Ut({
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
    const o = e, i = xr(o, t), r = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => o.catalogItem || { full_name: o.component, component: o.component }), h = N(() => vn(f.value)), v = N(() => o.mode === "update" ? "Update module" : "Install module");
    function k(z) {
      const d = i.requirementOptions(z), q = i.requirementValue(z);
      return q && !d.some((p) => p.value === q) ? [{ label: `${q} (current)`, value: q }, ...d] : d;
    }
    function C(z) {
      return `km-req-options-${me(z).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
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
    const S = V(null), A = V(!1);
    let M;
    bo(() => clearTimeout(M)), Xe(() => i.highlightTick.value, async (z, d, q) => {
      let p = !0;
      if (q(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await bn(), !p)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), A.value = !0, clearTimeout(M), M = setTimeout(() => {
        A.value = !1;
      }, 1200);
    });
    function j(z) {
      return Gn[z.severity].tone;
    }
    function H(z) {
      return z === "critical" || z === "error" ? "km-dot-danger" : z === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function K(z) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${z}`;
    }
    function L(z) {
      return z === "failed" || z === "rollback_failed" ? "km-ledger-bad" : z === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = N(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Hn(() => {
      Jo("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (z, d) => {
      const q = Ae("wc-render-markdown");
      return a(), fe(Zl, {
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
          l("span", Or, [
            b(n(w), {
              icon: n(nn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", Lr, [
            l("span", zr, c(v.value), 1),
            l("span", Ar, [
              O(c(n(tn)(f.value)) + " ", 1),
              l("span", Er, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", gc, [
            b(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            l("span", yc, c(R.value), 1),
            l("span", kc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Y, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", wc, [
              b(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), fe(n(ue), {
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
                d[82] || (d[82] = O(" Auto-fit ", -1))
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
                O("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), fe(n(ue), {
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
                d[84] || (d[84] = O(" Skip scan ", -1))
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
                  class: oe(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = O(" Preview changes ", -1))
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
                O(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          l("div", Mr, [
            l("nav", Tr, [
              (a(), u(Y, null, le(r, (p) => l("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (g) => n(i).activeSection.value = p.key
              }, [
                b(n(w), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Rr, c(p.label), 1),
                l("span", Dr, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), fe(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), fe(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), u("span", Vr)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), u("span", Br)) : m("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), u("span", Fr, c(n(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, Pr)), 64))
            ]),
            l("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              Ke(l("section", Ur, [
                l("div", Hr, [
                  l("span", jr, [
                    b(n(w), {
                      icon: n(nn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Nr, [
                    l("div", Kr, [
                      l("span", qr, c(n(tn)(f.value)), 1),
                      n(fn)(f.value) ? (a(), u("span", Wr, "app")) : m("", !0),
                      f.value.deprecated ? (a(), u("span", Gr, "deprecated")) : m("", !0)
                    ]),
                    l("div", Zr, c(o.component), 1)
                  ])
                ]),
                f.value.description ? (a(), u("p", Yr, c(f.value.description), 1)) : m("", !0),
                n(i).planError.value && !n(i).planLoading.value ? (a(), u("div", Xr, [
                  d[23] || (d[23] = l("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  l("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => n(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", Jr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                l("div", Qr, [
                  d[26] || (d[26] = l("label", { class: "km-label" }, "Version", -1)),
                  l("div", eu, [
                    b(Bo, {
                      modelValue: n(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => n(i).version.value = p),
                      items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    l("div", tu, [
                      l("button", {
                        class: oe(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                        "aria-pressed": n(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => n(i).versionMode.value = "pin")
                      }, [
                        b(n(w), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = O()),
                        l("span", {
                          class: "km-seg-label",
                          title: n(i).version.value || "latest"
                        }, "Pin " + c(n(i).version.value || "latest"), 9, ou)
                      ], 10, nu),
                      l("button", {
                        class: oe(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                        "aria-pressed": n(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => n(i).versionMode.value = "track")
                      }, [
                        b(n(w), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = O(" Track updates ", -1))
                      ], 10, iu)
                    ])
                  ]),
                  l("p", su, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                l("div", au, [
                  l("div", lu, [
                    b(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = l("span", null, "Downloads", -1)),
                    l("b", null, c(n(gn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), u("div", ru, [
                    b(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = l("span", null, "Favorites", -1)),
                    l("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), u("div", uu, [
                    b(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = l("span", null, "License", -1)),
                    l("b", {
                      title: f.value.license
                    }, c(n(Fn)(f.value.license)), 9, du)
                  ])) : m("", !0),
                  f.value.type ? (a(), u("div", cu, [
                    b(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = l("span", null, "Type", -1)),
                    l("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", pu, [
                    b(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = l("span", null, "Entries", -1)),
                    l("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", fu, [
                    b(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = l("span", null, "Size", -1)),
                    l("b", null, c(n(Jt)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), u("div", mu, [
                    b(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = l("span", null, "Updated", -1)),
                    l("b", null, c(n(Un)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", bu, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = O(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", hu, [
                  b(q, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "overview"]
              ]),
              Ke(l("section", vu, [
                n(i).planLoading.value ? (a(), u(Y, { key: 0 }, [
                  d[35] || (d[35] = l("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Y, null, le(4, (p) => l("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", gu, [
                  n(i).planCode.value ? (a(), u("span", yu, c(n(i).planCode.value), 1)) : m("", !0),
                  O(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Y, { key: 2 }, [
                  l("div", ku, [
                    b(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", wu, "· " + c(n(Jt)(n(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = l("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  l("div", Su, [
                    (a(!0), u(Y, null, le(n(i).planRows.value, (p) => (a(), u("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                      style: Ft({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? n(Jt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), fe(n(w), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), u("span", Iu)),
                      l("span", _u, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                      l("span", $u, c(p.module), 1),
                      p.version ? (a(), u("span", xu, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), u("span", Ou, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = l("span", { class: "km-grow" }, null, -1)),
                      (a(!0), u(Y, null, le(n(i).badgesForNode(p), (g) => (a(), u("span", {
                        key: g.label,
                        class: oe(K(g.tone))
                      }, c(g.label), 3))), 128)),
                      p.size_bytes ? (a(), u("span", Lu, c(n(Jt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, Cu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "modules"]
              ]),
              Ke(l("section", zu, [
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
                  l("div", Eu, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = O(" Configuration ", -1)),
                    l("span", Mu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  l("div", Tu, [
                    d[42] || (d[42] = l("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), fe(n(ue), {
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
                          class: oe(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    n(i).missingRequirements.value.length ? (a(), fe(n(ue), {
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
                        d[41] || (d[41] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: oe(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", Pu, c(n(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", Ru, c(n(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    O(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", Du, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  n(i).pendingCount.value ? (a(), u("div", Vu, [
                    l("span", Bu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    b(n(ue), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    b(n(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        O("Reject all", -1)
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
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), u(Y, null, le(n(i).requirementGroups.value, (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    l("div", Fu, [
                      b(n(w), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("span", Uu, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), u("span", Hu, "dependency"))
                    ]),
                    (a(!0), u(Y, null, le(p.items, (g) => (a(), u("div", {
                      key: n(me)(g),
                      class: oe(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": A.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      l("div", ju, [
                        l("span", Nu, c(g.name || n(me)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Ku, "required")) : m("", !0),
                        g.expected_kind ? (a(), u("span", qu, c(g.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = l("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), fe(n(ue), {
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
                            d[46] || (d[46] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), u("div", Yu, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Y, { key: 0 }, [
                        l("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(me)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: k(g).length ? C(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: ($) => n(i).setParameter(g, $.target.value)
                        }, null, 40, Wu),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(g)
                        }, [
                          (a(!0), u(Y, null, le(k(g), ($) => (a(), u("option", {
                            key: $.value,
                            value: $.value,
                            title: $.title
                          }, c($.label), 9, Zu))), 128))
                        ], 8, Gu)) : m("", !0)
                      ], 64)),
                      l("div", Xu, [
                        x(g) ? (a(), u("span", Ju, [
                          b(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(x(g)), 1)
                        ])) : m("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", Qu, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", ed, [
                          b(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", td, [
                          b(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = O(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", nd, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(me)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(me)(g)}`
                      }, [
                        l("div", id, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(me)(g)].value)), 1),
                        l("p", null, c(n(i).pendingSuggestions.value[n(me)(g)].choice_reason), 1),
                        l("div", sd, [
                          b(n(ue), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: ($) => n(i).acceptSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          b(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).rejectSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          b(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: ($) => n(i).editSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, od)) : m("", !0),
                      g.resolution_error ? (a(), u("div", ad, [
                        l("span", ld, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        O(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", rd, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      g.description ? (a(), u("div", ud, c(g.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", Au, [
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
              Ke(l("section", dd, [
                l("div", cd, [
                  b(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = O(" Security scan", -1))
                ]),
                d[67] || (d[67] = l("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", pd, [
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
                      d[53] || (d[53] = O(" Skip scan ", -1))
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
                      d[54] || (d[54] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", fd, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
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
                      d[56] || (d[56] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", md, [
                  b(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", bd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", hd, [
                  b(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  l("p", null, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", vd, [
                  d[59] || (d[59] = l("strong", null, "Security scan failed.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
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
                      d[58] || (d[58] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", gd, [
                  b(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = l("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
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
                      d[60] || (d[60] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Y, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", yd, [
                    b(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = l("strong", null, "The security review timed out.", -1)),
                    O(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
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
                        d[62] || (d[62] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", kd, c(n(i).scan.value.summary), 1)) : m("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", wd, [
                    b(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), u(Y, null, le(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    l("div", Sd, [
                      l("span", {
                        class: oe(["km-dot", H(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      l("span", Cd, [
                        O(c(p.module), 1),
                        p.version ? (a(), u(Y, { key: 0 }, [
                          O("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", Id, c(p.status), 1)
                    ]),
                    p.summary ? (a(), u("p", _d, c(p.summary), 1)) : m("", !0),
                    (a(!0), u(Y, null, le(p.findings.filter((g) => g.severity !== "info"), (g) => (a(), u("div", {
                      key: g.id,
                      class: oe(["km-finding", `km-sev-${j(g)}`])
                    }, [
                      b(n(w), {
                        icon: n(Gn)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", $d, [
                        l("div", xd, [
                          l("span", Od, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", Ld, c(g.detail), 1)) : m("", !0),
                        g.location ? (a(), u("div", zd, c(g.location), 1)) : m("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: oe(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: ($) => n(i).acknowledge(g)
                        }, [
                          b(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Ad)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((g) => g.severity !== "info") ? m("", !0) : (a(), u("p", Ed, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Md, [
                    Ke(l("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Hi, n(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = l("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), u("details", Td, [
                  l("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  l("div", Pd, [
                    (a(!0), u(Y, null, le(n(i).notes.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${j(p)}`])
                    }, [
                      b(n(w), {
                        icon: n(Gn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      l("div", Rd, [
                        l("div", Dd, [
                          l("span", Vd, c(p.title), 1)
                        ]),
                        p.detail ? (a(), u("div", Bd, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), u("div", Fd, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [cn, n(i).activeSection.value === "scan"]
              ]),
              Ke(l("section", Ud, [
                l("div", Hd, [
                  b(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = O(" Review & install", -1))
                ]),
                l("div", jd, [
                  l("div", Nd, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).moduleCount.value), 1),
                    d[69] || (d[69] = l("span", null, "modules", -1))
                  ]),
                  l("div", Kd, [
                    b(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[70] || (d[70] = l("span", null, "configured", -1))
                  ]),
                  l("div", qd, [
                    b(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    l("b", null, c(n(i).migrations.value.length), 1),
                    d[71] || (d[71] = l("span", null, "migrations", -1))
                  ]),
                  l("div", Wd, [
                    b(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = l("span", null, "scan findings", -1))
                  ])
                ]),
                l("div", Gd, [
                  d[75] || (d[75] = l("label", { class: "km-label" }, "Migration policy", -1)),
                  b(Bo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Zd, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  n(i).migrations.value.length ? (a(), u("div", Yd, [
                    (a(!0), u(Y, null, le(n(i).migrations.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      b(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      l("span", Xd, c(p.id), 1),
                      d[73] || (d[73] = l("span", { class: "km-grow" }, null, -1)),
                      l("span", Jd, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  l("p", Qd, [
                    b(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                l("details", ec, [
                  d[78] || (d[78] = l("summary", null, "Advanced", -1)),
                  l("div", tc, [
                    l("div", nc, [
                      d[76] || (d[76] = l("span", null, "Installs as", -1)),
                      l("b", oc, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    l("div", ic, [
                      d[77] || (d[77] = l("span", null, "Version", -1)),
                      l("b", sc, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", ac, [
                  l("div", lc, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Y, { key: 0 }, [
                    d[79] || (d[79] = l("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", rc, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", uc, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Y, { key: 1 }, [
                    d[80] || (d[80] = l("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", dc, c(n(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", cc, [
                  d[81] || (d[81] = l("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Y, null, le(n(i).resultExecution.value, (p, g) => (a(), u("div", {
                    key: `${p.step}-${g}`,
                    class: oe(["km-ledger-row", L(p.status)])
                  }, [
                    l("span", pc, c(g + 1), 1),
                    l("span", fc, c(n(i).executionStepLabel(p)), 1),
                    l("span", mc, c(p.status), 1),
                    p.message ? (a(), u("span", bc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                n(i).resultError.value ? (a(), u("div", hc, [
                  n(i).resultCode.value ? (a(), u("span", vc, c(n(i).resultCode.value), 1)) : m("", !0),
                  O(c(n(i).resultError.value), 1)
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
}), Cc = { class: "d-hero" }, Ic = { class: "d-hero-icon" }, _c = { class: "km-grow km-min0" }, $c = { class: "km-row-wrap" }, xc = { class: "d-hero-name" }, Oc = { class: "d-ver" }, Lc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, zc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, Ac = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Ec = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Mc = { class: "d-hero-org" }, Tc = {
  key: 0,
  class: "d-hero-desc"
}, Pc = { class: "d-hero-actions" }, Rc = ["href"], Dc = ["href"], Vc = { class: "d-grid" }, Bc = { class: "d-side" }, Fc = { class: "d-block" }, Uc = { class: "d-row" }, Hc = { class: "d-row-v" }, jc = {
  key: 0,
  class: "d-row"
}, Nc = { class: "d-row-v" }, Kc = {
  key: 1,
  class: "d-row"
}, qc = ["title"], Wc = {
  key: 2,
  class: "d-row"
}, Gc = { class: "d-row-v" }, Zc = {
  key: 3,
  class: "d-row"
}, Yc = {
  key: 4,
  class: "d-row"
}, Xc = { class: "d-row-v" }, Jc = {
  key: 5,
  class: "d-row"
}, Qc = { class: "d-row-v" }, ep = {
  key: 6,
  class: "d-row"
}, tp = { class: "d-row-v" }, np = {
  key: 0,
  class: "d-block"
}, op = { class: "km-pills" }, ip = {
  key: 1,
  class: "d-block"
}, sp = { class: "km-dep-list" }, ap = { class: "km-trunc" }, lp = { class: "km-dim" }, rp = {
  key: 2,
  class: "d-block"
}, up = { class: "km-pills" }, dp = { class: "d-main" }, cp = { class: "d-tabs" }, pp = ["disabled"], fp = {
  key: 0,
  class: "km-dim"
}, mp = { class: "d-tab-body" }, bp = {
  key: 0,
  class: "km-loading"
}, hp = {
  key: 0,
  class: "d-empty"
}, vp = {
  key: 1,
  class: "rm"
}, gp = {
  key: 2,
  class: "km-stack-lg"
}, yp = { key: 0 }, kp = { class: "d-block-title d-accent" }, wp = { class: "km-dim" }, Sp = { class: "km-2col" }, Cp = { class: "d-field-i" }, Ip = { class: "km-grow km-min0" }, _p = { class: "d-cfg-name" }, $p = {
  key: 0,
  class: "d-cfg-desc"
}, xp = { key: 1 }, Op = { class: "d-block-title" }, Lp = { class: "km-2col" }, zp = { class: "d-field-i d-field-i-req" }, Ap = { class: "km-grow km-min0" }, Ep = { class: "d-cfg-name" }, Mp = {
  key: 0,
  class: "d-cfg-desc"
}, Tp = { class: "d-field-i d-field-i-req" }, Pp = { class: "km-grow km-min0" }, Rp = { class: "d-cfg-name" }, Dp = {
  key: 0,
  class: "d-cfg-desc"
}, Vp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Bp = { class: "d-block-title" }, Fp = { key: 0 }, Up = { class: "d-sub" }, Hp = { class: "km-pills" }, jp = {
  key: 1,
  class: "km-muted"
}, Np = {
  key: 1,
  class: "km-muted"
}, Kp = {
  key: 2,
  class: "km-stack"
}, qp = { class: "km-group-head" }, Wp = { class: "km-dim" }, Gp = { class: "km-2col" }, Zp = { class: "d-entry-name" }, Yp = { class: "d-entry-id" }, Xp = {
  key: 0,
  class: "km-muted"
}, Jp = {
  key: 1,
  class: "d-vers"
}, Qp = { class: "d-ver-tag" }, ef = {
  key: 0,
  class: "km-dim"
}, tf = {
  key: 1,
  class: "km-dim km-inline"
}, nf = {
  key: 2,
  class: "km-dim"
}, of = /* @__PURE__ */ Ut({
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
      detailTab: A,
      detailReadme: M,
      detailLoading: j,
      detailVersions: H,
      envVars: K,
      requirements: L,
      entryIcon: R,
      entryName: z,
      entryDesc: d,
      detailGroups: q
    } = t.page, p = N(() => t.page.selected.value);
    return (g, $) => {
      const be = Ae("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ft({ "--accent": n(o) ? n(vn)(n(o)) : "var(--p-primary-color)" })
      }, [
        l("button", {
          class: "d-back",
          onClick: $[0] || ($[0] = //@ts-ignore
          (...U) => n(x) && n(x)(...U))
        }, [
          b(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          $[4] || ($[4] = O(" Back to modules ", -1))
        ]),
        l("header", Cc, [
          l("div", Ic, [
            b(n(w), {
              icon: n(o) ? n(nn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", _c, [
            l("div", $c, [
              l("h2", xc, c(p.value.label), 1),
              l("span", Oc, c(p.value.version || "—"), 1),
              n(fn)(n(o)) ? (a(), u("span", Lc, "app")) : m("", !0),
              p.value.installed ? (a(), u("span", zc, "installed")) : m("", !0),
              n(s) ? (a(), u("span", Ac, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                $[5] || ($[5] = O(" private", -1))
              ])) : m("", !0),
              n(o)?.deprecated ? (a(), u("span", Ec, "deprecated")) : m("", !0)
            ]),
            l("div", Mc, c(p.value.component), 1),
            p.value.description ? (a(), u("p", Tc, c(p.value.description), 1)) : m("", !0),
            l("div", Pc, [
              p.value.installed ? (a(), u(Y, { key: 0 }, [
                n(i) ? (a(), fe(n(ue), {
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
                    $[6] || ($[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), fe(n(ue), {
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
                    $[7] || ($[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(f) ? (a(), fe(n(ue), {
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
                    $[8] || ($[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), fe(n(ue), {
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
                    $[9] || ($[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), fe(n(ue), {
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
                  $[10] || ($[10] = O(" Install ", -1))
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
                $[11] || ($[11] = O(" Repository", -1))
              ], 8, Rc)) : m("", !0),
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
                $[12] || ($[12] = O(" Homepage", -1))
              ], 8, Dc)) : m("", !0)
            ])
          ])
        ]),
        l("div", Vc, [
          l("aside", Bc, [
            l("section", Fc, [
              l("div", Uc, [
                b(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[13] || ($[13] = l("span", { class: "d-row-k" }, "Downloads", -1)),
                l("span", Hc, c(n(gn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", jc, [
                b(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[14] || ($[14] = l("span", { class: "d-row-k" }, "Favorites", -1)),
                l("span", Nc, c(n(o).favorites_count), 1)
              ])) : m("", !0),
              n(o)?.license ? (a(), u("div", Kc, [
                b(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[15] || ($[15] = l("span", { class: "d-row-k" }, "License", -1)),
                l("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Fn)(n(o).license)), 9, qc)
              ])) : m("", !0),
              n(o)?.type ? (a(), u("div", Wc, [
                b(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[16] || ($[16] = l("span", { class: "d-row-k" }, "Type", -1)),
                l("span", Gc, c(n(o).type), 1)
              ])) : m("", !0),
              n(s) ? (a(), u("div", Zc, [
                b(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[17] || ($[17] = l("span", { class: "d-row-k" }, "Visibility", -1)),
                $[18] || ($[18] = l("span", { class: "d-row-v" }, "Private", -1))
              ])) : m("", !0),
              n(o)?.update_time ? (a(), u("div", Yc, [
                b(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[19] || ($[19] = l("span", { class: "d-row-k" }, "Updated", -1)),
                l("span", Xc, c(n(Un)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : m("", !0),
              n(S)?.entry_count ? (a(), u("div", Jc, [
                b(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[20] || ($[20] = l("span", { class: "d-row-k" }, "Entries", -1)),
                l("span", Qc, c(n(S).entry_count), 1)
              ])) : m("", !0),
              n(S)?.size_bytes ? (a(), u("div", ep, [
                b(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                $[21] || ($[21] = l("span", { class: "d-row-k" }, "Size", -1)),
                l("span", tp, c(n(Jt)(n(S).size_bytes)), 1)
              ])) : m("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", np, [
              $[22] || ($[22] = l("div", { class: "d-block-title" }, "Keywords", -1)),
              l("div", op, [
                (a(!0), u(Y, null, le(n(o).keywords, (U) => (a(), u("span", {
                  key: U,
                  class: "provides-pill"
                }, c(U), 1))), 128))
              ])
            ])) : m("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", ip, [
              $[23] || ($[23] = l("div", { class: "d-block-title" }, "Dependencies", -1)),
              l("div", sp, [
                (a(!0), u(Y, null, le(n(S).dependencies, (U, se) => (a(), u("div", {
                  key: se,
                  class: "km-dep"
                }, [
                  l("span", ap, c(U.org) + "/" + c(U.name), 1),
                  l("span", lp, c(U.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", rp, [
              $[24] || ($[24] = l("div", { class: "d-block-title" }, "Lua modules", -1)),
              l("div", up, [
                (a(!0), u(Y, null, le(n(S).lua_modules, (U) => (a(), u("span", {
                  key: U,
                  class: "provides-pill"
                }, c(U), 1))), 128))
              ])
            ])) : m("", !0)
          ]),
          l("main", dp, [
            l("div", cp, [
              l("button", {
                class: oe(["d-tab", { active: n(A) === "readme" }]),
                disabled: !n(M) && !n(j),
                onClick: $[1] || ($[1] = (U) => A.value = "readme")
              }, "Readme", 10, pp),
              l("button", {
                class: oe(["d-tab", { active: n(A) === "overview" }]),
                onClick: $[2] || ($[2] = (U) => A.value = "overview")
              }, "Overview", 2),
              l("button", {
                class: oe(["d-tab", { active: n(A) === "versions" }]),
                onClick: $[3] || ($[3] = (U) => A.value = "versions")
              }, [
                $[25] || ($[25] = O("Versions ", -1)),
                n(H).length ? (a(), u("span", fp, c(n(H).length), 1)) : m("", !0)
              ], 2)
            ]),
            l("div", mp, [
              n(j) ? (a(), u("div", bp, [
                b(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                $[26] || ($[26] = O(" Loading… ", -1))
              ])) : n(A) === "readme" ? (a(), u(Y, { key: 1 }, [
                n(M) ? (a(), u("article", vp, [
                  b(be, { source: n(M) }, null, 8, ["source"])
                ])) : (a(), u("div", hp, [
                  b(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  $[27] || ($[27] = l("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(A) === "overview" ? (a(), u("div", gp, [
                n(K).length ? (a(), u("section", yp, [
                  l("div", kp, [
                    b(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[28] || ($[28] = O(" Environment ", -1)),
                    l("span", wp, c(n(K).length), 1)
                  ]),
                  $[29] || ($[29] = l("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  l("div", Sp, [
                    (a(!0), u(Y, null, le(n(K), (U) => (a(), u("div", {
                      key: U.id,
                      class: "d-field d-field-env"
                    }, [
                      l("span", Cp, [
                        b(n(w), {
                          icon: n(R)(U, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      l("span", Ip, [
                        l("span", _p, c(n(z)(U)), 1),
                        n(d)(U) ? (a(), u("span", $p, c(n(d)(U)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                n(L).length || (n(S)?.requirements || []).length ? (a(), u("section", xp, [
                  l("div", Op, [
                    b(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    $[30] || ($[30] = O(" Requires", -1))
                  ]),
                  $[31] || ($[31] = l("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  l("div", Lp, [
                    n(L).length ? (a(!0), u(Y, { key: 0 }, le(n(L), (U) => (a(), u("div", {
                      key: U.id,
                      class: "d-field d-field-req"
                    }, [
                      l("span", zp, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Ap, [
                        l("span", Ep, c(n(z)(U)), 1),
                        n(d)(U) ? (a(), u("span", Mp, c(n(d)(U)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Y, { key: 1 }, le(n(S).requirements, (U, se) => (a(), u("div", {
                      key: se,
                      class: "d-field d-field-req"
                    }, [
                      l("span", Tp, [
                        b(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      l("span", Pp, [
                        l("span", Rp, c(U.name), 1),
                        U.description ? (a(), u("span", Dp, c(U.description), 1)) : m("", !0),
                        U.default ? (a(), u("span", Vp, "default: " + c(U.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                l("section", null, [
                  l("div", Bp, [
                    b(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    $[32] || ($[32] = O(" Provides", -1))
                  ]),
                  p.value.installed ? n(q).length ? (a(), u("div", Kp, [
                    (a(!0), u(Y, null, le(n(q), (U) => (a(), u("div", {
                      key: U.key
                    }, [
                      l("div", qp, [
                        b(n(w), {
                          icon: U.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(U.label) + " ", 1),
                        l("span", Wp, c(U.items.length), 1)
                      ]),
                      l("div", Gp, [
                        (a(!0), u(Y, null, le(U.items, (se) => (a(), u("div", {
                          key: se.id,
                          class: "d-entry"
                        }, [
                          l("div", Zp, c(se.meta && se.meta.title || n(z)(se)), 1),
                          l("div", Yp, c(se.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Np, "No registry entries.")) : (a(), u("div", Fp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Y, { key: 0 }, [
                      l("p", Up, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      l("div", Hp, [
                        (a(!0), u(Y, null, le(n(S).entry_kinds, (U) => (a(), u("span", {
                          key: U,
                          class: "provides-pill"
                        }, c(U), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", jp, [...$[33] || ($[33] = [
                      O("See the ", -1),
                      l("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Y, { key: 3 }, [
                n(H).length ? (a(), u("div", Jp, [
                  (a(!0), u(Y, null, le(n(H), (U) => (a(), u("div", {
                    key: U.version,
                    class: "d-ver-row"
                  }, [
                    l("span", Qp, c(U.version), 1),
                    U.create_time ? (a(), u("span", ef, c(n(Un)(U.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    $[34] || ($[34] = l("span", { class: "km-grow" }, null, -1)),
                    U.download_count ? (a(), u("span", tf, [
                      b(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(n(gn)(U.download_count)), 1)
                    ])) : m("", !0),
                    U.size_bytes ? (a(), u("span", nf, c(n(Jt)(U.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Xp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), sf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, af = { class: "km-first-boot-title" }, lf = {
  key: 0,
  class: "km-first-boot-msg"
}, rf = { class: "km-first-boot-list" }, uf = { class: "km-first-boot-name" }, df = { class: "km-first-boot-state" }, cf = {
  key: 0,
  class: "km-first-boot-msg"
}, pf = {
  key: 1,
  class: "km-first-boot-msg"
}, ff = {
  key: 2,
  class: "km-first-boot-msg"
}, mf = {
  key: 3,
  class: "km-first-boot-msg"
}, Ho = 3e3, bf = /* @__PURE__ */ Ut({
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
    }), (C, x) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", sf, [
      l("p", af, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", lf, c(o.value.message), 1)) : m("", !0),
      l("ul", rf, [
        (a(!0), u(Y, null, le(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          b(n(w), {
            icon: h[S.status],
            class: oe(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          l("span", uf, c(S.component), 1),
          l("span", df, c(v[S.status]), 1),
          S.message ? (a(), u("span", cf, c(S.message), 1)) : m("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", pf, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", ff, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", mf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), hf = { class: "km" }, vf = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, gf = {
  key: 2,
  class: "km-denied"
}, yf = { class: "km-denied-box" }, kf = {
  key: 3,
  class: "km-scroll"
}, wf = {
  key: 1,
  class: "km-list"
}, Sf = { class: "km-sec-bar km-sec-bar-toolbar" }, Cf = { class: "km-controls" }, If = {
  key: 0,
  class: "km-btn-count"
}, _f = { class: "km-hub-auth-panel" }, $f = { class: "km-hub-auth-row" }, xf = {
  key: 0,
  class: "km-hub-auth-meta"
}, Of = {
  key: 1,
  class: "km-hub-auth-meta"
}, Lf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, zf = { class: "km-hub-auth-org-name" }, Af = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Ef = { class: "km-hub-auth-hint" }, Mf = ["href"], Tf = { class: "km-hub-auth-actions" }, Pf = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Rf = { key: 0 }, Df = {
  key: 1,
  class: "km-msg km-msg-err"
}, Vf = {
  key: 2,
  class: "km-msg"
}, Bf = {
  key: 3,
  class: "km-msg km-msg-err"
}, Ff = {
  key: 4,
  class: "km-loading km-center"
}, Uf = { key: 0 }, Hf = { class: "hub-section-head" }, jf = { class: "feat-grid" }, Nf = ["onClick"], Kf = { class: "feat-icon" }, qf = { class: "feat-body" }, Wf = { class: "km-row-wrap" }, Gf = { class: "feat-name" }, Zf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Yf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Xf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Jf = { class: "feat-org" }, Qf = {
  key: 0,
  class: "feat-desc"
}, em = { class: "feat-meta" }, tm = { class: "meta-pill" }, nm = { class: "meta-pill" }, om = ["title"], im = { class: "hub-section-head" }, sm = { class: "hub-section-title" }, am = { class: "hub-section-sub" }, lm = { class: "mod-grid" }, rm = ["onClick"], um = { class: "mod-icon" }, dm = { class: "mod-body" }, cm = { class: "km-row-wrap" }, pm = { class: "mod-name" }, fm = { class: "mod-version" }, mm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, bm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, hm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, vm = { class: "mod-org" }, gm = {
  key: 0,
  class: "mod-desc"
}, ym = { class: "mod-foot" }, km = { class: "foot-stat" }, wm = {
  key: 0,
  class: "foot-stat"
}, Sm = ["title"], Cm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Im = {
  key: 6,
  class: "km-empty"
}, _m = { class: "km-muted" }, $m = { class: "km-mono" }, xm = {
  key: 7,
  class: "km-empty"
}, Om = {
  key: 8,
  class: "km-empty"
}, Lm = { class: "km-muted" }, zm = { class: "km-mono" }, Am = {
  key: 0,
  class: "km-installed"
}, Em = ["aria-expanded"], Mm = { class: "km-sub" }, Tm = {
  key: 0,
  class: "km-update-count"
}, Pm = {
  key: 1,
  class: "km-update-count"
}, Rm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Dm = {
  key: 1,
  class: "inst-toolbar"
}, Vm = {
  key: 2,
  class: "inst-list"
}, Bm = ["onClick"], Fm = { class: "inst-icon" }, Um = { class: "km-grow km-min0" }, Hm = { class: "km-row-tight" }, jm = { class: "inst-name" }, Nm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Km = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, qm = {
  key: 2,
  class: "km-chip"
}, Wm = ["title"], Gm = { class: "inst-id" }, Zm = {
  key: 0,
  class: "km-dim"
}, Ym = {
  key: 0,
  class: "inst-update-msg"
}, Xm = { class: "inst-ver" }, Jm = { class: "inst-migs" }, Qm = { class: "inst-actions" }, eb = ["disabled", "aria-label", "onClick"], tb = ["disabled", "aria-label", "onClick"], nb = ["title", "aria-label"], ob = ["aria-label", "onClick"], ib = ["title", "aria-label"], sb = {
  key: 3,
  class: "km-empty inst-empty"
}, ab = { class: "km-modal-body" }, lb = { class: "km-uninstall-target" }, rb = { class: "km-mono" }, ub = { class: "km-dim" }, db = {
  key: 0,
  class: "km-msg km-msg-err"
}, cb = {
  key: 0,
  class: "km-code"
}, pb = {
  key: 1,
  class: "km-mt"
}, fb = {
  key: 1,
  class: "km-msg km-msg-info"
}, mb = {
  key: 2,
  class: "km-running"
}, bb = {
  key: 3,
  class: "km-uninstall-preview"
}, hb = {
  key: 0,
  class: "km-msg"
}, vb = {
  key: 1,
  class: "km-preview-block"
}, gb = { class: "km-mono" }, yb = { class: "km-dim" }, kb = {
  key: 2,
  class: "km-preview-block"
}, wb = { class: "km-mono" }, Sb = { class: "km-dim" }, Cb = {
  key: 3,
  class: "km-preview-block"
}, Ib = { class: "km-mono" }, _b = { class: "km-dim" }, $b = {
  key: 4,
  class: "km-ledger"
}, xb = { class: "km-ledger-step" }, Ob = { class: "km-grow" }, Lb = { class: "km-chip" }, zb = {
  key: 0,
  class: "km-ledger-msg"
}, Ab = {
  key: 5,
  class: "km-running"
}, Eb = { class: "km-grow km-running-label" }, Mb = { class: "km-dim" }, Tb = /* @__PURE__ */ Ut({
  __name: "modules",
  setup(e) {
    const t = Wl(), {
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
      hubError: A,
      hubOrgs: M,
      hubIdentity: j,
      hubTokenStored: H,
      hubTokenExpired: K,
      hubTokenIcon: L,
      hubTokenButtonLabel: R,
      hubExpiry: z,
      saveHubToken: d,
      clearHubToken: q,
      selected: p,
      selectedModule: g,
      detailReadme: $,
      detailLoading: be,
      detailTab: U,
      detailVersions: se,
      envVars: Z,
      requirements: F,
      detailGroups: ae,
      versionMeta: T,
      selectedCanUpdate: B,
      selectedUpdateDisabledReason: X,
      selectedCanUninstall: te,
      selectedIsPrivate: J,
      selectedUninstallBlockedReason: ie,
      entryName: he,
      entryDesc: ve,
      entryIcon: Pe,
      openDetail: qe,
      closeDetail: Ht,
      detailInstall: Tt,
      detailUpdate: Re,
      detailUninstall: jt,
      installed: mt,
      installedFilter: We,
      installedKindFilter: bt,
      installedTotal: Je,
      updateScanLoading: Qe,
      updateAllRunning: Ge,
      updateAllError: at,
      availableUpdates: $e,
      installedLoading: De,
      installedError: ht,
      installedOpen: Ve,
      catalog: Pt,
      catalogLoading: I,
      catalogError: E,
      catalogInstalledTotal: D,
      visibleCatalogInstalled: Q,
      browseFilter: ne,
      sortBy: ce,
      availableItems: pe,
      featured: Oe,
      sortedItems: et,
      visibleInstalled: xe,
      catalogItemFor: vt,
      installedAccent: gt,
      installedIcon: Be,
      installedIsRoot: ge,
      installedIsPrivate: yt,
      installedRole: kt,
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
      refreshAll: wt,
      installTarget: Ce,
      closeInstallDialog: St,
      onInstallChanged: Ct,
      openUpdateDialog: rn,
      uninstallDialogOpen: ot,
      uninstallDep: It,
      uninstallPolicy: rt,
      uninstallRunning: Le,
      uninstallPreviewLoading: ze,
      uninstallPreview: Se,
      uninstallExecution: it,
      uninstallCode: He,
      uninstallError: _t,
      uninstallRequiredBy: Kt,
      uninstallBlockedReason: Lt,
      uninstallActionBlockedReason: je,
      uninstallPhase: Ne,
      uninstallElapsedSec: zt,
      openUninstallDialog: qt,
      previewUninstall: $t,
      executionStepLabel: Wt,
      runUninstall: At
    } = t, Gt = V(null);
    return (xt, _) => (a(), u("div", hf, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: oe(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : m("", !0),
      n(r) ? (a(), u("div", vf, [
        b(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        _[12] || (_[12] = O(" Loading modules… ", -1))
      ])) : n(f) ? (a(), u("div", gf, [
        l("div", yf, [
          b(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          _[13] || (_[13] = l("p", { class: "km-denied-title" }, "Admins only", -1)),
          _[14] || (_[14] = l("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", kf, [
        n(p) ? (a(), fe(of, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", wf, [
          b(bf),
          l("section", null, [
            l("div", Sf, [
              l("div", Cf, [
                b(n(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(De) || n(I),
                  onClick: n(wt)
                }, {
                  default: ee(() => [
                    b(n(w), {
                      icon: n(De) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: oe(["km-i", (n(De) || n(I)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[15] || (_[15] = O(" Refresh ", -1))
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
                      class: oe(["km-i", n(Qe) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[16] || (_[16] = O(" Scan updates ", -1))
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
                      class: oe(["km-i", n(Ge) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[17] || (_[17] = O(" Update all ", -1)),
                    n($e).length ? (a(), u("span", If, c(n($e).length), 1)) : m("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                Ke(l("input", {
                  "onUpdate:modelValue": _[0] || (_[0] = (y) => Et(ne) ? ne.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [zn, n(ne)]
                ]),
                b(n(An), {
                  modelValue: n(ce),
                  "onUpdate:modelValue": _[1] || (_[1] = (y) => Et(ce) ? ce.value = y : null),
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
                    severity: n(v) ? "secondary" : n(K) ? "warn" : void 0,
                    outlined: n(v) || n(K),
                    disabled: n(S),
                    onClick: _[2] || (_[2] = (y) => x.value = !n(x))
                  }, {
                    default: ee(() => [
                      b(n(w), {
                        icon: n(L),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      O(" " + c(n(R)) + " ", 1),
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
                    "onUpdate:open": _[5] || (_[5] = (y) => Et(x) ? x.value = y : null),
                    anchor: Gt.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      l("div", _f, [
                        _[21] || (_[21] = l("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(H) ? (a(), u("div", {
                          key: 0,
                          class: oe(["km-hub-auth-active", n(K) && "is-expired"])
                        }, [
                          l("div", $f, [
                            b(n(w), {
                              icon: n(K) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: oe(["km-i-sm", n(K) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            l("span", null, [
                              O(c(n(K) ? "Token expired" : "Token active"), 1),
                              n(j) ? (a(), u(Y, { key: 0 }, [
                                _[18] || (_[18] = O(" — ", -1)),
                                l("strong", null, c(n(j)), 1)
                              ], 64)) : m("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", xf, c(n(k).registry), 1)) : m("", !0),
                          n(z) ? (a(), u("div", Of, "Expires " + c(n(z)), 1)) : m("", !0),
                          n(M).length ? (a(), u("div", Lf, [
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
                              l("span", zf, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", Af, c(y.role), 1)) : m("", !0)
                            ]))), 128))
                          ])) : m("", !0)
                        ], 2)) : m("", !0),
                        l("p", Ef, [
                          O(c(n(H) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(H) ? (a(), u(Y, { key: 0 }, [
                            O("create a new one")
                          ], 64)) : m("", !0),
                          l("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(H) ? "↗" : "Create one →"), 9, Mf)
                        ]),
                        Ke(l("input", {
                          "onUpdate:modelValue": _[3] || (_[3] = (y) => Et(C) ? C.value = y : null),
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
                        l("div", Tf, [
                          b(n(ue), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              b(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: oe(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              O(" " + c(n(S) ? "Saving…" : n(H) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(H) ? (a(), fe(n(ue), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(q)
                          }, {
                            default: ee(() => [
                              b(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              _[20] || (_[20] = O(" Clear ", -1))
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
            n(at) ? (a(), u("div", Pf, [
              O(c(n(at).message) + " ", 1),
              n(at).code ? (a(), u("code", Rf, "(" + c(n(at).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            n(A) ? (a(), u("div", Df, c(n(A)), 1)) : m("", !0),
            !n(v) && n(K) ? (a(), u("div", Vf, "Your Wippy Hub token is expired.")) : m("", !0),
            n(E) ? (a(), u("div", Bf, c(n(E)), 1)) : m("", !0),
            n(I) || n(De) ? (a(), u("div", Ff, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              _[22] || (_[22] = O(" Loading modules… ", -1))
            ])) : n(pe).length > 0 ? (a(), u(Y, { key: 5 }, [
              n(Oe).length ? (a(), u("div", Uf, [
                l("div", Hf, [
                  b(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  _[23] || (_[23] = l("span", { class: "hub-section-title" }, "Most popular", -1)),
                  _[24] || (_[24] = l("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                l("div", jf, [
                  (a(!0), u(Y, null, le(n(Oe), (y) => (a(), u("button", {
                    key: "f" + n(Bn)(y),
                    class: "feat-card",
                    style: Ft({ "--accent": n(vn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    _[26] || (_[26] = l("span", { class: "feat-strip" }, null, -1)),
                    l("span", Kf, [
                      b(n(w), {
                        icon: n(nn)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", qf, [
                      l("span", Wf, [
                        l("span", Gf, c(n(tn)(y)), 1),
                        n(fn)(y) ? (a(), u("span", Zf, "app")) : m("", !0),
                        n(hn)(y) ? (a(), u("span", Yf, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[25] || (_[25] = O(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (a(), u("span", Xf, "deprecated")) : m("", !0)
                      ]),
                      l("span", Jf, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", Qf, c(y.description), 1)) : m("", !0),
                      l("span", em, [
                        l("span", tm, [
                          b(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.latest_version || "?"), 1)
                        ]),
                        l("span", nm, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(gn)(y.total_downloads)), 1)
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
                          O(" " + c(n(Fn)(y.license)), 1)
                        ], 8, om)) : m("", !0)
                      ])
                    ])
                  ], 12, Nf))), 128))
                ])
              ])) : m("", !0),
              l("div", {
                class: oe(n(Oe).length ? "km-mt-sm" : "")
              }, [
                l("div", im, [
                  b(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  l("span", sm, c(n(Oe).length ? "All modules" : "Available"), 1),
                  l("span", am, c(n(pe).length) + " available", 1)
                ]),
                l("div", lm, [
                  (a(!0), u(Y, null, le(n(et), (y) => (a(), u("button", {
                    key: n(Bn)(y),
                    class: "mod-card",
                    style: Ft({ "--accent": n(vn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    l("span", um, [
                      b(n(w), {
                        icon: n(nn)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    l("span", dm, [
                      l("span", cm, [
                        l("span", pm, c(n(tn)(y)), 1),
                        l("span", fm, c(y.latest_version || "—"), 1),
                        n(fn)(y) ? (a(), u("span", mm, "app")) : m("", !0),
                        n(hn)(y) ? (a(), u("span", bm, [
                          b(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[27] || (_[27] = O(" private", -1))
                        ])) : m("", !0),
                        y.deprecated ? (a(), u("span", hm, "deprecated")) : m("", !0)
                      ]),
                      l("span", vm, c(n(Pn)(y)), 1),
                      y.description ? (a(), u("span", gm, c(y.description), 1)) : m("", !0),
                      l("span", ym, [
                        l("span", km, [
                          b(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(gn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", wm, [
                          b(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.favorites_count), 1)
                        ])) : m("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Fn)(y.license)), 9, Sm)) : m("", !0),
                        y.update_time ? (a(), u("span", Cm, c(n(Un)(y.update_time, { maxUnit: "year" })), 1)) : m("", !0)
                      ])
                    ])
                  ], 12, rm))), 128))
                ])
              ], 2)
            ], 64)) : !n(E) && n(Pt).length === 0 ? (a(), u("div", Im, [
              b(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", _m, [
                _[28] || (_[28] = O(" No modules tagged ", -1)),
                l("code", $m, c(n(o)), 1),
                _[29] || (_[29] = O(" are published yet. ", -1))
              ])
            ])) : !n(E) && n(ne) ? (a(), u("div", xm, [..._[30] || (_[30] = [
              l("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(E) ? m("", !0) : (a(), u("div", Om, [
              b(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              l("p", Lm, [
                _[31] || (_[31] = O(" All ", -1)),
                l("code", zm, c(n(o)), 1),
                _[32] || (_[32] = O(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(mt).length > 0 || n(ht) ? (a(), u("section", Am, [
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
              l("span", Mm, [
                O(c(n(xe).length), 1),
                n(xe).length !== n(Je) ? (a(), u(Y, { key: 0 }, [
                  O(" of " + c(n(Je)), 1)
                ], 64)) : m("", !0),
                O(" module" + c(n(xe).length === 1 ? "" : "s"), 1)
              ]),
              n(D) > 0 && n(D) !== n(Je) ? (a(), u("span", Tm, c(n(Q)) + " of " + c(n(D)) + " hub module" + c(n(D) === 1 ? "" : "s"), 1)) : m("", !0),
              n($e).length ? (a(), u("span", Pm, c(n($e).length) + " update" + c(n($e).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Em),
            n(Ve) ? (a(), u(Y, { key: 0 }, [
              n(ht) ? (a(), u("div", Rm, c(n(ht)), 1)) : m("", !0),
              n(mt).length > 0 ? (a(), u("div", Dm, [
                Ke(l("input", {
                  "onUpdate:modelValue": _[7] || (_[7] = (y) => Et(We) ? We.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [zn, n(We)]
                ]),
                b(n(An), {
                  modelValue: n(bt),
                  "onUpdate:modelValue": _[8] || (_[8] = (y) => Et(bt) ? bt.value = y : null),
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
              n(xe).length > 0 ? (a(), u("div", Vm, [
                (a(!0), u(Y, null, le(n(xe), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ft({ "--accent": n(gt)(y) }),
                  onClick: (Ye) => n(qe)(y)
                }, [
                  _[35] || (_[35] = l("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  l("div", Fm, [
                    b(n(w), {
                      icon: n(Be)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  l("div", Um, [
                    l("div", Hm, [
                      l("span", jm, c(y.component), 1),
                      n(fn)(n(vt)(y.component)) ? (a(), u("span", Nm, "app")) : m("", !0),
                      l("span", {
                        class: oe(n(ge)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(kt)(y)), 3),
                      n(yt)(y) ? (a(), u("span", Km, [
                        b(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        _[34] || (_[34] = O(" private", -1))
                      ])) : m("", !0),
                      y.source ? (a(), u("span", qm, c(y.source), 1)) : m("", !0),
                      n(nt)(y) && n(nt)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: oe(["inst-update", n(nt)(y)?.status]),
                        title: n(nt)(y)?.message || ""
                      }, [
                        b(n(w), {
                          icon: n(Dt)(y),
                          class: oe(["km-i-xs", n(lt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(an)(y)), 1)
                      ], 10, Wm)) : m("", !0)
                    ]),
                    l("div", Gm, [
                      O(c(y.id) + " ", 1),
                      n(ke)(y) ? (a(), u("span", Zm, " · " + c(n(ke)(y)), 1)) : m("", !0)
                    ]),
                    n(nt)(y)?.message ? (a(), u("div", Ym, c(n(nt)(y)?.message), 1)) : m("", !0)
                  ]),
                  l("span", Xm, c(n(ct)(y)), 1),
                  l("span", Jm, c(n(Nt)(y)), 1),
                  l("div", Qm, [
                    n(nt)(y)?.status === "available" || n(lt)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(lt)(y) || n(Ge),
                      "aria-label": `Update ${y.component}`,
                      onClick: Ln((Ye) => n(Ue)(y), ["stop"])
                    }, [
                      b(n(w), {
                        icon: n(Dt)(y),
                        class: oe(["km-i", n(lt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, eb)) : n(Fe)(y) ? (a(), u("button", {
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
                    ], 8, tb)) : (a(), u("button", {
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
                    ], 8, nb)),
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
                    ], 8, ob)) : (a(), u("button", {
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
                    ], 8, ib))
                  ]),
                  b(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Bm))), 128))
              ])) : n(mt).length > 0 ? (a(), u("div", sb, [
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
      n(Ce) ? (a(), fe(Sc, {
        key: 4,
        open: !0,
        mode: n(Ce).mode,
        component: n(Ce).component,
        version: n(Ce).version,
        "current-id": n(Ce).currentId,
        "catalog-item": n(Ce).catalogItem,
        "installed-dep": n(Ce).installedDep,
        onClose: n(St),
        onChanged: n(Ct)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      b(n(oi), {
        visible: n(ot),
        "onUpdate:visible": _[11] || (_[11] = (y) => Et(ot) ? ot.value = y : null),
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
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          b(n(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(Le) || n(ze),
            onClick: n($t)
          }, {
            default: ee(() => [
              b(n(w), {
                icon: n(ze) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", n(ze) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[51] || (_[51] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          b(n(ue), {
            size: "small",
            severity: "danger",
            disabled: !!n(je),
            title: n(je) || void 0,
            onClick: n(At)
          }, {
            default: ee(() => [
              b(n(w), {
                icon: n(Le) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", n(Le) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[52] || (_[52] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          l("div", ab, [
            l("p", lb, [
              _[38] || (_[38] = O(" Uninstall ", -1)),
              l("code", rb, c(n(It)?.component), 1),
              l("span", ub, "(" + c(n(It)?.id) + ")", 1)
            ]),
            l("div", null, [
              _[39] || (_[39] = l("label", { class: "km-label" }, "Migration policy", -1)),
              b(n(An), {
                modelValue: n(rt),
                "onUpdate:modelValue": _[9] || (_[9] = (y) => Et(rt) ? rt.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              _[40] || (_[40] = l("p", { class: "km-req-desc" }, [
                O("Default "),
                l("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                l("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(_t) ? (a(), u("div", db, [
              n(He) ? (a(), u("span", cb, c(n(He)), 1)) : m("", !0),
              O(c(n(_t)) + " ", 1),
              n(Kt).length ? (a(), u("div", pb, "required by: " + c(n(Kt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            n(Lt) ? (a(), u("div", fb, [
              _[41] || (_[41] = l("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(n(Lt)), 1)
            ])) : m("", !0),
            n(ze) ? (a(), u("div", mb, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              _[42] || (_[42] = l("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Se) ? (a(), u("div", bb, [
              n(Se).warnings?.length ? (a(), u("div", hb, [
                (a(!0), u(Y, null, le(n(Se).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : m("", !0),
              n(Se).removed?.length ? (a(), u("div", vb, [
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
                  l("span", gb, c(y.name || y.component), 1),
                  _[43] || (_[43] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", yb, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Se).kept?.length ? (a(), u("div", kb, [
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
                  l("span", wb, c(y.name || y.component), 1),
                  _[45] || (_[45] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", Sb, c(y.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Se).kept_under_uncertainty?.length ? (a(), u("div", Cb, [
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
                  l("span", Ib, c(y.name || y.component), 1),
                  _[47] || (_[47] = l("span", { class: "km-grow" }, null, -1)),
                  l("span", _b, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            n(it).length ? (a(), u("div", $b, [
              _[49] || (_[49] = l("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Y, null, le(n(it), (y, Ye) => (a(), u("div", {
                key: `${y.step}-${Ye}`,
                class: oe(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                l("span", xb, c(Ye + 1), 1),
                l("span", Ob, c(n(Wt)(y)), 1),
                l("span", Lb, c(y.status), 1),
                y.message ? (a(), u("span", zb, c(y.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            n(Le) ? (a(), u("div", Ab, [
              b(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              l("span", Eb, c(n(Ne)), 1),
              l("span", Mb, c(n(zt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Ub = {
  rootComponent: Tb,
  plugins: [Vi]
};
export {
  Ub as mountConfig
};
//# sourceMappingURL=lazy-mount-CQbI-3Qz.js.map
