import { s as Ft, B as Pt, a as pi, b as on, c as ln, f as It, R as Lo, L as mi, d as He, v as nn, e as Yi, U as Zi, I as Ro, g as Xi, r as fi, h as Ji, i as vi, j as hi, C as Qi, k as es, S as bi, _ as ts, x as an, m as ns, z as gi, n as jn, o as vn, T as hn, F as os, M as Do, p as is, q as ss, Y as as, t as ls, u as rs, D as us, O as ds, $ as cs, J as ps, w as tn, y as ms, P as fs } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as X, createElementVNode as u, renderSlot as me, createTextVNode as P, toDisplayString as c, resolveComponent as Me, resolveDirective as Ao, withDirectives as ge, createBlock as le, resolveDynamicComponent as kn, withCtx as te, createCommentVNode as f, normalizeClass as ne, computed as H, createVNode as b, Transition as yi, Fragment as Q, renderList as ve, normalizeProps as vs, createSlots as ki, withModifiers as Wt, defineComponent as at, unref as n, ref as R, watch as Xe, nextTick as Vt, onMounted as En, onBeforeUnmount as Jn, normalizeStyle as Et, onUnmounted as Qn, getCurrentInstance as hs, useId as bs, vModelText as wi, vShow as bn, vModelCheckbox as gs, withKeys as ys, isRef as Dt } from "vue";
import { Icon as _ } from "@iconify/vue";
import { s as ks, m as Kn, r as $t, a as zo, b as wn, c as qn, K as Te, e as Ne, d as vo, f as ws, i as Vo, u as Cs, g as Bo, h as Ss, j as _s, k as Wn, l as Is, n as $s, o as xs, p as Os, q as Ls, t as Ci, v as Eo, w as As, x as zs, y as Cn, z as eo, A as Vn, B as ke, C as Es, D as Ps, E as Ms, F as Ts, G as Rs, H as to, I as Sn, J as Si, L as sn, _ as Fo } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
import { on as _i, api as no, loadByTagName as Ii, host as $i } from "@wippy-fe/proxy";
var oo = {
  name: "SpinnerIcon",
  extends: Ft
};
function Ds(e) {
  return Us(e) || Fs(e) || Bs(e) || Vs();
}
function Vs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bs(e, t) {
  if (e) {
    if (typeof e == "string") return ho(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ho(e, t) : void 0;
  }
}
function Fs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Us(e) {
  if (Array.isArray(e)) return ho(e);
}
function ho(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Hs(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ds(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
oo.render = Hs;
var Ns = `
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
`, js = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": on(o.value) && String(o.value).length === 1,
      "p-badge-dot": pi(o.value) && !s.$slots.default,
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
}, Ks = Pt.extend({
  name: "badge",
  style: Ns,
  classes: js
}), qs = {
  name: "BaseBadge",
  extends: ln,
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
  style: Ks,
  provide: function() {
    return {
      $pcBadge: this,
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
function Uo(e, t, o) {
  return (t = Ws(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ws(e) {
  var t = Gs(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Gs(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xi = {
  name: "Badge",
  extends: qs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(Uo(Uo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Ys = ["data-p"];
function Zs(e, t, o, s, i, l) {
  return a(), r("span", X({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [me(e.$slots, "default", {}, function() {
    return [P(c(e.value), 1)];
  })], 16, Ys);
}
xi.render = Zs;
var Xs = `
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
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
}
function _t(e, t, o) {
  return (t = Js(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Js(e) {
  var t = Qs(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Qs(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ea = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", _t(_t(_t(_t(_t(_t(_t(_t(_t({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", _t({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, ta = Pt.extend({
  name: "button",
  style: Xs,
  classes: ea
}), na = {
  name: "BaseButton",
  extends: ln,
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
  style: ta,
  provide: function() {
    return {
      $pcButton: this,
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
function Ze(e, t, o) {
  return (t = oa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function oa(e) {
  var t = ia(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function ia(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var de = {
  name: "Button",
  extends: na,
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
      return X(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return pi(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return It(Ze(Ze(Ze(Ze(Ze(Ze(Ze(Ze(Ze(Ze({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return It(Ze(Ze({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return It(Ze(Ze({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: oo,
    Badge: xi
  },
  directives: {
    ripple: Lo
  }
}, sa = ["data-p"], aa = ["data-p"];
function la(e, t, o, s, i, l) {
  var m = Me("SpinnerIcon"), v = Me("Badge"), h = Ao("ripple");
  return e.asChild ? me(e.$slots, "default", {
    key: 1,
    class: ne(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : ge((a(), le(kn(e.as), X({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: te(function() {
      return [me(e.$slots, "default", {}, function() {
        return [e.loading ? me(e.$slots, "loadingicon", X({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", X({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), le(m, X({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : me(e.$slots, "icon", X({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", X({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, sa)) : f("", !0)];
        }), e.label ? (a(), r("span", X({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, aa)) : f("", !0), e.badge ? (a(), le(v, {
          key: 3,
          value: e.badge,
          class: ne(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : f("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[h]]);
}
de.render = la;
var Po = {
  name: "TimesIcon",
  extends: Ft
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
    if (typeof e == "string") return bo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? bo(e, t) : void 0;
  }
}
function ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function pa(e) {
  if (Array.isArray(e)) return bo(e);
}
function bo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ma(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ra(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Po.render = ma;
var Oi = {
  name: "WindowMaximizeIcon",
  extends: Ft
};
function fa(e) {
  return ga(e) || ba(e) || ha(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ha(e, t) {
  if (e) {
    if (typeof e == "string") return go(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? go(e, t) : void 0;
  }
}
function ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ga(e) {
  if (Array.isArray(e)) return go(e);
}
function go(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ya(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fa(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Oi.render = ya;
var Li = {
  name: "WindowMinimizeIcon",
  extends: Ft
};
function ka(e) {
  return _a(e) || Sa(e) || Ca(e) || wa();
}
function wa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ca(e, t) {
  if (e) {
    if (typeof e == "string") return yo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? yo(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _a(e) {
  if (Array.isArray(e)) return yo(e);
}
function yo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ia(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ka(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Li.render = Ia;
var $a = Pt.extend({
  name: "focustrap-directive"
}), xa = Yi.extend({
  style: $a
});
function xn(e) {
  "@babel/helpers - typeof";
  return xn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, xn(e);
}
function Ho(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function No(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ho(Object(o), !0).forEach(function(s) {
      Oa(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ho(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Oa(e, t, o) {
  return (t = La(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function La(e) {
  var t = Aa(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function Aa(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var za = xa.extend("focustrap", {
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
      var s = this, i = o.value || {}, l = i.onFocusIn, m = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(v) {
        v.forEach(function(h) {
          if (h.type === "childList" && !t.contains(document.activeElement)) {
            var k = function(A) {
              var L = Ro(A) ? Ro(A, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? A : nn(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : nn(A);
              return on(L) ? L : A.nextSibling && k(A.nextSibling);
            };
            He(k(h.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(v) {
        return l && l(v);
      }, t.$_pfocustrap_focusoutlistener = function(v) {
        return m && m(v);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: No(No({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, m = s.firstFocusableSelector, v = m === void 0 ? "" : m, h = s.autoFocus, k = h === void 0 ? !1 : h, $ = nn(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !$ && ($ = nn(t, this.getComputedSelector(v))), He($);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? nn(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      He(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? mi(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      He(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, m = l === void 0 ? 0 : l, v = i.firstFocusableSelector, h = v === void 0 ? "" : v, k = i.lastFocusableSelector, $ = k === void 0 ? "" : k, A = function(g) {
        return Zi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: m,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: g?.bind(s)
        });
      }, L = A(this.onFirstHiddenElementFocus), x = A(this.onLastHiddenElementFocus);
      L.$_pfocustrap_lasthiddenfocusableelement = x, L.$_pfocustrap_focusableselector = h, L.setAttribute("data-pc-section", "firstfocusableelement"), x.$_pfocustrap_firsthiddenfocusableelement = L, x.$_pfocustrap_focusableselector = $, x.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(L), t.append(x);
    }
  }
});
function jo() {
  Ji({
    variableName: fi("scrollbar.width").name
  });
}
function Ko() {
  Xi({
    variableName: fi("scrollbar.width").name
  });
}
var Ea = `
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
`, Pa = {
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
}, Ma = {
  mask: function(t) {
    var o = t.props, s = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = s.find(function(l) {
      return l === o.position;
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
}, Ta = Pt.extend({
  name: "dialog",
  style: Ea,
  classes: Ma,
  inlineStyles: Pa
}), Ra = {
  name: "BaseDialog",
  extends: ln,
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
  style: Ta,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, Ai = {
  name: "Dialog",
  extends: Ra,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: H(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && an.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && an.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && ns(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), He(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && an.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && He(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? jo() : Ko());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && jo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ko();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", ts(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && bi(document.body, {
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
          var s = hi(t.container), i = Qi(t.container), l = o.pageX - t.lastPageX, m = o.pageY - t.lastPageY, v = t.container.getBoundingClientRect(), h = v.left + l, k = v.top + m, $ = es(), A = getComputedStyle(t.container), L = parseFloat(A.marginLeft), x = parseFloat(A.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < $.width && (t.lastPageX = o.pageX, t.container.style.left = h - L + "px"), k >= t.minY && k + i < $.height && (t.lastPageY = o.pageY, t.container.style.top = k - x + "px")) : (t.lastPageX = o.pageX, t.container.style.left = h - L + "px", t.lastPageY = o.pageY, t.container.style.top = k - x + "px");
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
      return It({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Lo,
    focustrap: za
  },
  components: {
    Button: de,
    Portal: vi,
    WindowMinimizeIcon: Li,
    WindowMaximizeIcon: Oi,
    TimesIcon: Po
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
function qo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Wo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? qo(Object(o), !0).forEach(function(s) {
      Da(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : qo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Da(e, t, o) {
  return (t = Va(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Va(e) {
  var t = Ba(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function Ba(e, t) {
  if (On(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Fa = ["data-p"], Ua = ["aria-labelledby", "aria-modal", "data-p"], Ha = ["id"], Na = ["data-p"];
function ja(e, t, o, s, i, l) {
  var m = Me("Button"), v = Me("Portal"), h = Ao("focustrap");
  return a(), le(v, {
    appendTo: e.appendTo
  }, {
    default: te(function() {
      return [i.containerVisible ? (a(), r("div", X({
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
      }, e.ptm("mask")), [b(yi, X({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: te(function() {
          return [e.visible ? ge((a(), r("div", X({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? me(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function($) {
              return l.maximize($);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(Q, {
            key: 1
          }, [e.showHeader ? (a(), r("div", X({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [me(e.$slots, "header", {
            class: ne(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", X({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, Ha)) : f("", !0)];
          }), u("div", X({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? me(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function($) {
              return l.maximize($);
            }
          }, function() {
            return [b(m, X({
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
              icon: te(function(k) {
                return [me(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), le(kn(l.maximizeIconComponent), X({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : f("", !0), e.closable ? me(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [b(m, X({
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
              icon: te(function(k) {
                return [me(e.$slots, "closeicon", {}, function() {
                  return [(a(), le(kn(e.closeIcon ? "span" : "TimesIcon"), X({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : f("", !0)], 16)], 16)) : f("", !0), u("div", X({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Wo(Wo({}, e.contentProps), e.ptm("content"))), [me(e.$slots, "default")], 16, Na), e.footer || e.$slots.footer ? (a(), r("div", X({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [me(e.$slots, "footer", {}, function() {
            return [P(c(e.footer), 1)];
          })], 16)) : f("", !0)], 64))], 16, Ua)), [[h, {
            disabled: !e.modal
          }]]) : f("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Fa)) : f("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Ai.render = ja;
var zi = {
  name: "BlankIcon",
  extends: Ft
};
function Ka(e) {
  return Ya(e) || Ga(e) || Wa(e) || qa();
}
function qa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Wa(e, t) {
  if (e) {
    if (typeof e == "string") return ko(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ko(e, t) : void 0;
  }
}
function Ga(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ya(e) {
  if (Array.isArray(e)) return ko(e);
}
function ko(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Za(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ka(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
zi.render = Za;
var Ei = {
  name: "CheckIcon",
  extends: Ft
};
function Xa(e) {
  return tl(e) || el(e) || Qa(e) || Ja();
}
function Ja() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qa(e, t) {
  if (e) {
    if (typeof e == "string") return wo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? wo(e, t) : void 0;
  }
}
function el(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function tl(e) {
  if (Array.isArray(e)) return wo(e);
}
function wo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function nl(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Xa(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ei.render = nl;
var Pi = {
  name: "ChevronDownIcon",
  extends: Ft
};
function ol(e) {
  return ll(e) || al(e) || sl(e) || il();
}
function il() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function sl(e, t) {
  if (e) {
    if (typeof e == "string") return Co(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? Co(e, t) : void 0;
  }
}
function al(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ll(e) {
  if (Array.isArray(e)) return Co(e);
}
function Co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function rl(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ol(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Pi.render = rl;
var Mi = {
  name: "SearchIcon",
  extends: Ft
};
function ul(e) {
  return ml(e) || pl(e) || cl(e) || dl();
}
function dl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function cl(e, t) {
  if (e) {
    if (typeof e == "string") return So(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? So(e, t) : void 0;
  }
}
function pl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ml(e) {
  if (Array.isArray(e)) return So(e);
}
function So(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function fl(e, t, o, s, i, l) {
  return a(), r("svg", X({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ul(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Mi.render = fl;
var vl = `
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
`, hl = {
  root: "p-iconfield"
}, bl = Pt.extend({
  name: "iconfield",
  style: vl,
  classes: hl
}), gl = {
  name: "BaseIconField",
  extends: ln,
  style: bl,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Ti = {
  name: "IconField",
  extends: gl,
  inheritAttrs: !1
};
function yl(e, t, o, s, i, l) {
  return a(), r("div", X({
    class: e.cx("root")
  }, e.ptmi("root")), [me(e.$slots, "default")], 16);
}
Ti.render = yl;
var kl = {
  root: "p-inputicon"
}, wl = Pt.extend({
  name: "inputicon",
  classes: kl
}), Cl = {
  name: "BaseInputIcon",
  extends: ln,
  style: wl,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Ri = {
  name: "InputIcon",
  extends: Cl,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Sl(e, t, o, s, i, l) {
  return a(), r("span", X({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [me(e.$slots, "default")], 16);
}
Ri.render = Sl;
var Di = {
  name: "BaseInput",
  extends: ks,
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
}, _l = `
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
`, Il = {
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
}, $l = Pt.extend({
  name: "inputtext",
  style: _l,
  classes: Il
}), xl = {
  name: "BaseInputText",
  extends: Di,
  style: $l,
  provide: function() {
    return {
      $pcInputText: this,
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
function Ol(e, t, o) {
  return (t = Ll(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ll(e) {
  var t = Al(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function Al(e, t) {
  if (Ln(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Ln(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Vi = {
  name: "InputText",
  extends: xl,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return X(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return It(Ol({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, zl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function El(e, t, o, s, i, l) {
  return a(), r("input", X({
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
  }, l.attrs), null, 16, zl);
}
Vi.render = El;
var Pl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Ml = `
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
`, Go = Pt.extend({
  name: "virtualscroller",
  css: Ml,
  style: Pl
}), Tl = {
  name: "BaseVirtualScroller",
  extends: ln,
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
  style: Go,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Go.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function An(e) {
  "@babel/helpers - typeof";
  return An = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, An(e);
}
function Yo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function gn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Yo(Object(o), !0).forEach(function(s) {
      Bi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Yo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Bi(e, t, o) {
  return (t = Rl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Rl(e) {
  var t = Dl(e, "string");
  return An(t) == "symbol" ? t : t + "";
}
function Dl(e, t) {
  if (An(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (An(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Fi = {
  name: "VirtualScroller",
  extends: Tl,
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
      jn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = vn(this.element), this.defaultHeight = hn(this.element), this.defaultContentWidth = vn(this.content), this.defaultContentHeight = hn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), m = i ? t.every(function(p) {
        return p > -1;
      }) : t > -1;
      if (m) {
        var v = this.first, h = this.element, k = h.scrollTop, $ = k === void 0 ? 0 : k, A = h.scrollLeft, L = A === void 0 ? 0 : A, x = this.calculateNumItems(), S = x.numToleratedItems, g = this.getContentPosition(), M = this.itemSize, F = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, ee = arguments.length > 1 ? arguments[1] : void 0;
          return C <= ee ? 0 : C;
        }, z = function(C, ee, re) {
          return C * ee + re;
        }, V = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, ee = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: C,
            top: ee,
            behavior: s
          });
        }, D = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, B = !1;
        i ? (D = {
          rows: F(t[0], S[0]),
          cols: F(t[1], S[1])
        }, V(z(D.cols, M[1], g.left), z(D.rows, M[0], g.top)), B = this.lastScrollPos.top !== $ || this.lastScrollPos.left !== L, d = D.rows !== v.rows || D.cols !== v.cols) : (D = F(t, S), l ? V(z(D, M, g.left), $) : V(L, z(D, M, g.top)), B = this.lastScrollPos !== (l ? L : $), d = D !== v), this.isRangeChanged = d, B && (this.first = D);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), m = this.isHorizontal(), v = l ? t.every(function(M) {
          return M > -1;
        }) : t > -1;
        if (v) {
          var h = this.getRenderedRange(), k = h.first, $ = h.viewport, A = function() {
            var F = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, z = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: F,
              top: z,
              behavior: i
            });
          }, L = o === "to-start", x = o === "to-end";
          if (L) {
            if (l)
              $.first.rows - k.rows > t[0] ? A($.first.cols * this.itemSize[1], ($.first.rows - 1) * this.itemSize[0]) : $.first.cols - k.cols > t[1] && A(($.first.cols - 1) * this.itemSize[1], $.first.rows * this.itemSize[0]);
            else if ($.first - k > t) {
              var S = ($.first - 1) * this.itemSize;
              m ? A(S, 0) : A(0, S);
            }
          } else if (x) {
            if (l)
              $.last.rows - k.rows <= t[0] + 1 ? A($.first.cols * this.itemSize[1], ($.first.rows + 1) * this.itemSize[0]) : $.last.cols - k.cols <= t[1] + 1 && A(($.first.cols + 1) * this.itemSize[1], $.first.rows * this.itemSize[0]);
            else if ($.last - k <= t + 1) {
              var g = ($.first + 1) * this.itemSize;
              m ? A(g, 0) : A(0, g);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(A, L) {
        return Math.floor(A / (L || A));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), m = this.element, v = m.scrollTop, h = m.scrollLeft;
        if (i)
          o = {
            rows: t(v, this.itemSize[0]),
            cols: t(h, this.itemSize[1])
          }, s = {
            rows: o.rows + this.numItemsInViewport.rows,
            cols: o.cols + this.numItemsInViewport.cols
          };
        else {
          var k = l ? h : v;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, m = this.element ? this.element.offsetHeight - i.top : 0, v = function(L, x) {
        return Math.ceil(L / (x || L));
      }, h = function(L) {
        return Math.ceil(L / 2);
      }, k = t ? {
        rows: v(m, s[0]),
        cols: v(l, s[1])
      } : v(o ? l : m, s), $ = this.d_numToleratedItems || (t ? [h(k.rows), h(k.cols)] : h(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: $
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, m = i.numToleratedItems, v = function($, A, L) {
        var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast($ + A + ($ < L ? 2 : 3) * L, x);
      }, h = o ? {
        rows: v(s.rows, l.rows, m[0]),
        cols: v(s.cols, l.cols, m[1], !0)
      } : v(s, l, m);
      this.last = h, this.numItemsInViewport = l, this.d_numToleratedItems = m, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
        length: l.rows
      }).map(function() {
        return Array.from({
          length: l.cols
        });
      }) : Array.from({
        length: l
      })), this.lazy && Promise.resolve().then(function() {
        var k;
        t.lazyLoadState = {
          first: t.step ? o ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : h, ((k = t.items) === null || k === void 0 ? void 0 : k.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var o = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [vn(t.element), hn(t.element)], m = l[0], v = l[1];
          (o || s) && (t.element.style.width = m < t.defaultWidth ? m + "px" : t.scrollWidth || t.defaultWidth + "px"), (o || i) && (t.element.style.height = v < t.defaultHeight ? v + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, o, s = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, i = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(i ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((o = this.items) === null || o === void 0 ? void 0 : o.length) || 0, s) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), o = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), s = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), i = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), l = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: o,
          right: s,
          top: i,
          bottom: l,
          x: o + s,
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), m = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), v = function(k, $) {
          return t.element.style[k] = $;
        };
        o || s ? (v("height", m), v("width", l)) : v("height", m);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), m = function(h, k, $) {
          var A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = gn(gn({}, t.spacerStyle), Bi({}, "".concat(h), (k || []).length * $ + A + "px"));
        };
        s ? (m("height", o, this.itemSize[0], l.y), m("width", this.columns || o[1], this.itemSize[1], l.x)) : i ? m("width", this.columns || o, this.itemSize, l.x) : m("height", o, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, m = function($, A) {
          return $ * A;
        }, v = function() {
          var $ = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = gn(gn({}, o.contentStyle), {
            transform: "translate3d(".concat($, "px, ").concat(A, "px, 0)")
          });
        };
        if (s)
          v(m(l.cols, this.itemSize[1]), m(l.rows, this.itemSize[0]));
        else {
          var h = m(l, this.itemSize);
          i ? v(h, 0) : v(0, h);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), m = this.getContentPosition(), v = function(ae, ue) {
        return ae ? ae > ue ? ae - ue : ae : 0;
      }, h = function(ae, ue) {
        return Math.floor(ae / (ue || ae));
      }, k = function(ae, ue, Z, j, w, ce) {
        return ae <= w ? w : ce ? Z - j - w : ue + w - 1;
      }, $ = function(ae, ue, Z, j, w, ce, W, fe) {
        if (ae <= ce) return 0;
        var _e = Math.max(0, W ? ae < ue ? Z : ae - ce : ae > ue ? Z : ae - 2 * ce), Oe = o.getLast(_e, fe);
        return _e > Oe ? Oe - w : _e;
      }, A = function(ae, ue, Z, j, w, ce) {
        var W = ue + j + 2 * w;
        return ae >= w && (W += w + 1), o.getLast(W, ce);
      }, L = v(s.scrollTop, m.top), x = v(s.scrollLeft, m.left), S = i ? {
        rows: 0,
        cols: 0
      } : 0, g = this.last, M = !1, F = this.lastScrollPos;
      if (i) {
        var z = this.lastScrollPos.top <= L, V = this.lastScrollPos.left <= x;
        if (!this.appendOnly || this.appendOnly && (z || V)) {
          var D = {
            rows: h(L, this.itemSize[0]),
            cols: h(x, this.itemSize[1])
          }, d = {
            rows: k(D.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: k(D.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V)
          };
          S = {
            rows: $(D.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: $(D.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V, !0)
          }, g = {
            rows: A(D.rows, S.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: A(D.cols, S.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, M = S.rows !== this.first.rows || g.rows !== this.last.rows || S.cols !== this.first.cols || g.cols !== this.last.cols || this.isRangeChanged, F = {
            top: L,
            left: x
          };
        }
      } else {
        var B = l ? x : L, p = this.lastScrollPos <= B;
        if (!this.appendOnly || this.appendOnly && p) {
          var C = h(B, this.itemSize), ee = k(C, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          S = $(C, ee, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), g = A(C, S, this.last, this.numItemsInViewport, this.d_numToleratedItems), M = S !== this.first || g !== this.last || this.isRangeChanged, F = B;
        }
      }
      return {
        first: S,
        last: g,
        isRangeChanged: M,
        scrollPos: F
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, l = o.isRangeChanged, m = o.scrollPos;
      if (l) {
        var v = {
          first: s,
          last: i
        };
        if (this.setContentPosition(v), this.first = s, this.last = i, this.lastScrollPos = m, this.$emit("scroll-index-change", v), this.lazy && this.isPageChanged(s)) {
          var h, k, $ = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, A = this.lazyLoadState.first !== $.first || this.lazyLoadState.last !== $.last;
          A && this.$emit("lazy-load", $), this.lazyLoadState = $;
        }
      }
    },
    onScroll: function(t) {
      var o = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var s = this.onScrollPositionChange(t), i = s.isRangeChanged, l = i || (this.step ? this.isPageChanged() : !1);
            l && (this.d_loading = !0);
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
        if (jn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [vn(t.element), hn(t.element)], m = l[0], v = l[1], h = m !== t.defaultWidth, k = v !== t.defaultHeight, $ = o ? h || k : i ? h : s ? k : !1;
          $ && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = m, t.defaultHeight = v, t.defaultContentWidth = vn(t.content), t.defaultContentHeight = hn(t.content), t.init());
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
      return gn({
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
      this.content = t || this.content || gi(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: oo
  }
}, Vl = ["tabindex"];
function Bl(e, t, o, s, i, l) {
  var m = Me("SpinnerIcon");
  return e.disabled ? (a(), r(Q, {
    key: 1
  }, [me(e.$slots, "default"), me(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), r("div", X({
    key: 0,
    ref: l.elementRef,
    class: l.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return l.onScroll && l.onScroll.apply(l, arguments);
    })
  }, e.ptmi("root")), [me(e.$slots, "content", {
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
    return [u("div", X({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(Q, null, ve(l.loadedItems, function(v, h) {
      return me(e.$slots, "item", {
        key: h,
        item: v,
        options: l.getOptions(h)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", X({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : f("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", X({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Q, {
    key: 0
  }, ve(i.loaderArr, function(v, h) {
    return me(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : f("", !0), me(e.$slots, "loadingicon", {}, function() {
    return [b(m, X({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : f("", !0)], 16, Vl));
}
Fi.render = Bl;
var Fl = `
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
`, Ul = {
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
    var o = t.instance, s = t.props, i = t.state, l = t.option, m = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": o.isSelected(l) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === m,
      "p-disabled": o.isOptionDisabled(l)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, Hl = Pt.extend({
  name: "select",
  style: Fl,
  classes: Ul
}), Nl = {
  name: "BaseSelect",
  extends: Di,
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
  style: Hl,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function zn(e) {
  "@babel/helpers - typeof";
  return zn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, zn(e);
}
function jl(e) {
  return Gl(e) || Wl(e) || ql(e) || Kl();
}
function Kl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ql(e, t) {
  if (e) {
    if (typeof e == "string") return _o(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? _o(e, t) : void 0;
  }
}
function Wl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Gl(e) {
  if (Array.isArray(e)) return _o(e);
}
function _o(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Zo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Xo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zo(Object(o), !0).forEach(function(s) {
      Kt(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Zo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Kt(e, t, o) {
  return (t = Yl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Yl(e) {
  var t = Zl(e, "string");
  return zn(t) == "symbol" ? t : t + "";
}
function Zl(e, t) {
  if (zn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (zn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Un = {
  name: "Select",
  extends: Nl,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (an.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? tn(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? tn(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? tn(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? tn(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return tn(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return tn(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var o = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return o.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && He(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && He(o.$refs.focusInput);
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
      if (cs())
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
          !s && ps(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && He(o.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var o = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, o);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && on(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? nn(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      He(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? mi(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      He(o);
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
      ds.emit("overlay-click", {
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (He(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      an.set("overlay", t, this.$primevue.config.zIndex.overlay), bi(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && He(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && He(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      an.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? rs(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = hi(this.$el) + "px", us(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new ls(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !as() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var o = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        o && jn(o) && (this.labelClickListener = function() {
          He(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && jn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return ss(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return on(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return is(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Do(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? Do(this.visibleOptions.slice(0, t), function(i) {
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
      var i = -1, l = !1;
      return on(this.searchValue) && (i = this.visibleOptions.findIndex(function(m) {
        return s.isOptionExactMatched(m);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(m) {
        return s.isOptionStartsWith(m);
      })), i !== -1 && (l = !0), i === -1 && this.focusedOptionIndex === -1 && (i = this.findFirstFocusedOptionIndex()), i !== -1 && this.changeFocusedOptionIndex(t, i)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        s.searchValue = "", s.searchTimeout = null;
      }, 500), l;
    },
    changeFocusedOptionIndex: function(t, o) {
      this.focusedOptionIndex !== o && (this.focusedOptionIndex = o, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[o], !1));
    },
    scrollInView: function() {
      var t = this, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = gi(t.list, 'li[id="'.concat(s, '"]'));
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
      return (t || []).reduce(function(s, i, l) {
        s.push({
          optionGroup: i,
          group: !0,
          index: l
        });
        var m = o.getOptionGroupChildren(i);
        return m && m.forEach(function(v) {
          return s.push(v);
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
        var s = os.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(m) {
            var v = t.getOptionGroupChildren(m), h = v.filter(function(k) {
              return s.includes(k);
            });
            h.length > 0 && l.push(Xo(Xo({}, m), {}, Kt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", jl(h))));
          }), this.flatOptions(l);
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
      return on(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return It(Kt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return It(Kt(Kt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return It(Kt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return It(Kt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: Lo
  },
  components: {
    InputText: Vi,
    VirtualScroller: Fi,
    Portal: vi,
    InputIcon: Ri,
    IconField: Ti,
    TimesIcon: Po,
    ChevronDownIcon: Pi,
    SpinnerIcon: oo,
    SearchIcon: Mi,
    CheckIcon: Ei,
    BlankIcon: zi
  }
}, Xl = ["id", "data-p"], Jl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Ql = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], er = ["data-p"], tr = ["id"], nr = ["id"], or = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function ir(e, t, o, s, i, l) {
  var m = Me("SpinnerIcon"), v = Me("InputText"), h = Me("SearchIcon"), k = Me("InputIcon"), $ = Me("IconField"), A = Me("CheckIcon"), L = Me("BlankIcon"), x = Me("VirtualScroller"), S = Me("Portal"), g = Ao("ripple");
  return a(), r("div", X({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), r("input", X({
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
  }, e.ptm("label")), null, 16, Jl)) : (a(), r("span", X({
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
  }, e.ptm("label")), [me(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var M;
    return [P(c(l.label === "p-emptylabel" ? " " : (M = l.label) !== null && M !== void 0 ? M : "empty"), 1)];
  })], 16, Ql)), l.isClearIconVisible ? me(e.$slots, "clearicon", {
    key: 2,
    class: ne(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), le(kn(e.clearIcon ? "i" : "TimesIcon"), X({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : f("", !0), u("div", X({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? me(e.$slots, "loadingicon", {
    key: 0,
    class: ne(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", X({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), le(m, X({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : me(e.$slots, "dropdownicon", {
    key: 1,
    class: ne(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), le(kn(e.dropdownIcon ? "span" : "ChevronDownIcon"), X({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), b(S, {
    appendTo: e.appendTo
  }, {
    default: te(function() {
      return [b(yi, X({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: te(function() {
          return [i.overlayVisible ? (a(), r("div", X({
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
          }, e.ptm("overlay")), [u("span", X({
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
          }), null, 16), me(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", X({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [b($, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: te(function() {
              return [b(v, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), b(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: te(function() {
                  return [me(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", X({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), le(h, vs(X({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), u("span", X({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : f("", !0), u("div", X({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [b(x, X({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), ki({
            content: te(function(M) {
              var F = M.styleClass, z = M.contentRef, V = M.items, D = M.getItemOptions, d = M.contentStyle, B = M.itemSize;
              return [u("ul", X({
                ref: function(C) {
                  return l.listRef(C, z);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), F],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Q, null, ve(V, function(p, C) {
                return a(), r(Q, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(C, D))
                }, [l.isOptionGroup(p) ? (a(), r("li", X({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(C, D),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [me(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(C, D)
                }, function() {
                  return [u("span", X({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, nr)) : ge((a(), r("li", X({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(C, D),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(C, D)
                  }),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(C, D)),
                  onMousedown: function(re) {
                    return l.onOptionSelect(re, p);
                  },
                  onMousemove: function(re) {
                    return l.onOptionMouseMove(re, l.getOptionIndex(C, D));
                  },
                  onClick: t[8] || (t[8] = Wt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(C, D),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, D, C, "option")), [e.checkmark ? (a(), r(Q, {
                  key: 0
                }, [l.isSelected(p) ? (a(), le(A, X({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), le(L, X({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : f("", !0), me(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(C, D)
                }, function() {
                  return [u("span", X({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, or)), [[g]])], 64);
              }), 128)), i.filterValue && (!V || V && V.length === 0) ? (a(), r("li", X({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [me(e.$slots, "emptyfilter", {}, function() {
                return [P(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", X({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [me(e.$slots, "empty", {}, function() {
                return [P(c(l.emptyMessageText), 1)];
              })], 16)) : f("", !0)], 16, tr)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: te(function(M) {
              var F = M.options;
              return [me(e.$slots, "loader", {
                options: F
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), me(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", X({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : f("", !0), u("span", X({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), u("span", X({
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
          }), null, 16)], 16, er)) : f("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Xl);
}
Un.render = ir;
const sr = ["role"], ar = { class: "kx-empty-title" }, lr = {
  key: 0,
  class: "kx-empty-sub"
}, Bn = /* @__PURE__ */ at({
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
    return (t, o) => (a(), r("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      u("div", {
        class: ne(["kx-empty-ico", e.tone])
      }, [
        b(n(_), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", ar, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", lr, [
        me(t.$slots, "hint", {}, () => [
          P(c(e.hint), 1)
        ])
      ])) : f("", !0),
      e.cta ? (a(), le(n(de), {
        key: 1,
        label: e.cta,
        onClick: o[0] || (o[0] = (s) => t.$emit("cta"))
      }, ki({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: te(({ class: s }) => [
            b(n(_), {
              icon: e.ctaIcon,
              class: ne(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : f("", !0)
    ], 8, sr));
  }
}), rr = ["disabled", "onClick"], ur = /* @__PURE__ */ at({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = R(null), l = R(null), m = R({ left: "0px", top: "0px", visibility: "hidden" });
    let v = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), M = l.value?.getBoundingClientRect();
      if (!g || !M) return;
      const F = Math.max(0, Math.min(o.x - g.left, g.width - M.width)), z = Math.max(0, Math.min(o.y - g.top, g.height - M.height));
      m.value = { left: `${F}px`, top: `${z}px`, visibility: "visible" };
    }
    function k() {
      const g = i.value?.getRootNode();
      return g instanceof ShadowRoot ? g.activeElement ?? (document.activeElement !== g.host ? document.activeElement : null) : g instanceof Document ? g.activeElement : document.activeElement;
    }
    function $() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function A(g) {
      const M = $();
      if (!M.length) {
        l.value?.focus();
        return;
      }
      const F = M.indexOf(k()), z = g === "first" ? 0 : g === "last" ? M.length - 1 : F < 0 ? g > 0 ? 0 : M.length - 1 : (F + g + M.length) % M.length;
      M[z]?.focus();
    }
    function L(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), A(1)) : g.key === "ArrowUp" ? (g.preventDefault(), A(-1)) : g.key === "Home" ? (g.preventDefault(), A("first")) : g.key === "End" ? (g.preventDefault(), A("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), A(g.shiftKey ? -1 : 1));
    }
    function x(g) {
      g.key !== "Escape" || g.defaultPrevented || (g.preventDefault(), g.stopPropagation(), s("close"));
    }
    function S(g) {
      g.action(), s("close");
    }
    return Xe(() => [o.x, o.y], () => {
      Vt(h);
    }), En(() => {
      const g = k();
      v = g instanceof HTMLElement ? g : null, Vt(async () => {
        h(), await Vt(), A("first");
      }), window.addEventListener("resize", h), window.addEventListener("keydown", x, !0);
    }), Jn(() => {
      window.removeEventListener("resize", h), window.removeEventListener("keydown", x, !0);
      const g = k();
      (g == null || g === document.body || g === document.documentElement || l.value && l.value.contains(g)) && v?.focus?.();
    }), (g, M) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: M[2] || (M[2] = (F) => s("close")),
      onContextmenu: M[3] || (M[3] = Wt((F) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        tabindex: "-1",
        style: Et(m.value),
        onClick: M[0] || (M[0] = Wt(() => {
        }, ["stop"])),
        onContextmenu: M[1] || (M[1] = Wt(() => {
        }, ["prevent", "stop"])),
        onKeydown: L
      }, [
        (a(!0), r(Q, null, ve(e.items, (F, z) => (a(), r("button", {
          key: z,
          type: "button",
          role: "menuitem",
          class: ne(["kx-ctx-item", { danger: F.danger }]),
          disabled: F.disabled,
          onClick: (V) => S(F)
        }, c(F.label), 11, rr))), 128))
      ], 36)
    ], 544));
  }
}), dr = { class: "kx-search" }, cr = ["aria-label", "value", "placeholder"], Jo = /* @__PURE__ */ at({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const o = t;
    return (s, i) => (a(), r("div", dr, [
      b(n(_), {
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
        onInput: i[0] || (i[0] = (l) => o("update:modelValue", l.target.value))
      }, null, 40, cr),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => o("update:modelValue", ""))
      }, [
        b(n(_), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : f("", !0)
    ]));
  }
}), yn = "data-kx-cut-title";
function pr(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function uo(e, t) {
  const o = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (o && pr(e))
    e.hasAttribute(yn) || e.setAttribute(yn, e.getAttribute("title") ?? ""), e.setAttribute("title", o);
  else if (e.hasAttribute(yn)) {
    const s = e.getAttribute(yn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(yn);
  }
}
const xe = {
  mounted(e, t) {
    const o = { observer: null, text: t.value };
    e.__kxCut = o, typeof ResizeObserver < "u" && (o.observer = new ResizeObserver(() => uo(e, o.text)), o.observer.observe(e)), uo(e, o.text);
  },
  updated(e, t) {
    const o = e.__kxCut;
    o && (o.text = t.value), uo(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, mr = 2e3;
function Qo(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), m = Math.min(Math.max(0, e.requestedWidth), l), v = e.align === "right" ? e.anchor.right - m : e.anchor.left, h = Math.max(t, Math.min(v, s - t - m)), k = Math.max(0, i - e.anchor.bottom - o - t), $ = Math.max(0, e.anchor.top - o - t), A = k < e.requestedMaxHeight && $ > k ? "above" : "below", L = A === "above" ? $ : k, x = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), L)), S = Math.min(Math.max(0, e.panelHeight ?? x), x), g = A === "above" ? e.anchor.top - o - S : e.anchor.bottom + o, M = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - M.left),
    width: Math.round(m),
    maxHeight: x,
    side: A,
    top: Math.round(g - M.top)
  };
}
const Ui = /* @__PURE__ */ at({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: mr }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = R(null), l = R({ position: "fixed", visibility: "hidden" });
    function m() {
      const g = o.anchor, M = i.value;
      if (!g || !M) return;
      const F = g.getBoundingClientRect(), z = o.width === "anchor" ? Math.max(o.minWidth, F.width) : Math.max(o.minWidth, o.width), V = {
        anchor: F,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: z,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, D = Qo(V);
      Object.assign(M.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${D.width}px`,
        maxHeight: `${D.maxHeight}px`,
        visibility: "hidden"
      });
      const d = M.getBoundingClientRect(), B = Qo({
        ...V,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${B.left}px`,
        top: `${B.top}px`,
        width: `${B.width}px`,
        maxHeight: `${B.maxHeight}px`,
        "--anchored-panel-available-height": `${B.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      l.value = p;
    }
    let v = null, h = !1;
    function k() {
      h || !o.open || (h = !0, requestAnimationFrame(() => {
        h = !1, o.open && m();
      }));
    }
    function $() {
      typeof ResizeObserver > "u" || (v = new ResizeObserver(k), i.value && v.observe(i.value), o.anchor && v.observe(o.anchor));
    }
    function A() {
      v?.disconnect(), v = null, h = !1;
    }
    Xe(() => o.open, async (g) => {
      A(), g && (l.value = { position: "fixed", visibility: "hidden" }, await Vt(), m(), $());
    }, { immediate: !0 });
    function L(g) {
      if (!o.open) return;
      const M = g.composedPath();
      i.value && M.includes(i.value) || o.anchor && M.includes(o.anchor) || s("update:open", !1);
    }
    function x(g) {
      !o.open || g.key !== "Escape" || (g.preventDefault(), g.stopImmediatePropagation(), s("update:open", !1));
    }
    function S() {
      o.open && m();
    }
    return document.addEventListener("click", L), document.addEventListener("keydown", x, !0), window.addEventListener("resize", S), window.addEventListener("scroll", S, !0), Jn(() => {
      A(), document.removeEventListener("click", L), document.removeEventListener("keydown", x, !0), window.removeEventListener("resize", S), window.removeEventListener("scroll", S, !0);
    }), (g, M) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Et(l.value)
    }, [
      me(g.$slots, "default")
    ], 4)) : f("", !0);
  }
});
function fr(e, t) {
  if (e && typeof e == "object") {
    const o = e, s = o.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof o.message == "string" && o.message) return o.message;
  }
  return t;
}
const Io = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function vr(e) {
  const t = e.meta?.type || "";
  return t && Io[t] ? t : e.kind;
}
function hr(e) {
  return String(e.id).split(":").pop() || e.id;
}
function br(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function gr(e, t) {
  return String(e.meta?.icon || t);
}
function xt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function Gn() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function yr(e) {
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
      const l = o.used_by || [], m = o.used_by_count || l.length || 0;
      if (o.is_root !== !0 && o.transitive === !0 && m === 0) continue;
      const v = s.split("/");
      t.set(s, {
        id: s,
        namespace: v.length > 1 ? v[0] : "",
        name: v[v.length - 1] || s,
        component: s,
        version: o.version || "",
        is_root: o.is_root ?? !o.transitive,
        used_by: l,
        used_by_count: m,
        source: o.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((o) => o.installed !== !1);
}
function ei(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function kr({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: m, installedIsPrivate: v }) {
  const h = R(null), k = R(null), $ = R(""), A = R([]), L = R(!1), x = R("readme"), S = R([]), g = H(() => A.value.filter((Z) => Z.kind === "env.variable")), M = H(() => A.value.filter((Z) => Z.kind === "ns.requirement")), F = H(() => {
    const Z = {};
    for (const j of A.value) {
      if (j.kind === "env.variable" || j.kind === "ns.requirement") continue;
      const w = vr(j);
      (Z[w] ||= []).push(j);
    }
    return Object.entries(Z).map(([j, w]) => ({
      key: j,
      label: Io[j]?.label || j,
      icon: Io[j]?.icon || "tabler:point",
      items: w
    })).sort((j, w) => w.items.length - j.items.length);
  }), z = H(() => S.value.find((Z) => Z.version === h.value?.version) || S.value[0]), V = H(() => h.value ? s(h.value.component) : void 0), D = H(() => !!(V.value && i(V.value))), d = H(() => V.value && !i(V.value) ? l(V.value) : ""), B = H(() => !!(V.value && m(V.value))), p = H(() => Kn(k.value) || !!(V.value && v(V.value)));
  async function C(Z) {
    try {
      const j = t.value.find((W) => W.component === Z);
      return j?.entries ? j.entries : ((await e.listDependencies({ component: Z, includeMigrations: !1 })).dependencies || []).find((W) => W.component === Z)?.entries || [];
    } catch (j) {
      return xt("modules:entries", j), [];
    }
  }
  async function ee(Z, j) {
    if (j && j.full_name) return j;
    const w = o.value.find((ce) => qn(ce, Z));
    if (w) return w;
    try {
      const ce = Z.split("/").pop() || Z, fe = ((await e.browseModules({ query: ce, pageSize: 50 })).items || []).find((_e) => qn(_e, Z));
      if (fe) return fe;
    } catch {
    }
    return { full_name: Z, component: Z, latest_version: "", type: "library" };
  }
  async function re(Z) {
    const j = "component" in Z && typeof Z.component == "string" && !("full_name" in Z) ? Z.component : zo(Z), w = s(j), ce = "full_name" in Z ? Z : void 0;
    h.value = {
      component: j,
      label: ce ? wn(ce) : j,
      description: ce?.description || "",
      version: w ? $t(w) : String(ce?.latest_version || ""),
      installed: !!w,
      installedId: w?.id
    }, k.value = ce || null, $.value = "", A.value = [], S.value = [], x.value = "readme", L.value = !0;
    try {
      const [W, fe, _e, Oe] = await Promise.all([
        ee(j, ce),
        e.getReadme(j).then((he) => he.content || "").catch(() => ""),
        w ? C(j) : Promise.resolve([]),
        e.listVersions(j).then((he) => he.items || []).catch(() => [])
      ]);
      k.value = W, $.value = fe, A.value = _e, S.value = Oe, h.value && (h.value = {
        ...h.value,
        label: wn(W),
        description: W.description || h.value.description,
        version: w ? $t(w) : String(W.latest_version || h.value.version)
      }), fe || (x.value = "overview");
    } finally {
      L.value = !1;
    }
  }
  function ae() {
    h.value = null;
  }
  async function ue() {
    if (!h.value) return;
    const Z = h.value.component, j = s(Z);
    h.value = {
      ...h.value,
      installed: !!j,
      installedId: j?.id,
      version: j ? $t(j) : h.value.version
    }, A.value = j ? await C(Z) : [];
  }
  return {
    selected: h,
    selectedModule: k,
    detailReadme: $,
    detailEntries: A,
    detailLoading: L,
    detailTab: x,
    detailVersions: S,
    envVars: g,
    requirements: M,
    detailGroups: F,
    versionMeta: z,
    selectedInstalledDep: V,
    selectedCanUpdate: D,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: B,
    selectedIsPrivate: p,
    loadEntriesFor: C,
    findModule: ee,
    openDetail: re,
    closeDetail: ae,
    refreshSelectedDetail: ue
  };
}
const wr = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Cr(e, t) {
  const o = R(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Xe(e, (h) => {
    l(), h ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), Qn(l);
  const m = H(() => t.find((h) => o.value < h.until)?.label || t[t.length - 1].label), v = H(() => Math.floor(o.value / 1e3));
  return { phase: m, elapsedSec: v };
}
function ti(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Sr({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, mutationsLocked: m, refreshAll: v, refreshSelectedDetail: h, showToast: k, notifyModulesChanged: $ }) {
  const A = R(!1), L = R(null), x = R("block"), S = R(!1), g = R(!1), M = R(null), F = R(null), z = R([]), V = R(null), D = R(null), d = R([]), { phase: B, elapsedSec: p } = Cr(S, wr), C = H(() => {
    const j = o.value;
    return !t.value?.installed || !j || s(j) ? "" : i(j);
  }), ee = H(() => !L.value || S.value ? "" : g.value ? "Waiting for uninstall preview to finish." : d.value.length > 0 ? `Still required by: ${d.value.join(", ")}. Uninstall those root modules first.` : F.value ? ti(F.value) : D.value && !M.value ? D.value : M.value ? "" : "Run Preview first so Keeper can show what will be removed."), re = H(() => L.value ? m?.value ? "Another module update or scan is in progress." : S.value ? "Uninstall is running." : g.value ? "Waiting for uninstall preview to finish." : d.value.length > 0 ? `Still required by: ${d.value.join(", ")}. Uninstall those root modules first.` : F.value ? ti(F.value) : "" : "No module selected.");
  async function ae(j) {
    !l(j) || m?.value || (L.value = j, x.value = "block", V.value = null, D.value = null, d.value = [], M.value = null, F.value = null, z.value = [], A.value = !0, ue());
  }
  async function ue() {
    const j = L.value;
    if (j) {
      g.value = !0, V.value = null, D.value = null, d.value = [], M.value = null, F.value = null, z.value = [];
      try {
        const w = await e.uninstall({ id: j.id, component: j.component, dry_run: !0, migration_policy: x.value });
        M.value = w.preview || w.payload?.preview || null, F.value = w.applicable === !1 ? w.blocked ?? null : null, !M.value && !F.value && (D.value = "Uninstall preview returned no preview data.");
      } catch (w) {
        if (w instanceof Te && w.code === "NOT_FOUND") {
          A.value = !1, L.value = null, k("ok", "Module already removed; refreshed installed modules"), await v(), await h();
          return;
        }
        xt("modules:uninstall-preview", w), w instanceof Te && (V.value = w.code), D.value = Ne(w, "uninstall preview failed");
      } finally {
        g.value = !1;
      }
    }
  }
  async function Z() {
    const j = L.value;
    if (!(!j || re.value)) {
      S.value = !0, V.value = null, D.value = null, z.value = [];
      try {
        const w = await e.uninstall({ id: j.id, component: j.component, migration_policy: x.value });
        z.value = vo(w), k("ok", `Module uninstalled: ${j.id}`), $(), await v(), await h();
      } catch (w) {
        if (xt("modules:uninstall", w), w instanceof Te && (V.value = w.code, d.value = ws(w.details), z.value = vo(w.details), w.code === "NOT_FOUND")) {
          A.value = !1, L.value = null, k("ok", "Module already removed; refreshed installed modules"), await v(), await h();
          return;
        }
        D.value = Ne(w, "uninstall failed");
      } finally {
        S.value = !1;
      }
    }
  }
  return Xe(x, () => {
    A.value && L.value && !S.value && ue();
  }), {
    uninstallDialogOpen: A,
    uninstallDep: L,
    uninstallPolicy: x,
    uninstallRunning: S,
    uninstallPreviewLoading: g,
    uninstallPreview: M,
    uninstallExecution: z,
    uninstallCode: V,
    uninstallError: D,
    uninstallRequiredBy: d,
    uninstallPhase: B,
    uninstallElapsedSec: p,
    selectedUninstallBlockedReason: C,
    uninstallBlockedReason: ee,
    uninstallActionBlockedReason: re,
    openUninstallDialog: ae,
    previewUninstall: ue,
    runUninstall: Z
  };
}
function Bt(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), o = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || o.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    o.length ? `Invalid settings: ${o.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function _r(e) {
  for (const t of e.plans || []) {
    const o = Bt(t);
    if (o) return o;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
function Ir(e) {
  if (e instanceof Te && e.details?.installed === !0)
    return { success: !0, restart: e.message };
  throw e;
}
async function Yn(e, t, o = !1) {
  const s = "plans" in t ? _r(t) : Bt(t);
  if (s) throw new Te("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Te("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  let l;
  try {
    l = await e.install(o ? { ...i, dry_run: !0 } : i);
  } catch (m) {
    return Ir(m);
  }
  if (l.success !== !0)
    throw new Te("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Zn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, o]) => ({
    name: t,
    value: o
  })) : [];
}
const $o = "kickside/kickside", tt = "keeper/keeper", Mo = "0.5.116", $r = `>=${Mo}`, Hi = { includeEntries: !1, includeMigrations: !1 };
function Ni(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Hn(e) {
  const t = Ni(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function ji(e) {
  return e.modules?.find((t) => t.name === tt && t.installed !== !1);
}
async function xo(e) {
  const t = await e.listDependencies(Hi), o = ji(t);
  if (Hn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === tt && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${Mo} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function ni(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function xr(e, t) {
  const o = Zn(e), s = Zn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const m = s.filter((v) => v.name === l.name || !l.name.includes(":") && v.name.split(":").at(-1) === l.name);
    if (m.length !== 1 || i.has(m[0].name) || ni(m[0].value) !== ni(l.value)) return !1;
    i.add(m[0].name);
  }
  return !0;
}
const Ki = `Update Keeper to ${Mo} or newer first, then retry the KickSide update.`;
async function Or(e, t, o) {
  const s = t.root, i = Hn(o) ? `>=${Ni(o)}` : $r, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: tt, version: i, parameters: Zn(s.parameters) }],
    migration_policy: "up"
  }), m = l.plans?.[0], v = m && Bt(m);
  if (v) throw new Error(`Keeper: ${v}`);
  const h = l.install_payload?.dependencies, k = h?.[0], $ = m?.graph?.find((S) => S.module === tt)?.version, A = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || k?.component !== tt || k.id !== s.id || k.version !== i || !xr(s.parameters, k.parameters) || !Hn($) || m?.graph?.some((S) => S.module !== tt && A.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Ki}`);
  const { restart: L } = await Yn(e, l);
  for (let S = 0; S < 12; S++) {
    try {
      const g = await e.listDependencies(Hi), M = ji(g), F = await e.securityProjectionStatus();
      if (M?.version && Hn(M.version) && F.current) return { version: M.version, restart: L };
    } catch {
    }
    S < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  const x = "Keeper was installed but its active version could not be verified. Check the installed modules before retrying.";
  throw new Error(L ? `${x} ${L}` : x);
}
const co = {
  pre_apply_validate: "Validating plan…",
  governance_apply: "Applying changeset…",
  migrations_up: "Running migrations…",
  bootloaders_run: "Running bootloaders…",
  services_check: "Checking services…",
  restore_registry_version: "Restoring previous registry…",
  rollback: "Restoring previous registry…"
}, Lr = {
  "hub.install.started": "Applying changeset…",
  "hub.install.finished": "Finalizing changeset…",
  "hub.install.failed": "Update failed",
  "hub.migrations.started": "Running migrations…",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries…"
};
function qt(e) {
  return e && typeof e == "object" ? e : null;
}
function Ar(e) {
  const t = qt(e);
  if (!t) return null;
  const o = [t, qt(t.data), qt(t.payload), qt(t.detail)];
  for (const s of o)
    if (s && typeof s.event == "string" && s.event) {
      const i = qt(s.data) || s;
      return { event: s.event, data: i };
    }
  return null;
}
function po(e) {
  const t = Number(e);
  return Number.isInteger(t) && t > 0 ? t : null;
}
function zr(e) {
  const t = [], o = qt(e.dependency);
  if (o && typeof o.component == "string" && o.component.trim() && t.push(o.component.trim().toLowerCase()), Array.isArray(e.dependencies))
    for (const s of e.dependencies) {
      const i = qt(s);
      i && typeof i.component == "string" && i.component.trim() && t.push(i.component.trim().toLowerCase());
    }
  return t;
}
function Er(e) {
  return e.startsWith("hub.uninstall.") ? "uninstall" : e.startsWith("hub.migrations.") ? "migrations" : "install";
}
function Pr(e, t, o) {
  const s = Math.min(e, t);
  return o === "running" ? Math.max(8, Math.min(94, Math.round((s - 0.5) / t * 100))) : Math.max(10, Math.min(96, Math.round(s / t * 100)));
}
function Mr(e, t) {
  return e === "restore_registry_version" || e === "rollback" || t.phase === "rollback";
}
function Tr(e, t, o, s) {
  if (s)
    return o === "ok" ? "Registry restored" : o === "failed" ? "Registry rollback failed" : co.restore_registry_version;
  if (co[e]) return co[e];
  const i = t.trim();
  return i ? `${i.charAt(0).toUpperCase()}${i.slice(1)}…` : "Applying changeset…";
}
function Rr(e) {
  const t = Ar(e);
  if (!t) return null;
  const { event: o, data: s } = t, i = typeof s.operation_id == "string" && s.operation_id.trim() ? s.operation_id.trim() : void 0, l = zr(s), m = Er(o);
  if (o === "hub.install.step") {
    const k = typeof s.step == "string" ? s.step : "", $ = typeof s.label == "string" ? s.label : "", A = s.status, L = A === "ok" || A === "failed" ? A : "running", x = Mr(k, s), S = po(s.index), g = po(s.total), M = !x && S && g ? { index: Math.min(S, g), total: g } : null, F = x ? null : M ? Pr(M.index, M.total, L) : void 0;
    return {
      event: o,
      kind: m,
      operationId: i,
      components: l,
      step: k,
      status: L,
      label: Tr(k, $, L, x),
      stepCounter: M,
      percent: F
    };
  }
  const v = Lr[o];
  if (!v) return null;
  const h = po(s.total_steps);
  return o === "hub.install.started" ? {
    event: o,
    kind: m,
    operationId: i,
    components: l,
    label: v,
    stepCounter: h ? { index: 1, total: h } : void 0,
    percent: h ? 6 : void 0
  } : o === "hub.install.finished" ? { event: o, kind: m, operationId: i, components: l, label: v, percent: 98 } : { event: o, kind: m, operationId: i, components: l, label: v };
}
class qi {
  activeOperationId = null;
  retiredOperationIds = /* @__PURE__ */ new Set();
  expectedComponents = /* @__PURE__ */ new Set();
  active = !1;
  beginPhase(t) {
    this.activeOperationId && (this.retiredOperationIds.add(this.activeOperationId), this.activeOperationId = null), this.expectedComponents = new Set(t.map((o) => o.trim().toLowerCase()).filter(Boolean)), this.active = !0;
  }
  pause() {
    this.activeOperationId && (this.retiredOperationIds.add(this.activeOperationId), this.activeOperationId = null), this.expectedComponents.clear(), this.active = !1;
  }
  reset() {
    this.activeOperationId = null, this.retiredOperationIds.clear(), this.expectedComponents.clear(), this.active = !1;
  }
  accept(t) {
    if (!this.active) return null;
    const o = Rr(t);
    if (!o || o.kind === "uninstall") return null;
    if (o.kind === "migrations")
      return this.activeOperationId || o.operationId ? null : o;
    if (o.operationId) {
      if (this.retiredOperationIds.has(o.operationId) || this.activeOperationId && o.operationId !== this.activeOperationId) return null;
      if (!this.activeOperationId) {
        if (this.expectedComponents.size > 0 && o.components.length === 0 || !this.matchesExpectedComponents(o.components)) return null;
        this.activeOperationId = o.operationId;
      }
    } else if (!this.matchesExpectedComponents(o.components))
      return null;
    return o;
  }
  matchesExpectedComponents(t) {
    return this.expectedComponents.size === 0 || t.length === 0 ? !0 : t.some((o) => this.expectedComponents.has(o));
  }
}
function Dr(e, t) {
  return t <= 0 ? 100 : Math.max(0, Math.min(100, Math.round(e / t * 100)));
}
function Wi(e, t) {
  return e < 12 ? "" : t === "scan" ? "Still checking module versions on Wippy Hub…" : t === "plan" ? "Still resolving dependencies and checking compatibility…" : e >= 45 ? "Large workspace updates can take a minute while services reload. Keep this page open." : "Still working — downloading packages, running migrations, and reloading services. Keep this page open.";
}
function oi(e) {
  const t = Ne(e, "");
  return /operation already in progress|another hub install is still running/i.test(t);
}
function Xn(e) {
  return e instanceof Te && e.code === "PLAN_OUTDATED";
}
const Vr = 6, ii = "Another module update is already running on this workspace. Wait a moment and refresh before retrying.", si = "Workspace modules changed while planning this update. Click Update again to re-plan with the latest state.";
function Br({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: m, refreshAll: v, refreshSelectedDetail: h }) {
  const k = R({}), $ = R(!1), A = R(null), L = R(""), x = R(""), S = R(null), g = R(null), M = R("plan"), F = R(0), z = R(!1), V = R(null), D = H(() => z.value || !!V.value), d = R(null);
  let B = !1, p = null, C = null;
  const ee = new qi();
  function re(I, U, G) {
    M.value = I, L.value = U, G && "percent" in G && (g.value = G.percent ?? null), G && "stepCounter" in G && (S.value = G.stepCounter ?? null), I === "install" && G?.components ? ee.beginPhase(G.components) : I !== "install" && ee.pause();
  }
  function ae(I, U) {
    ue(), ee.reset(), M.value = U?.mode ?? "plan", x.value = U?.title ?? "", L.value = I, S.value = null, g.value = U?.percent ?? null, F.value = 0;
    const G = Date.now();
    if (p = setInterval(() => {
      F.value = Math.floor((Date.now() - G) / 1e3);
    }, 250), U?.listenEvents !== !1)
      try {
        const oe = _i("keeper.hub", (ie) => {
          const y = ee.accept(ie);
          y && (y.label && (L.value = y.label), y.stepCounter !== void 0 && (S.value = y.stepCounter), y.percent !== void 0 && (g.value = y.percent));
        });
        C = typeof oe == "function" ? oe : null;
      } catch {
        C = null;
      }
  }
  function ue() {
    if (p && (clearInterval(p), p = null), C) {
      try {
        C();
      } catch {
      }
      C = null;
    }
    ee.reset(), L.value = "", x.value = "", S.value = null, g.value = null, F.value = 0;
  }
  hs() && Qn(ue);
  const Z = H(() => $.value && A.value ? `Scanning ${A.value.done} / ${A.value.total}…` : L.value), j = H(() => !$.value && !D.value ? "" : Wi(F.value, M.value)), w = H(() => t.value.filter((I) => {
    const U = he(I);
    return s(I) && i(I) && U && ["available", "failed", "blocked", "skipped"].includes(U.status) && _e(U.latestVersion, $t(I));
  }));
  function ce(I) {
    return (String(I || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function W(I, U) {
    const G = ce(I), oe = ce(U), ie = Math.max(G.length, oe.length);
    for (let y = 0; y < ie; y++) {
      const O = G[y] || 0, E = oe[y] || 0;
      if (O !== E) return O > E ? 1 : -1;
    }
    return String(I || "").localeCompare(String(U || ""));
  }
  function fe(I = []) {
    const U = I.find((G) => G.is_latest) || I[0];
    return String(U?.version || "");
  }
  function _e(I, U) {
    return !!(I && U && I !== U && W(I, U) > 0);
  }
  function Oe(I) {
    const U = String(I || "").trim().replace(/^[>=<~^]+v?/, "");
    return U ? `>=${U}` : ">=v0.0.0";
  }
  function he(I) {
    return I?.component && k.value[I.component] || null;
  }
  function be(I, U) {
    const G = k.value[I];
    k.value = {
      ...k.value,
      [I]: {
        component: I,
        currentVersion: U.currentVersion ?? G?.currentVersion ?? "",
        latestVersion: U.latestVersion ?? G?.latestVersion ?? "",
        status: U.status ?? G?.status ?? "current",
        message: U.message
      }
    };
  }
  function nt(I) {
    const U = he(I);
    return U ? U.status === "available" ? `${U.currentVersion || "?"} → ${U.latestVersion || "?"}` : U.status === "queued" ? "queued" : U.status === "skipped" ? "skipped" : U.status === "planning" ? "planning" : U.status === "updating" ? "updating" : U.status === "updated" ? "updated" : U.status === "blocked" ? "blocked" : U.status === "failed" ? "failed" : "" : "";
  }
  function je(I) {
    const U = he(I)?.status;
    return U === "planning" || U === "updating" ? "tabler:loader-2" : U === "updated" ? "tabler:check" : U === "queued" ? "tabler:clock" : U === "skipped" ? "tabler:player-skip-forward" : U === "blocked" ? "tabler:lock" : U === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function Ke(I) {
    const U = he(I)?.status;
    return U === "planning" || U === "updating";
  }
  async function Ot() {
    if (!e || $.value || z.value || B) return;
    const I = t.value.filter((E) => s(E) && i(E));
    $.value = !0, o.value = null, d.value = null, A.value = { done: 0, total: I.length }, ae(
      I.length ? `Scanning 0 / ${I.length}…` : "Scanning updates…",
      { mode: "scan", title: "Checking for updates", percent: I.length ? 0 : null, listenEvents: !1 }
    );
    const U = {};
    let G = 0, oe = 0, ie = 0, y = 0;
    async function O() {
      for (; y < I.length; ) {
        const E = I[y++], q = $t(E);
        try {
          const J = await e.listVersions(E.component), pe = fe(J.items), se = _e(pe, q) ? "available" : "current";
          se === "available" && G++, U[E.component] = { component: E.component, currentVersion: q, latestVersion: pe, status: se };
        } catch (J) {
          oe++, U[E.component] = {
            component: E.component,
            currentVersion: q,
            latestVersion: "",
            status: "failed",
            message: Ne(J, "version scan failed")
          };
        }
        ie++, k.value = { ...U }, A.value = { done: ie, total: I.length }, L.value = `Scanning ${ie} / ${I.length}…`, g.value = Dr(ie, I.length);
      }
    }
    try {
      const E = Math.min(Vr, I.length);
      await Promise.all(Array.from({ length: E }, () => O())), l("ok", `Found ${G} update${G === 1 ? "" : "s"}${oe ? `, ${oe} failed` : ""}`);
    } finally {
      ue(), A.value = null, $.value = !1;
    }
  }
  async function Re(I, U) {
    const G = I.component;
    be(G, { status: "planning", message: void 0 });
    const oe = await e.planInstall({ id: I.dependencyId, component: G, version: U, migration_policy: "up" }), ie = Bt(oe);
    return ie ? (be(G, { status: "blocked", message: ie }), null) : oe;
  }
  function Pe(I, U, G) {
    return I.graph?.find((ie) => ie.module === U)?.version || G;
  }
  async function mt(I) {
    const U = k.value[tt]?.latestVersion;
    be(tt, { currentVersion: I.active, status: "planning" });
    try {
      const { version: G, restart: oe } = await Or(e, I, U);
      return be(tt, { status: "updated", currentVersion: G, latestVersion: G, message: oe }), oe;
    } catch (G) {
      throw be(tt, { status: "failed", message: Ne(G, "Keeper update failed") }), G;
    }
  }
  function lt(I) {
    return I ? `Keeper was updated. ${I}` : "Keeper was updated.";
  }
  function Ae(I, U, G) {
    return U ? `${lt(G)} ${I}` : I;
  }
  function rt(I, ...U) {
    const G = [...new Set(U.filter(Boolean))].join(" ");
    G ? d.value = { kind: "warn", message: G } : l("ok", I);
  }
  async function ft(I) {
    if (!e || !I.component || $.value || z.value || B) return !1;
    B = !0, V.value = I.component, d.value = null;
    let U = !1, G, oe = !1, ie = "plan";
    ae(`Planning update for ${I.component}…`, {
      mode: "plan",
      title: `Updating ${I.component}`,
      percent: null
    });
    try {
      let y = he(I);
      if (!y) {
        re("scan", `Checking latest version for ${I.component}…`, { percent: null, stepCounter: null });
        const se = $t(I), De = await e.listVersions(I.component), qe = fe(De.items);
        y = {
          component: I.component,
          currentVersion: se,
          latestVersion: qe,
          status: _e(qe, se) ? "available" : "current"
        }, be(I.component, y);
      }
      if (!y.latestVersion || !_e(y.latestVersion, $t(I))) return !0;
      x.value = `Updating ${I.component} → ${y.latestVersion}`;
      const O = Oe(y.latestVersion), E = I.component === $o ? await xo(e) : null;
      ie = "plan", re("plan", `Planning update for ${I.component}…`, { percent: null, stepCounter: null });
      let q = await Re(I, O);
      if (!q) return !1;
      if (E && (ie = "install", re("install", "Updating Keeper prerequisite…", {
        percent: null,
        stepCounter: null,
        components: [tt]
      }), G = await mt(E), U = !0, ie = "plan", re("plan", `Re-planning ${I.component}…`, { percent: null, stepCounter: null }), q = await Re(I, O), !q)) {
        const se = he(I)?.message || "KickSide update paused";
        return be(I.component, { message: `${lt(G)} ${se}` }), !1;
      }
      const J = Pe(q, I.component, y.latestVersion);
      x.value = `Updating ${I.component} → ${J}`, be(I.component, { status: "updating" }), ie = "install", re("install", "Applying changeset…", {
        percent: null,
        stepCounter: null,
        components: [I.component]
      });
      const { restart: pe } = await Yn(e, q);
      return oe = !0, be(I.component, {
        status: "updated",
        currentVersion: J,
        latestVersion: J
      }), rt(`Updated ${I.component} to ${J}`, G, pe), !0;
    } catch (y) {
      if (oi(y)) {
        be(I.component, { status: "available", message: void 0 });
        const q = Ae(ii, U, G);
        return d.value = { kind: "warn", code: "CONFLICT", message: q }, l("error", q), !1;
      }
      if (Xn(y)) {
        be(I.component, { status: "available", message: void 0 });
        const q = Ae(si, U, G);
        return d.value = { kind: "warn", code: "PLAN_OUTDATED", message: q }, l("error", q), !1;
      }
      const O = Ne(y, ie === "plan" ? "update plan failed" : "update failed"), E = Ae(O, U, G);
      return be(I.component, { status: "failed", message: E }), d.value = {
        kind: "err",
        message: `Could not ${ie} ${I.component}. ${E}`,
        code: y instanceof Te ? y.code : void 0
      }, l("error", E), !1;
    } finally {
      try {
        ee.pause(), (oe || U) && (re("plan", "Refreshing module status…", {
          percent: oe ? 98 : null,
          stepCounter: null
        }), m(), await ut());
      } finally {
        ue(), V.value = null, B = !1;
      }
    }
  }
  async function ut() {
    try {
      await v(), await h();
    } catch (I) {
      l("error", `Module status could not be refreshed: ${Ne(I, "refresh failed")}`);
    }
  }
  async function vt(I, U) {
    for (const ie of I) be(ie.component, { status: "planning" });
    const G = await e.planBatchInstall({
      dependencies: I.map((ie) => ({
        id: ie.dependencyId,
        component: ie.component,
        version: Oe(he(ie).latestVersion)
      })),
      migration_policy: "up"
    }), oe = /* @__PURE__ */ new Map();
    for (const ie of G.plans) {
      const y = Bt(ie);
      y && oe.set(ie.dependency?.component || "Unknown module", y);
    }
    if (!G.applicable || oe.size) {
      for (const y of I) be(y.component, {
        status: oe.has(y.component) ? "blocked" : "skipped",
        message: oe.get(y.component) || "Batch not applied because its plan is blocked"
      });
      const ie = oe.size ? [...oe].map(([y, O]) => `${y}: ${O}`).join(". ") : U ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return d.value = {
        message: U ? `${U} ${ie}` : ie,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", d.value.message), null;
    }
    if (!G.install_payload?.dependencies?.length)
      throw new Te("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return G;
  }
  async function ht() {
    if ($.value || z.value || B || w.value.length === 0) return;
    z.value = !0, d.value = null;
    let I = [...w.value], U = !1, G, oe = !1, ie = "plan";
    ae(`Planning batch (${I.length} module${I.length === 1 ? "" : "s"})…`, {
      mode: "plan",
      title: `Updating ${I.length} module${I.length === 1 ? "" : "s"}`,
      percent: null
    });
    try {
      const y = I.some((J) => J.component === $o) ? await xo(e) : null;
      let O = await vt(I);
      if (!O || y && (ie = "install", re("install", "Updating Keeper prerequisite…", {
        percent: null,
        stepCounter: null,
        components: [tt]
      }), G = await mt(y), U = !0, I = I.filter((J) => J.component !== tt), ie = "plan", re("plan", `Planning batch (${I.length} module${I.length === 1 ? "" : "s"})…`, { percent: null, stepCounter: null }), O = await vt(I, lt(G)), !O))
        return;
      const E = I.length + (U ? 1 : 0);
      for (const J of I) be(J.component, { status: "updating" });
      ie = "install", re("install", "Applying changeset…", {
        percent: null,
        stepCounter: null,
        components: I.map((J) => J.component)
      });
      const { restart: q } = await Yn(e, O);
      oe = !0;
      for (const J of I) be(J.component, { status: "updated" });
      rt(`Updated ${E} module${E === 1 ? "" : "s"}`, G, q);
    } catch (y) {
      if (oi(y)) {
        for (const q of I) be(q.component, { status: "available", message: void 0 });
        const E = Ae(ii, U, G);
        d.value = { kind: "warn", code: "CONFLICT", message: E }, l("error", E);
        return;
      }
      if (Xn(y)) {
        for (const q of I) be(q.component, { status: "available", message: void 0 });
        const E = Ae(si, U, G);
        d.value = { kind: "warn", code: "PLAN_OUTDATED", message: E }, l("error", E);
        return;
      }
      const O = Ae(Ne(y, "update failed"), U, G);
      for (const E of I) be(E.component, { status: "failed", message: O });
      d.value = {
        kind: "err",
        message: `Could not ${ie} updates. ${O}`,
        code: y instanceof Te ? y.code : void 0
      }, l("error", O);
    } finally {
      try {
        ee.pause(), re("plan", "Refreshing module status…", {
          percent: oe ? 98 : null,
          stepCounter: null
        }), (U || oe) && m(), await ut();
      } finally {
        ue(), z.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: $,
    scanProgress: A,
    updateStage: L,
    updateOperationTitle: x,
    updateStepCounter: S,
    updateProgressPercent: g,
    updateReassurance: j,
    updateElapsedSec: F,
    updateProgressLabel: Z,
    updateAllRunning: z,
    updatingComponent: V,
    updateBusy: D,
    updateAllError: d,
    availableUpdates: w,
    updateInfoForDep: he,
    updateStatusLabel: nt,
    updateStatusIcon: je,
    updateStatusBusy: Ke,
    scanInstalledUpdates: Ot,
    updateInstalledDependency: ft,
    updateAllAvailable: ht
  };
}
function Fr({ hub: e, loadCatalog: t }) {
  const o = R(!1), s = R(!1), i = R(!1), l = R(!1), m = R(null), v = R(""), h = R(!1), k = R(!1), $ = R(null), A = H(() => m.value?.orgs || []), L = H(() => m.value?.username || m.value?.user_id || ""), x = H(() => !!m.value?.authenticated), S = H(() => !!(m.value?.authenticated && m.value?.expired)), g = H(() => x.value ? "Hub token" : "Set Hub token"), M = H(() => {
    const B = m.value?.expires_at;
    if (!B) return "";
    const p = new Date(B);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function F(B) {
    m.value = B?.authenticated ? B : null;
    const p = Vo(B);
    i.value = p, l.value = p;
  }
  async function z() {
    try {
      const { data: B } = await no.get("/api/v1/user/me");
      o.value = !!(B?.success && B?.security?.is_admin);
    } catch (B) {
      xt("modules:auth", B), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function V() {
    try {
      const B = await e.authStatus();
      F(B);
    } catch (B) {
      xt("modules:hub-auth", B);
    }
  }
  async function D() {
    const B = v.value.trim();
    if (!B) {
      $.value = "Paste a Hub token first.";
      return;
    }
    $.value = null, k.value = !0;
    try {
      const p = await e.authenticate(B);
      F(p), Vo(p) ? (v.value = "", h.value = !1, await t()) : $.value = "That token is invalid or expired.";
    } catch (p) {
      $.value = Ne(p, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function d() {
    $.value = null;
    try {
      await e.logout();
    } catch (B) {
      $.value = Ne(B, "failed to clear Hub token");
      return;
    }
    F(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: m,
    hubToken: v,
    showTokenPanel: h,
    hubConnecting: k,
    hubError: $,
    hubOrgs: A,
    hubIdentity: L,
    hubTokenStored: x,
    hubTokenExpired: S,
    hubTokenActionLabel: g,
    hubExpiry: M,
    applyHubAuthStatus: F,
    loadAuth: z,
    loadHubAuth: V,
    saveHubToken: D,
    clearHubToken: d
  };
}
const Ur = ["kickside", "kickside-plugin"], ai = "kickside", Hr = "https://portal.wippy.ai/account/tokens", Nr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", jr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Kr() {
  const e = Eo(no), t = R(!0), o = R(null), s = Fr({ hub: e, loadCatalog: Se }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: m,
    hubUsable: v,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: $,
    hubConnecting: A,
    hubError: L,
    hubOrgs: x,
    hubIdentity: S,
    hubTokenStored: g,
    hubTokenExpired: M,
    hubTokenActionLabel: F,
    hubExpiry: z,
    loadAuth: V,
    loadHubAuth: D,
    saveHubToken: d,
    clearHubToken: B
  } = s, p = R([]), C = Cs(e, H(() => new Set(p.value.map((N) => N.component.toLowerCase()))), fr), ee = C.running;
  Xe(ee, (N, we) => {
    we && !N && Ge();
  });
  const re = R(""), ae = R("all"), ue = R(!1), Z = R(null), j = R(!0), w = R([]), ce = R(!1), W = R(null), fe = R(""), _e = R("downloads"), Oe = kr({
    hub: e,
    installed: p,
    catalog: w,
    installedDepFor: fn,
    installedCanUpdate: Ee,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: Jt,
    installedIsPrivate: Tn
  }), {
    selected: he,
    selectedModule: be,
    detailReadme: nt,
    detailEntries: je,
    detailLoading: Ke,
    detailTab: Ot,
    detailVersions: Re,
    envVars: Pe,
    requirements: mt,
    detailGroups: lt,
    versionMeta: Ae,
    selectedInstalledDep: rt,
    selectedCanUpdate: ft,
    selectedUpdateDisabledReason: ut,
    selectedCanUninstall: vt,
    selectedIsPrivate: ht,
    openDetail: I,
    closeDetail: U,
    refreshSelectedDetail: G
  } = Oe, oe = Br({
    hub: e,
    installed: p,
    installedError: Z,
    installedCanUpdate: Ee,
    installedIsRoot: zt,
    showToast: Dn,
    notifyModulesChanged: Gn,
    refreshAll: Ge,
    refreshSelectedDetail: G
  }), {
    updateScanLoading: ie,
    scanProgress: y,
    updateStage: O,
    updateOperationTitle: E,
    updateStepCounter: q,
    updateProgressPercent: J,
    updateReassurance: pe,
    updateElapsedSec: se,
    updateProgressLabel: De,
    updateAllRunning: qe,
    updatingComponent: Je,
    updateBusy: Qe,
    updateAllError: bt,
    availableUpdates: Ve,
    updateInfoForDep: ye,
    updateStatusLabel: ot,
    updateStatusIcon: ze,
    updateStatusBusy: $e,
    scanInstalledUpdates: We,
    updateInstalledDependency: dt,
    updateAllAvailable: Gt
  } = oe, it = H(() => ee.value || Qe.value || ie.value), Ut = Sr({
    hub: e,
    selected: he,
    selectedInstalledDep: rt,
    installedIsRoot: zt,
    installedUninstallDisabledReason: Rt,
    installedCanUninstall: Jt,
    mutationsLocked: it,
    refreshAll: Ge,
    refreshSelectedDetail: G,
    showToast: Dn,
    notifyModulesChanged: Gn
  }), {
    uninstallDialogOpen: rn,
    uninstallDep: un,
    uninstallPolicy: Ht,
    uninstallRunning: gt,
    uninstallPreviewLoading: dn,
    uninstallPreview: Be,
    uninstallExecution: et,
    uninstallCode: Lt,
    uninstallError: yt,
    uninstallRequiredBy: At,
    uninstallPhase: ct,
    uninstallElapsedSec: Fe,
    selectedUninstallBlockedReason: cn,
    uninstallBlockedReason: pn,
    uninstallActionBlockedReason: kt,
    openUninstallDialog: Ue,
    previewUninstall: K,
    runUninstall: T
  } = Ut, st = H(() => {
    const N = /* @__PURE__ */ new Set();
    for (const we of p.value)
      if (we.installed !== !1)
        for (const en of Bo(we)) N.add(en);
    return N;
  }), Yt = H(() => Ss(w.value, fe.value)), wt = H(() => Yt.value.filter((N) => !ao(N) && !_s(N))), Mt = H(() => fe.value.trim() || wt.value.length < 7 ? [] : [...wt.value].sort((N, we) => (we.total_downloads || 0) - (N.total_downloads || 0)).slice(0, 6)), pt = H(() => new Set(Mt.value.map(Wn))), Zt = H(() => Is(wt.value.filter((N) => !pt.value.has(Wn(N))), _e.value)), Tt = H(() => p.value.filter((N) => N.installed !== !1).length), io = H(() => {
    const N = re.value.trim().toLowerCase(), we = ae.value, en = p.value.filter((Ye) => Ye.installed === !1 || we === "root" && !zt(Ye) || we === "transitive" && zt(Ye) || we === "local" && Ye.source !== "local" ? !1 : N ? [
      Ye.component,
      Ye.id,
      Ye.name,
      Ye.namespace,
      Ye.version,
      Ye.source,
      Rn(Ye),
      mn(Ye),
      ei(Ye),
      $t(Ye)
    ].filter(Boolean).join(" ").toLowerCase().includes(N) : !0);
    return $s(en, Ct);
  }), Nt = H(() => l.value && !i.value), jt = R(null), Pn = H(() => jt.value !== null);
  function Ct(N) {
    return w.value.find((we) => qn(we, N));
  }
  function St(N) {
    return eo({ full_name: N.component });
  }
  function Mn(N) {
    const we = Ct(N.component);
    return we ? Cn(we) : "tabler:package";
  }
  function Tn(N) {
    return Kn(Ct(N.component)) || Kn(N);
  }
  function zt(N) {
    return xs(N || {});
  }
  function Rn(N) {
    return Os(N);
  }
  function mn(N) {
    return Ls(N);
  }
  function so(N) {
    return Ct(N.component)?.description || zs(N);
  }
  function Rt(N) {
    if (zt(N)) return "";
    const we = mn(N);
    return we ? `Installed as a dependency; ${we}` : "Installed as a dependency of another module";
  }
  function Ee(N) {
    return !!(N?.component && N.source !== "local");
  }
  function Xt(N) {
    return N.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Jt(N) {
    return !!(N && zt(N));
  }
  function ao(N) {
    return Bo(N).some((we) => st.value.has(we));
  }
  function fn(N) {
    return p.value.find((we) => qn(we, N));
  }
  function Dn(N, we) {
    const en = $i?.toast;
    typeof en == "function" ? en({ severity: N === "ok" ? "success" : "error", summary: we }) : (o.value = { kind: N, message: we }, setTimeout(() => {
      o.value?.message === we && (o.value = null);
    }, 5e3));
  }
  function lo() {
    !he.value || it.value || Le({
      full_name: he.value.component,
      latest_version: he.value.version,
      description: he.value.description
    });
  }
  function ro() {
    if (it.value) return;
    const N = he.value && fn(he.value.component);
    N && Ee(N) && Qt(N);
  }
  function Y() {
    if (it.value) return;
    const N = he.value && fn(he.value.component);
    N && Jt(N) && Ue(N);
  }
  async function Ce() {
    ue.value = !0, Z.value = null;
    try {
      p.value = yr(await e.listDependencies());
    } catch (N) {
      p.value = [], xt("modules:listDependencies", N), Z.value = Ne(N, "dependency graph unavailable");
    }
    ue.value = !1;
  }
  async function Se() {
    ce.value = !0, W.value = null;
    try {
      w.value = (await e.fetchAllByKeyword(Ur, 100, !0)).filter(As);
    } catch (N) {
      N instanceof Te && (N.code === "UNAUTHORIZED" || N.code === "FORBIDDEN") ? v.value = !1 : N instanceof Te && N.status === 503 ? W.value = Nr : (xt("modules:catalog", N), W.value = Ne(N, `failed to load ${ai} catalog`));
    } finally {
      ce.value = !1;
    }
  }
  async function Ie() {
    ce.value = !0, await D(), await Se();
  }
  async function Ge() {
    await Promise.all([Ce(), Se()]);
  }
  function Le(N) {
    if (it.value) return;
    const we = zo(N);
    jt.value = {
      mode: "install",
      component: we,
      version: N.latest_version ? String(N.latest_version) : "",
      currentId: null,
      catalogItem: Ct(we) || N,
      installedDep: null
    };
  }
  function Qt(N) {
    !Ee(N) || it.value || (jt.value = {
      mode: "update",
      component: N.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: N.dependencyId || null,
      catalogItem: Ct(N.component) || null,
      installedDep: N
    });
  }
  function To() {
    jt.value = null;
  }
  async function Gi() {
    To(), await Promise.all([Ce().then(G), Se()]);
  }
  return En(() => {
    Ii("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), ms(async () => {
    let N;
    try {
      if (await V(), !i.value) return;
      N = Ie(), await Promise.all([Ce(), C.refresh()]);
    } finally {
      t.value = !1;
    }
    await N;
  }), {
    LABEL: ai,
    HUB_PORTAL: Hr,
    UNINSTALL_MIGRATION_OPTIONS: jr,
    initialLoading: t,
    accessDenied: Nt,
    statusBanner: o,
    hubConnected: m,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: $,
    hubConnecting: A,
    hubError: L,
    hubOrgs: x,
    hubIdentity: S,
    hubTokenStored: g,
    hubTokenExpired: M,
    hubTokenActionLabel: F,
    hubExpiry: z,
    selected: he,
    selectedModule: be,
    detailReadme: nt,
    detailEntries: je,
    detailLoading: Ke,
    detailTab: Ot,
    detailVersions: Re,
    envVars: Pe,
    requirements: mt,
    detailGroups: lt,
    versionMeta: Ae,
    selectedInstalledDep: rt,
    selectedCanUpdate: ft,
    selectedUpdateDisabledReason: ut,
    selectedCanUninstall: vt,
    selectedIsPrivate: ht,
    selectedUninstallBlockedReason: cn,
    entryName: hr,
    entryDesc: br,
    entryIcon: gr,
    installed: p,
    installedFilter: re,
    installedKindFilter: ae,
    installedTotal: Tt,
    updateScanLoading: ie,
    scanProgress: y,
    updateStage: O,
    updateOperationTitle: E,
    updateStepCounter: q,
    updateProgressPercent: J,
    updateReassurance: pe,
    updateElapsedSec: se,
    updateProgressLabel: De,
    updateAllRunning: qe,
    updatingComponent: Je,
    updateBusy: Qe,
    updateAllError: bt,
    availableUpdates: Ve,
    installedLoading: ue,
    installedError: Z,
    installedOpen: j,
    catalog: w,
    catalogLoading: ce,
    catalogError: W,
    browseFilter: fe,
    sortBy: _e,
    availableItems: wt,
    featured: Mt,
    sortedItems: Zt,
    visibleInstalled: io,
    catalogItemFor: Ct,
    installedAccent: St,
    installedIcon: Mn,
    installedIsPrivate: Tn,
    installedIsRoot: zt,
    installedRole: Rn,
    installedSummary: so,
    installedUsedBy: mn,
    installedCanUpdate: Ee,
    installedUpdateDisabledReason: Xt,
    installedCanUninstall: Jt,
    installedMigrationSummary: ei,
    updateInfoForDep: ye,
    updateStatusLabel: ot,
    updateStatusIcon: ze,
    updateStatusBusy: $e,
    scanInstalledUpdates: We,
    updateInstalledDependency: dt,
    updateAllAvailable: Gt,
    installDialogOpen: Pn,
    installTarget: jt,
    closeInstallDialog: To,
    onInstallChanged: Gi,
    uninstallDialogOpen: rn,
    uninstallDep: un,
    uninstallPolicy: Ht,
    uninstallRunning: gt,
    uninstallPreviewLoading: dn,
    uninstallPreview: Be,
    uninstallExecution: et,
    uninstallCode: Lt,
    uninstallError: yt,
    uninstallRequiredBy: At,
    uninstallBlockedReason: pn,
    uninstallActionBlockedReason: kt,
    uninstallPhase: ct,
    uninstallElapsedSec: Fe,
    previewUninstall: K,
    executionStepLabel: Ci,
    openDetail: I,
    closeDetail: U,
    detailInstall: lo,
    detailUpdate: ro,
    detailUninstall: Y,
    refreshAll: Ge,
    saveHubToken: d,
    clearHubToken: B,
    openUpdateDialog: Qt,
    openUninstallDialog: Ue,
    installedUninstallDisabledReason: Rt,
    runUninstall: T,
    installRun: C,
    installsLocked: ee
  };
}
const qr = ["aria-label", "aria-busy"], Wr = /* @__PURE__ */ at({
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
    const o = e, s = t, i = R(null);
    async function l() {
      await Vt();
      const v = i.value;
      v && (o.visible && !v.open ? v.showModal() : !o.visible && v.open && v.close());
    }
    function m(v) {
      v.preventDefault(), o.busy || s("close");
    }
    return Xe(() => o.visible, l), En(l), Jn(() => {
      i.value?.open && i.value.close();
    }), (v, h) => (a(), r("dialog", {
      ref_key: "dialog",
      ref: i,
      autofocus: "",
      tabindex: "-1",
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: m,
      onClose: h[1] || (h[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      u("header", {
        class: ne(e.headerClass)
      }, [
        me(v.$slots, "header"),
        b(n(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (k) => s("close"))
        }, {
          icon: te(({ class: k }) => [
            b(n(_), {
              icon: "tabler:x",
              "aria-hidden": "true",
              class: ne(k)
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: ne(e.contentClass)
      }, [
        me(v.$slots, "default")
      ], 2),
      v.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: ne(e.footerClass)
      }, [
        me(v.$slots, "footer")
      ], 2)) : f("", !0)
    ], 40, qr));
  }
}), Gr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Yr = { class: "p-select-label" }, Zr = {
  key: 0,
  class: "kx-ps-val"
}, Xr = { class: "kx-ps-val-label" }, Jr = {
  key: 1,
  class: "kx-ps-ph"
}, Qr = { class: "p-select-dropdown" }, eu = { class: "p-select-overlay kx-ps-panel" }, tu = {
  key: 0,
  class: "p-select-header"
}, nu = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], ou = ["id", "aria-label"], iu = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, su = ["id", "aria-selected", "onClick", "onMousemove"], au = { class: "kx-ps-opt-body" }, lu = { class: "kx-ps-opt-title" }, ru = {
  key: 0,
  class: "kx-ps-opt-sub"
}, uu = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, du = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, cu = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, pu = ["disabled"], mu = 8, li = /* @__PURE__ */ at({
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
    const o = e, s = t, i = R(null), l = R(null), m = R(!1), v = R(""), h = R(0), k = bs(), $ = H(() => o.remote || o.items.length > mu), A = H(() => o.items.some((z) => z.group)), L = H(() => {
      const z = v.value.trim().toLowerCase(), V = /* @__PURE__ */ new Map();
      for (const d of o.items) {
        if (!o.remote && z && ![d.title, d.subtitle, d.id, d.group].some((C) => C?.toLowerCase().includes(z))) continue;
        const B = d.group || "Other", p = V.get(B);
        p ? p.push(d) : V.set(B, [d]);
      }
      let D = 0;
      return [...V.entries()].sort((d, B) => d[0].localeCompare(B[0])).map(([d, B]) => ({ group: d, items: B.map((p) => ({ item: p, index: D++ })) }));
    }), x = H(() => L.value.flatMap((z) => z.items)), S = H(() => o.items.find((z) => z.id === o.modelValue)), g = H(() => x.value[h.value] ? `${k}-${h.value}` : void 0);
    Xe(v, () => {
      h.value = 0;
    }), Xe([m, v], ([z, V]) => {
      z && o.remote && s("search", V);
    }), Xe(() => o.disabled, (z) => {
      z && (m.value = !1);
    }), Xe(m, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      v.value = "", h.value = Math.max(0, x.value.findIndex(({ item: V }) => V.id === o.modelValue)), await Vt(), l.value?.focus();
    });
    function M(z) {
      o.disabled || o.loading || (s("update:modelValue", z.id), m.value = !1);
    }
    async function F(z) {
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
        const d = x.value[h.value];
        d && M(d.item);
        return;
      }
      const V = x.value.length - 1;
      h.value = z.key === "Home" ? 0 : z.key === "End" ? V : Math.max(0, Math.min(V, h.value + (z.key === "ArrowDown" ? 1 : -1))), await Vt(), i.value?.getRootNode()?.querySelector(`[id="${g.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, V) => (a(), r(Q, null, [
      u("button", {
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
        onClick: V[0] || (V[0] = (D) => m.value = !m.value),
        onKeydown: F
      }, [
        u("span", Yr, [
          S.value ? (a(), r("span", Zr, [
            S.value.icon ? (a(), le(n(_), {
              key: 0,
              icon: S.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : f("", !0),
            u("span", Xr, c(S.value.title), 1)
          ])) : (a(), r("span", Jr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", Qr, [
          b(n(_), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Gr),
      b(Ui, {
        open: m.value,
        "onUpdate:open": V[3] || (V[3] = (D) => m.value = D),
        anchor: i.value
      }, {
        default: te(() => [
          u("div", eu, [
            $.value ? (a(), r("div", tu, [
              ge(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": V[1] || (V[1] = (D) => v.value = D),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": g.value,
                onKeydown: F
              }, null, 40, nu), [
                [wi, v.value]
              ])
            ])) : f("", !0),
            u("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Q, null, ve(L.value, (D) => (a(), r(Q, {
                key: D.group
              }, [
                A.value ? (a(), r("li", iu, c(D.group), 1)) : f("", !0),
                (a(!0), r(Q, null, ve(D.items, ({ item: d, index: B }) => (a(), r("li", {
                  id: `${n(k)}-${B}`,
                  key: d.id,
                  class: ne(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": B === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => M(d),
                  onMousemove: (p) => h.value = B
                }, [
                  d.icon ? (a(), le(n(_), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : f("", !0),
                  u("span", au, [
                    u("span", lu, c(d.title), 1),
                    d.subtitle ? (a(), r("span", ru, c(d.subtitle), 1)) : f("", !0)
                  ])
                ], 42, su))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", uu, "Loading…")) : !x.value.length && !e.error ? (a(), r("li", du, "No matches")) : f("", !0)
            ], 8, ou),
            e.error ? (a(), r("div", cu, c(e.error), 1)) : f("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: V[2] || (V[2] = (D) => s("more"))
            }, "Load more", 8, pu)) : f("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function fu(e) {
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
function Oo(e, t) {
  const o = fu(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", m = t?.future ?? !1, v = 6e4, h = 60 * v, k = 24 * h, $ = 30 * k, A = 365 * k, L = s - o;
  if (m && L < 0) {
    const g = -L;
    return g < v ? "in <1m" : g < h ? `in ${Math.floor(g / v)}m` : g < k ? `in ${Math.floor(g / h)}h` : `in ${Math.floor(g / k)}d`;
  }
  const x = Math.max(0, L);
  if (x < v) return "just now";
  const S = i ? " ago" : "";
  return x < h ? `${Math.floor(x / v)}m${S}` : x < k ? `${Math.floor(x / h)}h${S}` : l === "year" ? x < $ ? `${Math.floor(x / k)}d${S}` : x < A ? `${Math.floor(x / $)}mo${S}` : `${Math.floor(x / A)}y${S}` : `${Math.floor(x / k)}d${S}`;
}
function Nn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function vu(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function ri(e, t) {
  return e === "warnings" && t.length > 0 && t.every((o) => o.severity === "info") ? "clean" : e;
}
const mo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function hu(e) {
  return e.severity === "warning";
}
function bu(e) {
  return e.severity === "info";
}
const gu = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function ui(e) {
  return gu.includes(e) ? e : "clean";
}
function yu(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function ku(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const k = String(h.module || ""), $ = h.version ? String(h.version) : void 0, A = h.outcome_code === "TIMEOUT";
    A && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const L = (A ? [] : h.findings || []).map((x, S) => ({
      id: `${k}#${S}`,
      module: k,
      version: $,
      severity: yu(x.severity),
      title: String(x.title || "Issue"),
      detail: x.detail ? String(x.detail) : void 0,
      location: x.location ? String(x.location) : void 0
    }));
    for (const x of L) s.push(x);
    o.push({
      module: k,
      version: $,
      status: ri(ui(h.status), L),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: L
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, m = typeof t.scanned == "number" ? t.scanned : o.length, v = t.overall_status ? ri(ui(t.overall_status), s) : vu(s);
  return {
    status: i && v !== "critical" ? "timed_out" : v,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: m,
    total: l
  };
}
const wu = "existing_short";
function Cu({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: m }) {
  const v = R([]), h = R({}), k = R({}), $ = H(() => {
    const y = /* @__PURE__ */ new Map();
    for (const O of v.value) {
      const E = String(O.module || "");
      y.has(E) || y.set(E, []), y.get(E).push(O);
    }
    return Array.from(y.entries()).map(([O, E]) => ({ module: O, items: E, direct: !E.every((q) => Vn(q, e.component)) })).sort((O, E) => O.direct === E.direct ? O.module.localeCompare(E.module) : O.direct ? -1 : 1);
  }), A = H(() => v.value.filter((y) => !Vn(y, e.component))), L = H(() => v.value.filter((y) => !Oe(y))), x = H(() => v.value.length - A.value.length), S = H(() => v.value.filter((y) => y.missing === !0).map(ke).filter(Boolean)), g = H(() => v.value.filter((y) => !C(y.value)).length), M = H(() => Re().length), F = R(!1), z = R(null);
  let V = null;
  const D = R(0), d = R({}), B = H(() => Object.keys(d.value).length);
  let p = 0;
  function C(y) {
    return y == null || typeof y == "string" && !y.trim();
  }
  function ee(y) {
    return y == null ? "" : typeof y == "object" ? JSON.stringify(y) : String(y);
  }
  function re(y) {
    if (y.expected_type) return y.expected_type;
    const O = [y.value, y.default, ...(y.suggestions || []).map((E) => E.value)];
    for (const E of O) {
      if (typeof E == "boolean" || typeof E == "number") return typeof E;
      if (Array.isArray(E)) return "array";
      if (E && typeof E == "object") return "object";
    }
    return "string";
  }
  function ae(y, O) {
    if (typeof O != "string") return O;
    const E = O.trim(), q = re(y);
    if (q === "boolean") return /^(true|false)$/.test(E) ? E === "true" : O;
    if (q === "number" || q === "integer") return E && Number.isFinite(Number(E)) ? Number(E) : O;
    if (q === "array" || q === "object")
      try {
        return JSON.parse(E);
      } catch {
        return O;
      }
    return O;
  }
  function ue(y, O) {
    const E = re(y);
    return E === "array" ? Array.isArray(O) : E === "object" ? O !== null && typeof O == "object" && !Array.isArray(O) : E === "integer" ? typeof O == "number" && Number.isInteger(O) : typeof O === E && (E !== "number" || Number.isFinite(O));
  }
  function Z(y) {
    const O = k.value[ke(y)];
    return O !== void 0 && !C(O) && !ue(y, ae(y, O));
  }
  function j(y, O) {
    const E = ke(y);
    if (!E || Oe(y)) return;
    const q = ee(O ?? ""), J = ae(y, O ?? ""), pe = C(J) || !ue(y, J) ? void 0 : { value: typeof J == "string" ? J.trim() : J, transitive: Vn(y, e.component) };
    if (k.value[E] === q && JSON.stringify(h.value[E]) === JSON.stringify(pe)) return;
    k.value = { ...k.value, [E]: q };
    const se = { ...h.value };
    pe ? se[E] = pe : delete se[E], h.value = se, i();
  }
  function w(y) {
    return Z(y);
  }
  function ce(y) {
    const O = re(y);
    return O === "boolean" ? "expects true or false" : `expects ${O === "integer" || O === "object" || O === "array" ? "an" : "a"} ${O}`;
  }
  const W = H(() => v.value.filter(Z).map(ke).filter(Boolean));
  function fe(y) {
    const O = k.value[ke(y)];
    return O !== void 0 ? O : ee(y.value);
  }
  function _e(y) {
    return y.missing === !0;
  }
  function Oe(y) {
    return Vn(y, e.component) && y.missing !== !0 && y.value_source !== "provided" && y.value_source !== "provided_bare" && !(ke(y) in h.value) && !(ke(y) in k.value);
  }
  function he() {
    const y = [], O = [];
    for (const [E, q] of Object.entries(h.value))
      (q.transitive ? O : y).push({ name: E, value: q.value });
    return { parameters: y, requirement_bindings: O };
  }
  function be(y) {
    const O = /* @__PURE__ */ new Set(), E = [];
    for (const q of y.suggestions || []) {
      const J = ee(q.value).trim();
      if (!J || O.has(J)) continue;
      O.add(J);
      const pe = String(q.label || J).trim(), se = [q.kind, q.source, q.description].filter(Boolean).map(String).join(" | ");
      E.push({ label: pe && pe !== J ? `${pe} (${J})` : J, value: J, title: se });
    }
    return E;
  }
  function nt(y) {
    for (const O of t.value?.recommended_parameters || [])
      if (O.name === y && ee(O.value).trim() !== "") return ee(O.value);
    return "";
  }
  function je(y) {
    const O = new Set((y.suggestions || []).filter((E) => E.source === wu).map((E) => ee(E.value).trim()).filter(Boolean));
    return O.size === 1 ? [...O][0] : "";
  }
  function Ke(y) {
    const O = ke(y);
    if (!O || Oe(y) || !C(fe(y))) return "";
    const E = je(y);
    if (E) return E;
    const q = nt(O).trim();
    if (q) return q;
    const J = ee(y.default).trim();
    if (J) return J;
    const pe = be(y).map((De) => De.value).filter(Boolean);
    if (pe.length === 1) return pe[0];
    const se = Ot(y);
    return se.length && se[0].score > 0 && (se.length === 1 || se[0].score > se[1].score) ? se[0].value : "";
  }
  function Ot(y) {
    return String(y.expected_kind || "").trim() !== "security.scope" ? [] : (y.suggestions || []).map((O) => {
      const E = ee(O.value).trim(), q = String(O.label || "").toLowerCase(), J = String(O.description || "").toLowerCase();
      let pe = 0;
      return E || (pe -= 1e3), (q.includes("system") || J.includes("system") || J.includes("internal")) && (pe -= 50), (q.includes("admin") || J.includes("full access") || J.includes("assign sparingly")) && (pe -= 50), (J.includes("signed-in") || J.includes("authenticated")) && (pe += 30), (q === "user" || q === "member") && (pe += 20), { value: E, score: pe };
    }).filter((O) => O.value).sort((O, E) => E.score - O.score || O.value.localeCompare(E.value));
  }
  function Re() {
    const y = [];
    for (const O of L.value) {
      if (!_e(O)) continue;
      const E = ke(O), q = Ke(O);
      E && q && y.push({ name: E, value: q });
    }
    return y;
  }
  function Pe(y) {
    return Ke(y) !== "";
  }
  function mt(y) {
    const O = ke(y), E = Ke(y);
    if (!O || !E) {
      s.value = "requirements", D.value++;
      return;
    }
    j(y, E);
  }
  function lt() {
    const y = Re();
    if (!y.length) {
      s.value = "requirements", D.value++;
      return;
    }
    for (const O of y) {
      const E = v.value.find((q) => ke(q) === O.name);
      E && j(E, String(O.value));
    }
  }
  function Ae() {
    return L.value.filter((y) => C(fe(y)) && (y.missing || y.value_source === "conflict" || y.expected_type || be(y).length)).map((y) => ({ name: y.full_id || ke(y) }));
  }
  const rt = H(() => Ae().length);
  function ft(y, O) {
    return C(O) || !ue(y, O) ? !1 : !y.expected_kind || !!y.suggestions?.some((E) => E.value === O);
  }
  function ut(y) {
    const O = { ...d.value };
    for (const E of y) {
      const q = O[E];
      q?.value !== void 0 && (delete O[E], j(q, q.value));
    }
    return O;
  }
  async function vt(y) {
    if (!m.value || F.value) return;
    const O = ut(y), E = p;
    if (await l(), E !== p || !m.value) return;
    const q = {};
    for (const J of L.value) {
      const pe = ke(J), se = O[pe];
      se && C(fe(J)) && J.expected_type === se.expected_type && J.expected_kind === se.expected_kind && ft(J, se.value) && (q[pe] = se);
    }
    d.value = q;
  }
  function ht(y) {
    const O = { ...d.value };
    for (const E of y) delete O[E];
    d.value = O;
  }
  function I(y) {
    !m.value || F.value || ut(y);
  }
  async function U(y) {
    const O = Ae();
    if (!m.value || !O.length || F.value) return;
    oe();
    const E = p, q = new AbortController();
    V = q, F.value = !0, z.value = null, d.value = {}, await new Promise((J) => {
      let pe = !1, se = !1;
      const De = (bt) => {
        if (pe) return;
        if (pe = !0, clearTimeout(qe), q.signal.aborted || E !== p || V !== q) {
          J();
          return;
        }
        V = null;
        const Ve = bt && typeof bt == "object" ? bt : {};
        if (Ve.success === !0) {
          const ye = new Set(O.map(($e) => $e.name)), ot = {}, ze = new Map((Ve.requirements || []).map(($e) => [$e.full_id, $e]));
          v.value = v.value.map(($e) => ({
            ...$e,
            resolution_error: ze.get($e.full_id)?.resolution_error
          }));
          for (const $e of Ve.parameters || []) {
            const We = v.value.find((dt) => (dt.full_id || ke(dt)) === $e.name || ke(dt) === $e.name);
            if (!We || !ye.has(We.full_id || ke(We)) || !ft(We, $e.value) || typeof $e.reason != "string" || !$e.reason.trim()) {
              z.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            ot[ke(We)] = { ...We, value: $e.value, choice_reason: $e.reason };
          }
          d.value = ot, Object.keys(ot).length ? z.value = { tone: "success", message: "Review AI suggestions before applying." } : z.value || (z.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          z.value = {
            tone: "warning",
            code: Ve.code,
            kind: Ve.kind,
            details: Ve.details,
            message: Ve.error || "AI could not resolve these settings. Choose a value manually."
          };
        F.value = !1, J();
      }, qe = setTimeout(() => {
        De({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), q.abort();
      }, 2e4);
      q.signal.addEventListener("abort", () => {
        pe || (pe = !0, clearTimeout(qe), J());
      }, { once: !0 });
      const Je = o.value, Qe = {
        component: Je?.component || e.component,
        ...Je?.version ? { version: Je.version } : {},
        ...Je?.id ? { current_id: Je.id } : {},
        parameters: Je?.parameters || [],
        requirement_bindings: Je?.requirement_bindings || [],
        requirements: O,
        signal: q.signal,
        accept: () => {
          pe || (se = !0);
        },
        respond: De
      };
      y?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Qe, bubbles: !0, composed: !0 })), se || De({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function G(y) {
    t.value = y, v.value = (y.requirements || []).filter((E) => E.name !== "required_setup" && E.short_name !== "required_setup");
    const O = new Set(v.value.map(ke));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([E]) => O.has(E))), k.value = Object.fromEntries(Object.entries(k.value).filter(([E]) => {
      const q = v.value.find((J) => ke(J) === E);
      return q !== void 0 && Z(q);
    }));
  }
  function oe() {
    V?.abort(), V = null, F.value = !1, p++, d.value = {}, z.value = null;
  }
  function ie() {
    oe(), v.value = [], h.value = {}, k.value = {}, F.value = !1, z.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: B,
    acceptSuggestions: vt,
    rejectSuggestions: ht,
    editSuggestions: I,
    displayValue: ee,
    requirements: v,
    requirementGroups: $,
    rootRequirements: A,
    editableRequirements: L,
    transitiveRequirementCount: x,
    missingRequirements: S,
    boundRequirementCount: g,
    autoFitCount: M,
    aiResolving: F,
    aiResolutionNotice: z,
    typeInvalidRequirements: W,
    highlightTick: D,
    aiResolvableCount: rt,
    setParameter: j,
    requirementTypeInvalid: w,
    requirementTypeHint: ce,
    requirementValue: fe,
    requirementMissing: _e,
    requirementReadOnly: Oe,
    requirementOptions: be,
    intent: he,
    applyPlan: G,
    recommendedValueFor: nt,
    autoFitValue: Ke,
    canAutoFitRequirement: Pe,
    autoFitRequirement: mt,
    autoFitRequirements: lt,
    resolveRequirementsWithAI: U,
    abortAI: oe,
    resetRequirements: ie
  };
}
function Fn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Su({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = R(Nn()), l = R(/* @__PURE__ */ new Set()), m = R(!1);
  let v = 0, h = null;
  const k = H(() => i.value.findings.filter(hu)), $ = H(() => i.value.findings.filter(bu)), A = H(() => k.value.filter((z) => !l.value.has(z.id)));
  function L(z) {
    const V = new Set(l.value);
    V.add(z.id), l.value = V;
  }
  function x() {
    const z = new Set(l.value);
    for (const V of k.value) z.add(V.id);
    l.value = z;
  }
  function S(z) {
    const V = z ? Fn(z) : null;
    V !== h && (v++, h = V, i.value = { ...Nn(), total: z?.length || 0 }, l.value = /* @__PURE__ */ new Set(), m.value = !1);
  }
  async function g() {
    const z = o.value?.install_payload;
    if (!t || !e.component || !s.value || !z) return;
    const V = o.value?.graph || [], D = Fn(V), d = ++v;
    l.value = /* @__PURE__ */ new Set(), m.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: V.length };
    try {
      const B = await t.scan({ component: z.component, version: z.version });
      if (d !== v) return;
      const p = ku(B);
      if (Fn(p.modules) !== D)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (B) {
      if (d === v) {
        let p = "error", C = Ne(B, "The reviewer did not return a result.");
        B instanceof Te && (B.code === "TIMEOUT" || B.status === 504 ? (p = "timed_out", B.code !== "TIMEOUT" && (C = "The reviewer did not respond before the deadline.")) : (B.code === "UNAVAILABLE" || B.code === "UNKNOWN" || B.code === "NETWORK" || B.status === 404 || B.status === 503) && (p = "unavailable")), i.value = { ...Nn(), status: p, total: V.length, error: C };
      }
    }
  }
  function M() {
    if (!s.value || !o.value) return;
    const z = o.value.graph || [];
    v++, h = Fn(z), i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: z.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), m.value = !1;
  }
  function F() {
    v++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: m, softFindings: k, notes: $, unacknowledgedSoft: A, acknowledge: L, acknowledgeAllSoft: x, resetScanForPlan: S, runScanNow: g, skipScan: M, cancelScan: F };
}
const fo = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function _u(e, t) {
  const o = Eo(no), s = R("overview"), i = R(""), l = R("pin"), m = R([]), v = R(!1), h = H(() => [
    { label: "latest", value: "" },
    ...m.value.map((Y) => String(Y.version || "")).filter(Boolean).map((Y) => ({ label: Y, value: Y }))
  ]), k = H(() => m.value.find((Y) => Y.version === i.value) || m.value[0]);
  function $() {
    const Y = i.value.trim().replace(/^>=?/, "");
    if (Y)
      return l.value === "track" ? `>=${Y}` : Y;
  }
  const A = H(() => e.installedDep ? $t(e.installedDep) : ""), L = R(""), x = R(!1), S = R(null), g = R(null), M = R(!1), F = R(!1), z = R(null), V = R(null), D = R(null), d = H(() => (S.value?.graph || []).filter((Y) => Y.direct || Y.module === e.component)), B = H(() => (S.value?.graph || []).filter((Y) => !Y.direct && Y.module !== e.component)), p = H(() => Es(S.value?.graph || [])), C = H(() => {
    const Y = [], Ce = (Se, Ie) => {
      for (const Ge of Se)
        Y.push({ ...Ge, level: Ie }), Ce(Ge.children, Ie + 1);
    };
    return Ce(p.value, 0), Y;
  }), ee = H(() => S.value?.module_count || S.value?.graph?.length || 0), re = H(() => (S.value?.graph || []).reduce((Y, Ce) => Y + (Ce.size_bytes || 0), 0));
  function ae(Y) {
    return Ts(Y, { currentVersion: A.value, targetModule: e.component });
  }
  const ue = Cu({ props: e, plan: S, plannedRequest: g, activeSection: s, invalidatePlan: Xt, refreshPlan: Rt, planCurrent: F }), {
    pendingSuggestions: Z,
    pendingCount: j,
    acceptSuggestions: w,
    rejectSuggestions: ce,
    editSuggestions: W,
    displayValue: fe,
    requirements: _e,
    requirementGroups: Oe,
    rootRequirements: he,
    transitiveRequirementCount: be,
    editableRequirements: nt,
    missingRequirements: je,
    boundRequirementCount: Ke,
    autoFitCount: Ot,
    aiResolvableCount: Re,
    aiResolving: Pe,
    aiResolutionNotice: mt,
    resolveRequirementsWithAI: lt,
    highlightTick: Ae,
    setParameter: rt,
    requirementValue: ft,
    requirementMissing: ut,
    requirementReadOnly: vt,
    requirementOptions: ht,
    typeInvalidRequirements: I,
    requirementTypeInvalid: U,
    requirementTypeHint: G,
    canAutoFitRequirement: oe,
    autoFitRequirement: ie,
    autoFitRequirements: y,
    intent: O,
    applyPlan: E,
    resetRequirements: q,
    abortAI: J
  } = ue, pe = R("up"), se = R([]), De = H(() => se.value.length > 0), qe = H({
    get: () => De.value ? "up" : pe.value,
    set: (Y) => {
      pe.value = Y;
    }
  }), Je = H(() => De.value ? [fo[0]] : fo), Qe = H(() => S.value?.migrations || []), bt = H(() => S.value?.dependency?.id || S.value?.install_payload?.id || ""), Ve = Su({ props: e, hub: o, plan: S, planCurrent: F }), {
    scan: ye,
    acknowledged: ot,
    criticalConfirmed: ze,
    softFindings: $e,
    notes: We,
    unacknowledgedSoft: dt,
    acknowledge: Gt,
    acknowledgeAllSoft: it,
    resetScanForPlan: Ut,
    runScanNow: rn,
    skipScan: un,
    cancelScan: Ht
  } = Ve, gt = H(() => ye.value.findings.length - We.value.length), dn = H(() => {
    const Y = M.value || Pe.value ? { tone: "loading" } : j.value ? { tone: "warn", badge: String(j.value) } : je.value.length || I.value.length ? { tone: "danger", badge: String(je.value.length + I.value.length) } : _e.value.length ? { tone: "ok" } : { tone: "none" }, Ce = {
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
      modules: M.value ? { tone: "loading" } : z.value ? { tone: "danger" } : S.value ? { tone: "none", badge: String(ee.value) } : { tone: "none" },
      requirements: Y,
      scan: { tone: Ce, badge: gt.value ? String(gt.value) : void 0 },
      review: Qe.value.length ? { tone: "none", badge: String(Qe.value.length) } : { tone: "none" }
    };
  }), Be = R(!1), et = R(!1), Lt = R(null), yt = R(null), At = R(null), ct = R(null), Fe = R(null), cn = H(() => Be.value || et.value || Fe.value !== null), pn = H(() => vo(Lt.value || ct.value)), kt = R(""), Ue = R(null), K = R(null), T = R(0), st = H(() => Be.value ? Wi(T.value, "install") : "");
  let Yt = null, wt = null;
  const Mt = new qi();
  let pt = 0, Zt = 0, Tt = 0;
  function io() {
    Nt(), Mt.reset(), Mt.beginPhase(e.component ? [e.component] : []), kt.value = "", Ue.value = null, K.value = null, T.value = 0;
    const Y = Date.now();
    Yt = setInterval(() => {
      T.value = Math.floor((Date.now() - Y) / 1e3);
    }, 250);
    try {
      const Ce = _i("keeper.hub", (Se) => {
        const Ie = Mt.accept(Se);
        Ie && (Ie.label && (kt.value = Ie.label), Ie.stepCounter !== void 0 && (Ue.value = Ie.stepCounter), Ie.percent !== void 0 && (K.value = Ie.percent));
      });
      wt = typeof Ce == "function" ? Ce : null;
    } catch {
      wt = null;
    }
  }
  function Nt() {
    if (Yt && (clearInterval(Yt), Yt = null), wt) {
      try {
        wt();
      } catch {
      }
      wt = null;
    }
    Mt.reset(), Ue.value = null, K.value = null;
  }
  function jt() {
    const { parameters: Y, requirement_bindings: Ce } = O(), Ie = [...(e.mode === "update" ? Zn(e.installedDep?.parameters) : []).filter((Ge) => !Y.some((Le) => Le.name === Ge.name || !Ge.name.includes(":") && Le.name.split(":").pop() === Ge.name)), ...Y];
    return {
      component: e.component,
      version: $(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: qe.value,
      parameters: Ie.length ? Ie : void 0,
      requirement_bindings: Ce.length ? Ce : void 0
    };
  }
  function Pn(Y, Ce) {
    const Se = $i?.toast;
    typeof Se == "function" && Se({ severity: Y === "ok" ? "success" : "error", summary: Ce });
  }
  async function Ct(Y) {
    const Ce = S.value;
    if (!o || !e.component || !Ce || !F.value || Bt(Ce) || j.value || Pe.value) return;
    const Se = ++Tt, Ie = () => Se === Tt && e.open;
    Y ? et.value = !0 : Be.value = !0, Lt.value = null, At.value = null, yt.value = null, ct.value = null, Fe.value = null, Y || io();
    let Ge = !1;
    try {
      if (!Y && e.mode === "update" && e.component === $o) {
        if (await xo(o)) throw new Error(Ki);
        if (!Ie()) return;
      }
      const Le = await Yn(o, Ce, Y);
      if (!Ie() || (Le.restart && (Fe.value = Le.restart, s.value = "review", Gn()), !Y && se.value.length && (Mt.pause(), Ue.value = null, K.value = null, await Rs(o, se.value, {
        isCurrent: Ie,
        onPhase: (Qt) => {
          kt.value = Qt;
        }
      })), !Ie())) return;
      if (Lt.value = Le, !Y && !Le.restart) {
        const Qt = e.mode === "update" ? "updated" : "installed";
        Pn("ok", `Module ${Qt}: ${Le.dependency?.id || e.component}`), Gn(), Ge = !0;
      }
    } catch (Le) {
      if (!Ie()) return;
      xt("install:run", Le), Le instanceof Te && (At.value = Le.code, ct.value = Le.details), yt.value = Xn(Le) ? "The workspace changed while planning. Refreshing the plan so you can retry." : Ne(Le, Y ? "preview failed" : "install failed"), Pn("error", yt.value), Xn(Le) && Rt();
    } finally {
      Se === Tt && (Y ? et.value = !1 : (Be.value = !1, Nt()));
    }
    Ge && t("changed");
  }
  const St = H(() => !S.value || z.value ? "modules" : j.value || Pe.value || je.value.length || I.value.length || !F.value || Bt(S.value) ? "requirements" : ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !ze.value || dt.value.length ? "scan" : null), Mn = H(() => Be.value || et.value || M.value || !S.value || !!z.value || !F.value || j.value > 0 || Pe.value || ye.value.status === "scanning" || s.value === "scan" && ye.value.status === "idle"), Tn = H(() => {
    if (j.value) return `Review ${j.value} AI suggestion${j.value === 1 ? "" : "s"}`;
    if (Pe.value) return "Resolving settings…";
    if (!F.value) return "Validating settings…";
    const Y = je.value.length;
    return Y ? `${Y} required setting${Y === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), zt = H(() => Be.value || et.value || M.value || !S.value || !!z.value || !F.value || j.value > 0 || Pe.value), Rn = H(() => Be.value ? e.mode === "update" ? "Updating…" : "Installing…" : ye.value.status === "scanning" ? "Waiting for security scan…" : St.value === "scan" && ye.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ye.value.status === "timed_out" && (!St.value || St.value === "scan") ? St.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : St.value === "scan" && s.value === "scan" && (ye.value.status === "warnings" || ye.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function mn() {
    if (Mn.value) return;
    const Y = St.value;
    if (Y === "requirements") {
      s.value = "requirements", Ae.value++;
      return;
    }
    if (Y === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !ze.value || (it(), St.value)) return;
    }
    if (Y === "modules") {
      s.value = "modules";
      return;
    }
    Ct(!1);
  }
  function so() {
    if (!S.value || !F.value || Bt(S.value) || j.value || Pe.value || I.value.length) {
      s.value = "requirements", Ae.value++;
      return;
    }
    s.value = "review", Ct(!0);
  }
  async function Rt() {
    if (!o || !e.component) return;
    Ee && (clearTimeout(Ee), Ee = null);
    const Y = ++pt;
    F.value = !1, M.value = !0, z.value = null, V.value = null, D.value = null;
    const Ce = jt();
    try {
      const Se = await o.planInstall(Ce);
      if (Y !== pt || !e.open) return;
      const Ie = Ms(Se.requirements || []);
      if (se.value = Ie, Y !== pt) return;
      g.value = Ce, E(Se), F.value = I.value.length === 0, Ut(Se.graph || []);
    } catch (Se) {
      if (Y !== pt || !e.open) return;
      xt("install:plan", Se), S.value = null, g.value = null, ye.value = Nn(), z.value = Ne(Se, "failed to plan install"), Se instanceof Te && (V.value = Se.code, D.value = Se.details);
    } finally {
      Y === pt && (M.value = !1);
    }
  }
  let Ee = null;
  function Xt() {
    pt++, F.value = !1, J(), Jt();
  }
  function Jt() {
    Ee && clearTimeout(Ee), Ee = setTimeout(() => {
      Rt();
    }, 350);
  }
  async function ao() {
    if (m.value = [], !(!o || !e.component)) {
      v.value = !0;
      try {
        const Y = await o.listVersions(e.component);
        m.value = Y.items || [];
      } catch (Y) {
        xt("install:versions", Y);
      } finally {
        v.value = !1;
      }
    }
  }
  async function fn() {
    if (L.value = "", !(!o || !e.component)) {
      x.value = !0;
      try {
        const Y = await o.getReadme(e.component);
        L.value = Y.content || "";
      } catch {
      } finally {
        x.value = !1;
      }
    }
  }
  function Dn() {
    pt++, s.value = "overview", S.value = null, g.value = null, F.value = !1, M.value = !1, se.value = [], Be.value = !1, et.value = !1, z.value = null, V.value = null, D.value = null, qe.value = "up", Lt.value = null, yt.value = null, At.value = null, ct.value = null, Fe.value = null, q(), Ut(), L.value = "", m.value = [];
  }
  async function lo() {
    const Y = ++Zt;
    Dn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([ao(), fn()]), !(!e.open || Y !== Zt) && (e.mode === "update" && !i.value && m.value.length && (i.value = String(m.value[0].version || "")), await Rt());
  }
  Xe(() => e.open, (Y) => {
    if (Y) {
      lo();
      return;
    }
    J(), Nt(), Tt++, Be.value = !1, et.value = !1, Zt++, pt++, Ht(), Ee && (clearTimeout(Ee), Ee = null);
  }, { immediate: !0 }), Xe([i, l], () => {
    e.open && o && Xt();
  }, { flush: "sync" }), Xe(qe, () => {
    e.open && o && (S.value || M.value) && Xt();
  }, { flush: "sync" }), Qn(() => {
    Tt++, J(), Nt(), Zt++, pt++, Ht(), Ee && clearTimeout(Ee);
  });
  function ro() {
    J(), Tt++, Be.value = !1, et.value = !1, Nt(), Fe.value ? t("changed") : t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: dn,
    blockingSection: St,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: v,
    versionMeta: k,
    currentVersion: A,
    // overview
    readme: L,
    readmeLoading: x,
    // plan
    plan: S,
    planCurrent: F,
    planLoading: M,
    planError: z,
    planCode: V,
    planErrorDetails: D,
    directModules: d,
    transitiveModules: B,
    planTree: p,
    planRows: C,
    moduleCount: ee,
    totalSize: re,
    badgesForNode: ae,
    // requirements
    requirements: _e,
    requirementGroups: Oe,
    rootRequirements: he,
    editableRequirements: nt,
    transitiveRequirementCount: be,
    missingRequirements: je,
    boundRequirementCount: Ke,
    autoFitCount: Ot,
    aiResolvableCount: Re,
    aiResolving: Pe,
    aiResolutionNotice: mt,
    resolveRequirementsWithAI: lt,
    pendingSuggestions: Z,
    pendingCount: j,
    acceptSuggestions: w,
    rejectSuggestions: ce,
    editSuggestions: W,
    displayValue: fe,
    highlightTick: Ae,
    setParameter: rt,
    requirementValue: ft,
    requirementMissing: ut,
    requirementReadOnly: vt,
    requirementOptions: ht,
    requirementConfiguredBy: Ps,
    typeInvalidRequirements: I,
    requirementTypeInvalid: U,
    requirementTypeHint: G,
    canAutoFitRequirement: oe,
    autoFitRequirement: ie,
    autoFitRequirements: y,
    // review / options
    requiredSetup: De,
    migrationPolicy: qe,
    migrationOptions: Je,
    migrations: Qe,
    destinationId: bt,
    INSTALL_MIGRATION_OPTIONS: fo,
    // scan
    scan: ye,
    acknowledged: ot,
    criticalConfirmed: ze,
    softFindings: $e,
    notes: We,
    scanIssueCount: gt,
    unacknowledgedSoft: dt,
    acknowledge: Gt,
    acknowledgeAllSoft: it,
    runScanNow: rn,
    skipScan: un,
    // execution
    running: Be,
    dryRunning: et,
    choicesLocked: cn,
    result: Lt,
    restartWarning: Fe,
    resultError: yt,
    resultCode: At,
    resultErrorDetails: ct,
    resultExecution: pn,
    executionStepLabel: Ci,
    progressPhase: kt,
    progressStepCounter: Ue,
    progressPercent: K,
    progressReassurance: st,
    elapsedSec: T,
    requirementStatusMessage: Tn,
    primaryDisabled: Mn,
    previewDisabled: zt,
    primaryLabel: Rn,
    primaryAction: mn,
    preview: so,
    refreshPlan: Rt,
    close: ro
  };
}
const Iu = { class: "km-2p-head-icon" }, $u = { class: "km-2p-head-text" }, xu = { class: "km-2p-head-title" }, Ou = { class: "km-2p-head-sub" }, Lu = { class: "km-dim km-mono" }, Au = { class: "km-2p" }, zu = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Eu = ["onClick"], Pu = { class: "km-2p-navlabel" }, Mu = { class: "km-2p-navstatus" }, Tu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Ru = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Du = {
  key: 4,
  class: "km-navbadge"
}, Vu = { class: "km-sec" }, Bu = { class: "km-ov-hero" }, Fu = { class: "km-ov-icon" }, Uu = { class: "km-grow km-min0" }, Hu = { class: "km-row-wrap" }, Nu = { class: "km-ov-name" }, ju = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Ku = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, qu = { class: "km-ov-org km-mono" }, Wu = {
  key: 0,
  class: "km-ov-desc"
}, Gu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, Yu = {
  key: 2,
  class: "km-hint"
}, Zu = { class: "km-field" }, Xu = { class: "km-ver-row" }, Ju = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Qu = ["disabled", "aria-pressed"], ed = ["title"], td = ["disabled", "aria-pressed"], nd = { class: "km-hint" }, od = { class: "km-ov-meta" }, id = { class: "km-meta-row" }, sd = {
  key: 0,
  class: "km-meta-row"
}, ad = {
  key: 1,
  class: "km-meta-row"
}, ld = ["title"], rd = {
  key: 2,
  class: "km-meta-row"
}, ud = {
  key: 3,
  class: "km-meta-row"
}, dd = {
  key: 4,
  class: "km-meta-row"
}, cd = {
  key: 5,
  class: "km-meta-row"
}, pd = {
  key: 3,
  class: "km-loading"
}, md = {
  key: 4,
  class: "km-ov-readme"
}, fd = { class: "km-sec" }, vd = {
  class: "km-loading",
  role: "status"
}, hd = {
  key: 1,
  class: "km-msg km-msg-err"
}, bd = {
  key: 0,
  class: "km-code"
}, gd = { class: "km-sec-title" }, yd = {
  key: 0,
  class: "km-dim"
}, kd = { class: "km-mlist" }, wd = ["title"], Cd = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Sd = { class: "km-mrow-badge kx-tag-caps" }, _d = { class: "km-mrow-name km-mono" }, Id = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, $d = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, xd = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Od = { class: "km-sec" }, Ld = {
  key: 1,
  class: "km-empty-inline"
}, Ad = { class: "km-sec-title" }, zd = { class: "km-dim" }, Ed = { class: "km-req-toolbar" }, Pd = {
  key: 0,
  class: "km-code"
}, Md = {
  key: 1,
  class: "km-code"
}, Td = {
  key: 2,
  class: "km-mono"
}, Rd = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Dd = { class: "km-grow" }, Vd = { class: "km-req-group-head" }, Bd = { class: "km-mono" }, Fd = {
  key: 0,
  class: "km-dim"
}, Ud = { class: "km-req-meta" }, Hd = { class: "km-mono km-req-name" }, Nd = {
  key: 0,
  class: "km-req-flag"
}, jd = {
  key: 1,
  class: "km-chip km-mono"
}, Kd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], qd = ["id"], Wd = ["value", "title"], Gd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Yd = { class: "km-req-foot" }, Zd = {
  key: 0,
  class: "km-req-src"
}, Xd = {
  key: 1,
  class: "km-req-invalid"
}, Jd = {
  key: 2,
  class: "km-req-invalid"
}, Qd = {
  key: 3,
  class: "km-req-info"
}, ec = {
  key: 4,
  class: "km-req-info"
}, tc = ["aria-label"], nc = { class: "km-mono" }, oc = { class: "km-row-gap" }, ic = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, sc = { class: "km-code" }, ac = { key: 0 }, lc = {
  key: 4,
  class: "km-req-desc"
}, rc = { class: "km-sec" }, uc = { class: "km-sec-title" }, dc = {
  key: 0,
  class: "km-scan-run"
}, cc = {
  key: 1,
  class: "km-msg km-msg-info"
}, pc = { class: "km-msg-text" }, mc = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, fc = { class: "km-grow" }, vc = {
  key: 3,
  class: "km-empty-inline"
}, hc = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, bc = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, gc = { class: "km-msg-text" }, yc = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, kc = { class: "km-msg-text" }, wc = {
  key: 1,
  class: "km-scan-overall"
}, Cc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Sc = { class: "km-msg-text" }, _c = { class: "km-scan-mod-head" }, Ic = { class: "km-mono km-scan-mod-name" }, $c = { class: "km-chip" }, xc = {
  key: 0,
  class: "km-scan-mod-sum"
}, Oc = { class: "km-grow km-min0" }, Lc = { class: "km-finding-head" }, Ac = { class: "km-finding-title" }, zc = {
  key: 0,
  class: "km-finding-detail"
}, Ec = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Pc = ["onClick"], Mc = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Tc = {
  key: 3,
  class: "km-check km-mt"
}, Rc = {
  key: 7,
  class: "km-adv km-mt"
}, Dc = { class: "km-adv-body" }, Vc = { class: "km-grow km-min0" }, Bc = { class: "km-finding-head" }, Fc = { class: "km-finding-title" }, Uc = {
  key: 0,
  class: "km-finding-detail"
}, Hc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Nc = { class: "km-sec" }, jc = { class: "km-sec-title" }, Kc = { class: "km-review-grid" }, qc = { class: "km-review-tile" }, Wc = { class: "km-review-tile" }, Gc = { class: "km-review-tile" }, Yc = { class: "km-review-tile" }, Zc = { class: "km-field" }, Xc = {
  key: 0,
  class: "km-hint"
}, Jc = {
  key: 1,
  class: "km-mig-list"
}, Qc = { class: "km-mono km-trunc" }, ep = { class: "km-chip" }, tp = { class: "km-hint" }, np = { class: "km-adv" }, op = { class: "km-adv-body" }, ip = { class: "km-meta-row" }, sp = { class: "km-mono" }, ap = { class: "km-meta-row" }, lp = { class: "km-mono" }, rp = {
  key: 0,
  class: "km-msg km-msg-warn",
  role: "alert"
}, up = { class: "km-msg-text" }, dp = {
  key: 1,
  class: "km-panel km-panel-ok"
}, cp = { class: "km-panel-title" }, pp = {
  key: 0,
  class: "km-dim"
}, mp = {
  key: 1,
  class: "km-dim"
}, fp = {
  key: 0,
  class: "km-dim"
}, vp = {
  key: 2,
  class: "km-ledger"
}, hp = { class: "km-ledger-step" }, bp = { class: "km-grow" }, gp = { class: "km-chip" }, yp = {
  key: 0,
  class: "km-ledger-msg"
}, kp = {
  key: 3,
  class: "km-msg km-msg-err"
}, wp = {
  key: 0,
  class: "km-code"
}, Cp = {
  key: 0,
  class: "km-running km-2p-progress"
}, Sp = { class: "km-progress-head" }, _p = {
  class: "km-progress-live km-grow",
  role: "status",
  "aria-live": "polite"
}, Ip = { class: "km-running-label" }, $p = {
  key: 0,
  class: "hub-tag kx-tag-sm km-progress-step"
}, xp = {
  class: "km-dim km-elapsed",
  "aria-hidden": "true"
}, Op = ["aria-label", "aria-valuenow"], Lp = {
  key: 0,
  class: "km-progress-hint",
  role: "status",
  "aria-live": "polite"
}, Ap = {
  key: 0,
  class: "km-foot-note"
}, zp = /* @__PURE__ */ at({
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
    const o = e, i = _u(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], m = H(() => o.catalogItem || { full_name: o.component, component: o.component }), v = H(() => eo(m.value)), h = H(() => o.mode === "update" ? "Update module" : "Install module");
    function k(D) {
      const d = i.requirementOptions(D), B = i.requirementValue(D);
      return B && !d.some((p) => p.value === B) ? [{ label: `${B} (current)`, value: B }, ...d] : d;
    }
    function $(D) {
      return `km-req-options-${ke(D).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function A(D) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(D.value_source || "")] || "";
    }
    const L = R(null), x = R(!1);
    let S;
    Qn(() => clearTimeout(S)), Xe(() => i.highlightTick.value, async (D, d, B) => {
      let p = !0;
      if (B(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Vt(), !p)) return;
      L.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), x.value = !0, clearTimeout(S), S = setTimeout(() => {
        x.value = !1;
      }, 1200);
    });
    function g(D) {
      return mo[D.severity].tone;
    }
    function M(D) {
      return D === "critical" || D === "error" ? "km-dot-danger" : D === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function F(D) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${D}`;
    }
    function z(D) {
      return D === "failed" || D === "rollback_failed" ? "km-ledger-bad" : D === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const V = H(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return En(() => {
      Ii("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (D, d) => {
      const B = Me("wc-render-markdown");
      return a(), le(Wr, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Et({ "--accent": v.value }),
        onClose: d[23] || (d[23] = (p) => n(i).close())
      }, {
        header: te(() => [
          u("span", Iu, [
            b(n(_), {
              icon: n(Cn)(m.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", $u, [
            u("span", xu, c(h.value), 1),
            u("span", Ou, [
              P(c(n(wn)(m.value)) + " ", 1),
              u("span", Lu, c(o.component), 1)
            ])
          ])
        ]),
        footer: te(() => [
          n(i).running.value ? (a(), r("div", Cp, [
            u("div", Sp, [
              b(n(_), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("div", _p, [
                u("span", Ip, c(V.value), 1),
                n(i).progressStepCounter.value ? (a(), r("span", $p, "Step " + c(n(i).progressStepCounter.value.index) + "/" + c(n(i).progressStepCounter.value.total), 1)) : f("", !0)
              ]),
              u("span", xp, c(n(i).elapsedSec.value) + "s", 1)
            ]),
            u("div", {
              class: "km-progress-track",
              role: "progressbar",
              "aria-label": V.value,
              "aria-valuenow": n(i).progressPercent.value ?? void 0,
              "aria-valuemin": "0",
              "aria-valuemax": "100"
            }, [
              u("div", {
                class: ne(["km-progress-fill", { indeterminate: n(i).progressPercent.value === null }]),
                style: Et(n(i).progressPercent.value !== null ? { width: `${n(i).progressPercent.value}%` } : void 0)
              }, null, 6)
            ], 8, Op),
            n(i).progressReassurance.value ? (a(), r("div", Lp, c(n(i).progressReassurance.value), 1)) : f("", !0)
          ])) : n(i).restartWarning.value ? (a(), r(Q, { key: 1 }, [
            d[84] || (d[84] = u("span", { class: "km-grow" }, null, -1)),
            b(n(de), {
              size: "small",
              onClick: d[17] || (d[17] = (p) => n(i).close())
            }, {
              default: te(() => [...d[83] || (d[83] = [
                P("Close", -1)
              ])]),
              _: 1
            })
          ], 64)) : (a(), r(Q, { key: 2 }, [
            n(i).blockingSection.value === "requirements" ? (a(), r("span", Ap, [
              b(n(_), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              P(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : f("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), le(n(de), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[18] || (d[18] = (p) => n(i).autoFitRequirements())
            }, {
              default: te(() => [
                b(n(_), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[85] || (d[85] = P(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : f("", !0),
            d[89] || (d[89] = u("span", { class: "km-grow" }, null, -1)),
            b(n(de), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[19] || (d[19] = (p) => n(i).close())
            }, {
              default: te(() => [...d[86] || (d[86] = [
                P("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), le(n(de), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: !n(i).planCurrent.value,
              onClick: d[20] || (d[20] = (p) => n(i).skipScan())
            }, {
              default: te(() => [
                b(n(_), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[87] || (d[87] = P(" Skip scan ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : f("", !0),
            b(n(de), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[21] || (d[21] = (p) => n(i).preview())
            }, {
              default: te(() => [
                b(n(_), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ne(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[88] || (d[88] = P(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(n(de), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[22] || (d[22] = (p) => n(i).primaryAction())
            }, {
              default: te(() => [
                b(n(_), {
                  icon: o.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                P(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: te(() => [
          u("div", Au, [
            u("nav", zu, [
              (a(), r(Q, null, ve(l, (p) => u("button", {
                key: p.key,
                class: ne(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (C) => n(i).activeSection.value = p.key
              }, [
                b(n(_), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", Pu, c(p.label), 1),
                u("span", Mu, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), le(n(_), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), le(n(_), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", Tu)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", Ru)) : f("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), r("span", Du, c(n(i).sectionStatus.value[p.key].badge), 1)) : f("", !0)
                ])
              ], 10, Eu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: L,
              class: "km-2p-main"
            }, [
              ge(u("section", Vu, [
                u("div", Bu, [
                  u("span", Fu, [
                    b(n(_), {
                      icon: n(Cn)(m.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", Uu, [
                    u("div", Hu, [
                      u("span", Nu, c(n(wn)(m.value)), 1),
                      n(to)(m.value) ? (a(), r("span", ju, "app")) : f("", !0),
                      m.value.deprecated ? (a(), r("span", Ku, "deprecated")) : f("", !0)
                    ]),
                    u("div", qu, c(o.component), 1)
                  ])
                ]),
                m.value.description ? (a(), r("p", Wu, c(m.value.description), 1)) : f("", !0),
                n(i).planError.value && !n(i).planLoading.value ? (a(), r("div", Gu, [
                  d[24] || (d[24] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => n(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : f("", !0),
                o.mode === "update" && !o.currentId ? (a(), r("p", Yu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : f("", !0),
                u("div", Zu, [
                  d[27] || (d[27] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", Xu, [
                    b(li, {
                      modelValue: n(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => n(i).version.value = p),
                      items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version",
                      disabled: n(i).choicesLocked.value
                    }, null, 8, ["modelValue", "items", "disabled"]),
                    u("div", Ju, [
                      u("button", {
                        class: ne(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                        disabled: n(i).choicesLocked.value,
                        "aria-pressed": n(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => n(i).versionMode.value = "pin")
                      }, [
                        b(n(_), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = P()),
                        u("span", {
                          class: "km-seg-label",
                          title: n(i).version.value || "latest"
                        }, "Pin " + c(n(i).version.value || "latest"), 9, ed)
                      ], 10, Qu),
                      u("button", {
                        class: ne(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                        disabled: n(i).choicesLocked.value,
                        "aria-pressed": n(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => n(i).versionMode.value = "track")
                      }, [
                        b(n(_), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[26] || (d[26] = P(" Track updates ", -1))
                      ], 10, td)
                    ])
                  ]),
                  u("p", nd, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", od, [
                  u("div", id, [
                    b(n(_), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Downloads", -1)),
                    u("b", null, c(n(Sn)(m.value.total_downloads)), 1)
                  ]),
                  m.value.favorites_count ? (a(), r("div", sd, [
                    b(n(_), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "Favorites", -1)),
                    u("b", null, c(m.value.favorites_count), 1)
                  ])) : f("", !0),
                  m.value.license ? (a(), r("div", ad, [
                    b(n(_), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "License", -1)),
                    u("b", {
                      title: m.value.license
                    }, c(n(Si)(m.value.license)), 9, ld)
                  ])) : f("", !0),
                  m.value.type ? (a(), r("div", rd, [
                    b(n(_), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Type", -1)),
                    u("b", null, c(m.value.type), 1)
                  ])) : f("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), r("div", ud, [
                    b(n(_), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Entries", -1)),
                    u("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : f("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), r("div", dd, [
                    b(n(_), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Size", -1)),
                    u("b", null, c(n(sn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : f("", !0),
                  m.value.update_time ? (a(), r("div", cd, [
                    b(n(_), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[34] || (d[34] = u("span", null, "Updated", -1)),
                    u("b", null, c(n(Oo)(m.value.update_time, { maxUnit: "year" })), 1)
                  ])) : f("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), r("div", pd, [
                  b(n(_), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[35] || (d[35] = P(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), r("article", md, [
                  b(B, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : f("", !0)
              ], 512), [
                [bn, n(i).activeSection.value === "overview"]
              ]),
              ge(u("section", fd, [
                n(i).planLoading.value ? (a(), r(Q, { key: 0 }, [
                  u("div", vd, [
                    b(n(_), {
                      icon: "tabler:loader-2",
                      class: "km-i spin",
                      "aria-hidden": "true"
                    }),
                    P(" Planning " + c(o.mode === "update" ? "update" : "install") + " — resolving dependencies and migrations…", 1)
                  ]),
                  d[36] || (d[36] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Q, null, ve(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), r("div", hd, [
                  n(i).planCode.value ? (a(), r("span", bd, c(n(i).planCode.value), 1)) : f("", !0),
                  P(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), r(Q, { key: 2 }, [
                  u("div", gd, [
                    b(n(_), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    P(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), r("span", yd, "· " + c(n(sn)(n(i).totalSize.value)), 1)) : f("", !0)
                  ]),
                  d[38] || (d[38] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", kd, [
                    (a(!0), r(Q, null, ve(n(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ne(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                      style: Et({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? n(sn)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), le(n(_), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Cd)),
                      u("span", Sd, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                      u("span", _d, c(p.module), 1),
                      p.version ? (a(), r("span", Id, c(p.version), 1)) : f("", !0),
                      p.constraint ? (a(), r("span", $d, c(p.constraint), 1)) : f("", !0),
                      d[37] || (d[37] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Q, null, ve(n(i).badgesForNode(p), (C) => (a(), r("span", {
                        key: C.label,
                        class: ne(F(C.tone))
                      }, c(C.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", xd, c(n(sn)(p.size_bytes)), 1)) : f("", !0)
                    ], 14, wd))), 128))
                  ])
                ], 64)) : f("", !0)
              ], 512), [
                [bn, n(i).activeSection.value === "modules"]
              ]),
              ge(u("section", Od, [
                n(i).planLoading.value ? (a(), r(Q, { key: 0 }, [
                  d[39] || (d[39] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Q, null, ve(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), r(Q, { key: 2 }, [
                  u("div", Ad, [
                    b(n(_), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[41] || (d[41] = P(" Configuration ", -1)),
                    u("span", zd, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", Ed, [
                    d[43] || (d[43] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), le(n(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).choicesLocked.value || n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => n(i).resolveRequirementsWithAI(L.value))
                    }, {
                      default: te(() => [
                        b(n(_), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ne(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        P(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : f("", !0),
                    n(i).missingRequirements.value.length ? (a(), le(n(de), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => n(i).autoFitRequirements())
                    }, {
                      default: te(() => [
                        b(n(_), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[42] || (d[42] = P(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : f("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ne(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), r("span", Pd, c(n(i).aiResolutionNotice.value.code), 1)) : f("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), r("span", Md, c(n(i).aiResolutionNotice.value.kind), 1)) : f("", !0),
                    P(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), r("pre", Td, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : f("", !0)
                  ], 2)) : f("", !0),
                  n(i).pendingCount.value ? (a(), r("div", Rd, [
                    u("span", Dd, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    b(n(de), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[44] || (d[44] = [
                        P("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[45] || (d[45] = [
                        P("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[46] || (d[46] = [
                        P("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : f("", !0),
                  (a(!0), r(Q, null, ve(n(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", Vd, [
                      b(n(_), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", Bd, c(p.module), 1),
                      p.direct ? f("", !0) : (a(), r("span", Fd, "dependency"))
                    ]),
                    (a(!0), r(Q, null, ve(p.items, (C) => (a(), r("div", {
                      key: n(ke)(C),
                      class: ne(["km-req", { "is-missing": n(i).requirementMissing(C), "is-invalid": n(i).requirementTypeInvalid(C), "is-flash": x.value && (n(i).requirementMissing(C) || n(i).requirementTypeInvalid(C)) }])
                    }, [
                      u("div", Ud, [
                        u("span", Hd, c(C.name || n(ke)(C)), 1),
                        C.required || C.missing ? (a(), r("span", Nd, "required")) : f("", !0),
                        C.expected_kind ? (a(), r("span", jd, c(C.expected_kind), 1)) : f("", !0),
                        d[48] || (d[48] = u("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(C) && n(i).canAutoFitRequirement(C) ? (a(), le(n(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (ee) => n(i).autoFitRequirement(C)
                        }, {
                          default: te(() => [
                            b(n(_), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[47] || (d[47] = P(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : f("", !0)
                      ]),
                      n(i).requirementReadOnly(C) ? (a(), r("div", Gd, c(n(i).requirementValue(C) || n(i).displayValue(C.default) || "not set"), 1)) : (a(), r(Q, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": C.name || n(ke)(C),
                          disabled: n(i).choicesLocked.value,
                          value: n(i).requirementValue(C),
                          list: k(C).length ? $(C) : void 0,
                          placeholder: n(i).displayValue(C.default) || (C.expected_kind ? `Enter ${C.expected_kind} id` : "Enter registry id or value"),
                          onInput: (ee) => n(i).setParameter(C, ee.target.value)
                        }, null, 40, Kd),
                        k(C).length ? (a(), r("datalist", {
                          key: 0,
                          id: $(C)
                        }, [
                          (a(!0), r(Q, null, ve(k(C), (ee) => (a(), r("option", {
                            key: ee.value,
                            value: ee.value,
                            title: ee.title
                          }, c(ee.label), 9, Wd))), 128))
                        ], 8, qd)) : f("", !0)
                      ], 64)),
                      u("div", Yd, [
                        A(C) ? (a(), r("span", Zd, [
                          b(n(_), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(A(C)), 1)
                        ])) : f("", !0),
                        n(i).requirementTypeInvalid(C) ? (a(), r("span", Xd, [
                          b(n(_), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(n(i).requirementTypeHint(C)), 1)
                        ])) : C.invalid ? (a(), r("span", Jd, [
                          b(n(_), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" " + c(C.invalid_reason || "invalid value"), 1)
                        ])) : f("", !0),
                        n(i).requirementMissing(C) && !n(i).canAutoFitRequirement(C) ? (a(), r("span", Qd, [
                          b(n(_), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[49] || (d[49] = P(" choose a value to continue ", -1))
                        ])) : f("", !0),
                        n(i).requirementReadOnly(C) ? (a(), r("span", ec, [
                          b(n(_), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          P(" configured by " + c(n(i).requirementConfiguredBy(C)) + "; install it directly to override ", 1)
                        ])) : f("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(ke)(C)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${C.name || n(ke)(C)}`
                      }, [
                        u("div", nc, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(ke)(C)].value)), 1),
                        u("p", null, c(n(i).pendingSuggestions.value[n(ke)(C)].choice_reason), 1),
                        u("div", oc, [
                          b(n(de), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: (ee) => n(i).acceptSuggestions([n(ke)(C)])
                          }, {
                            default: te(() => [...d[50] || (d[50] = [
                              P("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          b(n(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (ee) => n(i).rejectSuggestions([n(ke)(C)])
                          }, {
                            default: te(() => [...d[51] || (d[51] = [
                              P("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          b(n(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (ee) => n(i).editSuggestions([n(ke)(C)])
                          }, {
                            default: te(() => [...d[52] || (d[52] = [
                              P("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, tc)) : f("", !0),
                      C.resolution_error ? (a(), r("div", ic, [
                        u("span", sc, c(C.resolution_error.kind || C.resolution_error.code), 1),
                        P(" " + c(C.resolution_error.message) + " ", 1),
                        C.resolution_error.details ? (a(), r("pre", ac, c(JSON.stringify(C.resolution_error.details, null, 2)), 1)) : f("", !0)
                      ])) : f("", !0),
                      C.description ? (a(), r("div", lc, c(C.description), 1)) : f("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Ld, [
                  b(n(_), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[40] || (d[40] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [bn, n(i).activeSection.value === "requirements"]
              ]),
              ge(u("section", rc, [
                u("div", uc, [
                  b(n(_), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[53] || (d[53] = P(" Security scan", -1))
                ]),
                d[68] || (d[68] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), r("div", dc, [
                  b(n(_), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[56] || (d[56] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (p) => n(i).skipScan())
                  }, {
                    default: te(() => [
                      b(n(_), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = P(" Skip scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  b(n(de), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => n(i).runScanNow())
                  }, {
                    default: te(() => [
                      b(n(_), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = P(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), r("div", cc, [
                  u("span", pc, [
                    b(n(_), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[57] || (d[57] = P("Security scan skipped. Install can continue without a scan result.", -1))
                  ]),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => n(i).runScanNow())
                  }, {
                    default: te(() => [
                      b(n(_), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = P(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), r("div", mc, [
                  b(n(_), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", fc, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), r("div", vc, [
                  b(n(_), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), r("div", hc, [
                  d[60] || (d[60] = u("strong", null, "Security scan failed.", -1)),
                  P(" " + c(n(i).scan.value.error) + " ", 1),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => n(i).runScanNow())
                  }, {
                    default: te(() => [
                      b(n(_), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[59] || (d[59] = P(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), r("div", bc, [
                  u("span", gc, [
                    b(n(_), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                    P(" " + c(n(i).scan.value.error), 1)
                  ]),
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => n(i).runScanNow())
                  }, {
                    default: te(() => [
                      b(n(_), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[62] || (d[62] = P(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(Q, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), r("div", yc, [
                    u("span", kc, [
                      b(n(_), {
                        icon: "tabler:shield-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                      P(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error), 1)
                    ]),
                    b(n(de), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => n(i).runScanNow())
                    }, {
                      default: te(() => [
                        b(n(_), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[64] || (d[64] = P(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), r("p", wc, c(n(i).scan.value.summary), 1)) : f("", !0),
                  n(i).scan.value.status === "critical" ? (a(), r("div", Cc, [
                    u("span", Sc, [
                      b(n(_), {
                        icon: "tabler:shield-x",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[65] || (d[65] = P("Critical findings must be reviewed and confirmed before install.", -1))
                    ])
                  ])) : f("", !0),
                  (a(!0), r(Q, null, ve(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", _c, [
                      u("span", {
                        class: ne(["km-dot", M(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Ic, [
                        P(c(p.module), 1),
                        p.version ? (a(), r(Q, { key: 0 }, [
                          P("@" + c(p.version), 1)
                        ], 64)) : f("", !0)
                      ]),
                      d[66] || (d[66] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", $c, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", xc, c(p.summary), 1)) : f("", !0),
                    (a(!0), r(Q, null, ve(p.findings.filter((C) => C.severity !== "info"), (C) => (a(), r("div", {
                      key: C.id,
                      class: ne(["km-finding", `km-sev-${g(C)}`])
                    }, [
                      b(n(_), {
                        icon: n(mo)[C.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Oc, [
                        u("div", Lc, [
                          u("span", Ac, c(C.title), 1)
                        ]),
                        C.detail ? (a(), r("div", zc, c(C.detail), 1)) : f("", !0),
                        C.location ? (a(), r("div", Ec, c(C.location), 1)) : f("", !0),
                        C.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ne(["km-ack", { done: n(i).acknowledged.value.has(C.id) }]),
                          onClick: (ee) => n(i).acknowledge(C)
                        }, [
                          b(n(_), {
                            icon: n(i).acknowledged.value.has(C.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          P(" " + c(n(i).acknowledged.value.has(C.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Pc)) : f("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((C) => C.severity !== "info") ? f("", !0) : (a(), r("p", Mc, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), r("label", Tc, [
                    ge(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [gs, n(i).criticalConfirmed.value]
                    ]),
                    d[67] || (d[67] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : f("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), r("details", Rc, [
                  u("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  u("div", Dc, [
                    (a(!0), r(Q, null, ve(n(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ne(["km-finding", `km-sev-${g(p)}`])
                    }, [
                      b(n(_), {
                        icon: n(mo)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Vc, [
                        u("div", Bc, [
                          u("span", Fc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", Uc, c(p.detail), 1)) : f("", !0),
                        p.location ? (a(), r("div", Hc, c(p.location), 1)) : f("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : f("", !0)
              ], 512), [
                [bn, n(i).activeSection.value === "scan"]
              ]),
              ge(u("section", Nc, [
                u("div", jc, [
                  b(n(_), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[69] || (d[69] = P(" Review & install", -1))
                ]),
                u("div", Kc, [
                  u("div", qc, [
                    b(n(_), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).moduleCount.value), 1),
                    d[70] || (d[70] = u("span", null, "modules", -1))
                  ]),
                  u("div", Wc, [
                    b(n(_), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[71] || (d[71] = u("span", null, "configured", -1))
                  ]),
                  u("div", Gc, [
                    b(n(_), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).migrations.value.length), 1),
                    d[72] || (d[72] = u("span", null, "migrations", -1))
                  ]),
                  u("div", Yc, [
                    b(n(_), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[73] || (d[73] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", Zc, [
                  d[76] || (d[76] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  b(li, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy",
                    disabled: n(i).choicesLocked.value
                  }, null, 8, ["modelValue", "items", "disabled"]),
                  n(i).requiredSetup.value ? (a(), r("p", Xc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : f("", !0),
                  n(i).migrations.value.length ? (a(), r("div", Jc, [
                    (a(!0), r(Q, null, ve(n(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      b(n(_), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", Qc, c(p.id), 1),
                      d[74] || (d[74] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", ep, c(p.status), 1)
                    ]))), 128))
                  ])) : f("", !0),
                  u("p", tp, [
                    b(n(_), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[75] || (d[75] = P(" If a migration or bootloader step fails, registry changes can remain.", -1))
                  ])
                ]),
                u("details", np, [
                  d[79] || (d[79] = u("summary", null, "Advanced", -1)),
                  u("div", op, [
                    u("div", ip, [
                      d[77] || (d[77] = u("span", null, "Installs as", -1)),
                      u("b", sp, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", ap, [
                      d[78] || (d[78] = u("span", null, "Version", -1)),
                      u("b", lp, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).restartWarning.value ? (a(), r("div", rp, [
                  u("span", up, [
                    b(n(_), {
                      icon: "tabler:alert-triangle",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    P(c(n(i).restartWarning.value), 1)
                  ])
                ])) : f("", !0),
                n(i).result.value ? (a(), r("div", dp, [
                  u("div", cp, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), r(Q, { key: 0 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), r("div", pp, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", mp, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Q, { key: 1 }, [
                    d[81] || (d[81] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), r("div", fp, c(n(i).result.value.apply.message), 1)) : f("", !0)
                  ], 64))
                ])) : f("", !0),
                n(i).resultExecution.value.length ? (a(), r("div", vp, [
                  d[82] || (d[82] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Q, null, ve(n(i).resultExecution.value, (p, C) => (a(), r("div", {
                    key: `${p.step}-${C}`,
                    class: ne(["km-ledger-row", z(p.status)])
                  }, [
                    u("span", hp, c(C + 1), 1),
                    u("span", bp, c(n(i).executionStepLabel(p)), 1),
                    u("span", gp, c(p.status), 1),
                    p.message ? (a(), r("span", yp, c(p.message), 1)) : f("", !0)
                  ], 2))), 128))
                ])) : f("", !0),
                n(i).resultError.value ? (a(), r("div", kp, [
                  n(i).resultCode.value ? (a(), r("span", wp, c(n(i).resultCode.value), 1)) : f("", !0),
                  P(c(n(i).resultError.value), 1)
                ])) : f("", !0)
              ], 512), [
                [bn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Ep = { class: "mod-icon" }, Pp = { class: "mod-name kx-cut" }, Mp = { class: "mod-tags" }, Tp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Rp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Dp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Vp = { class: "hub-tag kx-tag-sm" }, Bp = { class: "mod-org kx-cut" }, Fp = ["title"], Up = { class: "mod-desc kx-cut" }, di = /* @__PURE__ */ at({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, o = H(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Et({ "--accent": n(eo)(o.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Ep, [
        b(n(_), {
          icon: n(Cn)(o.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      ge((a(), r("span", Pp, [
        P(c(n(wn)(o.value)), 1)
      ])), [
        [n(xe)]
      ]),
      u("span", Mp, [
        n(to)(o.value) ? (a(), r("span", Tp, "app")) : f("", !0),
        n(Kn)(o.value) ? (a(), r("span", Rp, [
          b(n(_), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = P("private", -1))
        ])) : f("", !0),
        o.value.deprecated ? (a(), r("span", Dp, "deprecated")) : f("", !0),
        u("span", Vp, c(o.value.latest_version || "—"), 1)
      ]),
      ge((a(), r("span", Bp, [
        P(c(n(zo)(o.value)), 1)
      ])), [
        [n(xe)]
      ]),
      u("span", {
        class: "mod-downloads",
        title: `${n(Sn)(o.value.total_downloads)} downloads`
      }, [
        b(n(_), {
          icon: "tabler:download",
          class: "km-i-xs",
          "aria-hidden": "true"
        }),
        P(c(n(Sn)(o.value.total_downloads)), 1)
      ], 8, Fp),
      ge((a(), r("span", Up, [
        P(c(o.value.description), 1)
      ])), [
        [n(xe)]
      ])
    ], 4));
  }
}), Hp = { class: "d-hero" }, Np = { class: "d-hero-icon" }, jp = { class: "km-min0" }, Kp = { class: "d-hero-head" }, qp = { class: "d-hero-name kx-cut" }, Wp = { class: "hub-tag kx-tag-sm" }, Gp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Yp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, Zp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Xp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, Jp = { class: "d-hero-org kx-cut" }, Qp = { class: "d-hero-body" }, em = {
  key: 0,
  class: "d-hero-desc"
}, tm = { class: "d-hero-actions" }, nm = ["href"], om = ["href"], im = { class: "d-grid" }, sm = { class: "d-side" }, am = { class: "d-block" }, lm = { class: "d-row" }, rm = { class: "d-row-v kx-cut" }, um = {
  key: 0,
  class: "d-row"
}, dm = { class: "d-row-v kx-cut" }, cm = {
  key: 1,
  class: "d-row"
}, pm = ["title"], mm = {
  key: 2,
  class: "d-row"
}, fm = { class: "d-row-v kx-cut" }, vm = {
  key: 3,
  class: "d-row"
}, hm = { class: "d-row-v kx-cut" }, bm = {
  key: 4,
  class: "d-row"
}, gm = { class: "d-row-v kx-cut" }, ym = {
  key: 5,
  class: "d-row"
}, km = { class: "d-row-v kx-cut" }, wm = {
  key: 6,
  class: "d-row"
}, Cm = { class: "d-row-v kx-cut" }, Sm = {
  key: 0,
  class: "d-block"
}, _m = { class: "d-row" }, Im = { class: "d-row-v kx-cut" }, $m = {
  key: 0,
  class: "d-words d-used-by"
}, xm = {
  key: 1,
  class: "d-block"
}, Om = { class: "d-words" }, Lm = {
  key: 2,
  class: "d-block"
}, Am = { class: "km-dep-list" }, zm = { class: "km-trunc" }, Em = { class: "km-dim" }, Pm = {
  key: 3,
  class: "d-block"
}, Mm = { class: "d-words" }, Tm = { class: "d-main" }, Rm = { class: "d-tabs" }, Dm = ["disabled"], Vm = {
  key: 0,
  class: "km-dim"
}, Bm = { class: "d-tab-body" }, Fm = {
  key: 0,
  class: "km-loading"
}, Um = {
  key: 0,
  class: "d-empty"
}, Hm = {
  key: 1,
  class: "rm"
}, Nm = {
  key: 2,
  class: "km-stack-lg"
}, jm = { key: 0 }, Km = { class: "d-block-title d-accent" }, qm = { class: "km-dim" }, Wm = { class: "km-2col" }, Gm = { class: "d-field-i" }, Ym = { class: "km-grow km-min0" }, Zm = { class: "d-cfg-name" }, Xm = {
  key: 0,
  class: "d-cfg-desc"
}, Jm = { key: 1 }, Qm = { class: "d-block-title" }, ef = { class: "km-2col" }, tf = { class: "d-field-i d-field-i-req" }, nf = { class: "km-grow km-min0" }, of = { class: "d-cfg-name" }, sf = {
  key: 0,
  class: "d-cfg-desc"
}, af = { class: "d-field-i d-field-i-req" }, lf = { class: "km-grow km-min0" }, rf = { class: "d-cfg-name" }, uf = {
  key: 0,
  class: "d-cfg-desc"
}, df = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, cf = { class: "d-block-title" }, pf = { key: 0 }, mf = { class: "d-sub" }, ff = { class: "d-words" }, vf = {
  key: 1,
  class: "km-muted"
}, hf = {
  key: 1,
  class: "km-muted"
}, bf = {
  key: 2,
  class: "km-stack"
}, gf = { class: "km-group-head" }, yf = { class: "km-dim" }, kf = { class: "km-2col" }, wf = { class: "d-entry-name" }, Cf = { class: "d-entry-id" }, Sf = {
  key: 0,
  class: "km-muted"
}, _f = {
  key: 1,
  class: "d-vers"
}, If = { class: "d-ver-tag" }, $f = {
  key: 0,
  class: "km-dim"
}, xf = {
  key: 1,
  class: "km-dim km-inline"
}, Of = {
  key: 2,
  class: "km-dim"
}, Lf = /* @__PURE__ */ at({
  __name: "ModuleDetailView",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      selectedModule: o,
      selectedIsPrivate: s,
      selectedCanUpdate: i,
      selectedUpdateDisabledReason: l,
      selectedCanUninstall: m,
      selectedUninstallBlockedReason: v,
      detailUpdate: h,
      detailUninstall: k,
      detailInstall: $,
      closeDetail: A,
      versionMeta: L,
      detailTab: x,
      detailReadme: S,
      detailLoading: g,
      detailVersions: M,
      envVars: F,
      requirements: z,
      selectedInstalledDep: V,
      installedUsedBy: D,
      entryIcon: d,
      entryName: B,
      entryDesc: p,
      detailGroups: C,
      installsLocked: ee,
      installedLoading: re,
      updateBusy: ae,
      updateScanLoading: ue
    } = t.page, Z = H(() => t.page.selected.value);
    return (j, w) => {
      const ce = Me("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Et({ "--accent": n(o) ? n(eo)(n(o)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: w[0] || (w[0] = //@ts-ignore
          (...W) => n(A) && n(A)(...W))
        }, [
          b(n(_), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          w[4] || (w[4] = P(" Back to modules ", -1))
        ]),
        u("header", Hp, [
          u("div", Np, [
            b(n(_), {
              icon: n(o) ? n(Cn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", jp, [
            u("div", Kp, [
              ge((a(), r("h2", qp, [
                P(c(Z.value.label), 1)
              ])), [
                [n(xe)]
              ]),
              u("span", Wp, c(Z.value.version || "—"), 1),
              n(to)(n(o)) ? (a(), r("span", Gp, "app")) : f("", !0),
              Z.value.installed ? (a(), r("span", Yp, "installed")) : f("", !0),
              n(s) ? (a(), r("span", Zp, [
                b(n(_), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                w[5] || (w[5] = P("private", -1))
              ])) : f("", !0),
              n(o)?.deprecated ? (a(), r("span", Xp, "deprecated")) : f("", !0)
            ]),
            ge((a(), r("div", Jp, [
              P(c(Z.value.component), 1)
            ])), [
              [n(xe)]
            ])
          ]),
          u("div", Qp, [
            Z.value.description ? (a(), r("p", em, c(Z.value.description), 1)) : f("", !0),
            u("div", tm, [
              Z.value.installed ? (a(), r(Q, { key: 0 }, [
                n(i) ? (a(), le(n(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(ee) || n(ae) || n(ue),
                  title: n(ee) ? "Modules are still installing" : n(ae) ? "Another update is in progress" : n(ue) ? "Update scan is in progress" : void 0,
                  onClick: n(h)
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    w[6] || (w[6] = P(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), le(n(de), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(l) || void 0
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    w[7] || (w[7] = P(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(m) ? (a(), le(n(de), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: n(ee) || n(ae) || n(ue),
                  onClick: n(k)
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    w[8] || (w[8] = P(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : n(v) ? (a(), le(n(de), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(v)
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    w[9] || (w[9] = P(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : f("", !0)
              ], 64)) : (a(), le(n(de), {
                key: 1,
                size: "small",
                disabled: n(re) || n(ee) || n(ae) || n(ue),
                title: n(ee) ? "Modules are still installing" : n(ae) ? "Another update is in progress" : n(ue) ? "Update scan is in progress" : void 0,
                onClick: n($)
              }, {
                default: te(() => [
                  b(n(_), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  w[10] || (w[10] = P(" Install ", -1))
                ]),
                _: 1
              }, 8, ["disabled", "title", "onClick"])),
              n(o)?.repository ? (a(), r("a", {
                key: 2,
                href: String(n(o).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Repository",
                "aria-label": "Repository"
              }, [
                b(n(_), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                w[11] || (w[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, nm)) : f("", !0),
              n(o)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                b(n(_), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                w[12] || (w[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, om)) : f("", !0)
            ])
          ])
        ]),
        u("div", im, [
          u("aside", sm, [
            u("section", am, [
              u("div", lm, [
                b(n(_), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[13] || (w[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                ge((a(), r("span", rm, [
                  P(c(n(Sn)(n(o)?.total_downloads)), 1)
                ])), [
                  [n(xe)]
                ])
              ]),
              n(o)?.favorites_count ? (a(), r("div", um, [
                b(n(_), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[14] || (w[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                ge((a(), r("span", dm, [
                  P(c(n(o).favorites_count), 1)
                ])), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(o)?.license ? (a(), r("div", cm, [
                b(n(_), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[15] || (w[15] = u("span", { class: "d-row-k" }, "License", -1)),
                ge((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: n(o).license
                }, [
                  P(c(n(Si)(n(o).license)), 1)
                ], 8, pm)), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(o)?.type ? (a(), r("div", mm, [
                b(n(_), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[16] || (w[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                ge((a(), r("span", fm, [
                  P(c(n(o).type), 1)
                ])), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(s) ? (a(), r("div", vm, [
                b(n(_), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[18] || (w[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                ge((a(), r("span", hm, [...w[17] || (w[17] = [
                  P("Private", -1)
                ])])), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(o)?.update_time ? (a(), r("div", bm, [
                b(n(_), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[19] || (w[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                ge((a(), r("span", gm, [
                  P(c(n(Oo)(n(o).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(L)?.entry_count ? (a(), r("div", ym, [
                b(n(_), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[20] || (w[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                ge((a(), r("span", km, [
                  P(c(n(L).entry_count), 1)
                ])), [
                  [n(xe)]
                ])
              ])) : f("", !0),
              n(L)?.size_bytes ? (a(), r("div", wm, [
                b(n(_), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[21] || (w[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                ge((a(), r("span", Cm, [
                  P(c(n(sn)(n(L).size_bytes)), 1)
                ])), [
                  [n(xe)]
                ])
              ])) : f("", !0)
            ]),
            n(V) ? (a(), r("section", Sm, [
              w[23] || (w[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", _m, [
                b(n(_), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                w[22] || (w[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                ge((a(), r("span", Im, [
                  P(c(n(V).id), 1)
                ])), [
                  [n(xe)]
                ])
              ]),
              n(D)(n(V)) ? (a(), r("p", $m, c(n(D)(n(V)).replace(/^used/, "Used")), 1)) : f("", !0)
            ])) : f("", !0),
            (n(o)?.keywords || []).length ? (a(), r("section", xm, [
              w[24] || (w[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Om, c(n(o).keywords.join(", ")), 1)
            ])) : f("", !0),
            (n(L)?.dependencies || []).length ? (a(), r("section", Lm, [
              w[25] || (w[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Am, [
                (a(!0), r(Q, null, ve(n(L).dependencies, (W, fe) => (a(), r("div", {
                  key: fe,
                  class: "km-dep"
                }, [
                  u("span", zm, c(W.org) + "/" + c(W.name), 1),
                  u("span", Em, c(W.version_constraint), 1)
                ]))), 128))
              ])
            ])) : f("", !0),
            (n(L)?.lua_modules || []).length ? (a(), r("section", Pm, [
              w[26] || (w[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Mm, c(n(L).lua_modules.join(", ")), 1)
            ])) : f("", !0)
          ]),
          u("main", Tm, [
            u("div", Rm, [
              u("button", {
                class: ne(["d-tab", { active: n(x) === "readme" }]),
                disabled: !n(S) && !n(g),
                onClick: w[1] || (w[1] = (W) => x.value = "readme")
              }, "Readme", 10, Dm),
              u("button", {
                class: ne(["d-tab", { active: n(x) === "overview" }]),
                onClick: w[2] || (w[2] = (W) => x.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: ne(["d-tab", { active: n(x) === "versions" }]),
                onClick: w[3] || (w[3] = (W) => x.value = "versions")
              }, [
                w[27] || (w[27] = P("Versions ", -1)),
                n(M).length ? (a(), r("span", Vm, c(n(M).length), 1)) : f("", !0)
              ], 2)
            ]),
            u("div", Bm, [
              n(g) ? (a(), r("div", Fm, [
                b(n(_), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                w[28] || (w[28] = P(" Loading… ", -1))
              ])) : n(x) === "readme" ? (a(), r(Q, { key: 1 }, [
                n(S) ? (a(), r("article", Hm, [
                  b(ce, { source: n(S) }, null, 8, ["source"])
                ])) : (a(), r("div", Um, [
                  b(n(_), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  w[29] || (w[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(x) === "overview" ? (a(), r("div", Nm, [
                n(F).length ? (a(), r("section", jm, [
                  u("div", Km, [
                    b(n(_), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    w[30] || (w[30] = P(" Environment ", -1)),
                    u("span", qm, c(n(F).length), 1)
                  ]),
                  w[31] || (w[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", Wm, [
                    (a(!0), r(Q, null, ve(n(F), (W) => (a(), r("div", {
                      key: W.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", Gm, [
                        b(n(_), {
                          icon: n(d)(W, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", Ym, [
                        u("span", Zm, c(n(B)(W)), 1),
                        n(p)(W) ? (a(), r("span", Xm, c(n(p)(W)), 1)) : f("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : f("", !0),
                n(z).length || (n(L)?.requirements || []).length ? (a(), r("section", Jm, [
                  u("div", Qm, [
                    b(n(_), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    w[32] || (w[32] = P(" Requires", -1))
                  ]),
                  w[33] || (w[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", ef, [
                    n(z).length ? (a(!0), r(Q, { key: 0 }, ve(n(z), (W) => (a(), r("div", {
                      key: W.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", tf, [
                        b(n(_), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", nf, [
                        u("span", of, c(n(B)(W)), 1),
                        n(p)(W) ? (a(), r("span", sf, c(n(p)(W)), 1)) : f("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Q, { key: 1 }, ve(n(L).requirements, (W, fe) => (a(), r("div", {
                      key: fe,
                      class: "d-field d-field-req"
                    }, [
                      u("span", af, [
                        b(n(_), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", lf, [
                        u("span", rf, c(W.name), 1),
                        W.description ? (a(), r("span", uf, c(W.description), 1)) : f("", !0),
                        W.default ? (a(), r("span", df, "default: " + c(W.default), 1)) : f("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : f("", !0),
                u("section", null, [
                  u("div", cf, [
                    b(n(_), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    w[34] || (w[34] = P(" Provides", -1))
                  ]),
                  Z.value.installed ? n(C).length ? (a(), r("div", bf, [
                    (a(!0), r(Q, null, ve(n(C), (W) => (a(), r("div", {
                      key: W.key
                    }, [
                      u("div", gf, [
                        b(n(_), {
                          icon: W.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        P(" " + c(W.label) + " ", 1),
                        u("span", yf, c(W.items.length), 1)
                      ]),
                      u("div", kf, [
                        (a(!0), r(Q, null, ve(W.items, (fe) => (a(), r("div", {
                          key: fe.id,
                          class: "d-entry"
                        }, [
                          u("div", wf, c(fe.meta && fe.meta.title || n(B)(fe)), 1),
                          u("div", Cf, c(fe.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", hf, "No registry entries.")) : (a(), r("div", pf, [
                    (n(L)?.entry_kinds || []).length ? (a(), r(Q, { key: 0 }, [
                      u("p", mf, "Publishes " + c(n(L).entry_count || n(L).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", ff, c(n(L).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", vf, [...w[35] || (w[35] = [
                      P("See the ", -1),
                      u("strong", null, "Readme", -1),
                      P(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Q, { key: 3 }, [
                n(M).length ? (a(), r("div", _f, [
                  (a(!0), r(Q, null, ve(n(M), (W) => (a(), r("div", {
                    key: W.version,
                    class: "d-ver-row"
                  }, [
                    u("span", If, c(W.version), 1),
                    W.create_time ? (a(), r("span", $f, c(n(Oo)(W.create_time, { maxUnit: "year" })), 1)) : f("", !0),
                    w[36] || (w[36] = u("span", { class: "km-grow" }, null, -1)),
                    W.download_count ? (a(), r("span", xf, [
                      b(n(_), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      P(" " + c(n(Sn)(W.download_count)), 1)
                    ])) : f("", !0),
                    W.size_bytes ? (a(), r("span", Of, c(n(sn)(W.size_bytes)), 1)) : f("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Sf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Af = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, zf = { class: "km-first-boot-title" }, Ef = {
  key: 0,
  class: "km-first-boot-msg"
}, Pf = { class: "km-first-boot-list" }, Mf = { class: "km-first-boot-name kx-cut" }, Tf = { class: "km-first-boot-state" }, Rf = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, Df = {
  key: 1,
  class: "km-first-boot-msg"
}, Vf = {
  key: 2,
  class: "km-first-boot-msg"
}, Bf = {
  key: 3,
  class: "km-first-boot-msg"
}, Ff = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, Uf = { class: "km-first-boot-title" }, Hf = { class: "km-first-boot-list" }, Nf = { class: "km-first-boot-name kx-cut" }, jf = { class: "km-first-boot-state" }, Kf = {
  key: 0,
  class: "km-first-boot-msg"
}, qf = {
  key: 1,
  class: "km-first-boot-msg"
}, ci = 3e3, Wf = /* @__PURE__ */ at({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, o = Eo(no), s = R(null);
    let i, l = !1, m = !1, v = ci;
    const h = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, k = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    }, $ = H(() => {
      const x = t.run;
      return !x || x.status === "none" ? null : x.status === "running" ? x.active ? "running" : "interrupted" : (t.runRows || []).some((S) => S.status === "failed") ? "failed" : null;
    }), A = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function L() {
      try {
        const x = await o.firstBootStatus();
        if (l) return;
        s.value = x;
        const S = x.retryable === !1 && x.modules.length === 0;
        x.configured && x.status !== "completed" && !S ? (m = !0, v = x.status === "failed" ? Math.min(3e4, v * 2) : ci, i = setTimeout(L, v)) : m && (m = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout(L, v), v = Math.min(3e4, v * 2);
      }
    }
    return En(L), Jn(() => {
      l = !0, i && clearTimeout(i);
    }), (x, S) => (a(), r(Q, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Af, [
        u("p", zf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", Ef, c(s.value.message), 1)) : f("", !0),
        u("ul", Pf, [
          (a(!0), r(Q, null, ve(s.value.modules, (g) => (a(), r("li", {
            key: g.component,
            class: "km-first-boot-item"
          }, [
            b(n(_), {
              icon: h[g.status],
              class: ne(["km-i", g.status === "installing" && "spin", `km-first-boot-${g.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ge((a(), r("span", Mf, [
              P(c(g.component), 1)
            ])), [
              [n(xe)]
            ]),
            u("span", Tf, c(k[g.status]), 1),
            g.status === "failed" ? (a(), le(Fo, {
              key: 0,
              code: g.code,
              detail: g.message
            }, null, 8, ["code", "detail"])) : g.message ? ge((a(), r("span", Rf, [
              P(c(g.message), 1)
            ])), [
              [n(xe)]
            ]) : f("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", Df, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", Vf, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", Bf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : f("", !0)
      ])) : f("", !0),
      $.value ? (a(), r("section", Ff, [
        u("p", Uf, c(A[$.value]), 1),
        u("ul", Hf, [
          (a(!0), r(Q, null, ve(e.runRows, (g) => (a(), r("li", {
            key: g.component,
            class: "km-first-boot-item"
          }, [
            b(n(_), {
              icon: h[g.status],
              class: ne(["km-i", g.status === "installing" && $.value === "running" && "spin", `km-first-boot-${g.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ge((a(), r("span", Nf, [
              P(c(g.component), 1)
            ])), [
              [n(xe)]
            ]),
            u("span", jf, c(g.needsSettings ? "Needs settings" : k[g.status]), 1),
            g.status === "failed" ? (a(), le(Fo, {
              key: 0,
              code: g.code,
              detail: g.detail,
              missing: g.missing
            }, null, 8, ["code", "detail", "missing"])) : f("", !0)
          ]))), 128))
        ]),
        $.value === "running" ? (a(), r("p", Kf, "Install and Update wait until these modules finish.")) : $.value === "interrupted" ? (a(), r("p", qf, "Open setup and resume the install to finish the rest.")) : f("", !0)
      ])) : f("", !0)
    ], 64));
  }
}), Gf = { class: "km-hub-auth-panel" }, Yf = { class: "km-hub-auth-row" }, Zf = {
  key: 0,
  class: "km-hub-auth-meta"
}, Xf = {
  key: 1,
  class: "km-hub-auth-meta"
}, Jf = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Qf = { class: "km-hub-auth-org-name" }, ev = {
  key: 0,
  class: "km-hub-auth-org-role"
}, tv = { class: "km-hub-auth-hint" }, nv = ["href"], ov = { class: "km-hub-auth-actions" }, iv = /* @__PURE__ */ at({
  __name: "HubTokenPanel",
  props: {
    page: {}
  },
  setup(e) {
    const t = e, {
      HUB_PORTAL: o,
      hubStatus: s,
      hubToken: i,
      hubConnecting: l,
      hubOrgs: m,
      hubIdentity: v,
      hubTokenStored: h,
      hubTokenExpired: k,
      hubExpiry: $,
      saveHubToken: A,
      clearHubToken: L
    } = t.page;
    return (x, S) => (a(), r("div", Gf, [
      S[5] || (S[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      n(h) ? (a(), r("div", {
        key: 0,
        class: ne(["km-hub-auth-active", n(k) && "is-expired"])
      }, [
        u("div", Yf, [
          b(n(_), {
            icon: n(k) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: ne(["km-i-sm", n(k) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            P(c(n(k) ? "Token expired" : "Token active"), 1),
            n(v) ? (a(), r(Q, { key: 0 }, [
              S[2] || (S[2] = P(" — ", -1)),
              u("strong", null, c(n(v)), 1)
            ], 64)) : f("", !0)
          ])
        ]),
        n(s)?.registry ? (a(), r("div", Zf, c(n(s).registry), 1)) : f("", !0),
        n($) ? (a(), r("div", Xf, "Expires " + c(n($)), 1)) : f("", !0),
        n(m).length ? (a(), r("div", Jf, [
          S[3] || (S[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Q, null, ve(n(m), (g) => (a(), r("div", {
            key: g.id || g.name,
            class: "km-hub-auth-org"
          }, [
            b(n(_), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", Qf, c(g.display_name || g.name), 1),
            g.role ? (a(), r("span", ev, c(g.role), 1)) : f("", !0)
          ]))), 128))
        ])) : f("", !0)
      ], 2)) : f("", !0),
      u("p", tv, [
        P(c(n(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        n(h) ? (a(), r(Q, { key: 0 }, [
          P("create a new one")
        ], 64)) : f("", !0),
        u("a", {
          href: n(o),
          target: "_blank",
          rel: "noopener"
        }, c(n(h) ? "↗" : "Create one →"), 9, nv)
      ]),
      ge(u("input", {
        "onUpdate:modelValue": S[0] || (S[0] = (g) => Dt(i) ? i.value = g : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: S[1] || (S[1] = ys(
          //@ts-ignore
          (...g) => n(A) && n(A)(...g),
          ["enter"]
        ))
      }, null, 544), [
        [wi, n(i)]
      ]),
      u("div", ov, [
        b(n(de), {
          size: "small",
          disabled: n(l),
          onClick: n(A)
        }, {
          default: te(() => [
            b(n(_), {
              icon: n(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: ne(["km-i", n(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            P(" " + c(n(l) ? "Saving…" : n(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        n(h) ? (a(), le(n(de), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: n(L)
        }, {
          default: te(() => [
            b(n(_), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            S[4] || (S[4] = P(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : f("", !0)
      ])
    ]));
  }
}), sv = { class: "km" }, av = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, lv = {
  key: 2,
  class: "km-denied"
}, rv = { class: "km-denied-box" }, uv = {
  key: 3,
  class: "km-scroll"
}, dv = {
  key: 1,
  class: "km-list"
}, cv = { class: "km-controls km-sec-bar-toolbar" }, pv = { class: "km-actions" }, mv = { class: "km-actions-note" }, fv = {
  key: 0,
  class: "km-msg km-msg-info km-progress-card inst-progress"
}, vv = { class: "km-progress-head" }, hv = {
  class: "km-progress-live",
  role: "status",
  "aria-live": "polite"
}, bv = {
  key: 0,
  class: "km-progress-title"
}, gv = { class: "km-progress-stage" }, yv = {
  key: 1,
  class: "hub-tag kx-tag-sm km-progress-step"
}, kv = {
  key: 0,
  class: "km-elapsed",
  "aria-hidden": "true"
}, wv = ["aria-label", "aria-valuenow"], Cv = {
  key: 0,
  class: "km-progress-hint",
  role: "status",
  "aria-live": "polite"
}, Sv = { class: "km-msg-text" }, _v = { key: 0 }, Iv = {
  key: 2,
  class: "km-msg km-msg-err"
}, $v = {
  key: 3,
  class: "km-msg km-msg-warn"
}, xv = {
  key: 4,
  class: "km-msg km-msg-err"
}, Ov = {
  key: 5,
  class: "km-loading km-center",
  role: "status"
}, Lv = { key: 0 }, Av = { class: "hub-section-head" }, zv = { class: "mod-grid" }, Ev = { class: "mod-list" }, Pv = { class: "hub-section-head" }, Mv = { class: "hub-section-title" }, Tv = { class: "hub-section-sub" }, Rv = { class: "mod-grid" }, Dv = { class: "mod-list" }, Vv = {
  key: 0,
  class: "km-installed"
}, Bv = ["aria-expanded"], Fv = { class: "km-sub kx-cut" }, Uv = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Hv = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Nv = {
  key: 1,
  class: "inst-toolbar"
}, jv = {
  key: 2,
  class: "inst-grid"
}, Kv = { class: "inst-list" }, qv = ["onClick"], Wv = { class: "inst-icon" }, Gv = { class: "inst-main" }, Yv = { class: "inst-head" }, Zv = { class: "inst-name kx-cut" }, Xv = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Jv = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Qv = ["title"], eh = { class: "inst-text kx-cut" }, th = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, nh = { class: "hub-tag kx-tag-sm inst-ver" }, oh = { class: "inst-migs" }, ih = { class: "inst-actions" }, sh = ["disabled", "aria-label", "onClick"], ah = ["disabled", "aria-label", "onClick"], lh = ["title", "aria-label"], rh = ["disabled", "aria-label", "onClick"], uh = ["title", "aria-label"], dh = { class: "km-modal-body" }, ch = { class: "km-uninstall-target" }, ph = { class: "km-mono" }, mh = { class: "km-dim" }, fh = {
  key: 0,
  class: "km-msg km-msg-err"
}, vh = {
  key: 0,
  class: "km-code"
}, hh = {
  key: 1,
  class: "km-mt"
}, bh = {
  key: 1,
  class: "km-msg km-msg-info"
}, gh = {
  key: 2,
  class: "km-running"
}, yh = {
  key: 3,
  class: "km-uninstall-preview"
}, kh = {
  key: 0,
  class: "km-msg"
}, wh = {
  key: 1,
  class: "km-preview-block"
}, Ch = { class: "km-mono" }, Sh = { class: "km-dim" }, _h = {
  key: 2,
  class: "km-preview-block"
}, Ih = { class: "km-mono" }, $h = { class: "km-dim" }, xh = {
  key: 3,
  class: "km-preview-block"
}, Oh = { class: "km-mono" }, Lh = { class: "km-dim" }, Ah = {
  key: 4,
  class: "km-ledger"
}, zh = { class: "km-ledger-step" }, Eh = { class: "km-grow" }, Ph = { class: "km-chip" }, Mh = {
  key: 0,
  class: "km-ledger-msg"
}, Th = {
  key: 5,
  class: "km-running"
}, Rh = { class: "km-grow km-running-label" }, Dh = { class: "km-dim" }, Vh = 168, Bh = /* @__PURE__ */ at({
  __name: "modules",
  setup(e) {
    const t = Kr(), {
      LABEL: o,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: m,
      hubConnected: v,
      hubError: h,
      hubTokenExpired: k,
      hubTokenActionLabel: $,
      showTokenPanel: A,
      selected: L,
      openDetail: x,
      installed: S,
      installedFilter: g,
      installedKindFilter: M,
      installedTotal: F,
      updateScanLoading: z,
      scanProgress: V,
      updateStage: D,
      updateOperationTitle: d,
      updateStepCounter: B,
      updateProgressPercent: p,
      updateReassurance: C,
      updateElapsedSec: ee,
      updateProgressLabel: re,
      updateAllRunning: ae,
      updatingComponent: ue,
      updateBusy: Z,
      updateAllError: j,
      availableUpdates: w,
      installedLoading: ce,
      installedError: W,
      installedOpen: fe,
      catalog: _e,
      catalogLoading: Oe,
      catalogError: he,
      browseFilter: be,
      sortBy: nt,
      availableItems: je,
      featured: Ke,
      sortedItems: Ot,
      visibleInstalled: Re,
      catalogItemFor: Pe,
      installedAccent: mt,
      installedIcon: lt,
      installedIsRoot: Ae,
      installedIsPrivate: rt,
      installedRole: ft,
      installedSummary: ut,
      installedCanUpdate: vt,
      installedUpdateDisabledReason: ht,
      installedCanUninstall: I,
      installedUninstallDisabledReason: U,
      installedMigrationSummary: G,
      updateInfoForDep: oe,
      updateStatusLabel: ie,
      updateStatusIcon: y,
      updateStatusBusy: O,
      scanInstalledUpdates: E,
      updateInstalledDependency: q,
      updateAllAvailable: J,
      refreshAll: pe,
      installTarget: se,
      closeInstallDialog: De,
      onInstallChanged: qe,
      openUpdateDialog: Je,
      uninstallDialogOpen: Qe,
      uninstallDep: bt,
      uninstallPolicy: Ve,
      uninstallRunning: ye,
      uninstallPreviewLoading: ot,
      uninstallPreview: ze,
      uninstallExecution: $e,
      uninstallCode: We,
      uninstallError: dt,
      uninstallRequiredBy: Gt,
      uninstallBlockedReason: it,
      uninstallActionBlockedReason: Ut,
      uninstallPhase: rn,
      uninstallElapsedSec: un,
      installRun: Ht,
      installsLocked: gt,
      openUninstallDialog: dn,
      previewUninstall: Be,
      executionStepLabel: et,
      runUninstall: Lt
    } = t, yt = H(() => ae.value || w.value.length > 0);
    function At(Ue) {
      const K = oe(Ue);
      return !!(K && K.status !== "current");
    }
    const ct = R(null), Fe = R(null), cn = H(() => [
      { label: "Refresh", action: () => {
        pe();
      }, disabled: ce.value || Oe.value },
      ...yt.value ? [{ label: "Scan updates again", action: () => {
        E();
      }, disabled: z.value || Z.value || ce.value }] : [],
      { label: $.value, action: kt }
    ]);
    function pn() {
      const Ue = ct.value?.getBoundingClientRect();
      Ue && (Fe.value = { x: Ue.right - Vh, y: Ue.bottom + 4 });
    }
    function kt() {
      A.value = !0;
    }
    return (Ue, K) => (a(), r("div", sv, [
      n(m) ? (a(), r("div", {
        key: 0,
        class: ne(["km-banner", n(m).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(m).message), 3)) : f("", !0),
      n(i) ? (a(), r("div", av, [
        b(n(_), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        K[10] || (K[10] = P(" Loading modules… ", -1))
      ])) : n(l) ? (a(), r("div", lv, [
        u("div", rv, [
          b(n(_), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          K[11] || (K[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          K[12] || (K[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", uv, [
        n(L) ? (a(), le(Lf, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), r("div", dv, [
          b(Wf, {
            run: n(Ht).run.value,
            "run-rows": n(Ht).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", cv, [
              b(Jo, {
                modelValue: n(be),
                "onUpdate:modelValue": K[0] || (K[0] = (T) => Dt(be) ? be.value = T : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              b(n(Un), {
                modelValue: n(nt),
                "onUpdate:modelValue": K[1] || (K[1] = (T) => Dt(nt) ? nt.value = T : null),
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
              u("div", pv, [
                u("span", mv, c(n(w).length ? `${n(w).length} update${n(w).length === 1 ? "" : "s"} available` : `${n(F)} installed`), 1),
                yt.value ? (a(), le(n(de), {
                  key: 0,
                  size: "small",
                  disabled: n(gt) || n(Z) || n(z),
                  onClick: n(J)
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: n(ae) ? "tabler:loader-2" : "tabler:download",
                      class: ne(["km-i", n(ae) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    K[13] || (K[13] = P(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), le(n(de), {
                  key: 1,
                  size: "small",
                  disabled: n(z) || n(Z) || n(ce) || n(F) === 0,
                  onClick: n(E)
                }, {
                  default: te(() => [
                    b(n(_), {
                      icon: n(z) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ne(["km-i", n(z) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    P(" " + c(n(z) && n(V) ? `Scanning ${n(V).done} / ${n(V).total}…` : "Scan updates"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: ct,
                  class: "km-more"
                }, [
                  b(n(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!Fe.value,
                    onClick: pn
                  }, {
                    icon: te(({ class: T }) => [
                      b(n(_), {
                        icon: "tabler:dots",
                        class: ne(T),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            (n(z) || n(Z)) && n(re) ? (a(), r("div", fv, [
              u("div", vv, [
                b(n(_), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                u("div", hv, [
                  n(d) ? (a(), r("span", bv, c(n(d)), 1)) : f("", !0),
                  u("span", gv, c(n(re)), 1),
                  n(B) ? (a(), r("span", yv, "Step " + c(n(B).index) + "/" + c(n(B).total), 1)) : f("", !0)
                ]),
                n(ee) > 0 ? (a(), r("span", kv, c(n(ee)) + "s", 1)) : f("", !0)
              ]),
              u("div", {
                class: "km-progress-track",
                role: "progressbar",
                "aria-label": n(re),
                "aria-valuenow": n(p) ?? void 0,
                "aria-valuemin": "0",
                "aria-valuemax": "100"
              }, [
                u("div", {
                  class: ne(["km-progress-fill", { indeterminate: n(p) === null }]),
                  style: Et(n(p) !== null ? { width: `${n(p)}%` } : void 0)
                }, null, 6)
              ], 8, wv),
              n(C) ? (a(), r("div", Cv, c(n(C)), 1)) : f("", !0)
            ])) : f("", !0),
            n(j) ? (a(), r("div", {
              key: 1,
              class: ne(["km-msg", n(j).kind === "warn" ? "km-msg-warn" : "km-msg-err"]),
              role: "alert"
            }, [
              u("span", Sv, [
                b(n(_), {
                  icon: n(j).kind === "warn" ? "tabler:alert-triangle" : "tabler:alert-circle",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                P(c(n(j).message) + " ", 1),
                n(j).code ? (a(), r("code", _v, "(" + c(n(j).code) + ")", 1)) : f("", !0)
              ])
            ], 2)) : f("", !0),
            n(h) ? (a(), r("div", Iv, c(n(h)), 1)) : f("", !0),
            !n(v) && n(k) ? (a(), r("div", $v, [
              K[15] || (K[15] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              b(n(de), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: kt
              }, {
                default: te(() => [...K[14] || (K[14] = [
                  P("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : f("", !0),
            n(he) ? (a(), r("div", xv, c(n(he)), 1)) : f("", !0),
            n(Oe) || n(ce) ? (a(), r("div", Ov, [
              b(n(_), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              K[16] || (K[16] = P(" Loading the catalog… ", -1))
            ])) : n(je).length > 0 ? (a(), r(Q, { key: 6 }, [
              n(Ke).length ? (a(), r("div", Lv, [
                u("div", Av, [
                  b(n(_), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  K[17] || (K[17] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  K[18] || (K[18] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", zv, [
                  u("div", Ev, [
                    (a(!0), r(Q, null, ve(n(Ke), (T) => (a(), le(di, {
                      key: n(Wn)(T),
                      class: "feat-card",
                      module: T,
                      onOpen: (st) => n(x)(T)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : f("", !0),
              u("div", null, [
                u("div", Pv, [
                  b(n(_), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Mv, c(n(Ke).length ? "All modules" : "Available"), 1),
                  u("span", Tv, c(n(je).length) + " available", 1)
                ]),
                u("div", Rv, [
                  u("div", Dv, [
                    (a(!0), r(Q, null, ve(n(Ot), (T) => (a(), le(di, {
                      key: n(Wn)(T),
                      class: "mod-card",
                      module: T,
                      onOpen: (st) => n(x)(T)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !n(he) && n(_e).length === 0 ? (a(), le(Bn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${n(o)} are published yet`,
              hint: n(v) ? void 0 : "Private modules show once a Hub token is set.",
              cta: n(v) ? void 0 : "Set Hub token",
              onCta: kt
            }, null, 8, ["title", "hint", "cta"])) : !n(he) && n(be) ? (a(), le(Bn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : n(he) ? f("", !0) : (a(), le(Bn, {
              key: 9,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          n(S).length > 0 || n(W) ? (a(), r("section", Vv, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": n(fe),
              onClick: K[2] || (K[2] = (T) => fe.value = !n(fe))
            }, [
              b(n(_), {
                icon: n(fe) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              K[19] || (K[19] = u("span", { class: "km-h2" }, "Installed", -1)),
              ge((a(), r("span", Fv, [
                P(c(n(Re).length), 1),
                n(Re).length !== n(F) ? (a(), r(Q, { key: 0 }, [
                  P(" of " + c(n(F)), 1)
                ], 64)) : f("", !0),
                P(" module" + c(n(Re).length === 1 ? "" : "s"), 1)
              ])), [
                [n(xe)]
              ]),
              n(w).length ? (a(), r("span", Uv, c(n(w).length) + " update" + c(n(w).length === 1 ? "" : "s"), 1)) : f("", !0)
            ], 8, Bv),
            n(fe) ? (a(), r(Q, { key: 0 }, [
              n(W) ? (a(), r("div", Hv, c(n(W)), 1)) : f("", !0),
              n(S).length > 0 ? (a(), r("div", Nv, [
                b(Jo, {
                  modelValue: n(g),
                  "onUpdate:modelValue": K[3] || (K[3] = (T) => Dt(g) ? g.value = T : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                b(n(Un), {
                  modelValue: n(M),
                  "onUpdate:modelValue": K[4] || (K[4] = (T) => Dt(M) ? M.value = T : null),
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
              n(Re).length > 0 ? (a(), r("div", jv, [
                u("div", Kv, [
                  (a(!0), r(Q, null, ve(n(Re), (T) => (a(), r("button", {
                    key: T.id,
                    class: ne(["inst-row", At(T) && "has-update"]),
                    style: Et({ "--accent": n(mt)(T) }),
                    onClick: (st) => n(x)(T)
                  }, [
                    u("span", Wv, [
                      b(n(_), {
                        icon: n(lt)(T),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Gv, [
                      u("span", Yv, [
                        ge((a(), r("span", Zv, [
                          P(c(T.component), 1)
                        ])), [
                          [n(xe)]
                        ]),
                        n(to)(n(Pe)(T.component)) ? (a(), r("span", Xv, "app")) : f("", !0),
                        u("span", {
                          class: ne(["hub-tag kx-tag-sm", n(Ae)(T) && "inst-common badge-installed"])
                        }, c(n(ft)(T)), 3),
                        n(rt)(T) ? (a(), r("span", Jv, [
                          b(n(_), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          K[20] || (K[20] = P("private", -1))
                        ])) : f("", !0),
                        T.source ? (a(), r("span", {
                          key: 2,
                          class: ne(["hub-tag kx-tag-sm", T.source === "hub" && "inst-common"])
                        }, c(T.source), 3)) : f("", !0),
                        At(T) ? (a(), r("span", {
                          key: 3,
                          class: ne(["hub-tag kx-tag-sm inst-update", n(oe)(T)?.status]),
                          title: n(oe)(T)?.message || ""
                        }, [
                          b(n(_), {
                            icon: n(y)(T),
                            class: ne(n(O)(T) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          P(c(n(ie)(T)), 1)
                        ], 10, Qv)) : f("", !0)
                      ]),
                      ge((a(), r("span", eh, [
                        P(c(n(ut)(T)), 1)
                      ])), [
                        [n(xe)]
                      ]),
                      n(oe)(T)?.message ? ge((a(), r("span", th, [
                        P(c(n(oe)(T)?.message), 1)
                      ])), [
                        [n(xe)]
                      ]) : f("", !0)
                    ]),
                    u("span", nh, c(n($t)(T)), 1),
                    u("span", oh, c(n(G)(T)), 1),
                    u("div", ih, [
                      n(oe)(T)?.status === "available" || n(O)(T) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: n(gt) || n(O)(T) || n(Z) || n(z),
                        "aria-label": `Update ${T.component}`,
                        onClick: Wt((st) => n(q)(T), ["stop"])
                      }, [
                        b(n(_), {
                          icon: n(y)(T),
                          class: ne(["km-i", n(O)(T) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, sh)) : n(vt)(T) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: n(gt) || n(Z) || n(z),
                        "aria-label": `Open update planner for ${T.component}`,
                        onClick: Wt((st) => n(Je)(T), ["stop"])
                      }, [
                        b(n(_), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, ah)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: n(ht)(T),
                        "aria-label": `Cannot update ${T.component}: ${n(ht)(T)}`
                      }, [
                        b(n(_), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, lh)),
                      n(I)(T) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        disabled: n(gt) || n(Z) || n(z),
                        "aria-label": `Uninstall ${T.component}`,
                        onClick: Wt((st) => n(dn)(T), ["stop"])
                      }, [
                        b(n(_), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, rh)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: n(U)(T),
                        "aria-label": `Cannot uninstall ${T.component}: ${n(U)(T)}`
                      }, [
                        b(n(_), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, uh))
                    ]),
                    b(n(_), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, qv))), 128))
                ])
              ])) : n(S).length > 0 ? (a(), le(Bn, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : f("", !0)
            ], 64)) : f("", !0)
          ])) : f("", !0)
        ]))
      ])),
      Fe.value ? (a(), le(ur, {
        key: 4,
        x: Fe.value.x,
        y: Fe.value.y,
        items: cn.value,
        onClose: K[5] || (K[5] = (T) => Fe.value = null)
      }, null, 8, ["x", "y", "items"])) : f("", !0),
      b(Ui, {
        open: n(A),
        "onUpdate:open": K[6] || (K[6] = (T) => Dt(A) ? A.value = T : null),
        anchor: ct.value,
        align: "right",
        width: 300
      }, {
        default: te(() => [
          b(iv, { page: n(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      n(se) ? (a(), le(zp, {
        key: 5,
        open: !0,
        mode: n(se).mode,
        component: n(se).component,
        version: n(se).version,
        "current-id": n(se).currentId,
        "catalog-item": n(se).catalogItem,
        "installed-dep": n(se).installedDep,
        onClose: n(De),
        onChanged: n(qe)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : f("", !0),
      b(n(Ai), {
        visible: n(Qe),
        "onUpdate:visible": K[9] || (K[9] = (T) => Dt(Qe) ? Qe.value = T : null),
        modal: "",
        header: "Uninstall module",
        closable: !n(ye),
        "dismissable-mask": !n(ye),
        "close-on-escape": !n(ye),
        class: "km-dialog",
        pt: { content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        footer: te(() => [
          b(n(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(ye),
            onClick: K[8] || (K[8] = (T) => Qe.value = !1)
          }, {
            default: te(() => [...K[33] || (K[33] = [
              P("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          b(n(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(ye) || n(ot),
            onClick: n(Be)
          }, {
            default: te(() => [
              b(n(_), {
                icon: n(ot) ? "tabler:loader-2" : "tabler:eye",
                class: ne(["km-i", n(ot) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              K[34] || (K[34] = P(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          b(n(de), {
            size: "small",
            severity: "danger",
            disabled: !!n(Ut),
            title: n(Ut) || void 0,
            onClick: n(Lt)
          }, {
            default: te(() => [
              b(n(_), {
                icon: n(ye) ? "tabler:loader-2" : "tabler:trash",
                class: ne(["km-i", n(ye) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              K[35] || (K[35] = P(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: te(() => [
          u("div", dh, [
            u("p", ch, [
              K[21] || (K[21] = P(" Uninstall ", -1)),
              u("code", ph, c(n(bt)?.component), 1),
              u("span", mh, "(" + c(n(bt)?.id) + ")", 1)
            ]),
            u("div", null, [
              K[22] || (K[22] = u("label", { class: "km-label" }, "Migration policy", -1)),
              b(n(Un), {
                modelValue: n(Ve),
                "onUpdate:modelValue": K[7] || (K[7] = (T) => Dt(Ve) ? Ve.value = T : null),
                class: "km-sort km-w-full",
                options: n(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              K[23] || (K[23] = u("p", { class: "km-req-desc" }, [
                P("Default "),
                u("code", { class: "km-mono" }, "block"),
                P(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                P(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(dt) ? (a(), r("div", fh, [
              n(We) ? (a(), r("span", vh, c(n(We)), 1)) : f("", !0),
              P(c(n(dt)) + " ", 1),
              n(Gt).length ? (a(), r("div", hh, "required by: " + c(n(Gt).join(", ")), 1)) : f("", !0)
            ])) : f("", !0),
            n(it) ? (a(), r("div", bh, [
              K[24] || (K[24] = u("strong", null, "Uninstall blocked:", -1)),
              P(" " + c(n(it)), 1)
            ])) : f("", !0),
            n(ot) ? (a(), r("div", gh, [
              b(n(_), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              K[25] || (K[25] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(ze) ? (a(), r("div", yh, [
              n(ze).warnings?.length ? (a(), r("div", kh, [
                (a(!0), r(Q, null, ve(n(ze).warnings, (T) => (a(), r("div", { key: T }, c(T), 1))), 128))
              ])) : f("", !0),
              n(ze).removed?.length ? (a(), r("div", wh, [
                K[27] || (K[27] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Q, null, ve(n(ze).removed, (T) => (a(), r("div", {
                  key: T.name || T.component,
                  class: "km-preview-row"
                }, [
                  b(n(_), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", Ch, c(T.name || T.component), 1),
                  K[26] || (K[26] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Sh, c(T.version), 1)
                ]))), 128))
              ])) : f("", !0),
              n(ze).kept?.length ? (a(), r("div", _h, [
                K[29] || (K[29] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Q, null, ve(n(ze).kept, (T) => (a(), r("div", {
                  key: T.name || T.component,
                  class: "km-preview-row"
                }, [
                  b(n(_), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Ih, c(T.name || T.component), 1),
                  K[28] || (K[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", $h, c(T.version), 1)
                ]))), 128))
              ])) : f("", !0),
              n(ze).kept_under_uncertainty?.length ? (a(), r("div", xh, [
                K[31] || (K[31] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Q, null, ve(n(ze).kept_under_uncertainty, (T) => (a(), r("div", {
                  key: T.name || T.component,
                  class: "km-preview-row"
                }, [
                  b(n(_), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Oh, c(T.name || T.component), 1),
                  K[30] || (K[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Lh, c(T.reason || T.version), 1)
                ]))), 128))
              ])) : f("", !0)
            ])) : f("", !0),
            n($e).length ? (a(), r("div", Ah, [
              K[32] || (K[32] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Q, null, ve(n($e), (T, st) => (a(), r("div", {
                key: `${T.step}-${st}`,
                class: ne(["km-ledger-row", T.status === "failed" || T.status === "rollback_failed" ? "km-ledger-bad" : T.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", zh, c(st + 1), 1),
                u("span", Eh, c(n(et)(T)), 1),
                u("span", Ph, c(T.status), 1),
                T.message ? (a(), r("span", Mh, c(T.message), 1)) : f("", !0)
              ], 2))), 128))
            ])) : f("", !0),
            n(ye) ? (a(), r("div", Th, [
              b(n(_), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Rh, c(n(rn)), 1),
              u("span", Dh, c(n(un)) + "s", 1)
            ])) : f("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), qh = {
  rootComponent: Bh,
  plugins: [fs]
};
export {
  qh as mountConfig
};
//# sourceMappingURL=lazy-mount-CgtX6ykl.js.map
