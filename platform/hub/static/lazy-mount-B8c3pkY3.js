import { s as Ht, B as Tt, a as ci, b as sn, c as rn, f as St, R as Lo, L as pi, d as Be, v as on, e as Yi, U as Zi, I as Do, g as Xi, r as fi, h as Ji, i as mi, j as vi, C as Qi, k as es, S as hi, _ as ts, x as ln, m as ns, z as bi, n as jn, o as fn, T as mn, F as os, M as Vo, p as is, q as ss, Y as as, t as ls, u as rs, D as us, O as ds, $ as cs, J as ps, w as nn, y as fs, P as ms } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as me, createTextVNode as E, toDisplayString as c, resolveComponent as Me, resolveDirective as Ao, withDirectives as ge, createBlock as re, resolveDynamicComponent as gn, withCtx as ne, createCommentVNode as m, normalizeClass as oe, computed as H, createVNode as b, Transition as gi, Fragment as Z, renderList as ve, normalizeProps as vs, createSlots as yi, withModifiers as Xt, defineComponent as at, unref as o, ref as R, watch as Ge, nextTick as Ft, onMounted as An, onBeforeUnmount as Xn, normalizeStyle as Pt, onUnmounted as Jn, getCurrentInstance as hs, useId as bs, vModelText as ki, vShow as vn, vModelCheckbox as gs, withKeys as ys, isRef as Bt } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as ks, m as Kn, r as _t, a as zo, b as yn, c as qn, K as Te, e as Pe, d as mo, f as ws, i as Bo, u as Cs, g as Fo, h as Ss, j as _s, k as Wn, l as Is, n as $s, o as xs, p as Os, q as Ls, t as wi, v as Eo, w as As, x as zs, y as kn, z as Qn, A as Rn, B as ke, C as Es, D as Ms, E as Ps, F as Ts, G as Rs, H as eo, I as wn, J as Ci, L as an, _ as Uo } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
import { on as Si, api as to, loadByTagName as _i, host as Ii } from "@wippy-fe/proxy";
var no = {
  name: "SpinnerIcon",
  extends: Ht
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
    if (typeof e == "string") return vo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vo(e, t) : void 0;
  }
}
function Fs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Us(e) {
  if (Array.isArray(e)) return vo(e);
}
function vo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Hs(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
no.render = Hs;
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
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": sn(n.value) && String(n.value).length === 1,
      "p-badge-dot": ci(n.value) && !s.$slots.default,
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
}, Ks = Tt.extend({
  name: "badge",
  style: Ns,
  classes: js
}), qs = {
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
  style: Ks,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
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
function Ho(e, t, n) {
  return (t = Ws(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ws(e) {
  var t = Gs(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Gs(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var $i = {
  name: "Badge",
  extends: qs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return St(Ho(Ho({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Ys = ["data-p"];
function Zs(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [me(e.$slots, "default", {}, function() {
    return [E(c(e.value), 1)];
  })], 16, Ys);
}
$i.render = Zs;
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
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
}
function Ct(e, t, n) {
  return (t = Js(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Js(e) {
  var t = Qs(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Qs(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ea = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", Ct(Ct(Ct(Ct(Ct(Ct(Ct(Ct(Ct({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", Ct({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, ta = Tt.extend({
  name: "button",
  style: Xs,
  classes: ea
}), na = {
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
  style: ta,
  provide: function() {
    return {
      $pcButton: this,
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
function We(e, t, n) {
  return (t = oa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function oa(e) {
  var t = ia(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function ia(e, t) {
  if (_n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fe = {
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
      return ci(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return St(We(We(We(We(We(We(We(We(We(We({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return St(We(We({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return St(We(We({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: no,
    Badge: $i
  },
  directives: {
    ripple: Lo
  }
}, sa = ["data-p"], aa = ["data-p"];
function la(e, t, n, s, i, l) {
  var f = Me("SpinnerIcon"), v = Me("Badge"), h = Ao("ripple");
  return e.asChild ? me(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : ge((a(), re(gn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ne(function() {
      return [me(e.$slots, "default", {}, function() {
        return [e.loading ? me(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), re(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : me(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, sa)) : m("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, aa)) : m("", !0), e.badge ? (a(), re(v, {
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
fe.render = la;
var Mo = {
  name: "TimesIcon",
  extends: Ht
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
    if (typeof e == "string") return ho(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ho(e, t) : void 0;
  }
}
function ca(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function pa(e) {
  if (Array.isArray(e)) return ho(e);
}
function ho(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function fa(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Mo.render = fa;
var xi = {
  name: "WindowMaximizeIcon",
  extends: Ht
};
function ma(e) {
  return ga(e) || ba(e) || ha(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ha(e, t) {
  if (e) {
    if (typeof e == "string") return bo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bo(e, t) : void 0;
  }
}
function ba(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ga(e) {
  if (Array.isArray(e)) return bo(e);
}
function bo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ya(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ma(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xi.render = ya;
var Oi = {
  name: "WindowMinimizeIcon",
  extends: Ht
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
    if (typeof e == "string") return go(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? go(e, t) : void 0;
  }
}
function Sa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _a(e) {
  if (Array.isArray(e)) return go(e);
}
function go(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ia(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Oi.render = Ia;
var $a = Tt.extend({
  name: "focustrap-directive"
}), xa = Yi.extend({
  style: $a
});
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
}
function No(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function jo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? No(Object(n), !0).forEach(function(s) {
      Oa(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : No(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Oa(e, t, n) {
  return (t = La(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function La(e) {
  var t = Aa(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function Aa(e, t) {
  if (In(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var za = xa.extend("focustrap", {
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
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(v) {
        v.forEach(function(h) {
          if (h.type === "childList" && !t.contains(document.activeElement)) {
            var k = function(A) {
              var _ = Do(A) ? Do(A, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? A : on(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : on(A);
              return sn(_) ? _ : A.nextSibling && k(A.nextSibling);
            };
            Be(k(h.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(v) {
        return l && l(v);
      }, t.$_pfocustrap_focusoutlistener = function(v) {
        return f && f(v);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: jo(jo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, v = f === void 0 ? "" : f, h = s.autoFocus, k = h === void 0 ? !1 : h, O = on(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !O && (O = on(t, this.getComputedSelector(v))), Be(O);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? on(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Be(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? pi(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Be(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, v = i.firstFocusableSelector, h = v === void 0 ? "" : v, k = i.lastFocusableSelector, O = k === void 0 ? "" : k, A = function(g) {
        return Zi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: g?.bind(s)
        });
      }, _ = A(this.onFirstHiddenElementFocus), x = A(this.onLastHiddenElementFocus);
      _.$_pfocustrap_lasthiddenfocusableelement = x, _.$_pfocustrap_focusableselector = h, _.setAttribute("data-pc-section", "firstfocusableelement"), x.$_pfocustrap_firsthiddenfocusableelement = _, x.$_pfocustrap_focusableselector = O, x.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(_), t.append(x);
    }
  }
});
function Ko() {
  Ji({
    variableName: fi("scrollbar.width").name
  });
}
function qo() {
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
`, Ma = {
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
}, Pa = {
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
}, Ta = Tt.extend({
  name: "dialog",
  style: Ea,
  classes: Pa,
  inlineStyles: Ma
}), Ra = {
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
  style: Ta,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, Li = {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && ln.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && ln.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && ns(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Be(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && ln.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Be(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Ko() : qo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ko();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && qo();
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && hi(document.body, {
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
          var s = vi(t.container), i = Qi(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, v = t.container.getBoundingClientRect(), h = v.left + l, k = v.top + f, O = es(), A = getComputedStyle(t.container), _ = parseFloat(A.marginLeft), x = parseFloat(A.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < O.width && (t.lastPageX = n.pageX, t.container.style.left = h - _ + "px"), k >= t.minY && k + i < O.height && (t.lastPageY = n.pageY, t.container.style.top = k - x + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - _ + "px", t.lastPageY = n.pageY, t.container.style.top = k - x + "px");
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
      return St({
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
    Button: fe,
    Portal: mi,
    WindowMinimizeIcon: Oi,
    WindowMaximizeIcon: xi,
    TimesIcon: Mo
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
function Wo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Go(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Wo(Object(n), !0).forEach(function(s) {
      Da(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Wo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Da(e, t, n) {
  return (t = Va(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Va(e) {
  var t = Ba(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function Ba(e, t) {
  if ($n(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Fa = ["data-p"], Ua = ["aria-labelledby", "aria-modal", "data-p"], Ha = ["id"], Na = ["data-p"];
function ja(e, t, n, s, i, l) {
  var f = Me("Button"), v = Me("Portal"), h = Ao("focustrap");
  return a(), re(v, {
    appendTo: e.appendTo
  }, {
    default: ne(function() {
      return [i.containerVisible ? (a(), r("div", G({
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
      }, e.ptm("mask")), [b(gi, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ne(function() {
          return [e.visible ? ge((a(), r("div", G({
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
            maximizeCallback: function(O) {
              return l.maximize(O);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(Z, {
            key: 1
          }, [e.showHeader ? (a(), r("div", G({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [me(e.$slots, "header", {
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, Ha)) : m("", !0)];
          }), u("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? me(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(O) {
              return l.maximize(O);
            }
          }, function() {
            return [b(f, G({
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
              icon: ne(function(k) {
                return [me(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), re(gn(l.maximizeIconComponent), G({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? me(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [b(f, G({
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
              icon: ne(function(k) {
                return [me(e.$slots, "closeicon", {}, function() {
                  return [(a(), re(gn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : m("", !0)], 16)], 16)) : m("", !0), u("div", G({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Go(Go({}, e.contentProps), e.ptm("content"))), [me(e.$slots, "default")], 16, Na), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [me(e.$slots, "footer", {}, function() {
            return [E(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, Ua)), [[h, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Fa)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Li.render = ja;
var Ai = {
  name: "BlankIcon",
  extends: Ht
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
    if (typeof e == "string") return yo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yo(e, t) : void 0;
  }
}
function Ga(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ya(e) {
  if (Array.isArray(e)) return yo(e);
}
function yo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Za(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Ai.render = Za;
var zi = {
  name: "CheckIcon",
  extends: Ht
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
    if (typeof e == "string") return ko(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ko(e, t) : void 0;
  }
}
function el(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function tl(e) {
  if (Array.isArray(e)) return ko(e);
}
function ko(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function nl(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
zi.render = nl;
var Ei = {
  name: "ChevronDownIcon",
  extends: Ht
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
    if (typeof e == "string") return wo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? wo(e, t) : void 0;
  }
}
function al(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ll(e) {
  if (Array.isArray(e)) return wo(e);
}
function wo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function rl(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Ei.render = rl;
var Mi = {
  name: "SearchIcon",
  extends: Ht
};
function ul(e) {
  return fl(e) || pl(e) || cl(e) || dl();
}
function dl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function cl(e, t) {
  if (e) {
    if (typeof e == "string") return Co(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Co(e, t) : void 0;
  }
}
function pl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fl(e) {
  if (Array.isArray(e)) return Co(e);
}
function Co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ml(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Mi.render = ml;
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
}, bl = Tt.extend({
  name: "iconfield",
  style: vl,
  classes: hl
}), gl = {
  name: "BaseIconField",
  extends: rn,
  style: bl,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Pi = {
  name: "IconField",
  extends: gl,
  inheritAttrs: !1
};
function yl(e, t, n, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [me(e.$slots, "default")], 16);
}
Pi.render = yl;
var kl = {
  root: "p-inputicon"
}, wl = Tt.extend({
  name: "inputicon",
  classes: kl
}), Cl = {
  name: "BaseInputIcon",
  extends: rn,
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
}, Ti = {
  name: "InputIcon",
  extends: Cl,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Sl(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [me(e.$slots, "default")], 16);
}
Ti.render = Sl;
var Ri = {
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
}, $l = Tt.extend({
  name: "inputtext",
  style: _l,
  classes: Il
}), xl = {
  name: "BaseInputText",
  extends: Ri,
  style: $l,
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
function Ol(e, t, n) {
  return (t = Ll(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ll(e) {
  var t = Al(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function Al(e, t) {
  if (xn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Di = {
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
      return G(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return St(Ol({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, zl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function El(e, t, n, s, i, l) {
  return a(), r("input", G({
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
Di.render = El;
var Ml = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, Pl = `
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
`, Yo = Tt.extend({
  name: "virtualscroller",
  css: Pl,
  style: Ml
}), Tl = {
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
  style: Yo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Yo.loadCSS({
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
function Zo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function hn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Zo(Object(n), !0).forEach(function(s) {
      Vi(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Zo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Vi(e, t, n) {
  return (t = Rl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Rl(e) {
  var t = Dl(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function Dl(e, t) {
  if (On(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Bi = {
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
      jn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = fn(this.element), this.defaultHeight = mn(this.element), this.defaultContentWidth = fn(this.content), this.defaultContentHeight = mn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var v = this.first, h = this.element, k = h.scrollTop, O = k === void 0 ? 0 : k, A = h.scrollLeft, _ = A === void 0 ? 0 : A, x = this.calculateNumItems(), $ = x.numToleratedItems, g = this.getContentPosition(), T = this.itemSize, F = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, J = arguments.length > 1 ? arguments[1] : void 0;
          return w <= J ? 0 : w;
        }, z = function(w, J, se) {
          return w * J + se;
        }, V = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, J = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: w,
            top: J,
            behavior: s
          });
        }, D = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, B = !1;
        i ? (D = {
          rows: F(t[0], $[0]),
          cols: F(t[1], $[1])
        }, V(z(D.cols, T[1], g.left), z(D.rows, T[0], g.top)), B = this.lastScrollPos.top !== O || this.lastScrollPos.left !== _, d = D.rows !== v.rows || D.cols !== v.cols) : (D = F(t, $), l ? V(z(D, T, g.left), O) : V(_, z(D, T, g.top)), B = this.lastScrollPos !== (l ? _ : O), d = D !== v), this.isRangeChanged = d, B && (this.first = D);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), v = l ? t.every(function(T) {
          return T > -1;
        }) : t > -1;
        if (v) {
          var h = this.getRenderedRange(), k = h.first, O = h.viewport, A = function() {
            var F = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, z = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: F,
              top: z,
              behavior: i
            });
          }, _ = n === "to-start", x = n === "to-end";
          if (_) {
            if (l)
              O.first.rows - k.rows > t[0] ? A(O.first.cols * this.itemSize[1], (O.first.rows - 1) * this.itemSize[0]) : O.first.cols - k.cols > t[1] && A((O.first.cols - 1) * this.itemSize[1], O.first.rows * this.itemSize[0]);
            else if (O.first - k > t) {
              var $ = (O.first - 1) * this.itemSize;
              f ? A($, 0) : A(0, $);
            }
          } else if (x) {
            if (l)
              O.last.rows - k.rows <= t[0] + 1 ? A(O.first.cols * this.itemSize[1], (O.first.rows + 1) * this.itemSize[0]) : O.last.cols - k.cols <= t[1] + 1 && A((O.first.cols + 1) * this.itemSize[1], O.first.rows * this.itemSize[0]);
            else if (O.last - k <= t + 1) {
              var g = (O.first + 1) * this.itemSize;
              f ? A(g, 0) : A(0, g);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(A, _) {
        return Math.floor(A / (_ || A));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, v = f.scrollTop, h = f.scrollLeft;
        if (i)
          n = {
            rows: t(v, this.itemSize[0]),
            cols: t(h, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var k = l ? h : v;
          n = t(k, this.itemSize), s = n + this.numItemsInViewport;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, v = function(_, x) {
        return Math.ceil(_ / (x || _));
      }, h = function(_) {
        return Math.ceil(_ / 2);
      }, k = t ? {
        rows: v(f, s[0]),
        cols: v(l, s[1])
      } : v(n ? l : f, s), O = this.d_numToleratedItems || (t ? [h(k.rows), h(k.cols)] : h(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: O
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, v = function(O, A, _) {
        var x = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(O + A + (O < _ ? 2 : 3) * _, x);
      }, h = n ? {
        rows: v(s.rows, l.rows, f[0]),
        cols: v(s.cols, l.cols, f[1], !0)
      } : v(s, l, f);
      this.last = h, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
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
          first: t.step ? n ? {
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
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [fn(t.element), mn(t.element)], f = l[0], v = l[1];
          (n || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = v < t.defaultHeight ? v + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), v = function(k, O) {
          return t.element.style[k] = O;
        };
        n || s ? (v("height", f), v("width", l)) : v("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, k, O) {
          var A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = hn(hn({}, t.spacerStyle), Vi({}, "".concat(h), (k || []).length * O + A + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(O, A) {
          return O * A;
        }, v = function() {
          var O = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = hn(hn({}, n.contentStyle), {
            transform: "translate3d(".concat(O, "px, ").concat(A, "px, 0)")
          });
        };
        if (s)
          v(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var h = f(l, this.itemSize);
          i ? v(h, 0) : v(0, h);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), v = function(ae, le) {
        return ae ? ae > le ? ae - le : ae : 0;
      }, h = function(ae, le) {
        return Math.floor(ae / (le || ae));
      }, k = function(ae, le, Q, y, q, K) {
        return ae <= q ? q : K ? Q - y - q : le + q - 1;
      }, O = function(ae, le, Q, y, q, K, ce, Ce) {
        if (ae <= K) return 0;
        var _e = Math.max(0, ce ? ae < le ? Q : ae - K : ae > le ? Q : ae - 2 * K), Le = n.getLast(_e, Ce);
        return _e > Le ? Le - q : _e;
      }, A = function(ae, le, Q, y, q, K) {
        var ce = le + y + 2 * q;
        return ae >= q && (ce += q + 1), n.getLast(ce, K);
      }, _ = v(s.scrollTop, f.top), x = v(s.scrollLeft, f.left), $ = i ? {
        rows: 0,
        cols: 0
      } : 0, g = this.last, T = !1, F = this.lastScrollPos;
      if (i) {
        var z = this.lastScrollPos.top <= _, V = this.lastScrollPos.left <= x;
        if (!this.appendOnly || this.appendOnly && (z || V)) {
          var D = {
            rows: h(_, this.itemSize[0]),
            cols: h(x, this.itemSize[1])
          }, d = {
            rows: k(D.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: k(D.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V)
          };
          $ = {
            rows: O(D.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], z),
            cols: O(D.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], V, !0)
          }, g = {
            rows: A(D.rows, $.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: A(D.cols, $.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, T = $.rows !== this.first.rows || g.rows !== this.last.rows || $.cols !== this.first.cols || g.cols !== this.last.cols || this.isRangeChanged, F = {
            top: _,
            left: x
          };
        }
      } else {
        var B = l ? x : _, p = this.lastScrollPos <= B;
        if (!this.appendOnly || this.appendOnly && p) {
          var w = h(B, this.itemSize), J = k(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          $ = O(w, J, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), g = A(w, $, this.last, this.numItemsInViewport, this.d_numToleratedItems), T = $ !== this.first || g !== this.last || this.isRangeChanged, F = B;
        }
      }
      return {
        first: $,
        last: g,
        isRangeChanged: T,
        scrollPos: F
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, f = n.scrollPos;
      if (l) {
        var v = {
          first: s,
          last: i
        };
        if (this.setContentPosition(v), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", v), this.lazy && this.isPageChanged(s)) {
          var h, k, O = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, A = this.lazyLoadState.first !== O.first || this.lazyLoadState.last !== O.last;
          A && this.$emit("lazy-load", O), this.lazyLoadState = O;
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
        if (jn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [fn(t.element), mn(t.element)], f = l[0], v = l[1], h = f !== t.defaultWidth, k = v !== t.defaultHeight, O = n ? h || k : i ? h : s ? k : !1;
          O && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = v, t.defaultContentWidth = fn(t.content), t.defaultContentHeight = mn(t.content), t.init());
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
      return hn({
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
      this.content = t || this.content || bi(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: no
  }
}, Vl = ["tabindex"];
function Bl(e, t, n, s, i, l) {
  var f = Me("SpinnerIcon");
  return e.disabled ? (a(), r(Z, {
    key: 1
  }, [me(e.$slots, "default"), me(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), r("div", G({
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
    return [u("div", G({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), r(Z, null, ve(l.loadedItems, function(v, h) {
      return me(e.$slots, "item", {
        key: h,
        item: v,
        options: l.getOptions(h)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", G({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Z, {
    key: 0
  }, ve(i.loaderArr, function(v, h) {
    return me(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), me(e.$slots, "loadingicon", {}, function() {
    return [b(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, Vl));
}
Bi.render = Bl;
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
}, Hl = Tt.extend({
  name: "select",
  style: Fl,
  classes: Ul
}), Nl = {
  name: "BaseSelect",
  extends: Ri,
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
function Ln(e) {
  "@babel/helpers - typeof";
  return Ln = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Ln(e);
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
    if (typeof e == "string") return So(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? So(e, t) : void 0;
  }
}
function Wl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Gl(e) {
  if (Array.isArray(e)) return So(e);
}
function So(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Xo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Jo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Xo(Object(n), !0).forEach(function(s) {
      Yt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Xo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Yt(e, t, n) {
  return (t = Yl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Yl(e) {
  var t = Zl(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function Zl(e, t) {
  if (Ln(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Ln(s) != "object") return s;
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (ln.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? nn(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? nn(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? nn(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? nn(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return nn(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return nn(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Be(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Be(n.$refs.focusInput);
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
            n.$refs.filterInput && Be(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && sn(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? on(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Be(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? pi(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Be(n);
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Be(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      ln.set("overlay", t, this.$primevue.config.zIndex.overlay), hi(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Be(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Be(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      ln.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? rs(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = vi(this.$el) + "px", us(this.overlay, this.$el));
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
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && jn(n) && (this.labelClickListener = function() {
          Be(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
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
      return ss(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return sn(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return is(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Vo(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? Vo(this.visibleOptions.slice(0, t), function(i) {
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
      return sn(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = bi(t.list, 'li[id="'.concat(s, '"]'));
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
        return f && f.forEach(function(v) {
          return s.push(v);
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
        var s = os.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var v = t.getOptionGroupChildren(f), h = v.filter(function(k) {
              return s.includes(k);
            });
            h.length > 0 && l.push(Jo(Jo({}, f), {}, Yt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", jl(h))));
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
      return sn(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return St(Yt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return St(Yt(Yt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return St(Yt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return St(Yt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: Lo
  },
  components: {
    InputText: Di,
    VirtualScroller: Bi,
    Portal: mi,
    InputIcon: Ti,
    IconField: Pi,
    TimesIcon: Mo,
    ChevronDownIcon: Ei,
    SpinnerIcon: no,
    SearchIcon: Mi,
    CheckIcon: zi,
    BlankIcon: Ai
  }
}, Xl = ["id", "data-p"], Jl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Ql = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], er = ["data-p"], tr = ["id"], nr = ["id"], or = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function ir(e, t, n, s, i, l) {
  var f = Me("SpinnerIcon"), v = Me("InputText"), h = Me("SearchIcon"), k = Me("InputIcon"), O = Me("IconField"), A = Me("CheckIcon"), _ = Me("BlankIcon"), x = Me("VirtualScroller"), $ = Me("Portal"), g = Ao("ripple");
  return a(), r("div", G({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), r("input", G({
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
  }, e.ptm("label")), null, 16, Jl)) : (a(), r("span", G({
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
    var T;
    return [E(c(l.label === "p-emptylabel" ? " " : (T = l.label) !== null && T !== void 0 ? T : "empty"), 1)];
  })], 16, Ql)), l.isClearIconVisible ? me(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), re(gn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? me(e.$slots, "loadingicon", {
    key: 0,
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), re(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : me(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), re(gn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), b($, {
    appendTo: e.appendTo
  }, {
    default: ne(function() {
      return [b(gi, G({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ne(function() {
          return [i.overlayVisible ? (a(), r("div", G({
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
          }, e.ptm("overlay")), [u("span", G({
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
          }), e.filter ? (a(), r("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [b(O, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ne(function() {
              return [b(v, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), b(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ne(function() {
                  return [me(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), re(h, vs(G({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), u("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : m("", !0), u("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [b(x, G({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), yi({
            content: ne(function(T) {
              var F = T.styleClass, z = T.contentRef, V = T.items, D = T.getItemOptions, d = T.contentStyle, B = T.itemSize;
              return [u("ul", G({
                ref: function(w) {
                  return l.listRef(w, z);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), F],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Z, null, ve(V, function(p, w) {
                return a(), r(Z, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(w, D))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, D),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [me(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(w, D)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, nr)) : ge((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, D),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(w, D)
                  }),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, D)),
                  onMousedown: function(se) {
                    return l.onOptionSelect(se, p);
                  },
                  onMousemove: function(se) {
                    return l.onOptionMouseMove(se, l.getOptionIndex(w, D));
                  },
                  onClick: t[8] || (t[8] = Xt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(w, D),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, D, w, "option")), [e.checkmark ? (a(), r(Z, {
                  key: 0
                }, [l.isSelected(p) ? (a(), re(A, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), re(_, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), me(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(w, D)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, or)), [[g]])], 64);
              }), 128)), i.filterValue && (!V || V && V.length === 0) ? (a(), r("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [me(e.$slots, "emptyfilter", {}, function() {
                return [E(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [me(e.$slots, "empty", {}, function() {
                return [E(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, tr)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ne(function(T) {
              var F = T.options;
              return [me(e.$slots, "loader", {
                options: F
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), me(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : m("", !0), u("span", G({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), u("span", G({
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
          }), null, 16)], 16, er)) : m("", !0)];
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
}, Dn = /* @__PURE__ */ at({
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
        b(o(I), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", ar, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", lr, [
        me(t.$slots, "hint", {}, () => [
          E(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), re(o(fe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, yi({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: ne(({ class: s }) => [
            b(o(I), {
              icon: e.ctaIcon,
              class: oe(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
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
    const n = e, s = t, i = R(null), l = R(null), f = R({ left: "0px", top: "0px", visibility: "hidden" });
    let v = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), T = l.value?.getBoundingClientRect();
      if (!g || !T) return;
      const F = Math.max(0, Math.min(n.x - g.left, g.width - T.width)), z = Math.max(0, Math.min(n.y - g.top, g.height - T.height));
      f.value = { left: `${F}px`, top: `${z}px`, visibility: "visible" };
    }
    function k() {
      const g = i.value?.getRootNode();
      return g instanceof ShadowRoot ? g.activeElement ?? (document.activeElement !== g.host ? document.activeElement : null) : g instanceof Document ? g.activeElement : document.activeElement;
    }
    function O() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function A(g) {
      const T = O();
      if (!T.length) {
        l.value?.focus();
        return;
      }
      const F = T.indexOf(k()), z = g === "first" ? 0 : g === "last" ? T.length - 1 : F < 0 ? g > 0 ? 0 : T.length - 1 : (F + g + T.length) % T.length;
      T[z]?.focus();
    }
    function _(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), A(1)) : g.key === "ArrowUp" ? (g.preventDefault(), A(-1)) : g.key === "Home" ? (g.preventDefault(), A("first")) : g.key === "End" ? (g.preventDefault(), A("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), A(g.shiftKey ? -1 : 1));
    }
    function x(g) {
      g.key !== "Escape" || g.defaultPrevented || (g.preventDefault(), g.stopPropagation(), s("close"));
    }
    function $(g) {
      g.action(), s("close");
    }
    return Ge(() => [n.x, n.y], () => {
      Ft(h);
    }), An(() => {
      const g = k();
      v = g instanceof HTMLElement ? g : null, Ft(async () => {
        h(), await Ft(), A("first");
      }), window.addEventListener("resize", h), window.addEventListener("keydown", x, !0);
    }), Xn(() => {
      window.removeEventListener("resize", h), window.removeEventListener("keydown", x, !0);
      const g = k();
      (g == null || g === document.body || g === document.documentElement || l.value && l.value.contains(g)) && v?.focus?.();
    }), (g, T) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: T[2] || (T[2] = (F) => s("close")),
      onContextmenu: T[3] || (T[3] = Xt((F) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        tabindex: "-1",
        style: Pt(f.value),
        onClick: T[0] || (T[0] = Xt(() => {
        }, ["stop"])),
        onContextmenu: T[1] || (T[1] = Xt(() => {
        }, ["prevent", "stop"])),
        onKeydown: _
      }, [
        (a(!0), r(Z, null, ve(e.items, (F, z) => (a(), r("button", {
          key: z,
          type: "button",
          role: "menuitem",
          class: oe(["kx-ctx-item", { danger: F.danger }]),
          disabled: F.disabled,
          onClick: (V) => $(F)
        }, c(F.label), 11, rr))), 128))
      ], 36)
    ], 544));
  }
}), dr = { class: "kx-search" }, cr = ["aria-label", "value", "placeholder"], Qo = /* @__PURE__ */ at({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", dr, [
      b(o(I), {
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
      }, null, 40, cr),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => n("update:modelValue", ""))
      }, [
        b(o(I), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : m("", !0)
    ]));
  }
}), bn = "data-kx-cut-title";
function pr(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function ro(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && pr(e))
    e.hasAttribute(bn) || e.setAttribute(bn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(bn)) {
    const s = e.getAttribute(bn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(bn);
  }
}
const Oe = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => ro(e, n.text)), n.observer.observe(e)), ro(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), ro(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, fr = 2e3;
function ei(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), v = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(v, s - t - f)), k = Math.max(0, i - e.anchor.bottom - n - t), O = Math.max(0, e.anchor.top - n - t), A = k < e.requestedMaxHeight && O > k ? "above" : "below", _ = A === "above" ? O : k, x = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), _)), $ = Math.min(Math.max(0, e.panelHeight ?? x), x), g = A === "above" ? e.anchor.top - n - $ : e.anchor.bottom + n, T = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - T.left),
    width: Math.round(f),
    maxHeight: x,
    side: A,
    top: Math.round(g - T.top)
  };
}
const Fi = /* @__PURE__ */ at({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: fr }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = R(null), l = R({ position: "fixed", visibility: "hidden" });
    function f() {
      const g = n.anchor, T = i.value;
      if (!g || !T) return;
      const F = g.getBoundingClientRect(), z = n.width === "anchor" ? Math.max(n.minWidth, F.width) : Math.max(n.minWidth, n.width), V = {
        anchor: F,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: z,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, D = ei(V);
      Object.assign(T.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${D.width}px`,
        maxHeight: `${D.maxHeight}px`,
        visibility: "hidden"
      });
      const d = T.getBoundingClientRect(), B = ei({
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
        zIndex: String(n.zIndex),
        visibility: "visible"
      };
      l.value = p;
    }
    let v = null, h = !1;
    function k() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function O() {
      typeof ResizeObserver > "u" || (v = new ResizeObserver(k), i.value && v.observe(i.value), n.anchor && v.observe(n.anchor));
    }
    function A() {
      v?.disconnect(), v = null, h = !1;
    }
    Ge(() => n.open, async (g) => {
      A(), g && (l.value = { position: "fixed", visibility: "hidden" }, await Ft(), f(), O());
    }, { immediate: !0 });
    function _(g) {
      if (!n.open) return;
      const T = g.composedPath();
      i.value && T.includes(i.value) || n.anchor && T.includes(n.anchor) || s("update:open", !1);
    }
    function x(g) {
      !n.open || g.key !== "Escape" || (g.preventDefault(), g.stopImmediatePropagation(), s("update:open", !1));
    }
    function $() {
      n.open && f();
    }
    return document.addEventListener("click", _), document.addEventListener("keydown", x, !0), window.addEventListener("resize", $), window.addEventListener("scroll", $, !0), Xn(() => {
      A(), document.removeEventListener("click", _), document.removeEventListener("keydown", x, !0), window.removeEventListener("resize", $), window.removeEventListener("scroll", $, !0);
    }), (g, T) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Pt(l.value)
    }, [
      me(g.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function mr(e, t) {
  if (e && typeof e == "object") {
    const n = e, s = n.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const _o = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function vr(e) {
  const t = e.meta?.type || "";
  return t && _o[t] ? t : e.kind;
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
function It(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function Io() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function yr(e) {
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
      const v = s.split("/");
      t.set(s, {
        id: s,
        namespace: v.length > 1 ? v[0] : "",
        name: v[v.length - 1] || s,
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
function ti(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function kr({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: v }) {
  const h = R(null), k = R(null), O = R(""), A = R([]), _ = R(!1), x = R("readme"), $ = R([]), g = H(() => A.value.filter((Q) => Q.kind === "env.variable")), T = H(() => A.value.filter((Q) => Q.kind === "ns.requirement")), F = H(() => {
    const Q = {};
    for (const y of A.value) {
      if (y.kind === "env.variable" || y.kind === "ns.requirement") continue;
      const q = vr(y);
      (Q[q] ||= []).push(y);
    }
    return Object.entries(Q).map(([y, q]) => ({
      key: y,
      label: _o[y]?.label || y,
      icon: _o[y]?.icon || "tabler:point",
      items: q
    })).sort((y, q) => q.items.length - y.items.length);
  }), z = H(() => $.value.find((Q) => Q.version === h.value?.version) || $.value[0]), V = H(() => h.value ? s(h.value.component) : void 0), D = H(() => !!(V.value && i(V.value))), d = H(() => V.value && !i(V.value) ? l(V.value) : ""), B = H(() => !!(V.value && f(V.value))), p = H(() => Kn(k.value) || !!(V.value && v(V.value)));
  async function w(Q) {
    try {
      const y = t.value.find((ce) => ce.component === Q);
      return y?.entries ? y.entries : ((await e.listDependencies({ component: Q, includeMigrations: !1 })).dependencies || []).find((ce) => ce.component === Q)?.entries || [];
    } catch (y) {
      return It("modules:entries", y), [];
    }
  }
  async function J(Q, y) {
    if (y && y.full_name) return y;
    const q = n.value.find((K) => qn(K, Q));
    if (q) return q;
    try {
      const K = Q.split("/").pop() || Q, Ce = ((await e.browseModules({ query: K, pageSize: 50 })).items || []).find((_e) => qn(_e, Q));
      if (Ce) return Ce;
    } catch {
    }
    return { full_name: Q, component: Q, latest_version: "", type: "library" };
  }
  async function se(Q) {
    const y = "component" in Q && typeof Q.component == "string" && !("full_name" in Q) ? Q.component : zo(Q), q = s(y), K = "full_name" in Q ? Q : void 0;
    h.value = {
      component: y,
      label: K ? yn(K) : y,
      description: K?.description || "",
      version: q ? _t(q) : String(K?.latest_version || ""),
      installed: !!q,
      installedId: q?.id
    }, k.value = K || null, O.value = "", A.value = [], $.value = [], x.value = "readme", _.value = !0;
    try {
      const [ce, Ce, _e, Le] = await Promise.all([
        J(y, K),
        e.getReadme(y).then((he) => he.content || "").catch(() => ""),
        q ? w(y) : Promise.resolve([]),
        e.listVersions(y).then((he) => he.items || []).catch(() => [])
      ]);
      k.value = ce, O.value = Ce, A.value = _e, $.value = Le, h.value && (h.value = {
        ...h.value,
        label: yn(ce),
        description: ce.description || h.value.description,
        version: q ? _t(q) : String(ce.latest_version || h.value.version)
      }), Ce || (x.value = "overview");
    } finally {
      _.value = !1;
    }
  }
  function ae() {
    h.value = null;
  }
  async function le() {
    if (!h.value) return;
    const Q = h.value.component, y = s(Q);
    h.value = {
      ...h.value,
      installed: !!y,
      installedId: y?.id,
      version: y ? _t(y) : h.value.version
    }, A.value = y ? await w(Q) : [];
  }
  return {
    selected: h,
    selectedModule: k,
    detailReadme: O,
    detailEntries: A,
    detailLoading: _,
    detailTab: x,
    detailVersions: $,
    envVars: g,
    requirements: T,
    detailGroups: F,
    versionMeta: z,
    selectedInstalledDep: V,
    selectedCanUpdate: D,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: B,
    selectedIsPrivate: p,
    loadEntriesFor: w,
    findModule: J,
    openDetail: se,
    closeDetail: ae,
    refreshSelectedDetail: le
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
  const n = R(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Ge(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), Jn(l);
  const f = H(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), v = H(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: v };
}
function ni(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function Sr({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, mutationsLocked: f, refreshAll: v, refreshSelectedDetail: h, showToast: k, notifyModulesChanged: O }) {
  const A = R(!1), _ = R(null), x = R("block"), $ = R(!1), g = R(!1), T = R(null), F = R(null), z = R([]), V = R(null), D = R(null), d = R([]), { phase: B, elapsedSec: p } = Cr($, wr), w = H(() => {
    const y = n.value;
    return !t.value?.installed || !y || s(y) ? "" : i(y);
  }), J = H(() => !_.value || $.value ? "" : g.value ? "Waiting for uninstall preview to finish." : d.value.length > 0 ? `Still required by: ${d.value.join(", ")}. Uninstall those root modules first.` : F.value ? ni(F.value) : D.value && !T.value ? D.value : T.value ? "" : "Run Preview first so Keeper can show what will be removed."), se = H(() => _.value ? f?.value ? "Another module update or scan is in progress." : $.value ? "Uninstall is running." : g.value ? "Waiting for uninstall preview to finish." : d.value.length > 0 ? `Still required by: ${d.value.join(", ")}. Uninstall those root modules first.` : F.value ? ni(F.value) : "" : "No module selected.");
  async function ae(y) {
    !l(y) || f?.value || (_.value = y, x.value = "block", V.value = null, D.value = null, d.value = [], T.value = null, F.value = null, z.value = [], A.value = !0, le());
  }
  async function le() {
    const y = _.value;
    if (y) {
      g.value = !0, V.value = null, D.value = null, d.value = [], T.value = null, F.value = null, z.value = [];
      try {
        const q = await e.uninstall({ id: y.id, component: y.component, dry_run: !0, migration_policy: x.value });
        T.value = q.preview || q.payload?.preview || null, F.value = q.applicable === !1 ? q.blocked ?? null : null, !T.value && !F.value && (D.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (q instanceof Te && q.code === "NOT_FOUND") {
          A.value = !1, _.value = null, k("ok", "Module already removed; refreshed installed modules"), await v(), await h();
          return;
        }
        It("modules:uninstall-preview", q), q instanceof Te && (V.value = q.code), D.value = Pe(q, "uninstall preview failed");
      } finally {
        g.value = !1;
      }
    }
  }
  async function Q() {
    const y = _.value;
    if (!(!y || se.value)) {
      $.value = !0, V.value = null, D.value = null, z.value = [];
      try {
        const q = await e.uninstall({ id: y.id, component: y.component, migration_policy: x.value });
        z.value = mo(q), k("ok", `Module uninstalled: ${y.id}`), O(), await v(), await h();
      } catch (q) {
        if (It("modules:uninstall", q), q instanceof Te && (V.value = q.code, d.value = ws(q.details), z.value = mo(q.details), q.code === "NOT_FOUND")) {
          A.value = !1, _.value = null, k("ok", "Module already removed; refreshed installed modules"), await v(), await h();
          return;
        }
        D.value = Pe(q, "uninstall failed");
      } finally {
        $.value = !1;
      }
    }
  }
  return Ge(x, () => {
    A.value && _.value && !$.value && le();
  }), {
    uninstallDialogOpen: A,
    uninstallDep: _,
    uninstallPolicy: x,
    uninstallRunning: $,
    uninstallPreviewLoading: g,
    uninstallPreview: T,
    uninstallExecution: z,
    uninstallCode: V,
    uninstallError: D,
    uninstallRequiredBy: d,
    uninstallPhase: B,
    uninstallElapsedSec: p,
    selectedUninstallBlockedReason: w,
    uninstallBlockedReason: J,
    uninstallActionBlockedReason: se,
    openUninstallDialog: ae,
    previewUninstall: le,
    runUninstall: Q
  };
}
function Ut(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function _r(e) {
  for (const t of e.plans || []) {
    const n = Ut(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Gn(e, t, n = !1) {
  const s = "plans" in t ? _r(t) : Ut(t);
  if (s) throw new Te("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Te("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new Te("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Yn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const $o = "kickside/kickside", tt = "keeper/keeper", Po = "0.5.116", Ir = `>=${Po}`, Ui = { includeEntries: !1, includeMigrations: !1 };
function Hi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Hn(e) {
  const t = Hi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Ni(e) {
  return e.modules?.find((t) => t.name === tt && t.installed !== !1);
}
async function xo(e) {
  const t = await e.listDependencies(Ui), n = Ni(t);
  if (Hn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === tt && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${Po} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function oi(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function $r(e, t) {
  const n = Yn(e), s = Yn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((v) => v.name === l.name || !l.name.includes(":") && v.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || oi(f[0].value) !== oi(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const ji = `Update Keeper to ${Po} or newer first, then retry the KickSide update.`;
async function xr(e, t, n) {
  const s = t.root, i = Hn(n) ? `>=${Hi(n)}` : Ir, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: tt, version: i, parameters: Yn(s.parameters) }],
    migration_policy: "up"
  }), f = l.plans?.[0], v = f && Ut(f);
  if (v) throw new Error(`Keeper: ${v}`);
  const h = l.install_payload?.dependencies, k = h?.[0], O = f?.graph?.find((_) => _.module === tt)?.version, A = new Map(t.state.modules?.map((_) => [_.name, _.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || k?.component !== tt || k.id !== s.id || k.version !== i || !$r(s.parameters, k.parameters) || !Hn(O) || f?.graph?.some((_) => _.module !== tt && A.get(_.module) !== _.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${ji}`);
  await Gn(e, l);
  for (let _ = 0; _ < 12; _++) {
    try {
      const x = await e.listDependencies(Ui), $ = Ni(x), g = await e.securityProjectionStatus();
      if ($?.version && Hn($.version) && g.current) return $.version;
    } catch {
    }
    _ < 11 && await new Promise((x) => setTimeout(x, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
const uo = {
  pre_apply_validate: "Validating plan…",
  governance_apply: "Applying changeset…",
  migrations_up: "Running migrations…",
  bootloaders_run: "Running bootloaders…",
  services_check: "Checking services…",
  restore_registry_version: "Restoring previous registry…",
  rollback: "Restoring previous registry…"
}, Or = {
  "hub.install.started": "Applying changeset…",
  "hub.install.finished": "Finalizing changeset…",
  "hub.install.failed": "Update failed",
  "hub.migrations.started": "Running migrations…",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries…"
};
function Zt(e) {
  return e && typeof e == "object" ? e : null;
}
function Lr(e) {
  const t = Zt(e);
  if (!t) return null;
  const n = [t, Zt(t.data), Zt(t.payload), Zt(t.detail)];
  for (const s of n)
    if (s && typeof s.event == "string" && s.event) {
      const i = Zt(s.data) || s;
      return { event: s.event, data: i };
    }
  return null;
}
function co(e) {
  const t = Number(e);
  return Number.isInteger(t) && t > 0 ? t : null;
}
function Ar(e) {
  const t = [], n = Zt(e.dependency);
  if (n && typeof n.component == "string" && n.component.trim() && t.push(n.component.trim().toLowerCase()), Array.isArray(e.dependencies))
    for (const s of e.dependencies) {
      const i = Zt(s);
      i && typeof i.component == "string" && i.component.trim() && t.push(i.component.trim().toLowerCase());
    }
  return t;
}
function zr(e) {
  return e.startsWith("hub.uninstall.") ? "uninstall" : e.startsWith("hub.migrations.") ? "migrations" : "install";
}
function Er(e, t, n) {
  const s = Math.min(e, t);
  return n === "running" ? Math.max(8, Math.min(94, Math.round((s - 0.5) / t * 100))) : Math.max(10, Math.min(96, Math.round(s / t * 100)));
}
function Mr(e, t) {
  return e === "restore_registry_version" || e === "rollback" || t.phase === "rollback";
}
function Pr(e, t, n, s) {
  if (s)
    return n === "ok" ? "Registry restored" : n === "failed" ? "Registry rollback failed" : uo.restore_registry_version;
  if (uo[e]) return uo[e];
  const i = t.trim();
  return i ? `${i.charAt(0).toUpperCase()}${i.slice(1)}…` : "Applying changeset…";
}
function Tr(e) {
  const t = Lr(e);
  if (!t) return null;
  const { event: n, data: s } = t, i = typeof s.operation_id == "string" && s.operation_id.trim() ? s.operation_id.trim() : void 0, l = Ar(s), f = zr(n);
  if (n === "hub.install.step") {
    const k = typeof s.step == "string" ? s.step : "", O = typeof s.label == "string" ? s.label : "", A = s.status, _ = A === "ok" || A === "failed" ? A : "running", x = Mr(k, s), $ = co(s.index), g = co(s.total), T = !x && $ && g ? { index: Math.min($, g), total: g } : null, F = x ? null : T ? Er(T.index, T.total, _) : void 0;
    return {
      event: n,
      kind: f,
      operationId: i,
      components: l,
      step: k,
      status: _,
      label: Pr(k, O, _, x),
      stepCounter: T,
      percent: F
    };
  }
  const v = Or[n];
  if (!v) return null;
  const h = co(s.total_steps);
  return n === "hub.install.started" ? {
    event: n,
    kind: f,
    operationId: i,
    components: l,
    label: v,
    stepCounter: h ? { index: 1, total: h } : void 0,
    percent: h ? 6 : void 0
  } : n === "hub.install.finished" ? { event: n, kind: f, operationId: i, components: l, label: v, percent: 98 } : { event: n, kind: f, operationId: i, components: l, label: v };
}
class Ki {
  activeOperationId = null;
  retiredOperationIds = /* @__PURE__ */ new Set();
  expectedComponents = /* @__PURE__ */ new Set();
  active = !1;
  beginPhase(t) {
    this.activeOperationId && (this.retiredOperationIds.add(this.activeOperationId), this.activeOperationId = null), this.expectedComponents = new Set(t.map((n) => n.trim().toLowerCase()).filter(Boolean)), this.active = !0;
  }
  pause() {
    this.activeOperationId && (this.retiredOperationIds.add(this.activeOperationId), this.activeOperationId = null), this.expectedComponents.clear(), this.active = !1;
  }
  reset() {
    this.activeOperationId = null, this.retiredOperationIds.clear(), this.expectedComponents.clear(), this.active = !1;
  }
  accept(t) {
    if (!this.active) return null;
    const n = Tr(t);
    if (!n || n.kind === "uninstall") return null;
    if (n.kind === "migrations")
      return this.activeOperationId || n.operationId ? null : n;
    if (n.operationId) {
      if (this.retiredOperationIds.has(n.operationId) || this.activeOperationId && n.operationId !== this.activeOperationId) return null;
      if (!this.activeOperationId) {
        if (this.expectedComponents.size > 0 && n.components.length === 0 || !this.matchesExpectedComponents(n.components)) return null;
        this.activeOperationId = n.operationId;
      }
    } else if (!this.matchesExpectedComponents(n.components))
      return null;
    return n;
  }
  matchesExpectedComponents(t) {
    return this.expectedComponents.size === 0 || t.length === 0 ? !0 : t.some((n) => this.expectedComponents.has(n));
  }
}
function Rr(e, t) {
  return t <= 0 ? 100 : Math.max(0, Math.min(100, Math.round(e / t * 100)));
}
function qi(e, t) {
  return e < 12 ? "" : t === "scan" ? "Still checking module versions on Wippy Hub…" : t === "plan" ? "Still resolving dependencies and checking compatibility…" : e >= 45 ? "Large workspace updates can take a minute while services reload. Keep this page open." : "Still working — downloading packages, running migrations, and reloading services. Keep this page open.";
}
function ii(e) {
  const t = Pe(e, "");
  return /operation already in progress|another hub install is still running/i.test(t);
}
function Zn(e) {
  return e instanceof Te && e.code === "PLAN_OUTDATED";
}
const Dr = 6, Vn = "Another module update is already running on this workspace. Wait a moment and refresh before retrying.", Bn = "Workspace modules changed while planning this update. Click Update again to re-plan with the latest state.";
function Vr({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: v, refreshSelectedDetail: h }) {
  const k = R({}), O = R(!1), A = R(null), _ = R(""), x = R(""), $ = R(null), g = R(null), T = R("plan"), F = R(0), z = R(!1), V = R(null), D = H(() => z.value || !!V.value), d = R(null);
  let B = !1, p = null, w = null;
  const J = new Ki();
  function se(L, U, ee) {
    T.value = L, _.value = U, ee && "percent" in ee && (g.value = ee.percent ?? null), ee && "stepCounter" in ee && ($.value = ee.stepCounter ?? null), L === "install" && ee?.components ? J.beginPhase(ee.components) : L !== "install" && J.pause();
  }
  function ae(L, U) {
    le(), J.reset(), T.value = U?.mode ?? "plan", x.value = U?.title ?? "", _.value = L, $.value = null, g.value = U?.percent ?? null, F.value = 0;
    const ee = Date.now();
    if (p = setInterval(() => {
      F.value = Math.floor((Date.now() - ee) / 1e3);
    }, 250), U?.listenEvents !== !1)
      try {
        const ue = Si("keeper.hub", (Y) => {
          const ie = J.accept(Y);
          ie && (ie.label && (_.value = ie.label), ie.stepCounter !== void 0 && ($.value = ie.stepCounter), ie.percent !== void 0 && (g.value = ie.percent));
        });
        w = typeof ue == "function" ? ue : null;
      } catch {
        w = null;
      }
  }
  function le() {
    if (p && (clearInterval(p), p = null), w) {
      try {
        w();
      } catch {
      }
      w = null;
    }
    J.reset(), _.value = "", x.value = "", $.value = null, g.value = null, F.value = 0;
  }
  hs() && Jn(le);
  const Q = H(() => O.value && A.value ? `Scanning ${A.value.done} / ${A.value.total}…` : _.value), y = H(() => !O.value && !D.value ? "" : qi(F.value, T.value)), q = H(() => t.value.filter((L) => {
    const U = he(L);
    return s(L) && i(L) && U && ["available", "failed", "blocked", "skipped"].includes(U.status) && _e(U.latestVersion, _t(L));
  }));
  function K(L) {
    return (String(L || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function ce(L, U) {
    const ee = K(L), ue = K(U), Y = Math.max(ee.length, ue.length);
    for (let ie = 0; ie < Y; ie++) {
      const C = ee[ie] || 0, S = ue[ie] || 0;
      if (C !== S) return C > S ? 1 : -1;
    }
    return String(L || "").localeCompare(String(U || ""));
  }
  function Ce(L = []) {
    const U = L.find((ee) => ee.is_latest) || L[0];
    return String(U?.version || "");
  }
  function _e(L, U) {
    return !!(L && U && L !== U && ce(L, U) > 0);
  }
  function Le(L) {
    const U = String(L || "").trim().replace(/^[>=<~^]+v?/, "");
    return U ? `>=${U}` : ">=v0.0.0";
  }
  function he(L) {
    return L?.component && k.value[L.component] || null;
  }
  function be(L, U) {
    const ee = k.value[L];
    k.value = {
      ...k.value,
      [L]: {
        component: L,
        currentVersion: U.currentVersion ?? ee?.currentVersion ?? "",
        latestVersion: U.latestVersion ?? ee?.latestVersion ?? "",
        status: U.status ?? ee?.status ?? "current",
        message: U.message
      }
    };
  }
  function nt(L) {
    const U = he(L);
    return U ? U.status === "available" ? `${U.currentVersion || "?"} → ${U.latestVersion || "?"}` : U.status === "queued" ? "queued" : U.status === "skipped" ? "skipped" : U.status === "planning" ? "planning" : U.status === "updating" ? "updating" : U.status === "updated" ? "updated" : U.status === "blocked" ? "blocked" : U.status === "failed" ? "failed" : "" : "";
  }
  function Fe(L) {
    const U = he(L)?.status;
    return U === "planning" || U === "updating" ? "tabler:loader-2" : U === "updated" ? "tabler:check" : U === "queued" ? "tabler:clock" : U === "skipped" ? "tabler:player-skip-forward" : U === "blocked" ? "tabler:lock" : U === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function Ue(L) {
    const U = he(L)?.status;
    return U === "planning" || U === "updating";
  }
  async function $t() {
    if (!e || O.value || z.value || B) return;
    const L = t.value.filter((S) => s(S) && i(S));
    O.value = !0, n.value = null, d.value = null, A.value = { done: 0, total: L.length }, ae(
      L.length ? `Scanning 0 / ${L.length}…` : "Scanning updates…",
      { mode: "scan", title: "Checking for updates", percent: L.length ? 0 : null, listenEvents: !1 }
    );
    const U = {};
    let ee = 0, ue = 0, Y = 0, ie = 0;
    async function C() {
      for (; ie < L.length; ) {
        const S = L[ie++], M = _t(S);
        try {
          const X = await e.listVersions(S.component), te = Ce(X.items), pe = _e(te, M) ? "available" : "current";
          pe === "available" && ee++, U[S.component] = { component: S.component, currentVersion: M, latestVersion: te, status: pe };
        } catch (X) {
          ue++, U[S.component] = {
            component: S.component,
            currentVersion: M,
            latestVersion: "",
            status: "failed",
            message: Pe(X, "version scan failed")
          };
        }
        Y++, k.value = { ...U }, A.value = { done: Y, total: L.length }, _.value = `Scanning ${Y} / ${L.length}…`, g.value = Rr(Y, L.length);
      }
    }
    try {
      const S = Math.min(Dr, L.length);
      await Promise.all(Array.from({ length: S }, () => C())), l("ok", `Found ${ee} update${ee === 1 ? "" : "s"}${ue ? `, ${ue} failed` : ""}`);
    } finally {
      le(), A.value = null, O.value = !1;
    }
  }
  async function Re(L, U) {
    const ee = L.component;
    be(ee, { status: "planning", message: void 0 });
    const ue = await e.planInstall({ id: L.dependencyId, component: ee, version: U, migration_policy: "up" }), Y = Ut(ue);
    return Y ? (be(ee, { status: "blocked", message: Y }), null) : ue;
  }
  function ze(L, U, ee) {
    return L.graph?.find((Y) => Y.module === U)?.version || ee;
  }
  async function ft(L) {
    const U = k.value[tt]?.latestVersion;
    be(tt, { currentVersion: L.active, status: "planning" });
    try {
      const ee = await xr(e, L, U);
      be(tt, { status: "updated", currentVersion: ee, latestVersion: ee });
    } catch (ee) {
      throw be(tt, { status: "failed", message: Pe(ee, "Keeper update failed") }), ee;
    }
  }
  function mt(L) {
    if ((L instanceof Te ? L.details : void 0)?.installed !== !0) throw L;
    return Pe(L, "Restart the application to complete the update.");
  }
  function Ye(L, U) {
    U && (d.value = { kind: "warn", message: U }), l(U ? "error" : "ok", U ?? L);
  }
  async function vt(L) {
    if (!e || !L.component || O.value || z.value || B) return !1;
    B = !0, V.value = L.component, d.value = null;
    let U = !1, ee = !1, ue = "plan";
    ae(`Planning update for ${L.component}…`, {
      mode: "plan",
      title: `Updating ${L.component}`,
      percent: null
    });
    try {
      let Y = he(L);
      if (!Y) {
        se("scan", `Checking latest version for ${L.component}…`, { percent: null, stepCounter: null });
        const te = _t(L), pe = await e.listVersions(L.component), de = Ce(pe.items);
        Y = {
          component: L.component,
          currentVersion: te,
          latestVersion: de,
          status: _e(de, te) ? "available" : "current"
        }, be(L.component, Y);
      }
      if (!Y.latestVersion || !_e(Y.latestVersion, _t(L))) return !0;
      x.value = `Updating ${L.component} → ${Y.latestVersion}`;
      const ie = Le(Y.latestVersion), C = L.component === $o ? await xo(e) : null;
      ue = "plan", se("plan", `Planning update for ${L.component}…`, { percent: null, stepCounter: null });
      let S = await Re(L, ie);
      if (!S) return !1;
      if (C && (ue = "install", se("install", "Updating Keeper prerequisite…", {
        percent: null,
        stepCounter: null,
        components: [tt]
      }), await ft(C), U = !0, ue = "plan", se("plan", `Re-planning ${L.component}…`, { percent: null, stepCounter: null }), S = await Re(L, ie), !S)) {
        const te = he(L)?.message || "KickSide update paused";
        return be(L.component, { message: `Keeper was updated. ${te}` }), !1;
      }
      const M = ze(S, L.component, Y.latestVersion);
      x.value = `Updating ${L.component} → ${M}`, be(L.component, { status: "updating" }), ue = "install", se("install", "Applying changeset…", {
        percent: null,
        stepCounter: null,
        components: [L.component]
      });
      let X = null;
      try {
        await Gn(e, S);
      } catch (te) {
        X = mt(te);
      }
      return ee = !0, be(L.component, {
        status: "updated",
        currentVersion: M,
        latestVersion: M
      }), Ye(`Updated ${L.component} to ${M}`, X), !0;
    } catch (Y) {
      if (ii(Y))
        return be(L.component, { status: "available", message: void 0 }), d.value = { kind: "warn", code: "CONFLICT", message: Vn }, l("error", Vn), !1;
      if (Zn(Y))
        return be(L.component, { status: "available", message: void 0 }), d.value = { kind: "warn", code: "PLAN_OUTDATED", message: Bn }, l("error", Bn), !1;
      const ie = Pe(Y, ue === "plan" ? "update plan failed" : "update failed"), C = U ? `Keeper was updated. ${ie}` : ie;
      return be(L.component, { status: "failed", message: C }), d.value = {
        kind: "err",
        message: `Could not ${ue} ${L.component}. ${C}`,
        code: Y instanceof Te ? Y.code : void 0
      }, l("error", C), !1;
    } finally {
      try {
        J.pause(), (ee || U) && (se("plan", "Refreshing module status…", {
          percent: ee ? 98 : null,
          stepCounter: null
        }), f(), await lt());
      } finally {
        le(), V.value = null, B = !1;
      }
    }
  }
  async function lt() {
    try {
      await v(), await h();
    } catch (L) {
      l("error", `Module status could not be refreshed: ${Pe(L, "refresh failed")}`);
    }
  }
  async function rt(L, U) {
    for (const Y of L) be(Y.component, { status: "planning" });
    const ee = await e.planBatchInstall({
      dependencies: L.map((Y) => ({
        id: Y.dependencyId,
        component: Y.component,
        version: Le(he(Y).latestVersion)
      })),
      migration_policy: "up"
    }), ue = /* @__PURE__ */ new Map();
    for (const Y of ee.plans) {
      const ie = Ut(Y);
      ie && ue.set(Y.dependency?.component || "Unknown module", ie);
    }
    if (!ee.applicable || ue.size) {
      for (const ie of L) be(ie.component, {
        status: ue.has(ie.component) ? "blocked" : "skipped",
        message: ue.get(ie.component) || "Batch not applied because its plan is blocked"
      });
      const Y = ue.size ? [...ue].map(([ie, C]) => `${ie}: ${C}`).join(". ") : U ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return d.value = {
        message: U ? `Keeper was updated. ${Y}` : Y,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", d.value.message), null;
    }
    if (!ee.install_payload?.dependencies?.length)
      throw new Te("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return ee;
  }
  async function xt() {
    if (O.value || z.value || B || q.value.length === 0) return;
    z.value = !0, d.value = null;
    let L = [...q.value], U = !1, ee = !1, ue = "plan";
    ae(`Planning batch (${L.length} module${L.length === 1 ? "" : "s"})…`, {
      mode: "plan",
      title: `Updating ${L.length} module${L.length === 1 ? "" : "s"}`,
      percent: null
    });
    try {
      const Y = L.some((M) => M.component === $o) ? await xo(e) : null;
      let ie = await rt(L, !1);
      if (!ie || Y && (ue = "install", se("install", "Updating Keeper prerequisite…", {
        percent: null,
        stepCounter: null,
        components: [tt]
      }), await ft(Y), U = !0, L = L.filter((M) => M.component !== tt), ue = "plan", se("plan", `Planning batch (${L.length} module${L.length === 1 ? "" : "s"})…`, { percent: null, stepCounter: null }), ie = await rt(L, !0), !ie))
        return;
      const C = L.length + (U ? 1 : 0);
      for (const M of L) be(M.component, { status: "updating" });
      ue = "install", se("install", "Applying changeset…", {
        percent: null,
        stepCounter: null,
        components: L.map((M) => M.component)
      });
      let S = null;
      try {
        await Gn(e, ie);
      } catch (M) {
        S = mt(M);
      }
      ee = !0;
      for (const M of L) be(M.component, { status: "updated" });
      Ye(`Updated ${C} module${C === 1 ? "" : "s"}`, S);
    } catch (Y) {
      if (ii(Y)) {
        for (const S of L) be(S.component, { status: "available", message: void 0 });
        d.value = { kind: "warn", code: "CONFLICT", message: Vn }, l("error", Vn);
        return;
      }
      if (Zn(Y)) {
        for (const S of L) be(S.component, { status: "available", message: void 0 });
        d.value = { kind: "warn", code: "PLAN_OUTDATED", message: Bn }, l("error", Bn);
        return;
      }
      const ie = Pe(Y, "update failed"), C = U ? `Keeper was updated. ${ie}` : ie;
      for (const S of L) be(S.component, { status: "failed", message: C });
      d.value = {
        kind: "err",
        message: `Could not ${ue} updates. ${C}`,
        code: Y instanceof Te ? Y.code : void 0
      }, l("error", C);
    } finally {
      try {
        J.pause(), se("plan", "Refreshing module status…", {
          percent: ee ? 98 : null,
          stepCounter: null
        }), (U || ee) && f(), await lt();
      } finally {
        le(), z.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: O,
    scanProgress: A,
    updateStage: _,
    updateOperationTitle: x,
    updateStepCounter: $,
    updateProgressPercent: g,
    updateReassurance: y,
    updateElapsedSec: F,
    updateProgressLabel: Q,
    updateAllRunning: z,
    updatingComponent: V,
    updateBusy: D,
    updateAllError: d,
    availableUpdates: q,
    updateInfoForDep: he,
    updateStatusLabel: nt,
    updateStatusIcon: Fe,
    updateStatusBusy: Ue,
    scanInstalledUpdates: $t,
    updateInstalledDependency: vt,
    updateAllAvailable: xt
  };
}
function Br({ hub: e, loadCatalog: t }) {
  const n = R(!1), s = R(!1), i = R(!1), l = R(!1), f = R(null), v = R(""), h = R(!1), k = R(!1), O = R(null), A = H(() => f.value?.orgs || []), _ = H(() => f.value?.username || f.value?.user_id || ""), x = H(() => !!f.value?.authenticated), $ = H(() => !!(f.value?.authenticated && f.value?.expired)), g = H(() => x.value ? "Hub token" : "Set Hub token"), T = H(() => {
    const B = f.value?.expires_at;
    if (!B) return "";
    const p = new Date(B);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function F(B) {
    f.value = B?.authenticated ? B : null;
    const p = Bo(B);
    i.value = p, l.value = p;
  }
  async function z() {
    try {
      const { data: B } = await to.get("/api/v1/user/me");
      n.value = !!(B?.success && B?.security?.is_admin);
    } catch (B) {
      It("modules:auth", B), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function V() {
    try {
      const B = await e.authStatus();
      F(B);
    } catch (B) {
      It("modules:hub-auth", B);
    }
  }
  async function D() {
    const B = v.value.trim();
    if (!B) {
      O.value = "Paste a Hub token first.";
      return;
    }
    O.value = null, k.value = !0;
    try {
      const p = await e.authenticate(B);
      F(p), Bo(p) ? (v.value = "", h.value = !1, await t()) : O.value = "That token is invalid or expired.";
    } catch (p) {
      O.value = Pe(p, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function d() {
    O.value = null;
    try {
      await e.logout();
    } catch (B) {
      O.value = Pe(B, "failed to clear Hub token");
      return;
    }
    F(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: v,
    showTokenPanel: h,
    hubConnecting: k,
    hubError: O,
    hubOrgs: A,
    hubIdentity: _,
    hubTokenStored: x,
    hubTokenExpired: $,
    hubTokenActionLabel: g,
    hubExpiry: T,
    applyHubAuthStatus: F,
    loadAuth: z,
    loadHubAuth: V,
    saveHubToken: D,
    clearHubToken: d
  };
}
const Fr = ["kickside", "kickside-plugin"], si = "kickside", Ur = "https://portal.wippy.ai/account/tokens", Hr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", Nr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function jr() {
  const e = Eo(to), t = R(!0), n = R(null), s = Br({ hub: e, loadCatalog: et }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: v,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: O,
    hubConnecting: A,
    hubError: _,
    hubOrgs: x,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: T,
    hubTokenActionLabel: F,
    hubExpiry: z,
    loadAuth: V,
    loadHubAuth: D,
    saveHubToken: d,
    clearHubToken: B
  } = s, p = R([]), w = Cs(e, H(() => new Set(p.value.map((N) => N.component.toLowerCase()))), mr), J = w.running;
  Ge(J, (N, we) => {
    we && !N && Mt();
  });
  const se = R(""), ae = R("all"), le = R(!1), Q = R(null), y = R(!0), q = R([]), K = R(!1), ce = R(null), Ce = R(""), _e = R("downloads"), Le = kr({
    hub: e,
    installed: p,
    catalog: q,
    installedDepFor: pn,
    installedCanUpdate: Gt,
    installedUpdateDisabledReason: Pn,
    installedCanUninstall: en,
    installedIsPrivate: En
  }), {
    selected: he,
    selectedModule: be,
    detailReadme: nt,
    detailEntries: Fe,
    detailLoading: Ue,
    detailTab: $t,
    detailVersions: Re,
    envVars: ze,
    requirements: ft,
    detailGroups: mt,
    versionMeta: Ye,
    selectedInstalledDep: vt,
    selectedCanUpdate: lt,
    selectedUpdateDisabledReason: rt,
    selectedCanUninstall: xt,
    selectedIsPrivate: L,
    openDetail: U,
    closeDetail: ee,
    refreshSelectedDetail: ue
  } = Le, Y = Vr({
    hub: e,
    installed: p,
    installedError: Q,
    installedCanUpdate: Gt,
    installedIsRoot: zt,
    showToast: Tn,
    notifyModulesChanged: Io,
    refreshAll: Mt,
    refreshSelectedDetail: ue
  }), {
    updateScanLoading: ie,
    scanProgress: C,
    updateStage: S,
    updateOperationTitle: M,
    updateStepCounter: X,
    updateProgressPercent: te,
    updateReassurance: pe,
    updateElapsedSec: de,
    updateProgressLabel: Ze,
    updateAllRunning: ut,
    updatingComponent: Xe,
    updateBusy: Je,
    updateAllError: ht,
    availableUpdates: De,
    updateInfoForDep: ye,
    updateStatusLabel: ot,
    updateStatusIcon: Ae,
    updateStatusBusy: $e,
    scanInstalledUpdates: He,
    updateInstalledDependency: dt,
    updateAllAvailable: Jt
  } = Y, it = H(() => J.value || Je.value || ie.value), Nt = Sr({
    hub: e,
    selected: he,
    selectedInstalledDep: vt,
    installedIsRoot: zt,
    installedUninstallDisabledReason: Qt,
    installedCanUninstall: en,
    mutationsLocked: it,
    refreshAll: Mt,
    refreshSelectedDetail: ue,
    showToast: Tn,
    notifyModulesChanged: Io
  }), {
    uninstallDialogOpen: un,
    uninstallDep: dn,
    uninstallPolicy: jt,
    uninstallRunning: bt,
    uninstallPreviewLoading: cn,
    uninstallPreview: Ne,
    uninstallExecution: st,
    uninstallCode: Ot,
    uninstallError: gt,
    uninstallRequiredBy: Lt,
    uninstallPhase: ct,
    uninstallElapsedSec: yt,
    selectedUninstallBlockedReason: Rt,
    uninstallBlockedReason: At,
    uninstallActionBlockedReason: pt,
    openUninstallDialog: je,
    previewUninstall: j,
    runUninstall: P
  } = Nt, Ee = H(() => {
    const N = /* @__PURE__ */ new Set();
    for (const we of p.value)
      if (we.installed !== !1)
        for (const tn of Fo(we)) N.add(tn);
    return N;
  }), Kt = H(() => Ss(q.value, Ce.value)), Ke = H(() => Kt.value.filter((N) => !lo(N) && !_s(N))), qt = H(() => Ce.value.trim() || Ke.value.length < 7 ? [] : [...Ke.value].sort((N, we) => (we.total_downloads || 0) - (N.total_downloads || 0)).slice(0, 6)), Dt = H(() => new Set(qt.value.map(Wn))), oo = H(() => Is(Ke.value.filter((N) => !Dt.value.has(Wn(N))), _e.value)), Wt = H(() => p.value.filter((N) => N.installed !== !1).length), io = H(() => {
    const N = se.value.trim().toLowerCase(), we = ae.value, tn = p.value.filter((qe) => qe.installed === !1 || we === "root" && !zt(qe) || we === "transitive" && zt(qe) || we === "local" && qe.source !== "local" ? !1 : N ? [
      qe.component,
      qe.id,
      qe.name,
      qe.namespace,
      qe.version,
      qe.source,
      Mn(qe),
      Et(qe),
      ti(qe),
      _t(qe)
    ].filter(Boolean).join(" ").toLowerCase().includes(N) : !0);
    return $s(tn, wt);
  }), zn = H(() => l.value && !i.value), Vt = R(null), kt = H(() => Vt.value !== null);
  function wt(N) {
    return q.value.find((we) => qn(we, N));
  }
  function so(N) {
    return Qn({ full_name: N.component });
  }
  function ao(N) {
    const we = wt(N.component);
    return we ? kn(we) : "tabler:package";
  }
  function En(N) {
    return Kn(wt(N.component)) || Kn(N);
  }
  function zt(N) {
    return xs(N || {});
  }
  function Mn(N) {
    return Os(N);
  }
  function Et(N) {
    return Ls(N);
  }
  function Qe(N) {
    return wt(N.component)?.description || zs(N);
  }
  function Qt(N) {
    if (zt(N)) return "";
    const we = Et(N);
    return we ? `Installed as a dependency; ${we}` : "Installed as a dependency of another module";
  }
  function Gt(N) {
    return !!(N?.component && N.source !== "local");
  }
  function Pn(N) {
    return N.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function en(N) {
    return !!(N && zt(N));
  }
  function lo(N) {
    return Fo(N).some((we) => Ee.value.has(we));
  }
  function pn(N) {
    return p.value.find((we) => qn(we, N));
  }
  function Tn(N, we) {
    const tn = Ii?.toast;
    typeof tn == "function" ? tn({ severity: N === "ok" ? "success" : "error", summary: we }) : (n.value = { kind: N, message: we }, setTimeout(() => {
      n.value?.message === we && (n.value = null);
    }, 5e3));
  }
  function W() {
    !he.value || it.value || Wi({
      full_name: he.value.component,
      latest_version: he.value.version,
      description: he.value.description
    });
  }
  function Ie() {
    if (it.value) return;
    const N = he.value && pn(he.value.component);
    N && Gt(N) && To(N);
  }
  function xe() {
    if (it.value) return;
    const N = he.value && pn(he.value.component);
    N && en(N) && je(N);
  }
  async function Se() {
    le.value = !0, Q.value = null;
    try {
      p.value = yr(await e.listDependencies());
    } catch (N) {
      p.value = [], It("modules:listDependencies", N), Q.value = Pe(N, "dependency graph unavailable");
    }
    le.value = !1;
  }
  async function et() {
    K.value = !0, ce.value = null;
    try {
      q.value = (await e.fetchAllByKeyword(Fr, 100, !0)).filter(As);
    } catch (N) {
      N instanceof Te && (N.code === "UNAUTHORIZED" || N.code === "FORBIDDEN") ? v.value = !1 : N instanceof Te && N.status === 503 ? ce.value = Hr : (It("modules:catalog", N), ce.value = Pe(N, `failed to load ${si} catalog`));
    } finally {
      K.value = !1;
    }
  }
  async function Ve() {
    K.value = !0, await D(), await et();
  }
  async function Mt() {
    await Promise.all([Se(), et()]);
  }
  function Wi(N) {
    if (it.value) return;
    const we = zo(N);
    Vt.value = {
      mode: "install",
      component: we,
      version: N.latest_version ? String(N.latest_version) : "",
      currentId: null,
      catalogItem: wt(we) || N,
      installedDep: null
    };
  }
  function To(N) {
    !Gt(N) || it.value || (Vt.value = {
      mode: "update",
      component: N.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: N.dependencyId || null,
      catalogItem: wt(N.component) || null,
      installedDep: N
    });
  }
  function Ro() {
    Vt.value = null;
  }
  async function Gi() {
    await Mt(), await ue(), Ro();
  }
  return An(() => {
    _i("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), fs(async () => {
    let N;
    try {
      if (await V(), !i.value) return;
      N = Ve(), await Promise.all([Se(), w.refresh()]);
    } finally {
      t.value = !1;
    }
    await N;
  }), {
    LABEL: si,
    HUB_PORTAL: Ur,
    UNINSTALL_MIGRATION_OPTIONS: Nr,
    initialLoading: t,
    accessDenied: zn,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: O,
    hubConnecting: A,
    hubError: _,
    hubOrgs: x,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: T,
    hubTokenActionLabel: F,
    hubExpiry: z,
    selected: he,
    selectedModule: be,
    detailReadme: nt,
    detailEntries: Fe,
    detailLoading: Ue,
    detailTab: $t,
    detailVersions: Re,
    envVars: ze,
    requirements: ft,
    detailGroups: mt,
    versionMeta: Ye,
    selectedInstalledDep: vt,
    selectedCanUpdate: lt,
    selectedUpdateDisabledReason: rt,
    selectedCanUninstall: xt,
    selectedIsPrivate: L,
    selectedUninstallBlockedReason: Rt,
    entryName: hr,
    entryDesc: br,
    entryIcon: gr,
    installed: p,
    installedFilter: se,
    installedKindFilter: ae,
    installedTotal: Wt,
    updateScanLoading: ie,
    scanProgress: C,
    updateStage: S,
    updateOperationTitle: M,
    updateStepCounter: X,
    updateProgressPercent: te,
    updateReassurance: pe,
    updateElapsedSec: de,
    updateProgressLabel: Ze,
    updateAllRunning: ut,
    updatingComponent: Xe,
    updateBusy: Je,
    updateAllError: ht,
    availableUpdates: De,
    installedLoading: le,
    installedError: Q,
    installedOpen: y,
    catalog: q,
    catalogLoading: K,
    catalogError: ce,
    browseFilter: Ce,
    sortBy: _e,
    availableItems: Ke,
    featured: qt,
    sortedItems: oo,
    visibleInstalled: io,
    catalogItemFor: wt,
    installedAccent: so,
    installedIcon: ao,
    installedIsPrivate: En,
    installedIsRoot: zt,
    installedRole: Mn,
    installedSummary: Qe,
    installedUsedBy: Et,
    installedCanUpdate: Gt,
    installedUpdateDisabledReason: Pn,
    installedCanUninstall: en,
    installedMigrationSummary: ti,
    updateInfoForDep: ye,
    updateStatusLabel: ot,
    updateStatusIcon: Ae,
    updateStatusBusy: $e,
    scanInstalledUpdates: He,
    updateInstalledDependency: dt,
    updateAllAvailable: Jt,
    installDialogOpen: kt,
    installTarget: Vt,
    closeInstallDialog: Ro,
    onInstallChanged: Gi,
    uninstallDialogOpen: un,
    uninstallDep: dn,
    uninstallPolicy: jt,
    uninstallRunning: bt,
    uninstallPreviewLoading: cn,
    uninstallPreview: Ne,
    uninstallExecution: st,
    uninstallCode: Ot,
    uninstallError: gt,
    uninstallRequiredBy: Lt,
    uninstallBlockedReason: At,
    uninstallActionBlockedReason: pt,
    uninstallPhase: ct,
    uninstallElapsedSec: yt,
    previewUninstall: j,
    executionStepLabel: wi,
    openDetail: U,
    closeDetail: ee,
    detailInstall: W,
    detailUpdate: Ie,
    detailUninstall: xe,
    refreshAll: Mt,
    saveHubToken: d,
    clearHubToken: B,
    openUpdateDialog: To,
    openUninstallDialog: je,
    installedUninstallDisabledReason: Qt,
    runUninstall: P,
    installRun: w,
    installsLocked: J
  };
}
const Kr = ["aria-label", "aria-busy"], qr = /* @__PURE__ */ at({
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
    const n = e, s = t, i = R(null);
    async function l() {
      await Ft();
      const v = i.value;
      v && (n.visible && !v.open ? v.showModal() : !n.visible && v.open && v.close());
    }
    function f(v) {
      v.preventDefault(), n.busy || s("close");
    }
    return Ge(() => n.visible, l), An(l), Xn(() => {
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
      onCancel: f,
      onClose: h[1] || (h[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      u("header", {
        class: oe(e.headerClass)
      }, [
        me(v.$slots, "header"),
        b(o(fe), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (k) => s("close"))
        }, {
          icon: ne(({ class: k }) => [
            b(o(I), {
              icon: "tabler:x",
              "aria-hidden": "true",
              class: oe(k)
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: oe(e.contentClass)
      }, [
        me(v.$slots, "default")
      ], 2),
      v.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        me(v.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, Kr));
  }
}), Wr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Gr = { class: "p-select-label" }, Yr = {
  key: 0,
  class: "kx-ps-val"
}, Zr = { class: "kx-ps-val-label" }, Xr = {
  key: 1,
  class: "kx-ps-ph"
}, Jr = { class: "p-select-dropdown" }, Qr = { class: "p-select-overlay kx-ps-panel" }, eu = {
  key: 0,
  class: "p-select-header"
}, tu = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], nu = ["id", "aria-label"], ou = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, iu = ["id", "aria-selected", "onClick", "onMousemove"], su = { class: "kx-ps-opt-body" }, au = { class: "kx-ps-opt-title" }, lu = {
  key: 0,
  class: "kx-ps-opt-sub"
}, ru = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, uu = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, du = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, cu = ["disabled"], pu = 8, ai = /* @__PURE__ */ at({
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
    const n = e, s = t, i = R(null), l = R(null), f = R(!1), v = R(""), h = R(0), k = bs(), O = H(() => n.remote || n.items.length > pu), A = H(() => n.items.some((z) => z.group)), _ = H(() => {
      const z = v.value.trim().toLowerCase(), V = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && z && ![d.title, d.subtitle, d.id, d.group].some((w) => w?.toLowerCase().includes(z))) continue;
        const B = d.group || "Other", p = V.get(B);
        p ? p.push(d) : V.set(B, [d]);
      }
      let D = 0;
      return [...V.entries()].sort((d, B) => d[0].localeCompare(B[0])).map(([d, B]) => ({ group: d, items: B.map((p) => ({ item: p, index: D++ })) }));
    }), x = H(() => _.value.flatMap((z) => z.items)), $ = H(() => n.items.find((z) => z.id === n.modelValue)), g = H(() => x.value[h.value] ? `${k}-${h.value}` : void 0);
    Ge(v, () => {
      h.value = 0;
    }), Ge([f, v], ([z, V]) => {
      z && n.remote && s("search", V);
    }), Ge(() => n.disabled, (z) => {
      z && (f.value = !1);
    }), Ge(f, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      v.value = "", h.value = Math.max(0, x.value.findIndex(({ item: V }) => V.id === n.modelValue)), await Ft(), l.value?.focus();
    });
    function T(z) {
      n.disabled || n.loading || (s("update:modelValue", z.id), f.value = !1);
    }
    async function F(z) {
      if (z.key === "Escape" && f.value) {
        z.preventDefault(), z.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(z.key)) return;
      if (z.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (z.key === "Enter") {
        const d = x.value[h.value];
        d && T(d.item);
        return;
      }
      const V = x.value.length - 1;
      h.value = z.key === "Home" ? 0 : z.key === "End" ? V : Math.max(0, Math.min(V, h.value + (z.key === "ArrowDown" ? 1 : -1))), await Ft(), i.value?.getRootNode()?.querySelector(`[id="${g.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, V) => (a(), r(Z, null, [
      u("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": o(k),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: V[0] || (V[0] = (D) => f.value = !f.value),
        onKeydown: F
      }, [
        u("span", Gr, [
          $.value ? (a(), r("span", Yr, [
            $.value.icon ? (a(), re(o(I), {
              key: 0,
              icon: $.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", Zr, c($.value.title), 1)
          ])) : (a(), r("span", Xr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", Jr, [
          b(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Wr),
      b(Fi, {
        open: f.value,
        "onUpdate:open": V[3] || (V[3] = (D) => f.value = D),
        anchor: i.value
      }, {
        default: ne(() => [
          u("div", Qr, [
            O.value ? (a(), r("div", eu, [
              ge(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": V[1] || (V[1] = (D) => v.value = D),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": g.value,
                onKeydown: F
              }, null, 40, tu), [
                [ki, v.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Z, null, ve(_.value, (D) => (a(), r(Z, {
                key: D.group
              }, [
                A.value ? (a(), r("li", ou, c(D.group), 1)) : m("", !0),
                (a(!0), r(Z, null, ve(D.items, ({ item: d, index: B }) => (a(), r("li", {
                  id: `${o(k)}-${B}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": B === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => T(d),
                  onMousemove: (p) => h.value = B
                }, [
                  d.icon ? (a(), re(o(I), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", su, [
                    u("span", au, c(d.title), 1),
                    d.subtitle ? (a(), r("span", lu, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, iu))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", ru, "Loading…")) : !x.value.length && !e.error ? (a(), r("li", uu, "No matches")) : m("", !0)
            ], 8, nu),
            e.error ? (a(), r("div", du, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: V[2] || (V[2] = (D) => s("more"))
            }, "Load more", 8, cu)) : m("", !0)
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
function Oo(e, t) {
  const n = fu(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, v = 6e4, h = 60 * v, k = 24 * h, O = 30 * k, A = 365 * k, _ = s - n;
  if (f && _ < 0) {
    const g = -_;
    return g < v ? "in <1m" : g < h ? `in ${Math.floor(g / v)}m` : g < k ? `in ${Math.floor(g / h)}h` : `in ${Math.floor(g / k)}d`;
  }
  const x = Math.max(0, _);
  if (x < v) return "just now";
  const $ = i ? " ago" : "";
  return x < h ? `${Math.floor(x / v)}m${$}` : x < k ? `${Math.floor(x / h)}h${$}` : l === "year" ? x < O ? `${Math.floor(x / k)}d${$}` : x < A ? `${Math.floor(x / O)}mo${$}` : `${Math.floor(x / A)}y${$}` : `${Math.floor(x / k)}d${$}`;
}
function Nn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function mu(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function li(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const po = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function vu(e) {
  return e.severity === "warning";
}
function hu(e) {
  return e.severity === "info";
}
const bu = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function ri(e) {
  return bu.includes(e) ? e : "clean";
}
function gu(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function yu(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const k = String(h.module || ""), O = h.version ? String(h.version) : void 0, A = h.outcome_code === "TIMEOUT";
    A && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const _ = (A ? [] : h.findings || []).map((x, $) => ({
      id: `${k}#${$}`,
      module: k,
      version: O,
      severity: gu(x.severity),
      title: String(x.title || "Issue"),
      detail: x.detail ? String(x.detail) : void 0,
      location: x.location ? String(x.location) : void 0
    }));
    for (const x of _) s.push(x);
    n.push({
      module: k,
      version: O,
      status: li(ri(h.status), _),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: _
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, v = t.overall_status ? li(ri(t.overall_status), s) : mu(s);
  return {
    status: i && v !== "critical" ? "timed_out" : v,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: s,
    scanned: f,
    total: l
  };
}
const ku = "existing_short";
function wu({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const v = R([]), h = R({}), k = R({}), O = H(() => {
    const C = /* @__PURE__ */ new Map();
    for (const S of v.value) {
      const M = String(S.module || "");
      C.has(M) || C.set(M, []), C.get(M).push(S);
    }
    return Array.from(C.entries()).map(([S, M]) => ({ module: S, items: M, direct: !M.every((X) => Rn(X, e.component)) })).sort((S, M) => S.direct === M.direct ? S.module.localeCompare(M.module) : S.direct ? -1 : 1);
  }), A = H(() => v.value.filter((C) => !Rn(C, e.component))), _ = H(() => v.value.filter((C) => !Le(C))), x = H(() => v.value.length - A.value.length), $ = H(() => v.value.filter((C) => C.missing === !0).map(ke).filter(Boolean)), g = H(() => v.value.filter((C) => !w(C.value)).length), T = H(() => Re().length), F = R(!1), z = R(null);
  let V = null;
  const D = R(0), d = R({}), B = H(() => Object.keys(d.value).length);
  let p = 0;
  function w(C) {
    return C == null || typeof C == "string" && !C.trim();
  }
  function J(C) {
    return C == null ? "" : typeof C == "object" ? JSON.stringify(C) : String(C);
  }
  function se(C) {
    if (C.expected_type) return C.expected_type;
    const S = [C.value, C.default, ...(C.suggestions || []).map((M) => M.value)];
    for (const M of S) {
      if (typeof M == "boolean" || typeof M == "number") return typeof M;
      if (Array.isArray(M)) return "array";
      if (M && typeof M == "object") return "object";
    }
    return "string";
  }
  function ae(C, S) {
    if (typeof S != "string") return S;
    const M = S.trim(), X = se(C);
    if (X === "boolean") return /^(true|false)$/.test(M) ? M === "true" : S;
    if (X === "number" || X === "integer") return M && Number.isFinite(Number(M)) ? Number(M) : S;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(M);
      } catch {
        return S;
      }
    return S;
  }
  function le(C, S) {
    const M = se(C);
    return M === "array" ? Array.isArray(S) : M === "object" ? S !== null && typeof S == "object" && !Array.isArray(S) : M === "integer" ? typeof S == "number" && Number.isInteger(S) : typeof S === M && (M !== "number" || Number.isFinite(S));
  }
  function Q(C) {
    const S = k.value[ke(C)];
    return S !== void 0 && !w(S) && !le(C, ae(C, S));
  }
  function y(C, S) {
    const M = ke(C);
    if (!M || Le(C)) return;
    const X = J(S ?? ""), te = ae(C, S ?? ""), pe = w(te) || !le(C, te) ? void 0 : { value: typeof te == "string" ? te.trim() : te, transitive: Rn(C, e.component) };
    if (k.value[M] === X && JSON.stringify(h.value[M]) === JSON.stringify(pe)) return;
    k.value = { ...k.value, [M]: X };
    const de = { ...h.value };
    pe ? de[M] = pe : delete de[M], h.value = de, i();
  }
  function q(C) {
    return Q(C);
  }
  function K(C) {
    const S = se(C);
    return S === "boolean" ? "expects true or false" : `expects ${S === "integer" || S === "object" || S === "array" ? "an" : "a"} ${S}`;
  }
  const ce = H(() => v.value.filter(Q).map(ke).filter(Boolean));
  function Ce(C) {
    const S = k.value[ke(C)];
    return S !== void 0 ? S : J(C.value);
  }
  function _e(C) {
    return C.missing === !0;
  }
  function Le(C) {
    return Rn(C, e.component) && C.missing !== !0 && C.value_source !== "provided" && C.value_source !== "provided_bare" && !(ke(C) in h.value) && !(ke(C) in k.value);
  }
  function he() {
    const C = [], S = [];
    for (const [M, X] of Object.entries(h.value))
      (X.transitive ? S : C).push({ name: M, value: X.value });
    return { parameters: C, requirement_bindings: S };
  }
  function be(C) {
    const S = /* @__PURE__ */ new Set(), M = [];
    for (const X of C.suggestions || []) {
      const te = J(X.value).trim();
      if (!te || S.has(te)) continue;
      S.add(te);
      const pe = String(X.label || te).trim(), de = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      M.push({ label: pe && pe !== te ? `${pe} (${te})` : te, value: te, title: de });
    }
    return M;
  }
  function nt(C) {
    for (const S of t.value?.recommended_parameters || [])
      if (S.name === C && J(S.value).trim() !== "") return J(S.value);
    return "";
  }
  function Fe(C) {
    const S = new Set((C.suggestions || []).filter((M) => M.source === ku).map((M) => J(M.value).trim()).filter(Boolean));
    return S.size === 1 ? [...S][0] : "";
  }
  function Ue(C) {
    const S = ke(C);
    if (!S || Le(C) || !w(Ce(C))) return "";
    const M = Fe(C);
    if (M) return M;
    const X = nt(S).trim();
    if (X) return X;
    const te = J(C.default).trim();
    if (te) return te;
    const pe = be(C).map((Ze) => Ze.value).filter(Boolean);
    if (pe.length === 1) return pe[0];
    const de = $t(C);
    return de.length && de[0].score > 0 && (de.length === 1 || de[0].score > de[1].score) ? de[0].value : "";
  }
  function $t(C) {
    return String(C.expected_kind || "").trim() !== "security.scope" ? [] : (C.suggestions || []).map((S) => {
      const M = J(S.value).trim(), X = String(S.label || "").toLowerCase(), te = String(S.description || "").toLowerCase();
      let pe = 0;
      return M || (pe -= 1e3), (X.includes("system") || te.includes("system") || te.includes("internal")) && (pe -= 50), (X.includes("admin") || te.includes("full access") || te.includes("assign sparingly")) && (pe -= 50), (te.includes("signed-in") || te.includes("authenticated")) && (pe += 30), (X === "user" || X === "member") && (pe += 20), { value: M, score: pe };
    }).filter((S) => S.value).sort((S, M) => M.score - S.score || S.value.localeCompare(M.value));
  }
  function Re() {
    const C = [];
    for (const S of _.value) {
      if (!_e(S)) continue;
      const M = ke(S), X = Ue(S);
      M && X && C.push({ name: M, value: X });
    }
    return C;
  }
  function ze(C) {
    return Ue(C) !== "";
  }
  function ft(C) {
    const S = ke(C), M = Ue(C);
    if (!S || !M) {
      s.value = "requirements", D.value++;
      return;
    }
    y(C, M);
  }
  function mt() {
    const C = Re();
    if (!C.length) {
      s.value = "requirements", D.value++;
      return;
    }
    for (const S of C) {
      const M = v.value.find((X) => ke(X) === S.name);
      M && y(M, String(S.value));
    }
  }
  function Ye() {
    return _.value.filter((C) => w(Ce(C)) && (C.missing || C.value_source === "conflict" || C.expected_type || be(C).length)).map((C) => ({ name: C.full_id || ke(C) }));
  }
  const vt = H(() => Ye().length);
  function lt(C, S) {
    return w(S) || !le(C, S) ? !1 : !C.expected_kind || !!C.suggestions?.some((M) => M.value === S);
  }
  function rt(C) {
    const S = { ...d.value };
    for (const M of C) {
      const X = S[M];
      X?.value !== void 0 && (delete S[M], y(X, X.value));
    }
    return S;
  }
  async function xt(C) {
    if (!f.value || F.value) return;
    const S = rt(C), M = p;
    if (await l(), M !== p || !f.value) return;
    const X = {};
    for (const te of _.value) {
      const pe = ke(te), de = S[pe];
      de && w(Ce(te)) && te.expected_type === de.expected_type && te.expected_kind === de.expected_kind && lt(te, de.value) && (X[pe] = de);
    }
    d.value = X;
  }
  function L(C) {
    const S = { ...d.value };
    for (const M of C) delete S[M];
    d.value = S;
  }
  function U(C) {
    !f.value || F.value || rt(C);
  }
  async function ee(C) {
    const S = Ye();
    if (!f.value || !S.length || F.value) return;
    Y();
    const M = p, X = new AbortController();
    V = X, F.value = !0, z.value = null, d.value = {}, await new Promise((te) => {
      let pe = !1, de = !1;
      const Ze = (ht) => {
        if (pe) return;
        if (pe = !0, clearTimeout(ut), X.signal.aborted || M !== p || V !== X) {
          te();
          return;
        }
        V = null;
        const De = ht && typeof ht == "object" ? ht : {};
        if (De.success === !0) {
          const ye = new Set(S.map(($e) => $e.name)), ot = {}, Ae = new Map((De.requirements || []).map(($e) => [$e.full_id, $e]));
          v.value = v.value.map(($e) => ({
            ...$e,
            resolution_error: Ae.get($e.full_id)?.resolution_error
          }));
          for (const $e of De.parameters || []) {
            const He = v.value.find((dt) => (dt.full_id || ke(dt)) === $e.name || ke(dt) === $e.name);
            if (!He || !ye.has(He.full_id || ke(He)) || !lt(He, $e.value) || typeof $e.reason != "string" || !$e.reason.trim()) {
              z.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            ot[ke(He)] = { ...He, value: $e.value, choice_reason: $e.reason };
          }
          d.value = ot, Object.keys(ot).length ? z.value = { tone: "success", message: "Review AI suggestions before applying." } : z.value || (z.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          z.value = {
            tone: "warning",
            code: De.code,
            kind: De.kind,
            details: De.details,
            message: De.error || "AI could not resolve these settings. Choose a value manually."
          };
        F.value = !1, te();
      }, ut = setTimeout(() => {
        Ze({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        pe || (pe = !0, clearTimeout(ut), te());
      }, { once: !0 });
      const Xe = n.value, Je = {
        component: Xe?.component || e.component,
        ...Xe?.version ? { version: Xe.version } : {},
        ...Xe?.id ? { current_id: Xe.id } : {},
        parameters: Xe?.parameters || [],
        requirement_bindings: Xe?.requirement_bindings || [],
        requirements: S,
        signal: X.signal,
        accept: () => {
          pe || (de = !0);
        },
        respond: Ze
      };
      C?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: Je, bubbles: !0, composed: !0 })), de || Ze({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function ue(C) {
    t.value = C, v.value = (C.requirements || []).filter((M) => M.name !== "required_setup" && M.short_name !== "required_setup");
    const S = new Set(v.value.map(ke));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([M]) => S.has(M))), k.value = Object.fromEntries(Object.entries(k.value).filter(([M]) => {
      const X = v.value.find((te) => ke(te) === M);
      return X !== void 0 && Q(X);
    }));
  }
  function Y() {
    V?.abort(), V = null, F.value = !1, p++, d.value = {}, z.value = null;
  }
  function ie() {
    Y(), v.value = [], h.value = {}, k.value = {}, F.value = !1, z.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: B,
    acceptSuggestions: xt,
    rejectSuggestions: L,
    editSuggestions: U,
    displayValue: J,
    requirements: v,
    requirementGroups: O,
    rootRequirements: A,
    editableRequirements: _,
    transitiveRequirementCount: x,
    missingRequirements: $,
    boundRequirementCount: g,
    autoFitCount: T,
    aiResolving: F,
    aiResolutionNotice: z,
    typeInvalidRequirements: ce,
    highlightTick: D,
    aiResolvableCount: vt,
    setParameter: y,
    requirementTypeInvalid: q,
    requirementTypeHint: K,
    requirementValue: Ce,
    requirementMissing: _e,
    requirementReadOnly: Le,
    requirementOptions: be,
    intent: he,
    applyPlan: ue,
    recommendedValueFor: nt,
    autoFitValue: Ue,
    canAutoFitRequirement: ze,
    autoFitRequirement: ft,
    autoFitRequirements: mt,
    resolveRequirementsWithAI: ee,
    abortAI: Y,
    resetRequirements: ie
  };
}
function Fn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Cu({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = R(Nn()), l = R(/* @__PURE__ */ new Set()), f = R(!1);
  let v = 0, h = null;
  const k = H(() => i.value.findings.filter(vu)), O = H(() => i.value.findings.filter(hu)), A = H(() => k.value.filter((z) => !l.value.has(z.id)));
  function _(z) {
    const V = new Set(l.value);
    V.add(z.id), l.value = V;
  }
  function x() {
    const z = new Set(l.value);
    for (const V of k.value) z.add(V.id);
    l.value = z;
  }
  function $(z) {
    const V = z ? Fn(z) : null;
    V !== h && (v++, h = V, i.value = { ...Nn(), total: z?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function g() {
    const z = n.value?.install_payload;
    if (!t || !e.component || !s.value || !z) return;
    const V = n.value?.graph || [], D = Fn(V), d = ++v;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: V.length };
    try {
      const B = await t.scan({ component: z.component, version: z.version });
      if (d !== v) return;
      const p = yu(B);
      if (Fn(p.modules) !== D)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (B) {
      if (d === v) {
        let p = "error", w = Pe(B, "The reviewer did not return a result.");
        B instanceof Te && (B.code === "TIMEOUT" || B.status === 504 ? (p = "timed_out", B.code !== "TIMEOUT" && (w = "The reviewer did not respond before the deadline.")) : (B.code === "UNAVAILABLE" || B.code === "UNKNOWN" || B.code === "NETWORK" || B.status === 404 || B.status === 503) && (p = "unavailable")), i.value = { ...Nn(), status: p, total: V.length, error: w };
      }
    }
  }
  function T() {
    if (!s.value || !n.value) return;
    const z = n.value.graph || [];
    v++, h = Fn(z), i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: z.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function F() {
    v++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: k, notes: O, unacknowledgedSoft: A, acknowledge: _, acknowledgeAllSoft: x, resetScanForPlan: $, runScanNow: g, skipScan: T, cancelScan: F };
}
const fo = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Su(e, t) {
  const n = Eo(to), s = R("overview"), i = R(""), l = R("pin"), f = R([]), v = R(!1), h = H(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), k = H(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function O() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const A = H(() => e.installedDep ? _t(e.installedDep) : ""), _ = R(""), x = R(!1), $ = R(null), g = R(null), T = R(!1), F = R(!1), z = R(null), V = R(null), D = R(null), d = H(() => ($.value?.graph || []).filter((W) => W.direct || W.module === e.component)), B = H(() => ($.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = H(() => Es($.value?.graph || [])), w = H(() => {
    const W = [], Ie = (xe, Se) => {
      for (const et of xe)
        W.push({ ...et, level: Se }), Ie(et.children, Se + 1);
    };
    return Ie(p.value, 0), W;
  }), J = H(() => $.value?.module_count || $.value?.graph?.length || 0), se = H(() => ($.value?.graph || []).reduce((W, Ie) => W + (Ie.size_bytes || 0), 0));
  function ae(W) {
    return Ts(W, { currentVersion: A.value, targetModule: e.component });
  }
  const le = wu({ props: e, plan: $, plannedRequest: g, activeSection: s, invalidatePlan: Qt, refreshPlan: Et, planCurrent: F }), {
    pendingSuggestions: Q,
    pendingCount: y,
    acceptSuggestions: q,
    rejectSuggestions: K,
    editSuggestions: ce,
    displayValue: Ce,
    requirements: _e,
    requirementGroups: Le,
    rootRequirements: he,
    transitiveRequirementCount: be,
    editableRequirements: nt,
    missingRequirements: Fe,
    boundRequirementCount: Ue,
    autoFitCount: $t,
    aiResolvableCount: Re,
    aiResolving: ze,
    aiResolutionNotice: ft,
    resolveRequirementsWithAI: mt,
    highlightTick: Ye,
    setParameter: vt,
    requirementValue: lt,
    requirementMissing: rt,
    requirementReadOnly: xt,
    requirementOptions: L,
    typeInvalidRequirements: U,
    requirementTypeInvalid: ee,
    requirementTypeHint: ue,
    canAutoFitRequirement: Y,
    autoFitRequirement: ie,
    autoFitRequirements: C,
    intent: S,
    applyPlan: M,
    resetRequirements: X,
    abortAI: te
  } = le, pe = R("up"), de = R([]), Ze = H(() => de.value.length > 0), ut = H({
    get: () => Ze.value ? "up" : pe.value,
    set: (W) => {
      pe.value = W;
    }
  }), Xe = H(() => Ze.value ? [fo[0]] : fo), Je = H(() => $.value?.migrations || []), ht = H(() => $.value?.dependency?.id || $.value?.install_payload?.id || ""), De = Cu({ props: e, hub: n, plan: $, planCurrent: F }), {
    scan: ye,
    acknowledged: ot,
    criticalConfirmed: Ae,
    softFindings: $e,
    notes: He,
    unacknowledgedSoft: dt,
    acknowledge: Jt,
    acknowledgeAllSoft: it,
    resetScanForPlan: Nt,
    runScanNow: un,
    skipScan: dn,
    cancelScan: jt
  } = De, bt = H(() => ye.value.findings.length - He.value.length), cn = H(() => {
    const W = T.value || ze.value ? { tone: "loading" } : y.value ? { tone: "warn", badge: String(y.value) } : Fe.value.length || U.value.length ? { tone: "danger", badge: String(Fe.value.length + U.value.length) } : _e.value.length ? { tone: "ok" } : { tone: "none" }, Ie = {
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
      modules: T.value ? { tone: "loading" } : z.value ? { tone: "danger" } : $.value ? { tone: "none", badge: String(J.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: Ie, badge: bt.value ? String(bt.value) : void 0 },
      review: Je.value.length ? { tone: "none", badge: String(Je.value.length) } : { tone: "none" }
    };
  }), Ne = R(!1), st = R(!1), Ot = R(null), gt = R(null), Lt = R(null), ct = R(null), yt = H(() => mo(Ot.value || ct.value)), Rt = R(""), At = R(null), pt = R(null), je = R(0), j = H(() => Ne.value ? qi(je.value, "install") : "");
  let P = null, Ee = null;
  const Kt = new Ki();
  let Ke = 0, qt = 0, Dt = 0;
  function oo() {
    Wt(), Kt.reset(), Kt.beginPhase(e.component ? [e.component] : []), Rt.value = "", At.value = null, pt.value = null, je.value = 0;
    const W = Date.now();
    P = setInterval(() => {
      je.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const Ie = Si("keeper.hub", (xe) => {
        const Se = Kt.accept(xe);
        Se && (Se.label && (Rt.value = Se.label), Se.stepCounter !== void 0 && (At.value = Se.stepCounter), Se.percent !== void 0 && (pt.value = Se.percent));
      });
      Ee = typeof Ie == "function" ? Ie : null;
    } catch {
      Ee = null;
    }
  }
  function Wt() {
    if (P && (clearInterval(P), P = null), Ee) {
      try {
        Ee();
      } catch {
      }
      Ee = null;
    }
    Kt.reset(), At.value = null, pt.value = null;
  }
  function io() {
    const { parameters: W, requirement_bindings: Ie } = S(), Se = [...(e.mode === "update" ? Yn(e.installedDep?.parameters) : []).filter((et) => !W.some((Ve) => Ve.name === et.name || !et.name.includes(":") && Ve.name.split(":").pop() === et.name)), ...W];
    return {
      component: e.component,
      version: O(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: ut.value,
      parameters: Se.length ? Se : void 0,
      requirement_bindings: Ie.length ? Ie : void 0
    };
  }
  function zn(W, Ie) {
    const xe = Ii?.toast;
    typeof xe == "function" && xe({ severity: W === "ok" ? "success" : "error", summary: Ie });
  }
  async function Vt(W) {
    const Ie = $.value;
    if (!n || !e.component || !Ie || !F.value || Ut(Ie) || y.value || ze.value) return;
    const xe = ++Dt, Se = () => xe === Dt && e.open;
    W ? st.value = !0 : Ne.value = !0, Ot.value = null, Lt.value = null, gt.value = null, ct.value = null, W || oo();
    let et = !1;
    try {
      if (!W && e.mode === "update" && e.component === $o) {
        if (await xo(n)) throw new Error(ji);
        if (!Se()) return;
      }
      const Ve = await Gn(n, Ie, W);
      if (!Se() || (!W && de.value.length && (Kt.pause(), At.value = null, pt.value = null, await Rs(n, de.value, {
        isCurrent: Se,
        onPhase: (Mt) => {
          Rt.value = Mt;
        }
      })), !Se())) return;
      if (Ot.value = Ve, !W) {
        const Mt = e.mode === "update" ? "updated" : "installed";
        zn("ok", `Module ${Mt}: ${Ve.dependency?.id || e.component}`), Io(), et = !0;
      }
    } catch (Ve) {
      if (!Se()) return;
      It("install:run", Ve), Ve instanceof Te && (Lt.value = Ve.code, ct.value = Ve.details), gt.value = Zn(Ve) ? "The workspace changed while planning. Refreshing the plan so you can retry." : Pe(Ve, W ? "preview failed" : "install failed"), zn("error", gt.value), Zn(Ve) && Et();
    } finally {
      xe === Dt && (W ? st.value = !1 : (Ne.value = !1, Wt()));
    }
    et && t("changed");
  }
  const kt = H(() => !$.value || z.value ? "modules" : y.value || ze.value || Fe.value.length || U.value.length || !F.value || Ut($.value) ? "requirements" : ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !Ae.value || dt.value.length ? "scan" : null), wt = H(() => Ne.value || st.value || T.value || !$.value || !!z.value || !F.value || y.value > 0 || ze.value || ye.value.status === "scanning" || s.value === "scan" && ye.value.status === "idle"), so = H(() => {
    if (y.value) return `Review ${y.value} AI suggestion${y.value === 1 ? "" : "s"}`;
    if (ze.value) return "Resolving settings…";
    if (!F.value) return "Validating settings…";
    const W = Fe.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), ao = H(() => Ne.value || st.value || T.value || !$.value || !!z.value || !F.value || y.value > 0 || ze.value), En = H(() => Ne.value ? e.mode === "update" ? "Updating…" : "Installing…" : ye.value.status === "scanning" ? "Waiting for security scan…" : kt.value === "scan" && ye.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ye.value.status === "timed_out" && (!kt.value || kt.value === "scan") ? kt.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : kt.value === "scan" && s.value === "scan" && (ye.value.status === "warnings" || ye.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function zt() {
    if (wt.value) return;
    const W = kt.value;
    if (W === "requirements") {
      s.value = "requirements", Ye.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !Ae.value || (it(), kt.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    Vt(!1);
  }
  function Mn() {
    if (!$.value || !F.value || Ut($.value) || y.value || ze.value || U.value.length) {
      s.value = "requirements", Ye.value++;
      return;
    }
    s.value = "review", Vt(!0);
  }
  async function Et() {
    if (!n || !e.component) return;
    Qe && (clearTimeout(Qe), Qe = null);
    const W = ++Ke;
    F.value = !1, T.value = !0, z.value = null, V.value = null, D.value = null;
    const Ie = io();
    try {
      const xe = await n.planInstall(Ie);
      if (W !== Ke || !e.open) return;
      const Se = Ps(xe.requirements || []);
      if (de.value = Se, W !== Ke) return;
      g.value = Ie, M(xe), F.value = U.value.length === 0, Nt(xe.graph || []);
    } catch (xe) {
      if (W !== Ke || !e.open) return;
      It("install:plan", xe), $.value = null, g.value = null, ye.value = Nn(), z.value = Pe(xe, "failed to plan install"), xe instanceof Te && (V.value = xe.code, D.value = xe.details);
    } finally {
      W === Ke && (T.value = !1);
    }
  }
  let Qe = null;
  function Qt() {
    Ke++, F.value = !1, te(), Gt();
  }
  function Gt() {
    Qe && clearTimeout(Qe), Qe = setTimeout(() => {
      Et();
    }, 350);
  }
  async function Pn() {
    if (f.value = [], !(!n || !e.component)) {
      v.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        It("install:versions", W);
      } finally {
        v.value = !1;
      }
    }
  }
  async function en() {
    if (_.value = "", !(!n || !e.component)) {
      x.value = !0;
      try {
        const W = await n.getReadme(e.component);
        _.value = W.content || "";
      } catch {
      } finally {
        x.value = !1;
      }
    }
  }
  function lo() {
    Ke++, s.value = "overview", $.value = null, g.value = null, F.value = !1, T.value = !1, de.value = [], Ne.value = !1, st.value = !1, z.value = null, V.value = null, D.value = null, ut.value = "up", Ot.value = null, gt.value = null, Lt.value = null, ct.value = null, X(), Nt(), _.value = "", f.value = [];
  }
  async function pn() {
    const W = ++qt;
    lo(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Pn(), en()]), !(!e.open || W !== qt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await Et());
  }
  Ge(() => e.open, (W) => {
    if (W) {
      pn();
      return;
    }
    te(), Wt(), Dt++, Ne.value = !1, st.value = !1, qt++, Ke++, jt(), Qe && (clearTimeout(Qe), Qe = null);
  }, { immediate: !0 }), Ge([i, l], () => {
    e.open && n && Qt();
  }, { flush: "sync" }), Ge(ut, () => {
    e.open && n && ($.value || T.value) && Qt();
  }, { flush: "sync" }), Jn(() => {
    Dt++, te(), Wt(), qt++, Ke++, jt(), Qe && clearTimeout(Qe);
  });
  function Tn() {
    te(), Dt++, Ne.value = !1, st.value = !1, Wt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: cn,
    blockingSection: kt,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: v,
    versionMeta: k,
    currentVersion: A,
    // overview
    readme: _,
    readmeLoading: x,
    // plan
    plan: $,
    planCurrent: F,
    planLoading: T,
    planError: z,
    planCode: V,
    planErrorDetails: D,
    directModules: d,
    transitiveModules: B,
    planTree: p,
    planRows: w,
    moduleCount: J,
    totalSize: se,
    badgesForNode: ae,
    // requirements
    requirements: _e,
    requirementGroups: Le,
    rootRequirements: he,
    editableRequirements: nt,
    transitiveRequirementCount: be,
    missingRequirements: Fe,
    boundRequirementCount: Ue,
    autoFitCount: $t,
    aiResolvableCount: Re,
    aiResolving: ze,
    aiResolutionNotice: ft,
    resolveRequirementsWithAI: mt,
    pendingSuggestions: Q,
    pendingCount: y,
    acceptSuggestions: q,
    rejectSuggestions: K,
    editSuggestions: ce,
    displayValue: Ce,
    highlightTick: Ye,
    setParameter: vt,
    requirementValue: lt,
    requirementMissing: rt,
    requirementReadOnly: xt,
    requirementOptions: L,
    requirementConfiguredBy: Ms,
    typeInvalidRequirements: U,
    requirementTypeInvalid: ee,
    requirementTypeHint: ue,
    canAutoFitRequirement: Y,
    autoFitRequirement: ie,
    autoFitRequirements: C,
    // review / options
    requiredSetup: Ze,
    migrationPolicy: ut,
    migrationOptions: Xe,
    migrations: Je,
    destinationId: ht,
    INSTALL_MIGRATION_OPTIONS: fo,
    // scan
    scan: ye,
    acknowledged: ot,
    criticalConfirmed: Ae,
    softFindings: $e,
    notes: He,
    scanIssueCount: bt,
    unacknowledgedSoft: dt,
    acknowledge: Jt,
    acknowledgeAllSoft: it,
    runScanNow: un,
    skipScan: dn,
    // execution
    running: Ne,
    dryRunning: st,
    result: Ot,
    resultError: gt,
    resultCode: Lt,
    resultErrorDetails: ct,
    resultExecution: yt,
    executionStepLabel: wi,
    progressPhase: Rt,
    progressStepCounter: At,
    progressPercent: pt,
    progressReassurance: j,
    elapsedSec: je,
    requirementStatusMessage: so,
    primaryDisabled: wt,
    previewDisabled: ao,
    primaryLabel: En,
    primaryAction: zt,
    preview: Mn,
    refreshPlan: Et,
    close: Tn
  };
}
const _u = { class: "km-2p-head-icon" }, Iu = { class: "km-2p-head-text" }, $u = { class: "km-2p-head-title" }, xu = { class: "km-2p-head-sub" }, Ou = { class: "km-dim km-mono" }, Lu = { class: "km-2p" }, Au = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, zu = ["onClick"], Eu = { class: "km-2p-navlabel" }, Mu = { class: "km-2p-navstatus" }, Pu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Tu = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Ru = {
  key: 4,
  class: "km-navbadge"
}, Du = { class: "km-sec" }, Vu = { class: "km-ov-hero" }, Bu = { class: "km-ov-icon" }, Fu = { class: "km-grow km-min0" }, Uu = { class: "km-row-wrap" }, Hu = { class: "km-ov-name" }, Nu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, ju = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Ku = { class: "km-ov-org km-mono" }, qu = {
  key: 0,
  class: "km-ov-desc"
}, Wu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, Gu = {
  key: 2,
  class: "km-hint"
}, Yu = { class: "km-field" }, Zu = { class: "km-ver-row" }, Xu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Ju = ["aria-pressed"], Qu = ["title"], ed = ["aria-pressed"], td = { class: "km-hint" }, nd = { class: "km-ov-meta" }, od = { class: "km-meta-row" }, id = {
  key: 0,
  class: "km-meta-row"
}, sd = {
  key: 1,
  class: "km-meta-row"
}, ad = ["title"], ld = {
  key: 2,
  class: "km-meta-row"
}, rd = {
  key: 3,
  class: "km-meta-row"
}, ud = {
  key: 4,
  class: "km-meta-row"
}, dd = {
  key: 5,
  class: "km-meta-row"
}, cd = {
  key: 3,
  class: "km-loading"
}, pd = {
  key: 4,
  class: "km-ov-readme"
}, fd = { class: "km-sec" }, md = {
  class: "km-loading",
  role: "status"
}, vd = {
  key: 1,
  class: "km-msg km-msg-err"
}, hd = {
  key: 0,
  class: "km-code"
}, bd = { class: "km-sec-title" }, gd = {
  key: 0,
  class: "km-dim"
}, yd = { class: "km-mlist" }, kd = ["title"], wd = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Cd = { class: "km-mrow-badge kx-tag-caps" }, Sd = { class: "km-mrow-name km-mono" }, _d = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Id = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, $d = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, xd = { class: "km-sec" }, Od = {
  key: 1,
  class: "km-empty-inline"
}, Ld = { class: "km-sec-title" }, Ad = { class: "km-dim" }, zd = { class: "km-req-toolbar" }, Ed = {
  key: 0,
  class: "km-code"
}, Md = {
  key: 1,
  class: "km-code"
}, Pd = {
  key: 2,
  class: "km-mono"
}, Td = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Rd = { class: "km-grow" }, Dd = { class: "km-req-group-head" }, Vd = { class: "km-mono" }, Bd = {
  key: 0,
  class: "km-dim"
}, Fd = { class: "km-req-meta" }, Ud = { class: "km-mono km-req-name" }, Hd = {
  key: 0,
  class: "km-req-flag"
}, Nd = {
  key: 1,
  class: "km-chip km-mono"
}, jd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Kd = ["id"], qd = ["value", "title"], Wd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Gd = { class: "km-req-foot" }, Yd = {
  key: 0,
  class: "km-req-src"
}, Zd = {
  key: 1,
  class: "km-req-invalid"
}, Xd = {
  key: 2,
  class: "km-req-invalid"
}, Jd = {
  key: 3,
  class: "km-req-info"
}, Qd = {
  key: 4,
  class: "km-req-info"
}, ec = ["aria-label"], tc = { class: "km-mono" }, nc = { class: "km-row-gap" }, oc = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, ic = { class: "km-code" }, sc = { key: 0 }, ac = {
  key: 4,
  class: "km-req-desc"
}, lc = { class: "km-sec" }, rc = { class: "km-sec-title" }, uc = {
  key: 0,
  class: "km-scan-run"
}, dc = {
  key: 1,
  class: "km-msg km-msg-info"
}, cc = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, pc = { class: "km-grow" }, fc = {
  key: 3,
  class: "km-empty-inline"
}, mc = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, vc = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, hc = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, bc = {
  key: 1,
  class: "km-scan-overall"
}, gc = {
  key: 2,
  class: "km-msg km-msg-err"
}, yc = { class: "km-scan-mod-head" }, kc = { class: "km-mono km-scan-mod-name" }, wc = { class: "km-chip" }, Cc = {
  key: 0,
  class: "km-scan-mod-sum"
}, Sc = { class: "km-grow km-min0" }, _c = { class: "km-finding-head" }, Ic = { class: "km-finding-title" }, $c = {
  key: 0,
  class: "km-finding-detail"
}, xc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Oc = ["onClick"], Lc = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Ac = {
  key: 3,
  class: "km-check km-mt"
}, zc = {
  key: 7,
  class: "km-adv km-mt"
}, Ec = { class: "km-adv-body" }, Mc = { class: "km-grow km-min0" }, Pc = { class: "km-finding-head" }, Tc = { class: "km-finding-title" }, Rc = {
  key: 0,
  class: "km-finding-detail"
}, Dc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Vc = { class: "km-sec" }, Bc = { class: "km-sec-title" }, Fc = { class: "km-review-grid" }, Uc = { class: "km-review-tile" }, Hc = { class: "km-review-tile" }, Nc = { class: "km-review-tile" }, jc = { class: "km-review-tile" }, Kc = { class: "km-field" }, qc = {
  key: 0,
  class: "km-hint"
}, Wc = {
  key: 1,
  class: "km-mig-list"
}, Gc = { class: "km-mono km-trunc" }, Yc = { class: "km-chip" }, Zc = { class: "km-hint" }, Xc = { class: "km-adv" }, Jc = { class: "km-adv-body" }, Qc = { class: "km-meta-row" }, ep = { class: "km-mono" }, tp = { class: "km-meta-row" }, np = { class: "km-mono" }, op = {
  key: 0,
  class: "km-panel km-panel-ok"
}, ip = { class: "km-panel-title" }, sp = {
  key: 0,
  class: "km-dim"
}, ap = {
  key: 1,
  class: "km-dim"
}, lp = {
  key: 0,
  class: "km-dim"
}, rp = {
  key: 1,
  class: "km-ledger"
}, up = { class: "km-ledger-step" }, dp = { class: "km-grow" }, cp = { class: "km-chip" }, pp = {
  key: 0,
  class: "km-ledger-msg"
}, fp = {
  key: 2,
  class: "km-msg km-msg-err"
}, mp = {
  key: 0,
  class: "km-code"
}, vp = {
  key: 0,
  class: "km-running km-2p-progress"
}, hp = { class: "km-progress-head" }, bp = {
  class: "km-progress-live km-grow",
  role: "status",
  "aria-live": "polite"
}, gp = { class: "km-running-label" }, yp = {
  key: 0,
  class: "hub-tag kx-tag-sm km-progress-step"
}, kp = {
  class: "km-dim km-elapsed",
  "aria-hidden": "true"
}, wp = ["aria-label", "aria-valuenow"], Cp = {
  key: 0,
  class: "km-progress-hint",
  role: "status",
  "aria-live": "polite"
}, Sp = {
  key: 0,
  class: "km-foot-note"
}, _p = /* @__PURE__ */ at({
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
    const n = e, i = Su(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = H(() => n.catalogItem || { full_name: n.component, component: n.component }), v = H(() => Qn(f.value)), h = H(() => n.mode === "update" ? "Update module" : "Install module");
    function k(D) {
      const d = i.requirementOptions(D), B = i.requirementValue(D);
      return B && !d.some((p) => p.value === B) ? [{ label: `${B} (current)`, value: B }, ...d] : d;
    }
    function O(D) {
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
    const _ = R(null), x = R(!1);
    let $;
    Jn(() => clearTimeout($)), Ge(() => i.highlightTick.value, async (D, d, B) => {
      let p = !0;
      if (B(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Ft(), !p)) return;
      _.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), x.value = !0, clearTimeout($), $ = setTimeout(() => {
        x.value = !1;
      }, 1200);
    });
    function g(D) {
      return po[D.severity].tone;
    }
    function T(D) {
      return D === "critical" || D === "error" ? "km-dot-danger" : D === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function F(D) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${D}`;
    }
    function z(D) {
      return D === "failed" || D === "rollback_failed" ? "km-ledger-bad" : D === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const V = H(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return An(() => {
      _i("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (D, d) => {
      const B = Me("wc-render-markdown");
      return a(), re(qr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Pt({ "--accent": v.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: ne(() => [
          u("span", _u, [
            b(o(I), {
              icon: o(kn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Iu, [
            u("span", $u, c(h.value), 1),
            u("span", xu, [
              E(c(o(yn)(f.value)) + " ", 1),
              u("span", Ou, c(n.component), 1)
            ])
          ])
        ]),
        footer: ne(() => [
          o(i).running.value ? (a(), r("div", vp, [
            u("div", hp, [
              b(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("div", bp, [
                u("span", gp, c(V.value), 1),
                o(i).progressStepCounter.value ? (a(), r("span", yp, "Step " + c(o(i).progressStepCounter.value.index) + "/" + c(o(i).progressStepCounter.value.total), 1)) : m("", !0)
              ]),
              u("span", kp, c(o(i).elapsedSec.value) + "s", 1)
            ]),
            u("div", {
              class: "km-progress-track",
              role: "progressbar",
              "aria-label": V.value,
              "aria-valuenow": o(i).progressPercent.value ?? void 0,
              "aria-valuemin": "0",
              "aria-valuemax": "100"
            }, [
              u("div", {
                class: oe(["km-progress-fill", { indeterminate: o(i).progressPercent.value === null }]),
                style: Pt(o(i).progressPercent.value !== null ? { width: `${o(i).progressPercent.value}%` } : void 0)
              }, null, 6)
            ], 8, wp),
            o(i).progressReassurance.value ? (a(), r("div", Cp, c(o(i).progressReassurance.value), 1)) : m("", !0)
          ])) : (a(), r(Z, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Sp, [
              b(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              E(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), re(o(fe), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: ne(() => [
                b(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = E(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            b(o(fe), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: ne(() => [...d[83] || (d[83] = [
                E("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), re(o(fe), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: !o(i).planCurrent.value,
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: ne(() => [
                b(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = E(" Skip scan ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            b(o(fe), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: ne(() => [
                b(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = E(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            b(o(fe), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: ne(() => [
                b(o(I), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                E(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ne(() => [
          u("div", Lu, [
            u("nav", Au, [
              (a(), r(Z, null, ve(l, (p) => u("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (w) => o(i).activeSection.value = p.key
              }, [
                b(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", Eu, c(p.label), 1),
                u("span", Mu, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), re(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), re(o(I), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", Pu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", Tu)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", Ru, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, zu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: _,
              class: "km-2p-main"
            }, [
              ge(u("section", Du, [
                u("div", Vu, [
                  u("span", Bu, [
                    b(o(I), {
                      icon: o(kn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", Fu, [
                    u("div", Uu, [
                      u("span", Hu, c(o(yn)(f.value)), 1),
                      o(eo)(f.value) ? (a(), r("span", Nu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", ju, "deprecated")) : m("", !0)
                    ]),
                    u("div", Ku, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", qu, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", Wu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", Gu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", Yu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", Zu, [
                    b(ai, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", Xu, [
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        b(o(I), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = E()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, Qu)
                      ], 10, Ju),
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        b(o(I), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = E(" Track updates ", -1))
                      ], 10, ed)
                    ])
                  ]),
                  u("p", td, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", nd, [
                  u("div", od, [
                    b(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(wn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", id, [
                    b(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", sd, [
                    b(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(Ci)(f.value.license)), 9, ad)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", ld, [
                    b(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", rd, [
                    b(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", ud, [
                    b(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(an)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", dd, [
                    b(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Oo)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", cd, [
                  b(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = E(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", pd, [
                  b(B, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [vn, o(i).activeSection.value === "overview"]
              ]),
              ge(u("section", fd, [
                o(i).planLoading.value ? (a(), r(Z, { key: 0 }, [
                  u("div", md, [
                    b(o(I), {
                      icon: "tabler:loader-2",
                      class: "km-i spin",
                      "aria-hidden": "true"
                    }),
                    E(" Planning " + c(n.mode === "update" ? "update" : "install") + " — resolving dependencies and migrations…", 1)
                  ]),
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Z, null, ve(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", vd, [
                  o(i).planCode.value ? (a(), r("span", hd, c(o(i).planCode.value), 1)) : m("", !0),
                  E(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(Z, { key: 2 }, [
                  u("div", bd, [
                    b(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    E(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", gd, "· " + c(o(an)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", yd, [
                    (a(!0), r(Z, null, ve(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Pt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(an)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), re(o(I), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", wd)),
                      u("span", Cd, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", Sd, c(p.module), 1),
                      p.version ? (a(), r("span", _d, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", Id, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Z, null, ve(o(i).badgesForNode(p), (w) => (a(), r("span", {
                        key: w.label,
                        class: oe(F(w.tone))
                      }, c(w.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", $d, c(o(an)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, kd))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [vn, o(i).activeSection.value === "modules"]
              ]),
              ge(u("section", xd, [
                o(i).planLoading.value ? (a(), r(Z, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Z, null, ve(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(Z, { key: 2 }, [
                  u("div", Ld, [
                    b(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = E(" Configuration ", -1)),
                    u("span", Ad, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", zd, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), re(o(fe), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI(_.value))
                    }, {
                      default: ne(() => [
                        b(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        E(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), re(o(fe), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: ne(() => [
                        b(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = E(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", Ed, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", Md, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    E(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", Pd, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", Td, [
                    u("span", Rd, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    b(o(fe), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[43] || (d[43] = [
                        E("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    b(o(fe), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[44] || (d[44] = [
                        E("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    b(o(fe), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ne(() => [...d[45] || (d[45] = [
                        E("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(Z, null, ve(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", Dd, [
                      b(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", Vd, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", Bd, "dependency"))
                    ]),
                    (a(!0), r(Z, null, ve(p.items, (w) => (a(), r("div", {
                      key: o(ke)(w),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": x.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      u("div", Fd, [
                        u("span", Ud, c(w.name || o(ke)(w)), 1),
                        w.required || w.missing ? (a(), r("span", Hd, "required")) : m("", !0),
                        w.expected_kind ? (a(), r("span", Nd, c(w.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), re(o(fe), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (J) => o(i).autoFitRequirement(w)
                        }, {
                          default: ne(() => [
                            b(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = E(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(w) ? (a(), r("div", Wd, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), r(Z, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(ke)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: k(w).length ? O(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (J) => o(i).setParameter(w, J.target.value)
                        }, null, 40, jd),
                        k(w).length ? (a(), r("datalist", {
                          key: 0,
                          id: O(w)
                        }, [
                          (a(!0), r(Z, null, ve(k(w), (J) => (a(), r("option", {
                            key: J.value,
                            value: J.value,
                            title: J.title
                          }, c(J.label), 9, qd))), 128))
                        ], 8, Kd)) : m("", !0)
                      ], 64)),
                      u("div", Gd, [
                        A(w) ? (a(), r("span", Yd, [
                          b(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          E(" " + c(A(w)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), r("span", Zd, [
                          b(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          E(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), r("span", Xd, [
                          b(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          E(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), r("span", Jd, [
                          b(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = E(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(w) ? (a(), r("span", Qd, [
                          b(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          E(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(ke)(w)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(ke)(w)}`
                      }, [
                        u("div", tc, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(ke)(w)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(ke)(w)].choice_reason), 1),
                        u("div", nc, [
                          b(o(fe), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (J) => o(i).acceptSuggestions([o(ke)(w)])
                          }, {
                            default: ne(() => [...d[49] || (d[49] = [
                              E("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          b(o(fe), {
                            size: "small",
                            severity: "secondary",
                            onClick: (J) => o(i).rejectSuggestions([o(ke)(w)])
                          }, {
                            default: ne(() => [...d[50] || (d[50] = [
                              E("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          b(o(fe), {
                            size: "small",
                            severity: "secondary",
                            onClick: (J) => o(i).editSuggestions([o(ke)(w)])
                          }, {
                            default: ne(() => [...d[51] || (d[51] = [
                              E("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, ec)) : m("", !0),
                      w.resolution_error ? (a(), r("div", oc, [
                        u("span", ic, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        E(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), r("pre", sc, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      w.description ? (a(), r("div", ac, c(w.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Od, [
                  b(o(I), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [vn, o(i).activeSection.value === "requirements"]
              ]),
              ge(u("section", lc, [
                u("div", rc, [
                  b(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = E(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", uc, [
                  b(o(I), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  b(o(fe), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: ne(() => [
                      b(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = E(" Skip scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  b(o(fe), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      b(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = E(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", dc, [
                  b(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = E(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  b(o(fe), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      b(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = E(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", cc, [
                  b(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", pc, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", fc, [
                  b(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", mc, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  E(" " + c(o(i).scan.value.error) + " ", 1),
                  b(o(fe), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      b(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = E(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", vc, [
                  b(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  E(" " + c(o(i).scan.value.error) + " ", 1),
                  b(o(fe), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: ne(() => [
                      b(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = E(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(Z, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", hc, [
                    b(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    E(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    b(o(fe), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: ne(() => [
                        b(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = E(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", bc, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", gc, [
                    b(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = E(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(Z, null, ve(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", yc, [
                      u("span", {
                        class: oe(["km-dot", T(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", kc, [
                        E(c(p.module), 1),
                        p.version ? (a(), r(Z, { key: 0 }, [
                          E("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", wc, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Cc, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(Z, null, ve(p.findings.filter((w) => w.severity !== "info"), (w) => (a(), r("div", {
                      key: w.id,
                      class: oe(["km-finding", `km-sev-${g(w)}`])
                    }, [
                      b(o(I), {
                        icon: o(po)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Sc, [
                        u("div", _c, [
                          u("span", Ic, c(w.title), 1)
                        ]),
                        w.detail ? (a(), r("div", $c, c(w.detail), 1)) : m("", !0),
                        w.location ? (a(), r("div", xc, c(w.location), 1)) : m("", !0),
                        w.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (J) => o(i).acknowledge(w)
                        }, [
                          b(o(I), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          E(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Oc)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((w) => w.severity !== "info") ? m("", !0) : (a(), r("p", Lc, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", Ac, [
                    ge(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [gs, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", zc, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", Ec, [
                    (a(!0), r(Z, null, ve(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${g(p)}`])
                    }, [
                      b(o(I), {
                        icon: o(po)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Mc, [
                        u("div", Pc, [
                          u("span", Tc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", Rc, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", Dc, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [vn, o(i).activeSection.value === "scan"]
              ]),
              ge(u("section", Vc, [
                u("div", Bc, [
                  b(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = E(" Review & install", -1))
                ]),
                u("div", Fc, [
                  u("div", Uc, [
                    b(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", Hc, [
                    b(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", Nc, [
                    b(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", jc, [
                    b(o(I), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", Kc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  b(ai, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", qc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", Wc, [
                    (a(!0), r(Z, null, ve(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      b(o(I), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", Gc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Yc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", Zc, [
                    b(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = E(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", Xc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", Jc, [
                    u("div", Qc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", ep, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", tp, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", np, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", op, [
                  u("div", ip, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(Z, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", sp, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", ap, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Z, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", lp, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", rp, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Z, null, ve(o(i).resultExecution.value, (p, w) => (a(), r("div", {
                    key: `${p.step}-${w}`,
                    class: oe(["km-ledger-row", z(p.status)])
                  }, [
                    u("span", up, c(w + 1), 1),
                    u("span", dp, c(o(i).executionStepLabel(p)), 1),
                    u("span", cp, c(p.status), 1),
                    p.message ? (a(), r("span", pp, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", fp, [
                  o(i).resultCode.value ? (a(), r("span", mp, c(o(i).resultCode.value), 1)) : m("", !0),
                  E(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [vn, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Ip = { class: "mod-icon" }, $p = { class: "mod-name kx-cut" }, xp = { class: "mod-tags" }, Op = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Lp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Ap = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, zp = { class: "hub-tag kx-tag-sm" }, Ep = { class: "mod-org kx-cut" }, Mp = ["title"], Pp = { class: "mod-desc kx-cut" }, ui = /* @__PURE__ */ at({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, n = H(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Pt({ "--accent": o(Qn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", Ip, [
        b(o(I), {
          icon: o(kn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      ge((a(), r("span", $p, [
        E(c(o(yn)(n.value)), 1)
      ])), [
        [o(Oe)]
      ]),
      u("span", xp, [
        o(eo)(n.value) ? (a(), r("span", Op, "app")) : m("", !0),
        o(Kn)(n.value) ? (a(), r("span", Lp, [
          b(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = E("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", Ap, "deprecated")) : m("", !0),
        u("span", zp, c(n.value.latest_version || "—"), 1)
      ]),
      ge((a(), r("span", Ep, [
        E(c(o(zo)(n.value)), 1)
      ])), [
        [o(Oe)]
      ]),
      u("span", {
        class: "mod-downloads",
        title: `${o(wn)(n.value.total_downloads)} downloads`
      }, [
        b(o(I), {
          icon: "tabler:download",
          class: "km-i-xs",
          "aria-hidden": "true"
        }),
        E(c(o(wn)(n.value.total_downloads)), 1)
      ], 8, Mp),
      ge((a(), r("span", Pp, [
        E(c(n.value.description), 1)
      ])), [
        [o(Oe)]
      ])
    ], 4));
  }
}), Tp = { class: "d-hero" }, Rp = { class: "d-hero-icon" }, Dp = { class: "km-min0" }, Vp = { class: "d-hero-head" }, Bp = { class: "d-hero-name kx-cut" }, Fp = { class: "hub-tag kx-tag-sm" }, Up = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Hp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, Np = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, jp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, Kp = { class: "d-hero-org kx-cut" }, qp = { class: "d-hero-body" }, Wp = {
  key: 0,
  class: "d-hero-desc"
}, Gp = { class: "d-hero-actions" }, Yp = ["href"], Zp = ["href"], Xp = { class: "d-grid" }, Jp = { class: "d-side" }, Qp = { class: "d-block" }, ef = { class: "d-row" }, tf = { class: "d-row-v kx-cut" }, nf = {
  key: 0,
  class: "d-row"
}, of = { class: "d-row-v kx-cut" }, sf = {
  key: 1,
  class: "d-row"
}, af = ["title"], lf = {
  key: 2,
  class: "d-row"
}, rf = { class: "d-row-v kx-cut" }, uf = {
  key: 3,
  class: "d-row"
}, df = { class: "d-row-v kx-cut" }, cf = {
  key: 4,
  class: "d-row"
}, pf = { class: "d-row-v kx-cut" }, ff = {
  key: 5,
  class: "d-row"
}, mf = { class: "d-row-v kx-cut" }, vf = {
  key: 6,
  class: "d-row"
}, hf = { class: "d-row-v kx-cut" }, bf = {
  key: 0,
  class: "d-block"
}, gf = { class: "d-row" }, yf = { class: "d-row-v kx-cut" }, kf = {
  key: 0,
  class: "d-words d-used-by"
}, wf = {
  key: 1,
  class: "d-block"
}, Cf = { class: "d-words" }, Sf = {
  key: 2,
  class: "d-block"
}, _f = { class: "km-dep-list" }, If = { class: "km-trunc" }, $f = { class: "km-dim" }, xf = {
  key: 3,
  class: "d-block"
}, Of = { class: "d-words" }, Lf = { class: "d-main" }, Af = { class: "d-tabs" }, zf = ["disabled"], Ef = {
  key: 0,
  class: "km-dim"
}, Mf = { class: "d-tab-body" }, Pf = {
  key: 0,
  class: "km-loading"
}, Tf = {
  key: 0,
  class: "d-empty"
}, Rf = {
  key: 1,
  class: "rm"
}, Df = {
  key: 2,
  class: "km-stack-lg"
}, Vf = { key: 0 }, Bf = { class: "d-block-title d-accent" }, Ff = { class: "km-dim" }, Uf = { class: "km-2col" }, Hf = { class: "d-field-i" }, Nf = { class: "km-grow km-min0" }, jf = { class: "d-cfg-name" }, Kf = {
  key: 0,
  class: "d-cfg-desc"
}, qf = { key: 1 }, Wf = { class: "d-block-title" }, Gf = { class: "km-2col" }, Yf = { class: "d-field-i d-field-i-req" }, Zf = { class: "km-grow km-min0" }, Xf = { class: "d-cfg-name" }, Jf = {
  key: 0,
  class: "d-cfg-desc"
}, Qf = { class: "d-field-i d-field-i-req" }, em = { class: "km-grow km-min0" }, tm = { class: "d-cfg-name" }, nm = {
  key: 0,
  class: "d-cfg-desc"
}, om = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, im = { class: "d-block-title" }, sm = { key: 0 }, am = { class: "d-sub" }, lm = { class: "d-words" }, rm = {
  key: 1,
  class: "km-muted"
}, um = {
  key: 1,
  class: "km-muted"
}, dm = {
  key: 2,
  class: "km-stack"
}, cm = { class: "km-group-head" }, pm = { class: "km-dim" }, fm = { class: "km-2col" }, mm = { class: "d-entry-name" }, vm = { class: "d-entry-id" }, hm = {
  key: 0,
  class: "km-muted"
}, bm = {
  key: 1,
  class: "d-vers"
}, gm = { class: "d-ver-tag" }, ym = {
  key: 0,
  class: "km-dim"
}, km = {
  key: 1,
  class: "km-dim km-inline"
}, wm = {
  key: 2,
  class: "km-dim"
}, Cm = /* @__PURE__ */ at({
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
      selectedUninstallBlockedReason: v,
      detailUpdate: h,
      detailUninstall: k,
      detailInstall: O,
      closeDetail: A,
      versionMeta: _,
      detailTab: x,
      detailReadme: $,
      detailLoading: g,
      detailVersions: T,
      envVars: F,
      requirements: z,
      selectedInstalledDep: V,
      installedUsedBy: D,
      entryIcon: d,
      entryName: B,
      entryDesc: p,
      detailGroups: w,
      installsLocked: J,
      updateBusy: se,
      updateScanLoading: ae
    } = t.page, le = H(() => t.page.selected.value);
    return (Q, y) => {
      const q = Me("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Pt({ "--accent": o(n) ? o(Qn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: y[0] || (y[0] = //@ts-ignore
          (...K) => o(A) && o(A)(...K))
        }, [
          b(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          y[4] || (y[4] = E(" Back to modules ", -1))
        ]),
        u("header", Tp, [
          u("div", Rp, [
            b(o(I), {
              icon: o(n) ? o(kn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", Dp, [
            u("div", Vp, [
              ge((a(), r("h2", Bp, [
                E(c(le.value.label), 1)
              ])), [
                [o(Oe)]
              ]),
              u("span", Fp, c(le.value.version || "—"), 1),
              o(eo)(o(n)) ? (a(), r("span", Up, "app")) : m("", !0),
              le.value.installed ? (a(), r("span", Hp, "installed")) : m("", !0),
              o(s) ? (a(), r("span", Np, [
                b(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                y[5] || (y[5] = E("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", jp, "deprecated")) : m("", !0)
            ]),
            ge((a(), r("div", Kp, [
              E(c(le.value.component), 1)
            ])), [
              [o(Oe)]
            ])
          ]),
          u("div", qp, [
            le.value.description ? (a(), r("p", Wp, c(le.value.description), 1)) : m("", !0),
            u("div", Gp, [
              le.value.installed ? (a(), r(Z, { key: 0 }, [
                o(i) ? (a(), re(o(fe), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(J) || o(se) || o(ae),
                  title: o(J) ? "Modules are still installing" : o(se) ? "Another update is in progress" : o(ae) ? "Update scan is in progress" : void 0,
                  onClick: o(h)
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    y[6] || (y[6] = E(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), re(o(fe), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    y[7] || (y[7] = E(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), re(o(fe), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: o(J) || o(se) || o(ae),
                  onClick: o(k)
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    y[8] || (y[8] = E(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : o(v) ? (a(), re(o(fe), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(v)
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    y[9] || (y[9] = E(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), re(o(fe), {
                key: 1,
                size: "small",
                disabled: o(J) || o(se) || o(ae),
                title: o(J) ? "Modules are still installing" : o(se) ? "Another update is in progress" : o(ae) ? "Update scan is in progress" : void 0,
                onClick: o(O)
              }, {
                default: ne(() => [
                  b(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  y[10] || (y[10] = E(" Install ", -1))
                ]),
                _: 1
              }, 8, ["disabled", "title", "onClick"])),
              o(n)?.repository ? (a(), r("a", {
                key: 2,
                href: String(o(n).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Repository",
                "aria-label": "Repository"
              }, [
                b(o(I), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                y[11] || (y[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, Yp)) : m("", !0),
              o(n)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                b(o(I), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                y[12] || (y[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, Zp)) : m("", !0)
            ])
          ])
        ]),
        u("div", Xp, [
          u("aside", Jp, [
            u("section", Qp, [
              u("div", ef, [
                b(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[13] || (y[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                ge((a(), r("span", tf, [
                  E(c(o(wn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Oe)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", nf, [
                b(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[14] || (y[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                ge((a(), r("span", of, [
                  E(c(o(n).favorites_count), 1)
                ])), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", sf, [
                b(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[15] || (y[15] = u("span", { class: "d-row-k" }, "License", -1)),
                ge((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  E(c(o(Ci)(o(n).license)), 1)
                ], 8, af)), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", lf, [
                b(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[16] || (y[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                ge((a(), r("span", rf, [
                  E(c(o(n).type), 1)
                ])), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", uf, [
                b(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[18] || (y[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                ge((a(), r("span", df, [...y[17] || (y[17] = [
                  E("Private", -1)
                ])])), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", cf, [
                b(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[19] || (y[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                ge((a(), r("span", pf, [
                  E(c(o(Oo)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(_)?.entry_count ? (a(), r("div", ff, [
                b(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[20] || (y[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                ge((a(), r("span", mf, [
                  E(c(o(_).entry_count), 1)
                ])), [
                  [o(Oe)]
                ])
              ])) : m("", !0),
              o(_)?.size_bytes ? (a(), r("div", vf, [
                b(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[21] || (y[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                ge((a(), r("span", hf, [
                  E(c(o(an)(o(_).size_bytes)), 1)
                ])), [
                  [o(Oe)]
                ])
              ])) : m("", !0)
            ]),
            o(V) ? (a(), r("section", bf, [
              y[23] || (y[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", gf, [
                b(o(I), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                y[22] || (y[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                ge((a(), r("span", yf, [
                  E(c(o(V).id), 1)
                ])), [
                  [o(Oe)]
                ])
              ]),
              o(D)(o(V)) ? (a(), r("p", kf, c(o(D)(o(V)).replace(/^used/, "Used")), 1)) : m("", !0)
            ])) : m("", !0),
            (o(n)?.keywords || []).length ? (a(), r("section", wf, [
              y[24] || (y[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Cf, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o(_)?.dependencies || []).length ? (a(), r("section", Sf, [
              y[25] || (y[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", _f, [
                (a(!0), r(Z, null, ve(o(_).dependencies, (K, ce) => (a(), r("div", {
                  key: ce,
                  class: "km-dep"
                }, [
                  u("span", If, c(K.org) + "/" + c(K.name), 1),
                  u("span", $f, c(K.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o(_)?.lua_modules || []).length ? (a(), r("section", xf, [
              y[26] || (y[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Of, c(o(_).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", Lf, [
            u("div", Af, [
              u("button", {
                class: oe(["d-tab", { active: o(x) === "readme" }]),
                disabled: !o($) && !o(g),
                onClick: y[1] || (y[1] = (K) => x.value = "readme")
              }, "Readme", 10, zf),
              u("button", {
                class: oe(["d-tab", { active: o(x) === "overview" }]),
                onClick: y[2] || (y[2] = (K) => x.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: oe(["d-tab", { active: o(x) === "versions" }]),
                onClick: y[3] || (y[3] = (K) => x.value = "versions")
              }, [
                y[27] || (y[27] = E("Versions ", -1)),
                o(T).length ? (a(), r("span", Ef, c(o(T).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", Mf, [
              o(g) ? (a(), r("div", Pf, [
                b(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                y[28] || (y[28] = E(" Loading… ", -1))
              ])) : o(x) === "readme" ? (a(), r(Z, { key: 1 }, [
                o($) ? (a(), r("article", Rf, [
                  b(q, { source: o($) }, null, 8, ["source"])
                ])) : (a(), r("div", Tf, [
                  b(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  y[29] || (y[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(x) === "overview" ? (a(), r("div", Df, [
                o(F).length ? (a(), r("section", Vf, [
                  u("div", Bf, [
                    b(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    y[30] || (y[30] = E(" Environment ", -1)),
                    u("span", Ff, c(o(F).length), 1)
                  ]),
                  y[31] || (y[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", Uf, [
                    (a(!0), r(Z, null, ve(o(F), (K) => (a(), r("div", {
                      key: K.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", Hf, [
                        b(o(I), {
                          icon: o(d)(K, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", Nf, [
                        u("span", jf, c(o(B)(K)), 1),
                        o(p)(K) ? (a(), r("span", Kf, c(o(p)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(z).length || (o(_)?.requirements || []).length ? (a(), r("section", qf, [
                  u("div", Wf, [
                    b(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    y[32] || (y[32] = E(" Requires", -1))
                  ]),
                  y[33] || (y[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", Gf, [
                    o(z).length ? (a(!0), r(Z, { key: 0 }, ve(o(z), (K) => (a(), r("div", {
                      key: K.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", Yf, [
                        b(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", Zf, [
                        u("span", Xf, c(o(B)(K)), 1),
                        o(p)(K) ? (a(), r("span", Jf, c(o(p)(K)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Z, { key: 1 }, ve(o(_).requirements, (K, ce) => (a(), r("div", {
                      key: ce,
                      class: "d-field d-field-req"
                    }, [
                      u("span", Qf, [
                        b(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", em, [
                        u("span", tm, c(K.name), 1),
                        K.description ? (a(), r("span", nm, c(K.description), 1)) : m("", !0),
                        K.default ? (a(), r("span", om, "default: " + c(K.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", im, [
                    b(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    y[34] || (y[34] = E(" Provides", -1))
                  ]),
                  le.value.installed ? o(w).length ? (a(), r("div", dm, [
                    (a(!0), r(Z, null, ve(o(w), (K) => (a(), r("div", {
                      key: K.key
                    }, [
                      u("div", cm, [
                        b(o(I), {
                          icon: K.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        E(" " + c(K.label) + " ", 1),
                        u("span", pm, c(K.items.length), 1)
                      ]),
                      u("div", fm, [
                        (a(!0), r(Z, null, ve(K.items, (ce) => (a(), r("div", {
                          key: ce.id,
                          class: "d-entry"
                        }, [
                          u("div", mm, c(ce.meta && ce.meta.title || o(B)(ce)), 1),
                          u("div", vm, c(ce.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", um, "No registry entries.")) : (a(), r("div", sm, [
                    (o(_)?.entry_kinds || []).length ? (a(), r(Z, { key: 0 }, [
                      u("p", am, "Publishes " + c(o(_).entry_count || o(_).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", lm, c(o(_).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", rm, [...y[35] || (y[35] = [
                      E("See the ", -1),
                      u("strong", null, "Readme", -1),
                      E(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Z, { key: 3 }, [
                o(T).length ? (a(), r("div", bm, [
                  (a(!0), r(Z, null, ve(o(T), (K) => (a(), r("div", {
                    key: K.version,
                    class: "d-ver-row"
                  }, [
                    u("span", gm, c(K.version), 1),
                    K.create_time ? (a(), r("span", ym, c(o(Oo)(K.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    y[36] || (y[36] = u("span", { class: "km-grow" }, null, -1)),
                    K.download_count ? (a(), r("span", km, [
                      b(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      E(" " + c(o(wn)(K.download_count)), 1)
                    ])) : m("", !0),
                    K.size_bytes ? (a(), r("span", wm, c(o(an)(K.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", hm, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Sm = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, _m = { class: "km-first-boot-title" }, Im = {
  key: 0,
  class: "km-first-boot-msg"
}, $m = { class: "km-first-boot-list" }, xm = { class: "km-first-boot-name kx-cut" }, Om = { class: "km-first-boot-state" }, Lm = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, Am = {
  key: 1,
  class: "km-first-boot-msg"
}, zm = {
  key: 2,
  class: "km-first-boot-msg"
}, Em = {
  key: 3,
  class: "km-first-boot-msg"
}, Mm = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, Pm = { class: "km-first-boot-title" }, Tm = { class: "km-first-boot-list" }, Rm = { class: "km-first-boot-name kx-cut" }, Dm = { class: "km-first-boot-state" }, Vm = {
  key: 0,
  class: "km-first-boot-msg"
}, Bm = {
  key: 1,
  class: "km-first-boot-msg"
}, di = 3e3, Fm = /* @__PURE__ */ at({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = Eo(to), s = R(null);
    let i, l = !1, f = !1, v = di;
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
    }, O = H(() => {
      const x = t.run;
      return !x || x.status === "none" ? null : x.status === "running" ? x.active ? "running" : "interrupted" : (t.runRows || []).some(($) => $.status === "failed") ? "failed" : null;
    }), A = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function _() {
      try {
        const x = await n.firstBootStatus();
        if (l) return;
        s.value = x;
        const $ = x.retryable === !1 && x.modules.length === 0;
        x.configured && x.status !== "completed" && !$ ? (f = !0, v = x.status === "failed" ? Math.min(3e4, v * 2) : di, i = setTimeout(_, v)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout(_, v), v = Math.min(3e4, v * 2);
      }
    }
    return An(_), Xn(() => {
      l = !0, i && clearTimeout(i);
    }), (x, $) => (a(), r(Z, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Sm, [
        u("p", _m, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", Im, c(s.value.message), 1)) : m("", !0),
        u("ul", $m, [
          (a(!0), r(Z, null, ve(s.value.modules, (g) => (a(), r("li", {
            key: g.component,
            class: "km-first-boot-item"
          }, [
            b(o(I), {
              icon: h[g.status],
              class: oe(["km-i", g.status === "installing" && "spin", `km-first-boot-${g.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ge((a(), r("span", xm, [
              E(c(g.component), 1)
            ])), [
              [o(Oe)]
            ]),
            u("span", Om, c(k[g.status]), 1),
            g.status === "failed" ? (a(), re(Uo, {
              key: 0,
              code: g.code,
              detail: g.message
            }, null, 8, ["code", "detail"])) : g.message ? ge((a(), r("span", Lm, [
              E(c(g.message), 1)
            ])), [
              [o(Oe)]
            ]) : m("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", Am, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", zm, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", Em, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
      ])) : m("", !0),
      O.value ? (a(), r("section", Mm, [
        u("p", Pm, c(A[O.value]), 1),
        u("ul", Tm, [
          (a(!0), r(Z, null, ve(e.runRows, (g) => (a(), r("li", {
            key: g.component,
            class: "km-first-boot-item"
          }, [
            b(o(I), {
              icon: h[g.status],
              class: oe(["km-i", g.status === "installing" && O.value === "running" && "spin", `km-first-boot-${g.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            ge((a(), r("span", Rm, [
              E(c(g.component), 1)
            ])), [
              [o(Oe)]
            ]),
            u("span", Dm, c(g.needsSettings ? "Needs settings" : k[g.status]), 1),
            g.status === "failed" ? (a(), re(Uo, {
              key: 0,
              code: g.code,
              detail: g.detail,
              missing: g.missing
            }, null, 8, ["code", "detail", "missing"])) : m("", !0)
          ]))), 128))
        ]),
        O.value === "running" ? (a(), r("p", Vm, "Install and Update wait until these modules finish.")) : O.value === "interrupted" ? (a(), r("p", Bm, "Open setup and resume the install to finish the rest.")) : m("", !0)
      ])) : m("", !0)
    ], 64));
  }
}), Um = { class: "km-hub-auth-panel" }, Hm = { class: "km-hub-auth-row" }, Nm = {
  key: 0,
  class: "km-hub-auth-meta"
}, jm = {
  key: 1,
  class: "km-hub-auth-meta"
}, Km = {
  key: 2,
  class: "km-hub-auth-orgs"
}, qm = { class: "km-hub-auth-org-name" }, Wm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Gm = { class: "km-hub-auth-hint" }, Ym = ["href"], Zm = { class: "km-hub-auth-actions" }, Xm = /* @__PURE__ */ at({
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
      hubIdentity: v,
      hubTokenStored: h,
      hubTokenExpired: k,
      hubExpiry: O,
      saveHubToken: A,
      clearHubToken: _
    } = t.page;
    return (x, $) => (a(), r("div", Um, [
      $[5] || ($[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: oe(["km-hub-auth-active", o(k) && "is-expired"])
      }, [
        u("div", Hm, [
          b(o(I), {
            icon: o(k) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: oe(["km-i-sm", o(k) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            E(c(o(k) ? "Token expired" : "Token active"), 1),
            o(v) ? (a(), r(Z, { key: 0 }, [
              $[2] || ($[2] = E(" — ", -1)),
              u("strong", null, c(o(v)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", Nm, c(o(s).registry), 1)) : m("", !0),
        o(O) ? (a(), r("div", jm, "Expires " + c(o(O)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", Km, [
          $[3] || ($[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Z, null, ve(o(f), (g) => (a(), r("div", {
            key: g.id || g.name,
            class: "km-hub-auth-org"
          }, [
            b(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", qm, c(g.display_name || g.name), 1),
            g.role ? (a(), r("span", Wm, c(g.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", Gm, [
        E(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(Z, { key: 0 }, [
          E("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, Ym)
      ]),
      ge(u("input", {
        "onUpdate:modelValue": $[0] || ($[0] = (g) => Bt(i) ? i.value = g : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: $[1] || ($[1] = ys(
          //@ts-ignore
          (...g) => o(A) && o(A)(...g),
          ["enter"]
        ))
      }, null, 544), [
        [ki, o(i)]
      ]),
      u("div", Zm, [
        b(o(fe), {
          size: "small",
          disabled: o(l),
          onClick: o(A)
        }, {
          default: ne(() => [
            b(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: oe(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            E(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), re(o(fe), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o(_)
        }, {
          default: ne(() => [
            b(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            $[4] || ($[4] = E(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), Jm = { class: "km" }, Qm = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, ev = {
  key: 2,
  class: "km-denied"
}, tv = { class: "km-denied-box" }, nv = {
  key: 3,
  class: "km-scroll"
}, ov = {
  key: 1,
  class: "km-list"
}, iv = { class: "km-controls km-sec-bar-toolbar" }, sv = { class: "km-actions" }, av = { class: "km-actions-note" }, lv = {
  key: 0,
  class: "km-msg km-msg-info km-progress-card inst-progress"
}, rv = { class: "km-progress-head" }, uv = {
  class: "km-progress-live",
  role: "status",
  "aria-live": "polite"
}, dv = {
  key: 0,
  class: "km-progress-title"
}, cv = { class: "km-progress-stage" }, pv = {
  key: 1,
  class: "hub-tag kx-tag-sm km-progress-step"
}, fv = {
  key: 0,
  class: "km-elapsed",
  "aria-hidden": "true"
}, mv = ["aria-label", "aria-valuenow"], vv = {
  key: 0,
  class: "km-progress-hint",
  role: "status",
  "aria-live": "polite"
}, hv = { key: 0 }, bv = {
  key: 2,
  class: "km-msg km-msg-err"
}, gv = {
  key: 3,
  class: "km-msg km-msg-warn"
}, yv = {
  key: 4,
  class: "km-msg km-msg-err"
}, kv = {
  key: 5,
  class: "km-loading km-center",
  role: "status"
}, wv = { key: 0 }, Cv = { class: "hub-section-head" }, Sv = { class: "mod-grid" }, _v = { class: "mod-list" }, Iv = { class: "hub-section-head" }, $v = { class: "hub-section-title" }, xv = { class: "hub-section-sub" }, Ov = { class: "mod-grid" }, Lv = { class: "mod-list" }, Av = {
  key: 0,
  class: "km-installed"
}, zv = ["aria-expanded"], Ev = { class: "km-sub kx-cut" }, Mv = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Pv = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Tv = {
  key: 1,
  class: "inst-toolbar"
}, Rv = {
  key: 2,
  class: "inst-grid"
}, Dv = { class: "inst-list" }, Vv = ["onClick"], Bv = { class: "inst-icon" }, Fv = { class: "inst-main" }, Uv = { class: "inst-head" }, Hv = { class: "inst-name kx-cut" }, Nv = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, jv = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Kv = ["title"], qv = { class: "inst-text kx-cut" }, Wv = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, Gv = { class: "hub-tag kx-tag-sm inst-ver" }, Yv = { class: "inst-migs" }, Zv = { class: "inst-actions" }, Xv = ["disabled", "aria-label", "onClick"], Jv = ["disabled", "aria-label", "onClick"], Qv = ["title", "aria-label"], eh = ["disabled", "aria-label", "onClick"], th = ["title", "aria-label"], nh = { class: "km-modal-body" }, oh = { class: "km-uninstall-target" }, ih = { class: "km-mono" }, sh = { class: "km-dim" }, ah = {
  key: 0,
  class: "km-msg km-msg-err"
}, lh = {
  key: 0,
  class: "km-code"
}, rh = {
  key: 1,
  class: "km-mt"
}, uh = {
  key: 1,
  class: "km-msg km-msg-info"
}, dh = {
  key: 2,
  class: "km-running"
}, ch = {
  key: 3,
  class: "km-uninstall-preview"
}, ph = {
  key: 0,
  class: "km-msg"
}, fh = {
  key: 1,
  class: "km-preview-block"
}, mh = { class: "km-mono" }, vh = { class: "km-dim" }, hh = {
  key: 2,
  class: "km-preview-block"
}, bh = { class: "km-mono" }, gh = { class: "km-dim" }, yh = {
  key: 3,
  class: "km-preview-block"
}, kh = { class: "km-mono" }, wh = { class: "km-dim" }, Ch = {
  key: 4,
  class: "km-ledger"
}, Sh = { class: "km-ledger-step" }, _h = { class: "km-grow" }, Ih = { class: "km-chip" }, $h = {
  key: 0,
  class: "km-ledger-msg"
}, xh = {
  key: 5,
  class: "km-running"
}, Oh = { class: "km-grow km-running-label" }, Lh = { class: "km-dim" }, Ah = 168, zh = /* @__PURE__ */ at({
  __name: "modules",
  setup(e) {
    const t = jr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: v,
      hubError: h,
      hubTokenExpired: k,
      hubTokenActionLabel: O,
      showTokenPanel: A,
      selected: _,
      openDetail: x,
      installed: $,
      installedFilter: g,
      installedKindFilter: T,
      installedTotal: F,
      updateScanLoading: z,
      scanProgress: V,
      updateStage: D,
      updateOperationTitle: d,
      updateStepCounter: B,
      updateProgressPercent: p,
      updateReassurance: w,
      updateElapsedSec: J,
      updateProgressLabel: se,
      updateAllRunning: ae,
      updatingComponent: le,
      updateBusy: Q,
      updateAllError: y,
      availableUpdates: q,
      installedLoading: K,
      installedError: ce,
      installedOpen: Ce,
      catalog: _e,
      catalogLoading: Le,
      catalogError: he,
      browseFilter: be,
      sortBy: nt,
      availableItems: Fe,
      featured: Ue,
      sortedItems: $t,
      visibleInstalled: Re,
      catalogItemFor: ze,
      installedAccent: ft,
      installedIcon: mt,
      installedIsRoot: Ye,
      installedIsPrivate: vt,
      installedRole: lt,
      installedSummary: rt,
      installedCanUpdate: xt,
      installedUpdateDisabledReason: L,
      installedCanUninstall: U,
      installedUninstallDisabledReason: ee,
      installedMigrationSummary: ue,
      updateInfoForDep: Y,
      updateStatusLabel: ie,
      updateStatusIcon: C,
      updateStatusBusy: S,
      scanInstalledUpdates: M,
      updateInstalledDependency: X,
      updateAllAvailable: te,
      refreshAll: pe,
      installTarget: de,
      closeInstallDialog: Ze,
      onInstallChanged: ut,
      openUpdateDialog: Xe,
      uninstallDialogOpen: Je,
      uninstallDep: ht,
      uninstallPolicy: De,
      uninstallRunning: ye,
      uninstallPreviewLoading: ot,
      uninstallPreview: Ae,
      uninstallExecution: $e,
      uninstallCode: He,
      uninstallError: dt,
      uninstallRequiredBy: Jt,
      uninstallBlockedReason: it,
      uninstallActionBlockedReason: Nt,
      uninstallPhase: un,
      uninstallElapsedSec: dn,
      installRun: jt,
      installsLocked: bt,
      openUninstallDialog: cn,
      previewUninstall: Ne,
      executionStepLabel: st,
      runUninstall: Ot
    } = t, gt = H(() => ae.value || q.value.length > 0);
    function Lt(je) {
      const j = Y(je);
      return !!(j && j.status !== "current");
    }
    const ct = R(null), yt = R(null), Rt = H(() => [
      { label: "Refresh", action: () => {
        pe();
      }, disabled: K.value || Le.value },
      ...gt.value ? [{ label: "Scan updates again", action: () => {
        M();
      }, disabled: z.value || Q.value || K.value }] : [],
      { label: O.value, action: pt }
    ]);
    function At() {
      const je = ct.value?.getBoundingClientRect();
      je && (yt.value = { x: je.right - Ah, y: je.bottom + 4 });
    }
    function pt() {
      A.value = !0;
    }
    return (je, j) => (a(), r("div", Jm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: oe(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", Qm, [
        b(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        j[10] || (j[10] = E(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", ev, [
        u("div", tv, [
          b(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          j[11] || (j[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          j[12] || (j[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", nv, [
        o(_) ? (a(), re(Cm, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", ov, [
          b(Fm, {
            run: o(jt).run.value,
            "run-rows": o(jt).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", iv, [
              b(Qo, {
                modelValue: o(be),
                "onUpdate:modelValue": j[0] || (j[0] = (P) => Bt(be) ? be.value = P : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              b(o(Un), {
                modelValue: o(nt),
                "onUpdate:modelValue": j[1] || (j[1] = (P) => Bt(nt) ? nt.value = P : null),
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
              u("div", sv, [
                u("span", av, c(o(q).length ? `${o(q).length} update${o(q).length === 1 ? "" : "s"} available` : `${o(F)} installed`), 1),
                gt.value ? (a(), re(o(fe), {
                  key: 0,
                  size: "small",
                  disabled: o(bt) || o(Q) || o(z),
                  onClick: o(te)
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: o(ae) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(ae) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    j[13] || (j[13] = E(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), re(o(fe), {
                  key: 1,
                  size: "small",
                  disabled: o(z) || o(Q) || o(K) || o(F) === 0,
                  onClick: o(M)
                }, {
                  default: ne(() => [
                    b(o(I), {
                      icon: o(z) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(z) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    E(" " + c(o(z) && o(V) ? `Scanning ${o(V).done} / ${o(V).total}…` : "Scan updates"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: ct,
                  class: "km-more"
                }, [
                  b(o(fe), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!yt.value,
                    onClick: At
                  }, {
                    icon: ne(({ class: P }) => [
                      b(o(I), {
                        icon: "tabler:dots",
                        class: oe(P),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            (o(z) || o(Q)) && o(se) ? (a(), r("div", lv, [
              u("div", rv, [
                b(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                u("div", uv, [
                  o(d) ? (a(), r("span", dv, c(o(d)), 1)) : m("", !0),
                  u("span", cv, c(o(se)), 1),
                  o(B) ? (a(), r("span", pv, "Step " + c(o(B).index) + "/" + c(o(B).total), 1)) : m("", !0)
                ]),
                o(J) > 0 ? (a(), r("span", fv, c(o(J)) + "s", 1)) : m("", !0)
              ]),
              u("div", {
                class: "km-progress-track",
                role: "progressbar",
                "aria-label": o(se),
                "aria-valuenow": o(p) ?? void 0,
                "aria-valuemin": "0",
                "aria-valuemax": "100"
              }, [
                u("div", {
                  class: oe(["km-progress-fill", { indeterminate: o(p) === null }]),
                  style: Pt(o(p) !== null ? { width: `${o(p)}%` } : void 0)
                }, null, 6)
              ], 8, mv),
              o(w) ? (a(), r("div", vv, c(o(w)), 1)) : m("", !0)
            ])) : m("", !0),
            o(y) ? (a(), r("div", {
              key: 1,
              class: oe(["km-msg", o(y).kind === "warn" ? "km-msg-warn" : "km-msg-err"]),
              role: "alert"
            }, [
              b(o(I), {
                icon: o(y).kind === "warn" ? "tabler:alert-triangle" : "tabler:alert-circle",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              u("span", null, [
                E(c(o(y).message) + " ", 1),
                o(y).code ? (a(), r("code", hv, "(" + c(o(y).code) + ")", 1)) : m("", !0)
              ])
            ], 2)) : m("", !0),
            o(h) ? (a(), r("div", bv, c(o(h)), 1)) : m("", !0),
            !o(v) && o(k) ? (a(), r("div", gv, [
              j[15] || (j[15] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              b(o(fe), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: pt
              }, {
                default: ne(() => [...j[14] || (j[14] = [
                  E("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(he) ? (a(), r("div", yv, c(o(he)), 1)) : m("", !0),
            o(Le) || o(K) ? (a(), r("div", kv, [
              b(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              j[16] || (j[16] = E(" Loading the catalog… ", -1))
            ])) : o(Fe).length > 0 ? (a(), r(Z, { key: 6 }, [
              o(Ue).length ? (a(), r("div", wv, [
                u("div", Cv, [
                  b(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  j[17] || (j[17] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  j[18] || (j[18] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Sv, [
                  u("div", _v, [
                    (a(!0), r(Z, null, ve(o(Ue), (P) => (a(), re(ui, {
                      key: o(Wn)(P),
                      class: "feat-card",
                      module: P,
                      onOpen: (Ee) => o(x)(P)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              u("div", null, [
                u("div", Iv, [
                  b(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", $v, c(o(Ue).length ? "All modules" : "Available"), 1),
                  u("span", xv, c(o(Fe).length) + " available", 1)
                ]),
                u("div", Ov, [
                  u("div", Lv, [
                    (a(!0), r(Z, null, ve(o($t), (P) => (a(), re(ui, {
                      key: o(Wn)(P),
                      class: "mod-card",
                      module: P,
                      onOpen: (Ee) => o(x)(P)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(he) && o(_e).length === 0 ? (a(), re(Dn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(v) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(v) ? void 0 : "Set Hub token",
              onCta: pt
            }, null, 8, ["title", "hint", "cta"])) : !o(he) && o(be) ? (a(), re(Dn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(he) ? m("", !0) : (a(), re(Dn, {
              key: 9,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o($).length > 0 || o(ce) ? (a(), r("section", Av, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(Ce),
              onClick: j[2] || (j[2] = (P) => Ce.value = !o(Ce))
            }, [
              b(o(I), {
                icon: o(Ce) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              j[19] || (j[19] = u("span", { class: "km-h2" }, "Installed", -1)),
              ge((a(), r("span", Ev, [
                E(c(o(Re).length), 1),
                o(Re).length !== o(F) ? (a(), r(Z, { key: 0 }, [
                  E(" of " + c(o(F)), 1)
                ], 64)) : m("", !0),
                E(" module" + c(o(Re).length === 1 ? "" : "s"), 1)
              ])), [
                [o(Oe)]
              ]),
              o(q).length ? (a(), r("span", Mv, c(o(q).length) + " update" + c(o(q).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, zv),
            o(Ce) ? (a(), r(Z, { key: 0 }, [
              o(ce) ? (a(), r("div", Pv, c(o(ce)), 1)) : m("", !0),
              o($).length > 0 ? (a(), r("div", Tv, [
                b(Qo, {
                  modelValue: o(g),
                  "onUpdate:modelValue": j[3] || (j[3] = (P) => Bt(g) ? g.value = P : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                b(o(Un), {
                  modelValue: o(T),
                  "onUpdate:modelValue": j[4] || (j[4] = (P) => Bt(T) ? T.value = P : null),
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
              o(Re).length > 0 ? (a(), r("div", Rv, [
                u("div", Dv, [
                  (a(!0), r(Z, null, ve(o(Re), (P) => (a(), r("button", {
                    key: P.id,
                    class: oe(["inst-row", Lt(P) && "has-update"]),
                    style: Pt({ "--accent": o(ft)(P) }),
                    onClick: (Ee) => o(x)(P)
                  }, [
                    u("span", Bv, [
                      b(o(I), {
                        icon: o(mt)(P),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Fv, [
                      u("span", Uv, [
                        ge((a(), r("span", Hv, [
                          E(c(P.component), 1)
                        ])), [
                          [o(Oe)]
                        ]),
                        o(eo)(o(ze)(P.component)) ? (a(), r("span", Nv, "app")) : m("", !0),
                        u("span", {
                          class: oe(["hub-tag kx-tag-sm", o(Ye)(P) && "inst-common badge-installed"])
                        }, c(o(lt)(P)), 3),
                        o(vt)(P) ? (a(), r("span", jv, [
                          b(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          j[20] || (j[20] = E("private", -1))
                        ])) : m("", !0),
                        P.source ? (a(), r("span", {
                          key: 2,
                          class: oe(["hub-tag kx-tag-sm", P.source === "hub" && "inst-common"])
                        }, c(P.source), 3)) : m("", !0),
                        Lt(P) ? (a(), r("span", {
                          key: 3,
                          class: oe(["hub-tag kx-tag-sm inst-update", o(Y)(P)?.status]),
                          title: o(Y)(P)?.message || ""
                        }, [
                          b(o(I), {
                            icon: o(C)(P),
                            class: oe(o(S)(P) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          E(c(o(ie)(P)), 1)
                        ], 10, Kv)) : m("", !0)
                      ]),
                      ge((a(), r("span", qv, [
                        E(c(o(rt)(P)), 1)
                      ])), [
                        [o(Oe)]
                      ]),
                      o(Y)(P)?.message ? ge((a(), r("span", Wv, [
                        E(c(o(Y)(P)?.message), 1)
                      ])), [
                        [o(Oe)]
                      ]) : m("", !0)
                    ]),
                    u("span", Gv, c(o(_t)(P)), 1),
                    u("span", Yv, c(o(ue)(P)), 1),
                    u("div", Zv, [
                      o(Y)(P)?.status === "available" || o(S)(P) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(bt) || o(S)(P) || o(Q) || o(z),
                        "aria-label": `Update ${P.component}`,
                        onClick: Xt((Ee) => o(X)(P), ["stop"])
                      }, [
                        b(o(I), {
                          icon: o(C)(P),
                          class: oe(["km-i", o(S)(P) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, Xv)) : o(xt)(P) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(bt) || o(Q) || o(z),
                        "aria-label": `Open update planner for ${P.component}`,
                        onClick: Xt((Ee) => o(Xe)(P), ["stop"])
                      }, [
                        b(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Jv)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(L)(P),
                        "aria-label": `Cannot update ${P.component}: ${o(L)(P)}`
                      }, [
                        b(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Qv)),
                      o(U)(P) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        disabled: o(bt) || o(Q) || o(z),
                        "aria-label": `Uninstall ${P.component}`,
                        onClick: Xt((Ee) => o(cn)(P), ["stop"])
                      }, [
                        b(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, eh)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(ee)(P),
                        "aria-label": `Cannot uninstall ${P.component}: ${o(ee)(P)}`
                      }, [
                        b(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, th))
                    ]),
                    b(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Vv))), 128))
                ])
              ])) : o($).length > 0 ? (a(), re(Dn, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      yt.value ? (a(), re(ur, {
        key: 4,
        x: yt.value.x,
        y: yt.value.y,
        items: Rt.value,
        onClose: j[5] || (j[5] = (P) => yt.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      b(Fi, {
        open: o(A),
        "onUpdate:open": j[6] || (j[6] = (P) => Bt(A) ? A.value = P : null),
        anchor: ct.value,
        align: "right",
        width: 300
      }, {
        default: ne(() => [
          b(Xm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(de) ? (a(), re(_p, {
        key: 5,
        open: !0,
        mode: o(de).mode,
        component: o(de).component,
        version: o(de).version,
        "current-id": o(de).currentId,
        "catalog-item": o(de).catalogItem,
        "installed-dep": o(de).installedDep,
        onClose: o(Ze),
        onChanged: o(ut)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      b(o(Li), {
        visible: o(Je),
        "onUpdate:visible": j[9] || (j[9] = (P) => Bt(Je) ? Je.value = P : null),
        modal: "",
        header: "Uninstall module",
        closable: !o(ye),
        "dismissable-mask": !o(ye),
        "close-on-escape": !o(ye),
        class: "km-dialog",
        pt: { content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        footer: ne(() => [
          b(o(fe), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(ye),
            onClick: j[8] || (j[8] = (P) => Je.value = !1)
          }, {
            default: ne(() => [...j[33] || (j[33] = [
              E("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          b(o(fe), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(ye) || o(ot),
            onClick: o(Ne)
          }, {
            default: ne(() => [
              b(o(I), {
                icon: o(ot) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(ot) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              j[34] || (j[34] = E(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          b(o(fe), {
            size: "small",
            severity: "danger",
            disabled: !!o(Nt),
            title: o(Nt) || void 0,
            onClick: o(Ot)
          }, {
            default: ne(() => [
              b(o(I), {
                icon: o(ye) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(ye) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              j[35] || (j[35] = E(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ne(() => [
          u("div", nh, [
            u("p", oh, [
              j[21] || (j[21] = E(" Uninstall ", -1)),
              u("code", ih, c(o(ht)?.component), 1),
              u("span", sh, "(" + c(o(ht)?.id) + ")", 1)
            ]),
            u("div", null, [
              j[22] || (j[22] = u("label", { class: "km-label" }, "Migration policy", -1)),
              b(o(Un), {
                modelValue: o(De),
                "onUpdate:modelValue": j[7] || (j[7] = (P) => Bt(De) ? De.value = P : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              j[23] || (j[23] = u("p", { class: "km-req-desc" }, [
                E("Default "),
                u("code", { class: "km-mono" }, "block"),
                E(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                E(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(dt) ? (a(), r("div", ah, [
              o(He) ? (a(), r("span", lh, c(o(He)), 1)) : m("", !0),
              E(c(o(dt)) + " ", 1),
              o(Jt).length ? (a(), r("div", rh, "required by: " + c(o(Jt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(it) ? (a(), r("div", uh, [
              j[24] || (j[24] = u("strong", null, "Uninstall blocked:", -1)),
              E(" " + c(o(it)), 1)
            ])) : m("", !0),
            o(ot) ? (a(), r("div", dh, [
              b(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              j[25] || (j[25] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Ae) ? (a(), r("div", ch, [
              o(Ae).warnings?.length ? (a(), r("div", ph, [
                (a(!0), r(Z, null, ve(o(Ae).warnings, (P) => (a(), r("div", { key: P }, c(P), 1))), 128))
              ])) : m("", !0),
              o(Ae).removed?.length ? (a(), r("div", fh, [
                j[27] || (j[27] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Z, null, ve(o(Ae).removed, (P) => (a(), r("div", {
                  key: P.name || P.component,
                  class: "km-preview-row"
                }, [
                  b(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", mh, c(P.name || P.component), 1),
                  j[26] || (j[26] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", vh, c(P.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Ae).kept?.length ? (a(), r("div", hh, [
                j[29] || (j[29] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Z, null, ve(o(Ae).kept, (P) => (a(), r("div", {
                  key: P.name || P.component,
                  class: "km-preview-row"
                }, [
                  b(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", bh, c(P.name || P.component), 1),
                  j[28] || (j[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", gh, c(P.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Ae).kept_under_uncertainty?.length ? (a(), r("div", yh, [
                j[31] || (j[31] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Z, null, ve(o(Ae).kept_under_uncertainty, (P) => (a(), r("div", {
                  key: P.name || P.component,
                  class: "km-preview-row"
                }, [
                  b(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", kh, c(P.name || P.component), 1),
                  j[30] || (j[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", wh, c(P.reason || P.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o($e).length ? (a(), r("div", Ch, [
              j[32] || (j[32] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Z, null, ve(o($e), (P, Ee) => (a(), r("div", {
                key: `${P.step}-${Ee}`,
                class: oe(["km-ledger-row", P.status === "failed" || P.status === "rollback_failed" ? "km-ledger-bad" : P.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Sh, c(Ee + 1), 1),
                u("span", _h, c(o(st)(P)), 1),
                u("span", Ih, c(P.status), 1),
                P.message ? (a(), r("span", $h, c(P.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(ye) ? (a(), r("div", xh, [
              b(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Oh, c(o(un)), 1),
              u("span", Lh, c(o(dn)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Vh = {
  rootComponent: zh,
  plugins: [ms]
};
export {
  Vh as mountConfig
};
//# sourceMappingURL=lazy-mount-B8c3pkY3.js.map
