import { s as Ct, B as bt, a as Go, b as Wt, c as Yt, f as lt, R as mo, L as Zo, d as Ae, v as qt, e as xi, U as Oi, I as wo, g as Li, r as Yo, h as zi, i as Xo, j as Jo, C as Ai, k as Ei, S as Qo, _ as Mi, x as Zt, m as Ti, z as ei, n as zn, o as tn, T as nn, F as Pi, M as So, p as Ri, q as Di, Y as Vi, t as Bi, u as Fi, D as Ui, O as Hi, $ as ji, J as Ni, w as Kt, y as Ki, P as qi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as pe, createTextVNode as O, toDisplayString as c, resolveComponent as Oe, resolveDirective as bo, withDirectives as me, createBlock as ae, resolveDynamicComponent as ln, withCtx as J, createCommentVNode as b, normalizeClass as oe, computed as N, createVNode as v, Transition as ti, Fragment as Y, renderList as fe, normalizeProps as Wi, createSlots as ni, withModifiers as Rt, defineComponent as Ge, unref as o, ref as V, watch as Be, nextTick as Dt, onMounted as yn, onBeforeUnmount as Rn, normalizeStyle as Vt, onUnmounted as ho, useId as Gi, vModelText as oi, vShow as on, vModelCheckbox as Zi, withKeys as Yi, isRef as wt } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as Xi, m as An, r as rt, a as vo, b as rn, c as En, K as je, e as Ee, d as Jn, f as Ji, i as Co, u as Qi, g as Io, h as es, j as ts, k as Mn, l as ns, n as os, o as is, p as ss, q as as, t as ii, v as go, w as ls, x as rs, y as un, z as Dn, A as _n, B as he, C as us, D as ds, E as cs, F as ps, G as fs, H as Vn, I as dn, J as si, L as Gt, _ as _o } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
import { api as Bn, loadByTagName as ai, host as li, on as ms } from "@wippy-fe/proxy";
var Fn = {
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
    if (typeof e == "string") return Qn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qn(e, t) : void 0;
  }
}
function gs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ys(e) {
  if (Array.isArray(e)) return Qn(e);
}
function Qn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ks(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
Fn.render = ks;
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
      "p-badge-circle": Wt(n.value) && String(n.value).length === 1,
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
}, Cs = bt.extend({
  name: "badge",
  style: ws,
  classes: Ss
}), Is = {
  name: "BaseBadge",
  extends: Yt,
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
  style: Cs,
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
  return (t = _s(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function _s(e) {
  var t = $s(e, "string");
  return cn(t) == "symbol" ? t : t + "";
}
function $s(e, t) {
  if (cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ri = {
  name: "Badge",
  extends: Is,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return lt($o($o({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, xs = ["data-p"];
function Os(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [pe(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, xs);
}
ri.render = Os;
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
function pn(e) {
  "@babel/helpers - typeof";
  return pn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, pn(e);
}
function at(e, t, n) {
  return (t = zs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function zs(e) {
  var t = As(e, "string");
  return pn(t) == "symbol" ? t : t + "";
}
function As(e, t) {
  if (pn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (pn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Es = {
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
}, Ms = bt.extend({
  name: "button",
  style: Ls,
  classes: Es
}), Ts = {
  name: "BaseButton",
  extends: Yt,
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
  style: Ms,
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
function Ve(e, t, n) {
  return (t = Ps(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ps(e) {
  var t = Rs(e, "string");
  return fn(t) == "symbol" ? t : t + "";
}
function Rs(e, t) {
  if (fn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (fn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ce = {
  name: "Button",
  extends: Ts,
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
      return Go(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return lt(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return lt(Ve(Ve({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return lt(Ve(Ve({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Fn,
    Badge: ri
  },
  directives: {
    ripple: mo
  }
}, Ds = ["data-p"], Vs = ["data-p"];
function Bs(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), m = Oe("Badge"), h = bo("ripple");
  return e.asChild ? pe(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : me((a(), ae(ln(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: J(function() {
      return [pe(e.$slots, "default", {}, function() {
        return [e.loading ? pe(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : pe(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ds)) : b("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Vs)) : b("", !0), e.badge ? (a(), ae(m, {
          key: 3,
          value: e.badge,
          class: oe(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : b("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[h]]);
}
ce.render = Bs;
var yo = {
  name: "TimesIcon",
  extends: Ct
};
function Fs(e) {
  return Ns(e) || js(e) || Hs(e) || Us();
}
function Us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Hs(e, t) {
  if (e) {
    if (typeof e == "string") return eo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? eo(e, t) : void 0;
  }
}
function js(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ns(e) {
  if (Array.isArray(e)) return eo(e);
}
function eo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ks(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
yo.render = Ks;
var ui = {
  name: "WindowMaximizeIcon",
  extends: Ct
};
function qs(e) {
  return Ys(e) || Zs(e) || Gs(e) || Ws();
}
function Ws() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gs(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? to(e, t) : void 0;
  }
}
function Zs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ys(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Xs(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
ui.render = Xs;
var di = {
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
    if (typeof e == "string") return no(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? no(e, t) : void 0;
  }
}
function ta(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function na(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function oa(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
di.render = oa;
var ia = bt.extend({
  name: "focustrap-directive"
}), sa = xi.extend({
  style: ia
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
      aa(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xo(Object(n)).forEach(function(s) {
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
  return mn(t) == "symbol" ? t : t + "";
}
function ra(e, t) {
  if (mn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (mn(s) != "object") return s;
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
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(m) {
        m.forEach(function(h) {
          if (h.type === "childList" && !t.contains(document.activeElement)) {
            var y = function(L) {
              var $ = wo(L) ? wo(L, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? L : qt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : qt(L);
              return Wt($) ? $ : L.nextSibling && y(L.nextSibling);
            };
            Ae(y(h.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(m) {
        return l && l(m);
      }, t.$_pfocustrap_focusoutlistener = function(m) {
        return f && f(m);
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
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, m = f === void 0 ? "" : f, h = s.autoFocus, y = h === void 0 ? !1 : h, S = qt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !S && (S = qt(t, this.getComputedSelector(m))), Ae(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? qt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ae(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Zo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ae(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, m = i.firstFocusableSelector, h = m === void 0 ? "" : m, y = i.lastFocusableSelector, S = y === void 0 ? "" : y, L = function(C) {
        return Oi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: C?.bind(s)
        });
      }, $ = L(this.onFirstHiddenElementFocus), g = L(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = g, $.$_pfocustrap_focusableselector = h, $.setAttribute("data-pc-section", "firstfocusableelement"), g.$_pfocustrap_firsthiddenfocusableelement = $, g.$_pfocustrap_focusableselector = S, g.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(g);
    }
  }
});
function Lo() {
  zi({
    variableName: Yo("scrollbar.width").name
  });
}
function zo() {
  Li({
    variableName: Yo("scrollbar.width").name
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
}, fa = bt.extend({
  name: "dialog",
  style: da,
  classes: pa,
  inlineStyles: ca
}), ma = {
  name: "BaseDialog",
  extends: Yt,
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
}, ci = {
  name: "Dialog",
  extends: ma,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Zt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Zt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ti(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ae(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Zt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Ae(n, {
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Mi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
          var s = Jo(t.container), i = Ai(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, m = t.container.getBoundingClientRect(), h = m.left + l, y = m.top + f, S = Ei(), L = getComputedStyle(t.container), $ = parseFloat(L.marginLeft), g = parseFloat(L.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px"), y >= t.minY && y + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = y - g + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px", t.lastPageY = n.pageY, t.container.style.top = y - g + "px");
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
    ripple: mo,
    focustrap: ua
  },
  components: {
    Button: ce,
    Portal: Xo,
    WindowMinimizeIcon: di,
    WindowMaximizeIcon: ui,
    TimesIcon: yo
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
      ba(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ao(Object(n)).forEach(function(s) {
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
  return bn(t) == "symbol" ? t : t + "";
}
function va(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ga = ["data-p"], ya = ["aria-labelledby", "aria-modal", "data-p"], ka = ["id"], wa = ["data-p"];
function Sa(e, t, n, s, i, l) {
  var f = Oe("Button"), m = Oe("Portal"), h = bo("focustrap");
  return a(), ae(m, {
    appendTo: e.appendTo
  }, {
    default: J(function() {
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
      }, e.ptm("mask")), [v(ti, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: J(function() {
          return [e.visible ? me((a(), r("div", G({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? pe(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(S) {
              return l.maximize(S);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(Y, {
            key: 1
          }, [e.showHeader ? (a(), r("div", G({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [pe(e.$slots, "header", {
            class: oe(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ka)) : b("", !0)];
          }), u("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? pe(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
            }
          }, function() {
            return [v(f, G({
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
              icon: J(function(y) {
                return [pe(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), ae(ln(l.maximizeIconComponent), G({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : b("", !0), e.closable ? pe(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [v(f, G({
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
              icon: J(function(y) {
                return [pe(e.$slots, "closeicon", {}, function() {
                  return [(a(), ae(ln(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, y.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), u("div", G({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, Eo(Eo({}, e.contentProps), e.ptm("content"))), [pe(e.$slots, "default")], 16, wa), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [pe(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, ya)), [[h, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ga)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ci.render = Sa;
var pi = {
  name: "BlankIcon",
  extends: Ct
};
function Ca(e) {
  return xa(e) || $a(e) || _a(e) || Ia();
}
function Ia() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _a(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? oo(e, t) : void 0;
  }
}
function $a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xa(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Oa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ca(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
pi.render = Oa;
var fi = {
  name: "CheckIcon",
  extends: Ct
};
function La(e) {
  return Ma(e) || Ea(e) || Aa(e) || za();
}
function za() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Aa(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function Ea(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ma(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ta(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
fi.render = Ta;
var mi = {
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
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function Va(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ba(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Fa(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
mi.render = Fa;
var bi = {
  name: "SearchIcon",
  extends: Ct
};
function Ua(e) {
  return Ka(e) || Na(e) || ja(e) || Ha();
}
function Ha() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ja(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function Na(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ka(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function qa(e, t, n, s, i, l) {
  return a(), r("svg", G({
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
bi.render = qa;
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
}, Za = bt.extend({
  name: "iconfield",
  style: Wa,
  classes: Ga
}), Ya = {
  name: "BaseIconField",
  extends: Yt,
  style: Za,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, hi = {
  name: "IconField",
  extends: Ya,
  inheritAttrs: !1
};
function Xa(e, t, n, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [pe(e.$slots, "default")], 16);
}
hi.render = Xa;
var Ja = {
  root: "p-inputicon"
}, Qa = bt.extend({
  name: "inputicon",
  classes: Ja
}), el = {
  name: "BaseInputIcon",
  extends: Yt,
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
}, vi = {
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
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [pe(e.$slots, "default")], 16);
}
vi.render = tl;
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
}, il = bt.extend({
  name: "inputtext",
  style: nl,
  classes: ol
}), sl = {
  name: "BaseInputText",
  extends: gi,
  style: il,
  provide: function() {
    return {
      $pcInputText: this,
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
function al(e, t, n) {
  return (t = ll(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ll(e) {
  var t = rl(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function rl(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var yi = {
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
      return G(this.ptmi("root", {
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
  }, l.attrs), null, 16, ul);
}
yi.render = dl;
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
`, Mo = bt.extend({
  name: "virtualscroller",
  css: pl,
  style: cl
}), fl = {
  name: "BaseVirtualScroller",
  extends: Yt,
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
function sn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? To(Object(n), !0).forEach(function(s) {
      ki(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : To(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ki(e, t, n) {
  return (t = ml(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ml(e) {
  var t = bl(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function bl(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wi = {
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
      zn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = tn(this.element), this.defaultHeight = nn(this.element), this.defaultContentWidth = tn(this.content), this.defaultContentHeight = nn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var m = this.first, h = this.element, y = h.scrollTop, S = y === void 0 ? 0 : y, L = h.scrollLeft, $ = L === void 0 ? 0 : L, g = this.calculateNumItems(), k = g.numToleratedItems, C = this.getContentPosition(), j = this.itemSize, K = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 ? arguments[1] : void 0;
          return w <= te ? 0 : w;
        }, A = function(w, te, de) {
          return w * te + de;
        }, R = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: w,
            top: te,
            behavior: s
          });
        }, E = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, F = !1;
        i ? (E = {
          rows: K(t[0], k[0]),
          cols: K(t[1], k[1])
        }, R(A(E.cols, j[1], C.left), A(E.rows, j[0], C.top)), F = this.lastScrollPos.top !== S || this.lastScrollPos.left !== $, d = E.rows !== m.rows || E.cols !== m.cols) : (E = K(t, k), l ? R(A(E, j, C.left), S) : R($, A(E, j, C.top)), F = this.lastScrollPos !== (l ? $ : S), d = E !== m), this.isRangeChanged = d, F && (this.first = E);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), m = l ? t.every(function(j) {
          return j > -1;
        }) : t > -1;
        if (m) {
          var h = this.getRenderedRange(), y = h.first, S = h.viewport, L = function() {
            var K = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: K,
              top: A,
              behavior: i
            });
          }, $ = n === "to-start", g = n === "to-end";
          if ($) {
            if (l)
              S.first.rows - y.rows > t[0] ? L(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - y.cols > t[1] && L((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - y > t) {
              var k = (S.first - 1) * this.itemSize;
              f ? L(k, 0) : L(0, k);
            }
          } else if (g) {
            if (l)
              S.last.rows - y.rows <= t[0] + 1 ? L(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - y.cols <= t[1] + 1 && L((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - y <= t + 1) {
              var C = (S.first + 1) * this.itemSize;
              f ? L(C, 0) : L(0, C);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(L, $) {
        return Math.floor(L / ($ || L));
      }, n = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, m = f.scrollTop, h = f.scrollLeft;
        if (i)
          n = {
            rows: t(m, this.itemSize[0]),
            cols: t(h, this.itemSize[1])
          }, s = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var y = l ? h : m;
          n = t(y, this.itemSize), s = n + this.numItemsInViewport;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, m = function($, g) {
        return Math.ceil($ / (g || $));
      }, h = function($) {
        return Math.ceil($ / 2);
      }, y = t ? {
        rows: m(f, s[0]),
        cols: m(l, s[1])
      } : m(n ? l : f, s), S = this.d_numToleratedItems || (t ? [h(y.rows), h(y.cols)] : h(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, m = function(S, L, $) {
        var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + L + (S < $ ? 2 : 3) * $, g);
      }, h = n ? {
        rows: m(s.rows, l.rows, f[0]),
        cols: m(s.cols, l.cols, f[1], !0)
      } : m(s, l, f);
      this.last = h, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: l.rows
      }).map(function() {
        return Array.from({
          length: l.cols
        });
      }) : Array.from({
        length: l
      })), this.lazy && Promise.resolve().then(function() {
        var y;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : h, ((y = t.items) === null || y === void 0 ? void 0 : y.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [tn(t.element), nn(t.element)], f = l[0], m = l[1];
          (n || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || i) && (t.element.style.height = m < t.defaultHeight ? m + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), m = function(y, S) {
          return t.element.style[y] = S;
        };
        n || s ? (m("height", f), m("width", l)) : m("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, y, S) {
          var L = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = sn(sn({}, t.spacerStyle), ki({}, "".concat(h), (y || []).length * S + L + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, L) {
          return S * L;
        }, m = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = sn(sn({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(L, "px, 0)")
          });
        };
        if (s)
          m(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var h = f(l, this.itemSize);
          i ? m(h, 0) : m(0, h);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), m = function(le, M) {
        return le ? le > M ? le - M : le : 0;
      }, h = function(le, M) {
        return Math.floor(le / (M || le));
      }, y = function(le, M, q, _, Q, T) {
        return le <= Q ? Q : T ? q - _ - Q : M + Q - 1;
      }, S = function(le, M, q, _, Q, T, B, Z) {
        if (le <= T) return 0;
        var ee = Math.max(0, B ? le < M ? q : le - T : le > M ? q : le - 2 * T), ie = n.getLast(ee, Z);
        return ee > ie ? ie - Q : ee;
      }, L = function(le, M, q, _, Q, T) {
        var B = M + _ + 2 * Q;
        return le >= Q && (B += Q + 1), n.getLast(B, T);
      }, $ = m(s.scrollTop, f.top), g = m(s.scrollLeft, f.left), k = i ? {
        rows: 0,
        cols: 0
      } : 0, C = this.last, j = !1, K = this.lastScrollPos;
      if (i) {
        var A = this.lastScrollPos.top <= $, R = this.lastScrollPos.left <= g;
        if (!this.appendOnly || this.appendOnly && (A || R)) {
          var E = {
            rows: h($, this.itemSize[0]),
            cols: h(g, this.itemSize[1])
          }, d = {
            rows: y(E.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: y(E.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R)
          };
          k = {
            rows: S(E.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: S(E.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], R, !0)
          }, C = {
            rows: L(E.rows, k.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: L(E.cols, k.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, j = k.rows !== this.first.rows || C.rows !== this.last.rows || k.cols !== this.first.cols || C.cols !== this.last.cols || this.isRangeChanged, K = {
            top: $,
            left: g
          };
        }
      } else {
        var F = l ? g : $, p = this.lastScrollPos <= F;
        if (!this.appendOnly || this.appendOnly && p) {
          var w = h(F, this.itemSize), te = y(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          k = S(w, te, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), C = L(w, k, this.last, this.numItemsInViewport, this.d_numToleratedItems), j = k !== this.first || C !== this.last || this.isRangeChanged, K = F;
        }
      }
      return {
        first: k,
        last: C,
        isRangeChanged: j,
        scrollPos: K
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), s = n.first, i = n.last, l = n.isRangeChanged, f = n.scrollPos;
      if (l) {
        var m = {
          first: s,
          last: i
        };
        if (this.setContentPosition(m), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", m), this.lazy && this.isPageChanged(s)) {
          var h, y, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, L = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          L && this.$emit("lazy-load", S), this.lazyLoadState = S;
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
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [tn(t.element), nn(t.element)], f = l[0], m = l[1], h = f !== t.defaultWidth, y = m !== t.defaultHeight, S = n ? h || y : i ? h : s ? y : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = m, t.defaultContentWidth = tn(t.content), t.defaultContentHeight = nn(t.content), t.init());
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
      return sn({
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
    SpinnerIcon: Fn
  }
}, hl = ["tabindex"];
function vl(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon");
  return e.disabled ? (a(), r(Y, {
    key: 1
  }, [pe(e.$slots, "default"), pe(e.$slots, "content", {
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
  }, e.ptmi("root")), [pe(e.$slots, "content", {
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
    }, e.ptm("content")), [(a(!0), r(Y, null, fe(l.loadedItems, function(m, h) {
      return pe(e.$slots, "item", {
        key: h,
        item: m,
        options: l.getOptions(h)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", G({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Y, {
    key: 0
  }, fe(i.loaderArr, function(m, h) {
    return pe(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : b("", !0), pe(e.$slots, "loadingicon", {}, function() {
    return [v(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, hl));
}
wi.render = vl;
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
}, kl = bt.extend({
  name: "select",
  style: gl,
  classes: yl
}), wl = {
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
  style: kl,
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
function Sl(e) {
  return $l(e) || _l(e) || Il(e) || Cl();
}
function Cl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Il(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function _l(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $l(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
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
      Pt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Pt(e, t, n) {
  return (t = xl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function xl(e) {
  var t = Ol(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function Ol(e, t) {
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Zt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Kt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Kt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Kt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? Kt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Kt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Kt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ae(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Ae(n.$refs.focusInput);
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
      if (ji())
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
          !s && Ni(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Ae(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Wt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? qt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Zo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ae(n);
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Ae(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Zt.set("overlay", t, this.$primevue.config.zIndex.overlay), Qo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Ae(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Ae(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Zt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Fi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Jo(this.$el) + "px", Ui(this.overlay, this.$el));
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
        n && zn(n) && (this.labelClickListener = function() {
          Ae(t.$refs.focusInput);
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
      return Wt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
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
      return So(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? So(this.visibleOptions.slice(0, t), function(i) {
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
      return Wt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        return f && f.forEach(function(m) {
          return s.push(m);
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
            var m = t.getOptionGroupChildren(f), h = m.filter(function(y) {
              return s.includes(y);
            });
            h.length > 0 && l.push(Ro(Ro({}, f), {}, Pt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Sl(h))));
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
      return Wt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return lt(Pt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return lt(Pt(Pt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return lt(Pt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return lt(Pt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: mo
  },
  components: {
    InputText: yi,
    VirtualScroller: wi,
    Portal: Xo,
    InputIcon: vi,
    IconField: hi,
    TimesIcon: yo,
    ChevronDownIcon: mi,
    SpinnerIcon: Fn,
    SearchIcon: bi,
    CheckIcon: fi,
    BlankIcon: pi
  }
}, Ll = ["id", "data-p"], zl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Al = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], El = ["data-p"], Ml = ["id"], Tl = ["id"], Pl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Rl(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), m = Oe("InputText"), h = Oe("SearchIcon"), y = Oe("InputIcon"), S = Oe("IconField"), L = Oe("CheckIcon"), $ = Oe("BlankIcon"), g = Oe("VirtualScroller"), k = Oe("Portal"), C = bo("ripple");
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
  }, e.ptm("label")), null, 16, zl)) : (a(), r("span", G({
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
  }, e.ptm("label")), [pe(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var j;
    return [O(c(l.label === "p-emptylabel" ? " " : (j = l.label) !== null && j !== void 0 ? j : "empty"), 1)];
  })], 16, Al)), l.isClearIconVisible ? pe(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), ae(ln(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), u("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? pe(e.$slots, "loadingicon", {
    key: 0,
    class: oe(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), ae(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : pe(e.$slots, "dropdownicon", {
    key: 1,
    class: oe(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), ae(ln(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(k, {
    appendTo: e.appendTo
  }, {
    default: J(function() {
      return [v(ti, G({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: J(function() {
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
          }), null, 16), pe(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [v(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: J(function() {
              return [v(m, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: J(function() {
                  return [pe(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), ae(h, Wi(G({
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
          }), c(l.filterResultMessageText), 17)], 16)) : b("", !0), u("div", G({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [v(g, G({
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
            content: J(function(j) {
              var K = j.styleClass, A = j.contentRef, R = j.items, E = j.getItemOptions, d = j.contentStyle, F = j.itemSize;
              return [u("ul", G({
                ref: function(w) {
                  return l.listRef(w, A);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), K],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Y, null, fe(R, function(p, w) {
                return a(), r(Y, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(w, E))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [pe(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(w, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Tl)) : me((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(w, E)
                  }),
                  style: {
                    height: F ? F + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, E)),
                  onMousedown: function(de) {
                    return l.onOptionSelect(de, p);
                  },
                  onMousemove: function(de) {
                    return l.onOptionMouseMove(de, l.getOptionIndex(w, E));
                  },
                  onClick: t[8] || (t[8] = Rt(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(w, E),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, E, w, "option")), [e.checkmark ? (a(), r(Y, {
                  key: 0
                }, [l.isSelected(p) ? (a(), ae(L, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), ae($, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), pe(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(w, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Pl)), [[C]])], 64);
              }), 128)), i.filterValue && (!R || R && R.length === 0) ? (a(), r("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [pe(e.$slots, "emptyfilter", {}, function() {
                return [O(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [pe(e.$slots, "empty", {}, function() {
                return [O(c(l.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, Ml)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: J(function(j) {
              var K = j.options;
              return [pe(e.$slots, "loader", {
                options: K
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), pe(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), r("span", G({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : b("", !0), u("span", G({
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
          }), null, 16)], 16, El)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Ll);
}
xn.render = Rl;
const Dl = ["role"], Vl = { class: "kx-empty-title" }, Bl = {
  key: 0,
  class: "kx-empty-sub"
}, $n = /* @__PURE__ */ Ge({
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
        v(o(I), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", Vl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Bl, [
        pe(t.$slots, "hint", {}, () => [
          O(c(e.hint), 1)
        ])
      ])) : b("", !0),
      e.cta ? (a(), ae(o(ce), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, ni({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: J(({ class: s }) => [
            v(o(I), {
              icon: e.ctaIcon,
              class: oe(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : b("", !0)
    ], 8, Dl));
  }
}), Fl = ["disabled", "onClick"], Ul = /* @__PURE__ */ Ge({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = V(null), l = V(null), f = V({ left: "0px", top: "0px", visibility: "hidden" });
    let m = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), k = l.value?.getBoundingClientRect();
      if (!g || !k) return;
      const C = Math.max(0, Math.min(n.x - g.left, g.width - k.width)), j = Math.max(0, Math.min(n.y - g.top, g.height - k.height));
      f.value = { left: `${C}px`, top: `${j}px`, visibility: "visible" };
    }
    function y() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(g) {
      const k = y();
      if (!k.length) return;
      const C = k.indexOf(document.activeElement), j = g === "first" ? 0 : g === "last" ? k.length - 1 : (C + g + k.length) % k.length;
      k[j]?.focus();
    }
    function L(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), S(1)) : g.key === "ArrowUp" ? (g.preventDefault(), S(-1)) : g.key === "Home" ? (g.preventDefault(), S("first")) : g.key === "End" ? (g.preventDefault(), S("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), S(g.shiftKey ? -1 : 1));
    }
    function $(g) {
      g.action(), s("close");
    }
    return Be(() => [n.x, n.y], () => {
      Dt(h);
    }), yn(() => {
      m = document.activeElement instanceof HTMLElement ? document.activeElement : null, Dt(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), Rn(() => {
      window.removeEventListener("resize", h), m?.focus?.();
    }), (g, k) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: k[2] || (k[2] = (C) => s("close")),
      onContextmenu: k[3] || (k[3] = Rt((C) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: Vt(f.value),
        onClick: k[0] || (k[0] = Rt(() => {
        }, ["stop"])),
        onContextmenu: k[1] || (k[1] = Rt(() => {
        }, ["prevent", "stop"])),
        onKeydown: L
      }, [
        (a(!0), r(Y, null, fe(e.items, (C, j) => (a(), r("button", {
          key: j,
          type: "button",
          role: "menuitem",
          class: oe(["kx-ctx-item", { danger: C.danger }]),
          disabled: C.disabled,
          onClick: (K) => $(C)
        }, c(C.label), 11, Fl))), 128))
      ], 36)
    ], 544));
  }
}), Hl = { class: "kx-search" }, jl = ["aria-label", "value", "placeholder"], Do = /* @__PURE__ */ Ge({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Hl, [
      v(o(I), {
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
      }, null, 40, jl),
      e.modelValue ? (a(), r("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: i[1] || (i[1] = (l) => n("update:modelValue", ""))
      }, [
        v(o(I), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : b("", !0)
    ]));
  }
}), an = "data-kx-cut-title";
function Nl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Gn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Nl(e))
    e.hasAttribute(an) || e.setAttribute(an, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(an)) {
    const s = e.getAttribute(an) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(an);
  }
}
const Ce = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Gn(e, n.text)), n.observer.observe(e)), Gn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Gn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Kl = 2e3;
function Vo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), m = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(m, s - t - f)), y = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), L = y < e.requestedMaxHeight && S > y ? "above" : "below", $ = L === "above" ? S : y, g = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), k = Math.min(Math.max(0, e.panelHeight ?? g), g), C = L === "above" ? e.anchor.top - n - k : e.anchor.bottom + n, j = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - j.left),
    width: Math.round(f),
    maxHeight: g,
    side: L,
    top: Math.round(C - j.top)
  };
}
const Si = /* @__PURE__ */ Ge({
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
    const n = e, s = t, i = V(null), l = V({ position: "fixed", visibility: "hidden" });
    function f() {
      const C = n.anchor, j = i.value;
      if (!C || !j) return;
      const K = C.getBoundingClientRect(), A = n.width === "anchor" ? Math.max(n.minWidth, K.width) : Math.max(n.minWidth, n.width), R = {
        anchor: K,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: A,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, E = Vo(R);
      Object.assign(j.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${E.width}px`,
        maxHeight: `${E.maxHeight}px`,
        visibility: "hidden"
      });
      const d = j.getBoundingClientRect(), F = Vo({
        ...R,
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
    let m = null, h = !1;
    function y() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (m = new ResizeObserver(y), i.value && m.observe(i.value), n.anchor && m.observe(n.anchor));
    }
    function L() {
      m?.disconnect(), m = null, h = !1;
    }
    Be(() => n.open, async (C) => {
      L(), C && (l.value = { position: "fixed", visibility: "hidden" }, await Dt(), f(), S());
    }, { immediate: !0 });
    function $(C) {
      if (!n.open) return;
      const j = C.composedPath();
      i.value && j.includes(i.value) || n.anchor && j.includes(n.anchor) || s("update:open", !1);
    }
    function g(C) {
      !n.open || C.key !== "Escape" || (C.preventDefault(), C.stopImmediatePropagation(), s("update:open", !1));
    }
    function k() {
      n.open && f();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", g, !0), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), Rn(() => {
      L(), document.removeEventListener("click", $), document.removeEventListener("keydown", g, !0), window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
    }), (C, j) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Vt(l.value)
    }, [
      pe(C.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function ql(e, t) {
  if (e && typeof e == "object") {
    const n = e, s = n.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const ro = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Wl(e) {
  const t = e.meta?.type || "";
  return t && ro[t] ? t : e.kind;
}
function Gl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Zl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Yl(e, t) {
  return String(e.meta?.icon || t);
}
function ut(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function uo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Xl(e) {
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
      const m = s.split("/");
      t.set(s, {
        id: s,
        namespace: m.length > 1 ? m[0] : "",
        name: m[m.length - 1] || s,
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
function Jl({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: m }) {
  const h = V(null), y = V(null), S = V(""), L = V([]), $ = V(!1), g = V("readme"), k = V([]), C = N(() => L.value.filter((q) => q.kind === "env.variable")), j = N(() => L.value.filter((q) => q.kind === "ns.requirement")), K = N(() => {
    const q = {};
    for (const _ of L.value) {
      if (_.kind === "env.variable" || _.kind === "ns.requirement") continue;
      const Q = Wl(_);
      (q[Q] ||= []).push(_);
    }
    return Object.entries(q).map(([_, Q]) => ({
      key: _,
      label: ro[_]?.label || _,
      icon: ro[_]?.icon || "tabler:point",
      items: Q
    })).sort((_, Q) => Q.items.length - _.items.length);
  }), A = N(() => k.value.find((q) => q.version === h.value?.version) || k.value[0]), R = N(() => h.value ? s(h.value.component) : void 0), E = N(() => !!(R.value && i(R.value))), d = N(() => R.value && !i(R.value) ? l(R.value) : ""), F = N(() => !!(R.value && f(R.value))), p = N(() => An(y.value) || !!(R.value && m(R.value)));
  async function w(q) {
    try {
      const _ = t.value.find((B) => B.component === q);
      return _?.entries ? _.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((B) => B.component === q)?.entries || [];
    } catch (_) {
      return ut("modules:entries", _), [];
    }
  }
  async function te(q, _) {
    if (_ && _.full_name) return _;
    const Q = n.value.find((T) => En(T, q));
    if (Q) return Q;
    try {
      const T = q.split("/").pop() || q, Z = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((ee) => En(ee, q));
      if (Z) return Z;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function de(q) {
    const _ = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : vo(q), Q = s(_), T = "full_name" in q ? q : void 0;
    h.value = {
      component: _,
      label: T ? rn(T) : _,
      description: T?.description || "",
      version: Q ? rt(Q) : String(T?.latest_version || ""),
      installed: !!Q,
      installedId: Q?.id
    }, y.value = T || null, S.value = "", L.value = [], k.value = [], g.value = "readme", $.value = !0;
    try {
      const [B, Z, ee, ie] = await Promise.all([
        te(_, T),
        e.getReadme(_).then((ne) => ne.content || "").catch(() => ""),
        Q ? w(_) : Promise.resolve([]),
        e.listVersions(_).then((ne) => ne.items || []).catch(() => [])
      ]);
      y.value = B, S.value = Z, L.value = ee, k.value = ie, h.value && (h.value = {
        ...h.value,
        label: rn(B),
        description: B.description || h.value.description,
        version: Q ? rt(Q) : String(B.latest_version || h.value.version)
      }), Z || (g.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function le() {
    h.value = null;
  }
  async function M() {
    if (!h.value) return;
    const q = h.value.component, _ = s(q);
    h.value = {
      ...h.value,
      installed: !!_,
      installedId: _?.id,
      version: _ ? rt(_) : h.value.version
    }, L.value = _ ? await w(q) : [];
  }
  return {
    selected: h,
    selectedModule: y,
    detailReadme: S,
    detailEntries: L,
    detailLoading: $,
    detailTab: g,
    detailVersions: k,
    envVars: C,
    requirements: j,
    detailGroups: K,
    versionMeta: A,
    selectedInstalledDep: R,
    selectedCanUpdate: E,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: F,
    selectedIsPrivate: p,
    loadEntriesFor: w,
    findModule: te,
    openDetail: de,
    closeDetail: le,
    refreshSelectedDetail: M
  };
}
const Ql = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function er(e, t) {
  const n = V(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Be(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), ho(l);
  const f = N(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), m = N(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: m };
}
function Fo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function tr({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: m, showToast: h, notifyModulesChanged: y }) {
  const S = V(!1), L = V(null), $ = V("block"), g = V(!1), k = V(!1), C = V(null), j = V(null), K = V([]), A = V(null), R = V(null), E = V([]), { phase: d, elapsedSec: F } = er(g, Ql), p = N(() => {
    const q = n.value;
    return !t.value?.installed || !q || s(q) ? "" : i(q);
  }), w = N(() => L.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Fo(j.value) : R.value && !C.value ? R.value : C.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), te = N(() => L.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Fo(j.value) : "" : "No module selected.");
  async function de(q) {
    l(q) && (L.value = q, $.value = "block", A.value = null, R.value = null, E.value = [], C.value = null, j.value = null, K.value = [], S.value = !0, le());
  }
  async function le() {
    const q = L.value;
    if (q) {
      k.value = !0, A.value = null, R.value = null, E.value = [], C.value = null, j.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, dry_run: !0, migration_policy: $.value });
        C.value = _.preview || _.payload?.preview || null, j.value = _.applicable === !1 ? _.blocked ?? null : null, !C.value && !j.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (_) {
        if (_ instanceof je && _.code === "NOT_FOUND") {
          S.value = !1, L.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await m();
          return;
        }
        ut("modules:uninstall-preview", _), _ instanceof je && (A.value = _.code), R.value = Ee(_, "uninstall preview failed");
      } finally {
        k.value = !1;
      }
    }
  }
  async function M() {
    const q = L.value;
    if (!(!q || te.value)) {
      g.value = !0, A.value = null, R.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, migration_policy: $.value });
        K.value = Jn(_), h("ok", `Module uninstalled: ${q.id}`), y(), await f(), await m();
      } catch (_) {
        if (ut("modules:uninstall", _), _ instanceof je && (A.value = _.code, E.value = Ji(_.details), K.value = Jn(_.details), _.code === "NOT_FOUND")) {
          S.value = !1, L.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await m();
          return;
        }
        R.value = Ee(_, "uninstall failed");
      } finally {
        g.value = !1;
      }
    }
  }
  return Be($, () => {
    S.value && L.value && !g.value && le();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: L,
    uninstallPolicy: $,
    uninstallRunning: g,
    uninstallPreviewLoading: k,
    uninstallPreview: C,
    uninstallExecution: K,
    uninstallCode: A,
    uninstallError: R,
    uninstallRequiredBy: E,
    uninstallPhase: d,
    uninstallElapsedSec: F,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: w,
    uninstallActionBlockedReason: te,
    openUninstallDialog: de,
    previewUninstall: le,
    runUninstall: M
  };
}
function St(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function nr(e) {
  for (const t of e.plans || []) {
    const n = St(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Tn(e, t, n = !1) {
  const s = "plans" in t ? nr(t) : St(t);
  if (s) throw new je("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new je("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new je("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Pn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const co = "kickside/kickside", Je = "keeper/keeper", ko = "0.5.116", or = `>=${ko}`, Ci = { includeEntries: !1, includeMigrations: !1 };
function Ii(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function On(e) {
  const t = Ii(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function _i(e) {
  return e.modules?.find((t) => t.name === Je && t.installed !== !1);
}
async function po(e) {
  const t = await e.listDependencies(Ci), n = _i(t);
  if (On(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Je && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${ko} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Uo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function ir(e, t) {
  const n = Pn(e), s = Pn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((m) => m.name === l.name || !l.name.includes(":") && m.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Uo(f[0].value) !== Uo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const $i = `Update Keeper to ${ko} or newer first, then retry the KickSide update.`;
async function sr(e, t, n) {
  const s = t.root, i = On(n) ? `>=${Ii(n)}` : or, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Je, version: i, parameters: Pn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], m = f && St(f);
  if (m) throw new Error(`Keeper: ${m}`);
  const h = l.install_payload?.dependencies, y = h?.[0], S = f?.graph?.find(($) => $.module === Je)?.version, L = new Map(t.state.modules?.map(($) => [$.name, $.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || y?.component !== Je || y.id !== s.id || y.version !== i || !ir(s.parameters, y.parameters) || !On(S) || f?.graph?.some(($) => $.module !== Je && L.get($.module) !== $.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${$i}`);
  await Tn(e, l);
  for (let $ = 0; $ < 12; $++) {
    try {
      const g = await e.listDependencies(Ci), k = _i(g), C = await e.securityProjectionStatus();
      if (k?.version && On(k.version) && C.current) return k.version;
    } catch {
    }
    $ < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function ar({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: m, refreshSelectedDetail: h }) {
  const y = V({}), S = V(!1), L = V(!1), $ = V(null);
  let g = !1;
  const k = N(() => t.value.filter((T) => {
    const B = E(T);
    return s(T) && i(T) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && A(B.latestVersion, rt(T));
  }));
  function C(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function j(T, B) {
    const Z = C(T), ee = C(B), ie = Math.max(Z.length, ee.length);
    for (let ne = 0; ne < ie; ne++) {
      const ve = Z[ne] || 0, ge = ee[ne] || 0;
      if (ve !== ge) return ve > ge ? 1 : -1;
    }
    return String(T || "").localeCompare(String(B || ""));
  }
  function K(T = []) {
    const B = T.find((Z) => Z.is_latest) || T[0];
    return String(B?.version || "");
  }
  function A(T, B) {
    return !!(T && B && T !== B && j(T, B) > 0);
  }
  function R(T) {
    const B = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function E(T) {
    return T?.component && y.value[T.component] || null;
  }
  function d(T, B) {
    const Z = y.value[T];
    y.value = {
      ...y.value,
      [T]: {
        component: T,
        currentVersion: B.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Z?.latestVersion ?? "",
        status: B.status ?? Z?.status ?? "current",
        message: B.message
      }
    };
  }
  function F(T) {
    const B = E(T);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(T) {
    const B = E(T)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function w(T) {
    const B = E(T)?.status;
    return B === "planning" || B === "updating";
  }
  async function te() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const T = {};
    let B = 0, Z = 0;
    try {
      for (const ee of t.value) {
        if (!s(ee) || !i(ee)) continue;
        const ie = rt(ee);
        try {
          const ne = await e.listVersions(ee.component), ve = K(ne.items), ge = A(ve, ie) ? "available" : "current";
          ge === "available" && B++, T[ee.component] = { component: ee.component, currentVersion: ie, latestVersion: ve, status: ge }, y.value = { ...T };
        } catch (ne) {
          Z++, T[ee.component] = {
            component: ee.component,
            currentVersion: ie,
            latestVersion: "",
            status: "failed",
            message: Ee(ne, "version scan failed")
          }, y.value = { ...T };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function de(T, B) {
    const Z = T.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const ee = await e.planInstall({ id: T.dependencyId, component: Z, version: B, migration_policy: "up" }), ie = St(ee);
      return ie ? (d(Z, { status: "blocked", message: ie }), null) : ee;
    } catch (ee) {
      const ie = Ee(ee, "update plan failed");
      return d(Z, { status: "failed", message: ie }), null;
    }
  }
  async function le(T) {
    const B = y.value[Je]?.latestVersion;
    d(Je, { currentVersion: T.active, status: "planning" });
    try {
      const Z = await sr(e, T, B);
      d(Je, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(Je, { status: "failed", message: Ee(Z, "Keeper update failed") }), Z;
    }
  }
  async function M(T) {
    if (!e || !T.component || L.value || g) return !1;
    g = !0;
    let B = !1;
    try {
      let Z = E(T);
      if (!Z) {
        const ve = rt(T), ge = await e.listVersions(T.component), Me = K(ge.items);
        Z = {
          component: T.component,
          currentVersion: ve,
          latestVersion: Me,
          status: A(Me, ve) ? "available" : "current"
        }, d(T.component, Z);
      }
      if (!Z.latestVersion || !A(Z.latestVersion, rt(T))) return !0;
      const ee = R(Z.latestVersion), ie = T.component === co ? await po(e) : null;
      let ne = await de(T, ee);
      if (!ne) return !1;
      if (ie && (await le(ie), B = !0, ne = await de(T, ee), !ne)) {
        const ve = E(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${ve}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Tn(e, ne), d(T.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), B || f(), !0;
    } catch (Z) {
      const ee = Ee(Z, "update failed");
      return d(T.component, { status: "failed", message: B ? `Keeper was updated. ${ee}` : ee }), !1;
    } finally {
      try {
        B && (f(), await q());
      } finally {
        g = !1;
      }
    }
  }
  async function q() {
    try {
      await m(), await h();
    } catch (T) {
      l("error", `Module status could not be refreshed: ${Ee(T, "refresh failed")}`);
    }
  }
  async function _(T, B) {
    for (const ie of T) d(ie.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: T.map((ie) => ({
        id: ie.dependencyId,
        component: ie.component,
        version: R(E(ie).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ee = /* @__PURE__ */ new Map();
    for (const ie of Z.plans) {
      const ne = St(ie);
      ne && ee.set(ie.dependency?.component || "Unknown module", ne);
    }
    if (!Z.applicable || ee.size) {
      for (const ne of T) d(ne.component, {
        status: ee.has(ne.component) ? "blocked" : "skipped",
        message: ee.get(ne.component) || "Batch not applied because its plan is blocked"
      });
      const ie = ee.size ? [...ee].map(([ne, ve]) => `${ne}: ${ve}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return $.value = {
        message: B ? `Keeper was updated. ${ie}` : ie,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", $.value.message), null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new je("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function Q() {
    if (L.value || g || k.value.length === 0) return;
    L.value = !0, $.value = null;
    let T = [...k.value], B = !1, Z = !1, ee = "plan";
    try {
      const ie = T.some((ge) => ge.component === co) ? await po(e) : null;
      let ne = await _(T, !1);
      if (!ne || ie && (ee = "install", await le(ie), B = !0, T = T.filter((ge) => ge.component !== Je), ee = "plan", ne = await _(T, !0), !ne))
        return;
      const ve = T.length + (B ? 1 : 0);
      for (const ge of T) d(ge.component, { status: "updating" });
      ee = "install", await Tn(e, ne), Z = !0;
      for (const ge of T) d(ge.component, { status: "updated" });
      l("ok", `Updated ${ve} module${ve === 1 ? "" : "s"}`);
    } catch (ie) {
      const ne = Ee(ie, "update failed"), ve = B ? `Keeper was updated. ${ne}` : ne;
      for (const ge of T) d(ge.component, { status: "failed", message: ve });
      $.value = {
        message: `Could not ${ee} updates. ${ve}`,
        code: ie instanceof je ? ie.code : void 0
      }, l("error", ve);
    } finally {
      try {
        (B || Z) && f(), await q();
      } finally {
        L.value = !1;
      }
    }
  }
  return {
    updateScan: y,
    updateScanLoading: S,
    updateAllRunning: L,
    updateAllError: $,
    availableUpdates: k,
    updateInfoForDep: E,
    updateStatusLabel: F,
    updateStatusIcon: p,
    updateStatusBusy: w,
    scanInstalledUpdates: te,
    updateInstalledDependency: M,
    updateAllAvailable: Q
  };
}
function lr({ hub: e, loadCatalog: t }) {
  const n = V(!1), s = V(!1), i = V(!1), l = V(!1), f = V(null), m = V(""), h = V(!1), y = V(!1), S = V(null), L = N(() => f.value?.orgs || []), $ = N(() => f.value?.username || f.value?.user_id || ""), g = N(() => !!f.value?.authenticated), k = N(() => !!(f.value?.authenticated && f.value?.expired)), C = N(() => g.value ? "Hub token" : "Set Hub token"), j = N(() => {
    const F = f.value?.expires_at;
    if (!F) return "";
    const p = new Date(F);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function K(F) {
    f.value = F?.authenticated ? F : null;
    const p = Co(F);
    i.value = p, l.value = p;
  }
  async function A() {
    try {
      const { data: F } = await Bn.get("/api/v1/user/me");
      n.value = !!(F?.success && F?.security?.is_admin);
    } catch (F) {
      ut("modules:auth", F), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function R() {
    try {
      const F = await e.authStatus();
      K(F);
    } catch (F) {
      ut("modules:hub-auth", F);
    }
  }
  async function E() {
    const F = m.value.trim();
    if (!F) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, y.value = !0;
    try {
      const p = await e.authenticate(F);
      K(p), Co(p) ? (m.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Ee(p, "failed to save Hub token");
    } finally {
      y.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (F) {
      S.value = Ee(F, "failed to clear Hub token");
      return;
    }
    K(null), await t();
  }
  return {
    isAdmin: n,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: m,
    showTokenPanel: h,
    hubConnecting: y,
    hubError: S,
    hubOrgs: L,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: k,
    hubTokenActionLabel: C,
    hubExpiry: j,
    applyHubAuthStatus: K,
    loadAuth: A,
    loadHubAuth: R,
    saveHubToken: E,
    clearHubToken: d
  };
}
const rr = ["kickside", "kickside-plugin"], Ho = "kickside", ur = "https://portal.wippy.ai/account/tokens", dr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", cr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function pr() {
  const e = go(Bn), t = V(!0), n = V(null), s = lr({ hub: e, loadCatalog: In }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: m,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: L,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: C,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: A,
    loadAuth: R,
    loadHubAuth: E,
    saveHubToken: d,
    clearHubToken: F
  } = s, p = V([]), w = Qi(e, N(() => new Set(p.value.map((D) => D.component.toLowerCase()))), ql), te = w.running;
  Be(te, (D, ue) => {
    ue && !D && kt();
  });
  const de = V(""), le = V("all"), M = V(!1), q = V(null), _ = V(!0), Q = V([]), T = V(!1), B = V(null), Z = V(""), ee = V("downloads"), ie = Jl({
    hub: e,
    installed: p,
    catalog: Q,
    installedDepFor: yt,
    installedCanUpdate: Tt,
    installedUpdateDisabledReason: Cn,
    installedCanUninstall: Nt,
    installedIsPrivate: kn
  }), {
    selected: ne,
    selectedModule: ve,
    detailReadme: ge,
    detailEntries: Me,
    detailLoading: Qe,
    detailTab: ht,
    detailVersions: vt,
    envVars: Le,
    requirements: It,
    detailGroups: Ne,
    versionMeta: et,
    selectedInstalledDep: dt,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: ct,
    selectedCanUninstall: _t,
    selectedIsPrivate: $t,
    openDetail: Ke,
    closeDetail: Fe,
    refreshSelectedDetail: pt
  } = ie, ft = tr({
    hub: e,
    selected: ne,
    selectedInstalledDep: dt,
    installedIsRoot: st,
    installedUninstallDisabledReason: Sn,
    installedCanUninstall: Nt,
    refreshAll: kt,
    refreshSelectedDetail: pt,
    showToast: De,
    notifyModulesChanged: uo
  }), {
    uninstallDialogOpen: xt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: U,
    uninstallPreviewLoading: X,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: be,
    uninstallError: Te,
    uninstallRequiredBy: qe,
    uninstallPhase: Pe,
    uninstallElapsedSec: tt,
    selectedUninstallBlockedReason: nt,
    uninstallBlockedReason: Ue,
    uninstallActionBlockedReason: ke,
    openUninstallDialog: Ye,
    previewUninstall: Xe,
    runUninstall: Se
  } = ft, He = ar({
    hub: e,
    installed: p,
    installedError: q,
    installedCanUpdate: Tt,
    installedIsRoot: st,
    showToast: De,
    notifyModulesChanged: uo,
    refreshAll: kt,
    refreshSelectedDetail: pt
  }), {
    updateScanLoading: ot,
    updateAllRunning: Xt,
    updateAllError: Ot,
    availableUpdates: Lt,
    updateInfoForDep: zt,
    updateStatusLabel: it,
    updateStatusIcon: Bt,
    updateStatusBusy: At,
    scanInstalledUpdates: Et,
    updateInstalledDependency: Ie,
    updateAllAvailable: H
  } = He, z = N(() => {
    const D = /* @__PURE__ */ new Set();
    for (const ue of p.value)
      if (ue.installed !== !1)
        for (const _e of Io(ue)) D.add(_e);
    return D;
  }), xe = N(() => es(Q.value, Z.value)), mt = N(() => xe.value.filter((D) => !jn(D) && !ts(D))), gt = N(() => Z.value.trim() || mt.value.length < 7 ? [] : [...mt.value].sort((D, ue) => (ue.total_downloads || 0) - (D.total_downloads || 0)).slice(0, 6)), Un = N(() => new Set(gt.value.map(Mn))), Ft = N(() => ns(mt.value.filter((D) => !Un.value.has(Mn(D))), ee.value)), Jt = N(() => p.value.filter((D) => D.installed !== !1).length), Ut = N(() => {
    const D = de.value.trim().toLowerCase(), ue = le.value, _e = p.value.filter(($e) => $e.installed === !1 || ue === "root" && !st($e) || ue === "transitive" && st($e) || ue === "local" && $e.source !== "local" ? !1 : D ? [
      $e.component,
      $e.id,
      $e.name,
      $e.namespace,
      $e.version,
      $e.source,
      Qt($e),
      We($e),
      Bo($e),
      rt($e)
    ].filter(Boolean).join(" ").toLowerCase().includes(D) : !0);
    return os(_e, Re);
  }), Mt = N(() => l.value && !i.value), ze = V(null), Ht = N(() => ze.value !== null);
  function Re(D) {
    return Q.value.find((ue) => En(ue, D));
  }
  function Hn(D) {
    return Dn({ full_name: D.component });
  }
  function jt(D) {
    const ue = Re(D.component);
    return ue ? un(ue) : "tabler:package";
  }
  function kn(D) {
    return An(Re(D.component)) || An(D);
  }
  function st(D) {
    return is(D || {});
  }
  function Qt(D) {
    return ss(D);
  }
  function We(D) {
    return as(D);
  }
  function wn(D) {
    return Re(D.component)?.description || rs(D);
  }
  function Sn(D) {
    if (st(D)) return "";
    const ue = We(D);
    return ue ? `Installed as a dependency; ${ue}` : "Installed as a dependency of another module";
  }
  function Tt(D) {
    return !!(D?.component && D.source !== "local");
  }
  function Cn(D) {
    return D.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function Nt(D) {
    return !!(D && st(D));
  }
  function jn(D) {
    return Io(D).some((ue) => z.value.has(ue));
  }
  function yt(D) {
    return p.value.find((ue) => En(ue, D));
  }
  function De(D, ue) {
    const _e = li?.toast;
    typeof _e == "function" ? _e({ severity: D === "ok" ? "success" : "error", summary: ue }) : (n.value = { kind: D, message: ue }, setTimeout(() => {
      n.value?.message === ue && (n.value = null);
    }, 5e3));
  }
  function en() {
    ne.value && Wn({
      full_name: ne.value.component,
      latest_version: ne.value.version,
      description: ne.value.description
    });
  }
  function Nn() {
    const D = ne.value && yt(ne.value.component);
    D && Tt(D) && W(D);
  }
  function Kn() {
    const D = ne.value && yt(ne.value.component);
    D && Nt(D) && Ye(D);
  }
  async function qn() {
    M.value = !0, q.value = null;
    try {
      p.value = Xl(await e.listDependencies());
    } catch (D) {
      p.value = [], ut("modules:listDependencies", D), q.value = Ee(D, "dependency graph unavailable");
    }
    M.value = !1;
  }
  async function In() {
    T.value = !0, B.value = null;
    try {
      Q.value = (await e.fetchAllByKeyword(rr, 100, !0)).filter(ls);
    } catch (D) {
      D instanceof je && (D.code === "UNAUTHORIZED" || D.code === "FORBIDDEN") ? m.value = !1 : D instanceof je && D.status === 503 ? B.value = dr : (ut("modules:catalog", D), B.value = Ee(D, `failed to load ${Ho} catalog`));
    } finally {
      T.value = !1;
    }
  }
  async function kt() {
    await Promise.all([qn(), In()]);
  }
  function Wn(D) {
    const ue = vo(D);
    ze.value = {
      mode: "install",
      component: ue,
      version: D.latest_version ? String(D.latest_version) : "",
      currentId: null,
      catalogItem: Re(ue) || D,
      installedDep: null
    };
  }
  function W(D) {
    Tt(D) && (ze.value = {
      mode: "update",
      component: D.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: D.dependencyId || null,
      catalogItem: Re(D.component) || null,
      installedDep: D
    });
  }
  function ye() {
    ze.value = null;
  }
  async function we() {
    await kt(), await pt(), ye();
  }
  return yn(() => {
    ai("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ki(async () => {
    try {
      if (await R(), !i.value) return;
      await E(), await Promise.all([kt(), w.refresh()]);
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ho,
    HUB_PORTAL: ur,
    UNINSTALL_MIGRATION_OPTIONS: cr,
    initialLoading: t,
    accessDenied: Mt,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: L,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: C,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: A,
    selected: ne,
    selectedModule: ve,
    detailReadme: ge,
    detailEntries: Me,
    detailLoading: Qe,
    detailTab: ht,
    detailVersions: vt,
    envVars: Le,
    requirements: It,
    detailGroups: Ne,
    versionMeta: et,
    selectedInstalledDep: dt,
    selectedCanUpdate: Ze,
    selectedUpdateDisabledReason: ct,
    selectedCanUninstall: _t,
    selectedIsPrivate: $t,
    selectedUninstallBlockedReason: nt,
    entryName: Gl,
    entryDesc: Zl,
    entryIcon: Yl,
    installed: p,
    installedFilter: de,
    installedKindFilter: le,
    installedTotal: Jt,
    updateScanLoading: ot,
    updateAllRunning: Xt,
    updateAllError: Ot,
    availableUpdates: Lt,
    installedLoading: M,
    installedError: q,
    installedOpen: _,
    catalog: Q,
    catalogLoading: T,
    catalogError: B,
    browseFilter: Z,
    sortBy: ee,
    availableItems: mt,
    featured: gt,
    sortedItems: Ft,
    visibleInstalled: Ut,
    catalogItemFor: Re,
    installedAccent: Hn,
    installedIcon: jt,
    installedIsPrivate: kn,
    installedIsRoot: st,
    installedRole: Qt,
    installedSummary: wn,
    installedUsedBy: We,
    installedCanUpdate: Tt,
    installedUpdateDisabledReason: Cn,
    installedCanUninstall: Nt,
    installedMigrationSummary: Bo,
    updateInfoForDep: zt,
    updateStatusLabel: it,
    updateStatusIcon: Bt,
    updateStatusBusy: At,
    scanInstalledUpdates: Et,
    updateInstalledDependency: Ie,
    updateAllAvailable: H,
    installDialogOpen: Ht,
    installTarget: ze,
    closeInstallDialog: ye,
    onInstallChanged: we,
    uninstallDialogOpen: xt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: U,
    uninstallPreviewLoading: X,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: be,
    uninstallError: Te,
    uninstallRequiredBy: qe,
    uninstallBlockedReason: Ue,
    uninstallActionBlockedReason: ke,
    uninstallPhase: Pe,
    uninstallElapsedSec: tt,
    previewUninstall: Xe,
    executionStepLabel: ii,
    openDetail: Ke,
    closeDetail: Fe,
    detailInstall: en,
    detailUpdate: Nn,
    detailUninstall: Kn,
    refreshAll: kt,
    saveHubToken: d,
    clearHubToken: F,
    openUpdateDialog: W,
    openUninstallDialog: Ye,
    installedUninstallDisabledReason: Sn,
    runUninstall: Se,
    installRun: w,
    installsLocked: te
  };
}
const fr = ["aria-label", "aria-busy"], mr = /* @__PURE__ */ Ge({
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
    const n = e, s = t, i = V(null);
    async function l() {
      await Dt();
      const m = i.value;
      m && (n.visible && !m.open ? m.showModal() : !n.visible && m.open && m.close());
    }
    function f(m) {
      m.preventDefault(), n.busy || s("close");
    }
    return Be(() => n.visible, l), yn(l), Rn(() => {
      i.value?.open && i.value.close();
    }), (m, h) => (a(), r("dialog", {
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
        pe(m.$slots, "header"),
        v(o(ce), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (y) => s("close"))
        }, {
          default: J(() => [...h[2] || (h[2] = [
            O("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: oe(e.contentClass)
      }, [
        pe(m.$slots, "default")
      ], 2),
      m.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        pe(m.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, fr));
  }
}), br = ["aria-expanded", "aria-controls", "aria-label", "disabled"], hr = { class: "p-select-label" }, vr = {
  key: 0,
  class: "kx-ps-val"
}, gr = { class: "kx-ps-val-label" }, yr = {
  key: 1,
  class: "kx-ps-ph"
}, kr = { class: "p-select-dropdown" }, wr = { class: "p-select-overlay kx-ps-panel" }, Sr = {
  key: 0,
  class: "p-select-header"
}, Cr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], Ir = ["id", "aria-label"], _r = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, $r = ["id", "aria-selected", "onClick", "onMousemove"], xr = { class: "kx-ps-opt-body" }, Or = { class: "kx-ps-opt-title" }, Lr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, zr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Ar = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Er = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Mr = ["disabled"], Tr = 8, jo = /* @__PURE__ */ Ge({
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
    const n = e, s = t, i = V(null), l = V(null), f = V(!1), m = V(""), h = V(0), y = Gi(), S = N(() => n.remote || n.items.length > Tr), L = N(() => n.items.some((A) => A.group)), $ = N(() => {
      const A = m.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && A && ![d.title, d.subtitle, d.id, d.group].some((w) => w?.toLowerCase().includes(A))) continue;
        const F = d.group || "Other", p = R.get(F);
        p ? p.push(d) : R.set(F, [d]);
      }
      let E = 0;
      return [...R.entries()].sort((d, F) => d[0].localeCompare(F[0])).map(([d, F]) => ({ group: d, items: F.map((p) => ({ item: p, index: E++ })) }));
    }), g = N(() => $.value.flatMap((A) => A.items)), k = N(() => n.items.find((A) => A.id === n.modelValue)), C = N(() => g.value[h.value] ? `${y}-${h.value}` : void 0);
    Be(m, () => {
      h.value = 0;
    }), Be([f, m], ([A, R]) => {
      A && n.remote && s("search", R);
    }), Be(() => n.disabled, (A) => {
      A && (f.value = !1);
    }), Be(f, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      m.value = "", h.value = Math.max(0, g.value.findIndex(({ item: R }) => R.id === n.modelValue)), await Dt(), l.value?.focus();
    });
    function j(A) {
      n.disabled || n.loading || (s("update:modelValue", A.id), f.value = !1);
    }
    async function K(A) {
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
        const d = g.value[h.value];
        d && j(d.item);
        return;
      }
      const R = g.value.length - 1;
      h.value = A.key === "Home" ? 0 : A.key === "End" ? R : Math.max(0, Math.min(R, h.value + (A.key === "ArrowDown" ? 1 : -1))), await Dt(), i.value?.getRootNode()?.querySelector(`[id="${C.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (A, R) => (a(), r(Y, null, [
      u("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": o(y),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: R[0] || (R[0] = (E) => f.value = !f.value),
        onKeydown: K
      }, [
        u("span", hr, [
          k.value ? (a(), r("span", vr, [
            k.value.icon ? (a(), ae(o(I), {
              key: 0,
              icon: k.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : b("", !0),
            u("span", gr, c(k.value.title), 1)
          ])) : (a(), r("span", yr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", kr, [
          v(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, br),
      v(Si, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (E) => f.value = E),
        anchor: i.value
      }, {
        default: J(() => [
          u("div", wr, [
            S.value ? (a(), r("div", Sr, [
              me(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": R[1] || (R[1] = (E) => m.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(y),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": C.value,
                onKeydown: K
              }, null, 40, Cr), [
                [oi, m.value]
              ])
            ])) : b("", !0),
            u("ul", {
              id: o(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Y, null, fe($.value, (E) => (a(), r(Y, {
                key: E.group
              }, [
                L.value ? (a(), r("li", _r, c(E.group), 1)) : b("", !0),
                (a(!0), r(Y, null, fe(E.items, ({ item: d, index: F }) => (a(), r("li", {
                  id: `${o(y)}-${F}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": F === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => j(d),
                  onMousemove: (p) => h.value = F
                }, [
                  d.icon ? (a(), ae(o(I), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : b("", !0),
                  u("span", xr, [
                    u("span", Or, c(d.title), 1),
                    d.subtitle ? (a(), r("span", Lr, c(d.subtitle), 1)) : b("", !0)
                  ])
                ], 42, $r))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", zr, "Loading…")) : !g.value.length && !e.error ? (a(), r("li", Ar, "No matches")) : b("", !0)
            ], 8, Ir),
            e.error ? (a(), r("div", Er, c(e.error), 1)) : b("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (E) => s("more"))
            }, "Load more", 8, Mr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Pr(e) {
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
function fo(e, t) {
  const n = Pr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, m = 6e4, h = 60 * m, y = 24 * h, S = 30 * y, L = 365 * y, $ = s - n;
  if (f && $ < 0) {
    const C = -$;
    return C < m ? "in <1m" : C < h ? `in ${Math.floor(C / m)}m` : C < y ? `in ${Math.floor(C / h)}h` : `in ${Math.floor(C / y)}d`;
  }
  const g = Math.max(0, $);
  if (g < m) return "just now";
  const k = i ? " ago" : "";
  return g < h ? `${Math.floor(g / m)}m${k}` : g < y ? `${Math.floor(g / h)}h${k}` : l === "year" ? g < S ? `${Math.floor(g / y)}d${k}` : g < L ? `${Math.floor(g / S)}mo${k}` : `${Math.floor(g / L)}y${k}` : `${Math.floor(g / y)}d${k}`;
}
function Ln() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Rr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function No(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Zn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Dr(e) {
  return e.severity === "warning";
}
function Vr(e) {
  return e.severity === "info";
}
const Br = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Ko(e) {
  return Br.includes(e) ? e : "clean";
}
function Fr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Ur(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const y = String(h.module || ""), S = h.version ? String(h.version) : void 0, L = h.outcome_code === "TIMEOUT";
    L && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (L ? [] : h.findings || []).map((g, k) => ({
      id: `${y}#${k}`,
      module: y,
      version: S,
      severity: Fr(g.severity),
      title: String(g.title || "Issue"),
      detail: g.detail ? String(g.detail) : void 0,
      location: g.location ? String(g.location) : void 0
    }));
    for (const g of $) s.push(g);
    n.push({
      module: y,
      version: S,
      status: No(Ko(h.status), $),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: $
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, m = t.overall_status ? No(Ko(t.overall_status), s) : Rr(s);
  return {
    status: i && m !== "critical" ? "timed_out" : m,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: n,
    findings: s,
    scanned: f,
    total: l
  };
}
const Hr = "existing_short";
function jr({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const m = V([]), h = V({}), y = V({}), S = N(() => {
    const x = /* @__PURE__ */ new Map();
    for (const P of m.value) {
      const U = String(P.module || "");
      x.has(U) || x.set(U, []), x.get(U).push(P);
    }
    return Array.from(x.entries()).map(([P, U]) => ({ module: P, items: U, direct: !U.every((X) => _n(X, e.component)) })).sort((P, U) => P.direct === U.direct ? P.module.localeCompare(U.module) : P.direct ? -1 : 1);
  }), L = N(() => m.value.filter((x) => !_n(x, e.component))), $ = N(() => m.value.filter((x) => !ie(x))), g = N(() => m.value.length - L.value.length), k = N(() => m.value.filter((x) => x.missing === !0).map(he).filter(Boolean)), C = N(() => m.value.filter((x) => !w(x.value)).length), j = N(() => vt().length), K = V(!1), A = V(null);
  let R = null;
  const E = V(0), d = V({}), F = N(() => Object.keys(d.value).length);
  let p = 0;
  function w(x) {
    return x == null || typeof x == "string" && !x.trim();
  }
  function te(x) {
    return x == null ? "" : typeof x == "object" ? JSON.stringify(x) : String(x);
  }
  function de(x) {
    if (x.expected_type) return x.expected_type;
    const P = [x.value, x.default, ...(x.suggestions || []).map((U) => U.value)];
    for (const U of P) {
      if (typeof U == "boolean" || typeof U == "number") return typeof U;
      if (Array.isArray(U)) return "array";
      if (U && typeof U == "object") return "object";
    }
    return "string";
  }
  function le(x, P) {
    if (typeof P != "string") return P;
    const U = P.trim(), X = de(x);
    if (X === "boolean") return /^(true|false)$/.test(U) ? U === "true" : P;
    if (X === "number" || X === "integer") return U && Number.isFinite(Number(U)) ? Number(U) : P;
    if (X === "array" || X === "object")
      try {
        return JSON.parse(U);
      } catch {
        return P;
      }
    return P;
  }
  function M(x, P) {
    const U = de(x);
    return U === "array" ? Array.isArray(P) : U === "object" ? P !== null && typeof P == "object" && !Array.isArray(P) : U === "integer" ? typeof P == "number" && Number.isInteger(P) : typeof P === U && (U !== "number" || Number.isFinite(P));
  }
  function q(x) {
    const P = y.value[he(x)];
    return P !== void 0 && !w(P) && !M(x, le(x, P));
  }
  function _(x, P) {
    const U = he(x);
    if (!U || ie(x)) return;
    const X = te(P ?? ""), se = le(x, P ?? ""), re = w(se) || !M(x, se) ? void 0 : { value: typeof se == "string" ? se.trim() : se, transitive: _n(x, e.component) };
    if (y.value[U] === X && JSON.stringify(h.value[U]) === JSON.stringify(re)) return;
    y.value = { ...y.value, [U]: X };
    const be = { ...h.value };
    re ? be[U] = re : delete be[U], h.value = be, i();
  }
  function Q(x) {
    return q(x);
  }
  function T(x) {
    const P = de(x);
    return P === "boolean" ? "expects true or false" : `expects ${P === "integer" || P === "object" || P === "array" ? "an" : "a"} ${P}`;
  }
  const B = N(() => m.value.filter(q).map(he).filter(Boolean));
  function Z(x) {
    const P = y.value[he(x)];
    return P !== void 0 ? P : te(x.value);
  }
  function ee(x) {
    return x.missing === !0;
  }
  function ie(x) {
    return _n(x, e.component) && x.missing !== !0 && x.value_source !== "provided" && x.value_source !== "provided_bare" && !(he(x) in h.value) && !(he(x) in y.value);
  }
  function ne() {
    const x = [], P = [];
    for (const [U, X] of Object.entries(h.value))
      (X.transitive ? P : x).push({ name: U, value: X.value });
    return { parameters: x, requirement_bindings: P };
  }
  function ve(x) {
    const P = /* @__PURE__ */ new Set(), U = [];
    for (const X of x.suggestions || []) {
      const se = te(X.value).trim();
      if (!se || P.has(se)) continue;
      P.add(se);
      const re = String(X.label || se).trim(), be = [X.kind, X.source, X.description].filter(Boolean).map(String).join(" | ");
      U.push({ label: re && re !== se ? `${re} (${se})` : se, value: se, title: be });
    }
    return U;
  }
  function ge(x) {
    for (const P of t.value?.recommended_parameters || [])
      if (P.name === x && te(P.value).trim() !== "") return te(P.value);
    return "";
  }
  function Me(x) {
    const P = new Set((x.suggestions || []).filter((U) => U.source === Hr).map((U) => te(U.value).trim()).filter(Boolean));
    return P.size === 1 ? [...P][0] : "";
  }
  function Qe(x) {
    const P = he(x);
    if (!P || ie(x) || !w(Z(x))) return "";
    const U = Me(x);
    if (U) return U;
    const X = ge(P).trim();
    if (X) return X;
    const se = te(x.default).trim();
    if (se) return se;
    const re = ve(x).map((Te) => Te.value).filter(Boolean);
    if (re.length === 1) return re[0];
    const be = ht(x);
    return be.length && be[0].score > 0 && (be.length === 1 || be[0].score > be[1].score) ? be[0].value : "";
  }
  function ht(x) {
    return String(x.expected_kind || "").trim() !== "security.scope" ? [] : (x.suggestions || []).map((P) => {
      const U = te(P.value).trim(), X = String(P.label || "").toLowerCase(), se = String(P.description || "").toLowerCase();
      let re = 0;
      return U || (re -= 1e3), (X.includes("system") || se.includes("system") || se.includes("internal")) && (re -= 50), (X.includes("admin") || se.includes("full access") || se.includes("assign sparingly")) && (re -= 50), (se.includes("signed-in") || se.includes("authenticated")) && (re += 30), (X === "user" || X === "member") && (re += 20), { value: U, score: re };
    }).filter((P) => P.value).sort((P, U) => U.score - P.score || P.value.localeCompare(U.value));
  }
  function vt() {
    const x = [];
    for (const P of $.value) {
      if (!ee(P)) continue;
      const U = he(P), X = Qe(P);
      U && X && x.push({ name: U, value: X });
    }
    return x;
  }
  function Le(x) {
    return Qe(x) !== "";
  }
  function It(x) {
    const P = he(x), U = Qe(x);
    if (!P || !U) {
      s.value = "requirements", E.value++;
      return;
    }
    _(x, U);
  }
  function Ne() {
    const x = vt();
    if (!x.length) {
      s.value = "requirements", E.value++;
      return;
    }
    for (const P of x) {
      const U = m.value.find((X) => he(X) === P.name);
      U && _(U, String(P.value));
    }
  }
  function et() {
    return $.value.filter((x) => w(Z(x)) && (x.missing || x.value_source === "conflict" || x.expected_type || ve(x).length)).map((x) => ({ name: x.full_id || he(x) }));
  }
  const dt = N(() => et().length);
  function Ze(x, P) {
    return w(P) || !M(x, P) ? !1 : !x.expected_kind || !!x.suggestions?.some((U) => U.value === P);
  }
  function ct(x) {
    const P = { ...d.value };
    for (const U of x) {
      const X = P[U];
      X?.value !== void 0 && (delete P[U], _(X, X.value));
    }
    return P;
  }
  async function _t(x) {
    if (!f.value || K.value) return;
    const P = ct(x), U = p;
    if (await l(), U !== p || !f.value) return;
    const X = {};
    for (const se of $.value) {
      const re = he(se), be = P[re];
      be && w(Z(se)) && se.expected_type === be.expected_type && se.expected_kind === be.expected_kind && Ze(se, be.value) && (X[re] = be);
    }
    d.value = X;
  }
  function $t(x) {
    const P = { ...d.value };
    for (const U of x) delete P[U];
    d.value = P;
  }
  function Ke(x) {
    !f.value || K.value || ct(x);
  }
  async function Fe(x) {
    const P = et();
    if (!f.value || !P.length || K.value) return;
    ft();
    const U = p, X = new AbortController();
    R = X, K.value = !0, A.value = null, d.value = {}, await new Promise((se) => {
      let re = !1, be = !1;
      const Te = (nt) => {
        if (re) return;
        if (re = !0, clearTimeout(qe), X.signal.aborted || U !== p || R !== X) {
          se();
          return;
        }
        R = null;
        const Ue = nt && typeof nt == "object" ? nt : {};
        if (Ue.success === !0) {
          const ke = new Set(P.map((Se) => Se.name)), Ye = {}, Xe = new Map((Ue.requirements || []).map((Se) => [Se.full_id, Se]));
          m.value = m.value.map((Se) => ({
            ...Se,
            resolution_error: Xe.get(Se.full_id)?.resolution_error
          }));
          for (const Se of Ue.parameters || []) {
            const He = m.value.find((ot) => (ot.full_id || he(ot)) === Se.name || he(ot) === Se.name);
            if (!He || !ke.has(He.full_id || he(He)) || !Ze(He, Se.value) || typeof Se.reason != "string" || !Se.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            Ye[he(He)] = { ...He, value: Se.value, choice_reason: Se.reason };
          }
          d.value = Ye, Object.keys(Ye).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: Ue.code,
            kind: Ue.kind,
            details: Ue.details,
            message: Ue.error || "AI could not resolve these settings. Choose a value manually."
          };
        K.value = !1, se();
      }, qe = setTimeout(() => {
        Te({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), X.abort();
      }, 2e4);
      X.signal.addEventListener("abort", () => {
        re || (re = !0, clearTimeout(qe), se());
      }, { once: !0 });
      const Pe = n.value, tt = {
        component: Pe?.component || e.component,
        ...Pe?.version ? { version: Pe.version } : {},
        ...Pe?.id ? { current_id: Pe.id } : {},
        parameters: Pe?.parameters || [],
        requirement_bindings: Pe?.requirement_bindings || [],
        requirements: P,
        signal: X.signal,
        accept: () => {
          re || (be = !0);
        },
        respond: Te
      };
      x?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: tt, bubbles: !0, composed: !0 })), be || Te({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function pt(x) {
    t.value = x, m.value = (x.requirements || []).filter((U) => U.name !== "required_setup" && U.short_name !== "required_setup");
    const P = new Set(m.value.map(he));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([U]) => P.has(U))), y.value = Object.fromEntries(Object.entries(y.value).filter(([U]) => {
      const X = m.value.find((se) => he(se) === U);
      return X !== void 0 && q(X);
    }));
  }
  function ft() {
    R?.abort(), R = null, K.value = !1, p++, d.value = {}, A.value = null;
  }
  function xt() {
    ft(), m.value = [], h.value = {}, y.value = {}, K.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: F,
    acceptSuggestions: _t,
    rejectSuggestions: $t,
    editSuggestions: Ke,
    displayValue: te,
    requirements: m,
    requirementGroups: S,
    rootRequirements: L,
    editableRequirements: $,
    transitiveRequirementCount: g,
    missingRequirements: k,
    boundRequirementCount: C,
    autoFitCount: j,
    aiResolving: K,
    aiResolutionNotice: A,
    typeInvalidRequirements: B,
    highlightTick: E,
    aiResolvableCount: dt,
    setParameter: _,
    requirementTypeInvalid: Q,
    requirementTypeHint: T,
    requirementValue: Z,
    requirementMissing: ee,
    requirementReadOnly: ie,
    requirementOptions: ve,
    intent: ne,
    applyPlan: pt,
    recommendedValueFor: ge,
    autoFitValue: Qe,
    canAutoFitRequirement: Le,
    autoFitRequirement: It,
    autoFitRequirements: Ne,
    resolveRequirementsWithAI: Fe,
    abortAI: ft,
    resetRequirements: xt
  };
}
function Yn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Nr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = V(Ln()), l = V(/* @__PURE__ */ new Set()), f = V(!1);
  let m = 0, h = null;
  const y = N(() => i.value.findings.filter(Dr)), S = N(() => i.value.findings.filter(Vr)), L = N(() => y.value.filter((A) => !l.value.has(A.id)));
  function $(A) {
    const R = new Set(l.value);
    R.add(A.id), l.value = R;
  }
  function g() {
    const A = new Set(l.value);
    for (const R of y.value) A.add(R.id);
    l.value = A;
  }
  function k(A) {
    const R = A ? Yn(A) : null;
    R !== h && (m++, h = R, i.value = { ...Ln(), total: A?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function C() {
    const A = n.value?.install_payload;
    if (!t || !e.component || !s.value || !A) return;
    const R = n.value?.graph || [], E = Yn(R), d = ++m;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const F = await t.scan({ component: A.component, version: A.version });
      if (d !== m) return;
      const p = Ur(F);
      if (Yn(p.modules) !== E)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (F) {
      if (d === m) {
        let p = "error", w = Ee(F, "The reviewer did not return a result.");
        F instanceof je && (F.code === "TIMEOUT" || F.status === 504 ? (p = "timed_out", F.code !== "TIMEOUT" && (w = "The reviewer did not respond before the deadline.")) : (F.code === "UNAVAILABLE" || F.code === "UNKNOWN" || F.code === "NETWORK" || F.status === 404 || F.status === 503) && (p = "unavailable")), i.value = { ...Ln(), status: p, total: R.length, error: w };
      }
    }
  }
  function j() {
    const A = n.value?.graph || [];
    m++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: A.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function K() {
    m++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: y, notes: S, unacknowledgedSoft: L, acknowledge: $, acknowledgeAllSoft: g, resetScanForPlan: k, runScanNow: C, skipScan: j, cancelScan: K };
}
const Kr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Xn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function qr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Wr(e, t) {
  const n = go(Bn), s = V("overview"), i = V(""), l = V("pin"), f = V([]), m = V(!1), h = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), y = N(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const L = N(() => e.installedDep ? rt(e.installedDep) : ""), $ = V(""), g = V(!1), k = V(null), C = V(null), j = V(!1), K = V(!1), A = V(null), R = V(null), E = V(null), d = N(() => (k.value?.graph || []).filter((W) => W.direct || W.module === e.component)), F = N(() => (k.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = N(() => us(k.value?.graph || [])), w = N(() => {
    const W = [], ye = (we, D) => {
      for (const ue of we)
        W.push({ ...ue, level: D }), ye(ue.children, D + 1);
    };
    return ye(p.value, 0), W;
  }), te = N(() => k.value?.module_count || k.value?.graph?.length || 0), de = N(() => (k.value?.graph || []).reduce((W, ye) => W + (ye.size_bytes || 0), 0));
  function le(W) {
    return ps(W, { currentVersion: L.value, targetModule: e.component });
  }
  const M = jr({ props: e, plan: k, plannedRequest: C, activeSection: s, invalidatePlan: en, refreshPlan: yt, planCurrent: K }), {
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: Z,
    requirements: ee,
    requirementGroups: ie,
    rootRequirements: ne,
    transitiveRequirementCount: ve,
    editableRequirements: ge,
    missingRequirements: Me,
    boundRequirementCount: Qe,
    autoFitCount: ht,
    aiResolvableCount: vt,
    aiResolving: Le,
    aiResolutionNotice: It,
    resolveRequirementsWithAI: Ne,
    highlightTick: et,
    setParameter: dt,
    requirementValue: Ze,
    requirementMissing: ct,
    requirementReadOnly: _t,
    requirementOptions: $t,
    typeInvalidRequirements: Ke,
    requirementTypeInvalid: Fe,
    requirementTypeHint: pt,
    canAutoFitRequirement: ft,
    autoFitRequirement: xt,
    autoFitRequirements: x,
    intent: P,
    applyPlan: U,
    resetRequirements: X,
    abortAI: se
  } = M, re = V("up"), be = V([]), Te = N(() => be.value.length > 0), qe = N({
    get: () => Te.value ? "up" : re.value,
    set: (W) => {
      re.value = W;
    }
  }), Pe = N(() => Te.value ? [Xn[0]] : Xn), tt = N(() => k.value?.migrations || []), nt = N(() => k.value?.dependency?.id || k.value?.install_payload?.id || ""), Ue = Nr({ props: e, hub: n, plan: k, planCurrent: K }), {
    scan: ke,
    acknowledged: Ye,
    criticalConfirmed: Xe,
    softFindings: Se,
    notes: He,
    unacknowledgedSoft: ot,
    acknowledge: Xt,
    acknowledgeAllSoft: Ot,
    resetScanForPlan: Lt,
    runScanNow: zt,
    skipScan: it,
    cancelScan: Bt
  } = Ue, At = N(() => ke.value.findings.length - He.value.length), Et = N(() => {
    const W = j.value || Le.value ? { tone: "loading" } : _.value ? { tone: "warn", badge: String(_.value) } : Me.value.length || Ke.value.length ? { tone: "danger", badge: String(Me.value.length + Ke.value.length) } : ee.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: j.value ? { tone: "loading" } : A.value ? { tone: "danger" } : k.value ? { tone: "none", badge: String(te.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: ye, badge: At.value ? String(At.value) : void 0 },
      review: tt.value.length ? { tone: "none", badge: String(tt.value.length) } : { tone: "none" }
    };
  }), Ie = V(!1), H = V(!1), z = V(null), xe = V(null), mt = V(null), gt = V(null), Un = N(() => Jn(z.value || gt.value)), Ft = V(""), Jt = V(0);
  let Ut = null, Mt = null, ze = 0, Ht = 0, Re = 0;
  function Hn() {
    Ft.value = "", Jt.value = 0;
    const W = Date.now();
    Ut = setInterval(() => {
      Jt.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ye = ms("keeper.hub", (we) => {
        const D = Kr[qr(we)];
        D && (Ft.value = D);
      });
      Mt = typeof ye == "function" ? ye : null;
    } catch {
      Mt = null;
    }
  }
  function jt() {
    if (Ut && (clearInterval(Ut), Ut = null), Mt) {
      try {
        Mt();
      } catch {
      }
      Mt = null;
    }
  }
  function kn() {
    const { parameters: W, requirement_bindings: ye } = P(), D = [...(e.mode === "update" ? Pn(e.installedDep?.parameters) : []).filter((ue) => !W.some((_e) => _e.name === ue.name || !ue.name.includes(":") && _e.name.split(":").pop() === ue.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: qe.value,
      parameters: D.length ? D : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function st(W, ye) {
    const we = li?.toast;
    typeof we == "function" && we({ severity: W === "ok" ? "success" : "error", summary: ye });
  }
  async function Qt(W) {
    const ye = k.value;
    if (!n || !e.component || !ye || !K.value || St(ye) || _.value || Le.value) return;
    const we = ++Re, D = () => we === Re && e.open;
    W ? H.value = !0 : Ie.value = !0, z.value = null, mt.value = null, xe.value = null, gt.value = null, W || Hn();
    let ue = !1;
    try {
      if (!W && e.mode === "update" && e.component === co) {
        if (await po(n)) throw new Error($i);
        if (!D()) return;
      }
      const _e = await Tn(n, ye, W);
      if (!D() || (W || await fs(n, be.value, {
        isCurrent: D,
        onPhase: ($e) => {
          Ft.value = $e;
        }
      }), !D())) return;
      if (z.value = _e, !W) {
        const $e = e.mode === "update" ? "updated" : "installed";
        st("ok", `Module ${$e}: ${_e.dependency?.id || e.component}`), uo(), ue = !0;
      }
    } catch (_e) {
      if (!D()) return;
      ut("install:run", _e), _e instanceof je && (mt.value = _e.code, gt.value = _e.details), xe.value = Ee(_e, W ? "preview failed" : "install failed"), st("error", xe.value);
    } finally {
      we === Re && (W ? H.value = !1 : (Ie.value = !1, jt()));
    }
    ue && t("changed");
  }
  const We = N(() => !k.value || A.value ? "modules" : _.value || Le.value || Me.value.length || Ke.value.length || !K.value || St(k.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !Xe.value || ot.value.length ? "scan" : null), wn = N(() => Ie.value || H.value || j.value || !k.value || !!A.value || !K.value || _.value > 0 || Le.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), Sn = N(() => {
    if (_.value) return `Review ${_.value} AI suggestion${_.value === 1 ? "" : "s"}`;
    if (Le.value) return "Resolving settings…";
    if (!K.value) return "Validating settings…";
    const W = Me.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), Tt = N(() => Ie.value || H.value || j.value || !k.value || !!A.value || !K.value || _.value > 0 || Le.value), Cn = N(() => Ie.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : We.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!We.value || We.value === "scan") ? We.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : We.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Nt() {
    if (wn.value) return;
    const W = We.value;
    if (W === "requirements") {
      s.value = "requirements", et.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !Xe.value || (Ot(), We.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    Qt(!1);
  }
  function jn() {
    if (!k.value || !K.value || St(k.value) || _.value || Le.value || Ke.value.length) {
      s.value = "requirements", et.value++;
      return;
    }
    s.value = "review", Qt(!0);
  }
  async function yt() {
    if (!n || !e.component) return;
    De && (clearTimeout(De), De = null);
    const W = ++ze;
    K.value = !1, j.value = !0, A.value = null, R.value = null, E.value = null;
    const ye = kn();
    try {
      const we = await n.planInstall(ye);
      if (W !== ze || !e.open) return;
      const D = cs(we.requirements || []);
      if (be.value = D, W !== ze) return;
      C.value = ye, U(we), K.value = Ke.value.length === 0, Lt(we.graph || []);
    } catch (we) {
      if (W !== ze || !e.open) return;
      ut("install:plan", we), k.value = null, C.value = null, ke.value = Ln(), A.value = Ee(we, "failed to plan install"), we instanceof je && (R.value = we.code, E.value = we.details);
    } finally {
      W === ze && (j.value = !1);
    }
  }
  let De = null;
  function en() {
    ze++, K.value = !1, se(), Nn();
  }
  function Nn() {
    De && clearTimeout(De), De = setTimeout(() => {
      yt();
    }, 350);
  }
  async function Kn() {
    if (f.value = [], !(!n || !e.component)) {
      m.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        ut("install:versions", W);
      } finally {
        m.value = !1;
      }
    }
  }
  async function qn() {
    if ($.value = "", !(!n || !e.component)) {
      g.value = !0;
      try {
        const W = await n.getReadme(e.component);
        $.value = W.content || "";
      } catch {
      } finally {
        g.value = !1;
      }
    }
  }
  function In() {
    ze++, s.value = "overview", k.value = null, C.value = null, K.value = !1, j.value = !1, be.value = [], Ie.value = !1, H.value = !1, A.value = null, R.value = null, E.value = null, qe.value = "up", z.value = null, xe.value = null, mt.value = null, gt.value = null, X(), Lt(), $.value = "", f.value = [];
  }
  async function kt() {
    const W = ++Ht;
    In(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Kn(), qn()]), !(!e.open || W !== Ht) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await yt());
  }
  Be(() => e.open, (W) => {
    if (W) {
      kt();
      return;
    }
    se(), jt(), Re++, Ie.value = !1, H.value = !1, Ht++, ze++, Bt(), De && (clearTimeout(De), De = null);
  }, { immediate: !0 }), Be([i, l], () => {
    e.open && n && en();
  }, { flush: "sync" }), Be(qe, () => {
    e.open && n && (k.value || j.value) && en();
  }, { flush: "sync" }), ho(() => {
    Re++, se(), jt(), Ht++, ze++, Bt(), De && clearTimeout(De);
  });
  function Wn() {
    se(), Re++, Ie.value = !1, H.value = !1, jt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Et,
    blockingSection: We,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: m,
    versionMeta: y,
    currentVersion: L,
    // overview
    readme: $,
    readmeLoading: g,
    // plan
    plan: k,
    planCurrent: K,
    planLoading: j,
    planError: A,
    planCode: R,
    planErrorDetails: E,
    directModules: d,
    transitiveModules: F,
    planTree: p,
    planRows: w,
    moduleCount: te,
    totalSize: de,
    badgesForNode: le,
    // requirements
    requirements: ee,
    requirementGroups: ie,
    rootRequirements: ne,
    editableRequirements: ge,
    transitiveRequirementCount: ve,
    missingRequirements: Me,
    boundRequirementCount: Qe,
    autoFitCount: ht,
    aiResolvableCount: vt,
    aiResolving: Le,
    aiResolutionNotice: It,
    resolveRequirementsWithAI: Ne,
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: T,
    editSuggestions: B,
    displayValue: Z,
    highlightTick: et,
    setParameter: dt,
    requirementValue: Ze,
    requirementMissing: ct,
    requirementReadOnly: _t,
    requirementOptions: $t,
    requirementConfiguredBy: ds,
    typeInvalidRequirements: Ke,
    requirementTypeInvalid: Fe,
    requirementTypeHint: pt,
    canAutoFitRequirement: ft,
    autoFitRequirement: xt,
    autoFitRequirements: x,
    // review / options
    requiredSetup: Te,
    migrationPolicy: qe,
    migrationOptions: Pe,
    migrations: tt,
    destinationId: nt,
    INSTALL_MIGRATION_OPTIONS: Xn,
    // scan
    scan: ke,
    acknowledged: Ye,
    criticalConfirmed: Xe,
    softFindings: Se,
    notes: He,
    scanIssueCount: At,
    unacknowledgedSoft: ot,
    acknowledge: Xt,
    acknowledgeAllSoft: Ot,
    runScanNow: zt,
    skipScan: it,
    // execution
    running: Ie,
    dryRunning: H,
    result: z,
    resultError: xe,
    resultCode: mt,
    resultErrorDetails: gt,
    resultExecution: Un,
    executionStepLabel: ii,
    progressPhase: Ft,
    elapsedSec: Jt,
    requirementStatusMessage: Sn,
    primaryDisabled: wn,
    previewDisabled: Tt,
    primaryLabel: Cn,
    primaryAction: Nt,
    preview: jn,
    refreshPlan: yt,
    close: Wn
  };
}
const Gr = { class: "km-2p-head-icon" }, Zr = { class: "km-2p-head-text" }, Yr = { class: "km-2p-head-title" }, Xr = { class: "km-2p-head-sub" }, Jr = { class: "km-dim km-mono" }, Qr = { class: "km-2p" }, eu = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, tu = ["onClick"], nu = { class: "km-2p-navlabel" }, ou = { class: "km-2p-navstatus" }, iu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, su = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, au = {
  key: 4,
  class: "km-navbadge"
}, lu = { class: "km-sec" }, ru = { class: "km-ov-hero" }, uu = { class: "km-ov-icon" }, du = { class: "km-grow km-min0" }, cu = { class: "km-row-wrap" }, pu = { class: "km-ov-name" }, fu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, mu = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, bu = { class: "km-ov-org km-mono" }, hu = {
  key: 0,
  class: "km-ov-desc"
}, vu = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, gu = {
  key: 2,
  class: "km-hint"
}, yu = { class: "km-field" }, ku = { class: "km-ver-row" }, wu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Su = ["aria-pressed"], Cu = ["title"], Iu = ["aria-pressed"], _u = { class: "km-hint" }, $u = { class: "km-ov-meta" }, xu = { class: "km-meta-row" }, Ou = {
  key: 0,
  class: "km-meta-row"
}, Lu = {
  key: 1,
  class: "km-meta-row"
}, zu = ["title"], Au = {
  key: 2,
  class: "km-meta-row"
}, Eu = {
  key: 3,
  class: "km-meta-row"
}, Mu = {
  key: 4,
  class: "km-meta-row"
}, Tu = {
  key: 5,
  class: "km-meta-row"
}, Pu = {
  key: 3,
  class: "km-loading"
}, Ru = {
  key: 4,
  class: "km-ov-readme"
}, Du = { class: "km-sec" }, Vu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Bu = {
  key: 0,
  class: "km-code"
}, Fu = { class: "km-sec-title" }, Uu = {
  key: 0,
  class: "km-dim"
}, Hu = { class: "km-mlist" }, ju = ["title"], Nu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Ku = { class: "km-mrow-badge kx-tag-caps" }, qu = { class: "km-mrow-name km-mono" }, Wu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Gu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Zu = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Yu = { class: "km-sec" }, Xu = {
  key: 1,
  class: "km-empty-inline"
}, Ju = { class: "km-sec-title" }, Qu = { class: "km-dim" }, ed = { class: "km-req-toolbar" }, td = {
  key: 0,
  class: "km-code"
}, nd = {
  key: 1,
  class: "km-code"
}, od = {
  key: 2,
  class: "km-mono"
}, id = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, sd = { class: "km-grow" }, ad = { class: "km-req-group-head" }, ld = { class: "km-mono" }, rd = {
  key: 0,
  class: "km-dim"
}, ud = { class: "km-req-meta" }, dd = { class: "km-mono km-req-name" }, cd = {
  key: 0,
  class: "km-req-flag"
}, pd = {
  key: 1,
  class: "km-chip km-mono"
}, fd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], md = ["id"], bd = ["value", "title"], hd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, vd = { class: "km-req-foot" }, gd = {
  key: 0,
  class: "km-req-src"
}, yd = {
  key: 1,
  class: "km-req-invalid"
}, kd = {
  key: 2,
  class: "km-req-invalid"
}, wd = {
  key: 3,
  class: "km-req-info"
}, Sd = {
  key: 4,
  class: "km-req-info"
}, Cd = ["aria-label"], Id = { class: "km-mono" }, _d = { class: "km-row-gap" }, $d = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, xd = { class: "km-code" }, Od = { key: 0 }, Ld = {
  key: 4,
  class: "km-req-desc"
}, zd = { class: "km-sec" }, Ad = { class: "km-sec-title" }, Ed = {
  key: 0,
  class: "km-scan-run"
}, Md = {
  key: 1,
  class: "km-msg km-msg-info"
}, Td = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Pd = { class: "km-grow" }, Rd = {
  key: 3,
  class: "km-empty-inline"
}, Dd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Vd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Bd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Fd = {
  key: 1,
  class: "km-scan-overall"
}, Ud = {
  key: 2,
  class: "km-msg km-msg-err"
}, Hd = { class: "km-scan-mod-head" }, jd = { class: "km-mono km-scan-mod-name" }, Nd = { class: "km-chip" }, Kd = {
  key: 0,
  class: "km-scan-mod-sum"
}, qd = { class: "km-grow km-min0" }, Wd = { class: "km-finding-head" }, Gd = { class: "km-finding-title" }, Zd = {
  key: 0,
  class: "km-finding-detail"
}, Yd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Xd = ["onClick"], Jd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Qd = {
  key: 3,
  class: "km-check km-mt"
}, ec = {
  key: 7,
  class: "km-adv km-mt"
}, tc = { class: "km-adv-body" }, nc = { class: "km-grow km-min0" }, oc = { class: "km-finding-head" }, ic = { class: "km-finding-title" }, sc = {
  key: 0,
  class: "km-finding-detail"
}, ac = {
  key: 1,
  class: "km-finding-loc km-mono"
}, lc = { class: "km-sec" }, rc = { class: "km-sec-title" }, uc = { class: "km-review-grid" }, dc = { class: "km-review-tile" }, cc = { class: "km-review-tile" }, pc = { class: "km-review-tile" }, fc = { class: "km-review-tile" }, mc = { class: "km-field" }, bc = {
  key: 0,
  class: "km-hint"
}, hc = {
  key: 1,
  class: "km-mig-list"
}, vc = { class: "km-mono km-trunc" }, gc = { class: "km-chip" }, yc = { class: "km-hint" }, kc = { class: "km-adv" }, wc = { class: "km-adv-body" }, Sc = { class: "km-meta-row" }, Cc = { class: "km-mono" }, Ic = { class: "km-meta-row" }, _c = { class: "km-mono" }, $c = {
  key: 0,
  class: "km-panel km-panel-ok"
}, xc = { class: "km-panel-title" }, Oc = {
  key: 0,
  class: "km-dim"
}, Lc = {
  key: 1,
  class: "km-dim"
}, zc = {
  key: 0,
  class: "km-dim"
}, Ac = {
  key: 1,
  class: "km-ledger"
}, Ec = { class: "km-ledger-step" }, Mc = { class: "km-grow" }, Tc = { class: "km-chip" }, Pc = {
  key: 0,
  class: "km-ledger-msg"
}, Rc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Dc = {
  key: 0,
  class: "km-code"
}, Vc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Bc = { class: "km-grow km-running-label" }, Fc = { class: "km-dim" }, Uc = {
  key: 0,
  class: "km-foot-note"
}, Hc = /* @__PURE__ */ Ge({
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
    const n = e, i = Wr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => n.catalogItem || { full_name: n.component, component: n.component }), m = N(() => Dn(f.value)), h = N(() => n.mode === "update" ? "Update module" : "Install module");
    function y(E) {
      const d = i.requirementOptions(E), F = i.requirementValue(E);
      return F && !d.some((p) => p.value === F) ? [{ label: `${F} (current)`, value: F }, ...d] : d;
    }
    function S(E) {
      return `km-req-options-${he(E).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function L(E) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(E.value_source || "")] || "";
    }
    const $ = V(null), g = V(!1);
    let k;
    ho(() => clearTimeout(k)), Be(() => i.highlightTick.value, async (E, d, F) => {
      let p = !0;
      if (F(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Dt(), !p)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), g.value = !0, clearTimeout(k), k = setTimeout(() => {
        g.value = !1;
      }, 1200);
    });
    function C(E) {
      return Zn[E.severity].tone;
    }
    function j(E) {
      return E === "critical" || E === "error" ? "km-dot-danger" : E === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function K(E) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${E}`;
    }
    function A(E) {
      return E === "failed" || E === "rollback_failed" ? "km-ledger-bad" : E === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const R = N(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return yn(() => {
      ai("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (E, d) => {
      const F = Oe("wc-render-markdown");
      return a(), ae(mr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Vt({ "--accent": m.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: J(() => [
          u("span", Gr, [
            v(o(I), {
              icon: o(un)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Zr, [
            u("span", Yr, c(h.value), 1),
            u("span", Xr, [
              O(c(o(rn)(f.value)) + " ", 1),
              u("span", Jr, c(n.component), 1)
            ])
          ])
        ]),
        footer: J(() => [
          o(i).running.value ? (a(), r("div", Vc, [
            v(o(I), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Bc, c(R.value), 1),
            u("span", Fc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(Y, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Uc, [
              v(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : b("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), ae(o(ce), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = O(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            v(o(ce), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: J(() => [...d[83] || (d[83] = [
                O("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), ae(o(ce), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = O(" Skip scan ", -1))
              ]),
              _: 1
            })) : b("", !0),
            v(o(ce), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: J(() => [
                v(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = O(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(ce), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: J(() => [
                v(o(I), {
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
        default: J(() => [
          u("div", Qr, [
            u("nav", eu, [
              (a(), r(Y, null, fe(l, (p) => u("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (w) => o(i).activeSection.value = p.key
              }, [
                v(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", nu, c(p.label), 1),
                u("span", ou, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), ae(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), ae(o(I), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", iu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", su)) : b("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", au, c(o(i).sectionStatus.value[p.key].badge), 1)) : b("", !0)
                ])
              ], 10, tu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: $,
              class: "km-2p-main"
            }, [
              me(u("section", lu, [
                u("div", ru, [
                  u("span", uu, [
                    v(o(I), {
                      icon: o(un)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", du, [
                    u("div", cu, [
                      u("span", pu, c(o(rn)(f.value)), 1),
                      o(Vn)(f.value) ? (a(), r("span", fu, "app")) : b("", !0),
                      f.value.deprecated ? (a(), r("span", mu, "deprecated")) : b("", !0)
                    ]),
                    u("div", bu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", hu, c(f.value.description), 1)) : b("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", vu, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : b("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", gu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                u("div", yu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", ku, [
                    v(jo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", wu, [
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        v(o(I), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = O()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, Cu)
                      ], 10, Su),
                      u("button", {
                        class: oe(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        v(o(I), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = O(" Track updates ", -1))
                      ], 10, Iu)
                    ])
                  ]),
                  u("p", _u, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", $u, [
                  u("div", xu, [
                    v(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(dn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Ou, [
                    v(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : b("", !0),
                  f.value.license ? (a(), r("div", Lu, [
                    v(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(si)(f.value.license)), 9, zu)
                  ])) : b("", !0),
                  f.value.type ? (a(), r("div", Au, [
                    v(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Eu, [
                    v(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Mu, [
                    v(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Gt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  f.value.update_time ? (a(), r("div", Tu, [
                    v(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(fo)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Pu, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = O(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Ru, [
                  v(F, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [on, o(i).activeSection.value === "overview"]
              ]),
              me(u("section", Du, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Y, null, fe(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Vu, [
                  o(i).planCode.value ? (a(), r("span", Bu, c(o(i).planCode.value), 1)) : b("", !0),
                  O(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(Y, { key: 2 }, [
                  u("div", Fu, [
                    v(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Uu, "· " + c(o(Gt)(o(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Hu, [
                    (a(!0), r(Y, null, fe(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Vt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Gt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), ae(o(I), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Nu)),
                      u("span", Ku, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", qu, c(p.module), 1),
                      p.version ? (a(), r("span", Wu, c(p.version), 1)) : b("", !0),
                      p.constraint ? (a(), r("span", Gu, c(p.constraint), 1)) : b("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Y, null, fe(o(i).badgesForNode(p), (w) => (a(), r("span", {
                        key: w.label,
                        class: oe(K(w.tone))
                      }, c(w.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Zu, c(o(Gt)(p.size_bytes)), 1)) : b("", !0)
                    ], 14, ju))), 128))
                  ])
                ], 64)) : b("", !0)
              ], 512), [
                [on, o(i).activeSection.value === "modules"]
              ]),
              me(u("section", Yu, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Y, null, fe(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(Y, { key: 2 }, [
                  u("div", Ju, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = O(" Configuration ", -1)),
                    u("span", Qu, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", ed, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), ae(o(ce), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0),
                    o(i).missingRequirements.value.length ? (a(), ae(o(ce), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", td, c(o(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", nd, c(o(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    O(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", od, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  o(i).pendingCount.value ? (a(), r("div", id, [
                    u("span", sd, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(ce), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[43] || (d[43] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[44] || (d[44] = [
                        O("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: J(() => [...d[45] || (d[45] = [
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (a(!0), r(Y, null, fe(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", ad, [
                      v(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", ld, c(p.module), 1),
                      p.direct ? b("", !0) : (a(), r("span", rd, "dependency"))
                    ]),
                    (a(!0), r(Y, null, fe(p.items, (w) => (a(), r("div", {
                      key: o(he)(w),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": g.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      u("div", ud, [
                        u("span", dd, c(w.name || o(he)(w)), 1),
                        w.required || w.missing ? (a(), r("span", cd, "required")) : b("", !0),
                        w.expected_kind ? (a(), r("span", pd, c(w.expected_kind), 1)) : b("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), ae(o(ce), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (te) => o(i).autoFitRequirement(w)
                        }, {
                          default: J(() => [
                            v(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      o(i).requirementReadOnly(w) ? (a(), r("div", hd, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), r(Y, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(he)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: y(w).length ? S(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (te) => o(i).setParameter(w, te.target.value)
                        }, null, 40, fd),
                        y(w).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(w)
                        }, [
                          (a(!0), r(Y, null, fe(y(w), (te) => (a(), r("option", {
                            key: te.value,
                            value: te.value,
                            title: te.title
                          }, c(te.label), 9, bd))), 128))
                        ], 8, md)) : b("", !0)
                      ], 64)),
                      u("div", vd, [
                        L(w) ? (a(), r("span", gd, [
                          v(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(L(w)), 1)
                        ])) : b("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), r("span", yd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), r("span", kd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), r("span", wd, [
                          v(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = O(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        o(i).requirementReadOnly(w) ? (a(), r("span", Sd, [
                          v(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(he)(w)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(he)(w)}`
                      }, [
                        u("div", Id, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(he)(w)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(he)(w)].choice_reason), 1),
                        u("div", _d, [
                          v(o(ce), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (te) => o(i).acceptSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[49] || (d[49] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).rejectSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[50] || (d[50] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(ce), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).editSuggestions([o(he)(w)])
                          }, {
                            default: J(() => [...d[51] || (d[51] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Cd)) : b("", !0),
                      w.resolution_error ? (a(), r("div", $d, [
                        u("span", xd, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        O(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), r("pre", Od, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      w.description ? (a(), r("div", Ld, c(w.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Xu, [
                  v(o(I), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [on, o(i).activeSection.value === "requirements"]
              ]),
              me(u("section", zd, [
                u("div", Ad, [
                  v(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = O(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Ed, [
                  v(o(I), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = O(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  v(o(ce), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Md, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Td, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Pd, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Rd, [
                  v(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Dd, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  O(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Vd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: J(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(Y, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Bd, [
                    v(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    O(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(ce), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: J(() => [
                        v(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Fd, c(o(i).scan.value.summary), 1)) : b("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Ud, [
                    v(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (a(!0), r(Y, null, fe(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Hd, [
                      u("span", {
                        class: oe(["km-dot", j(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", jd, [
                        O(c(p.module), 1),
                        p.version ? (a(), r(Y, { key: 0 }, [
                          O("@" + c(p.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Nd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Kd, c(p.summary), 1)) : b("", !0),
                    (a(!0), r(Y, null, fe(p.findings.filter((w) => w.severity !== "info"), (w) => (a(), r("div", {
                      key: w.id,
                      class: oe(["km-finding", `km-sev-${C(w)}`])
                    }, [
                      v(o(I), {
                        icon: o(Zn)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", qd, [
                        u("div", Wd, [
                          u("span", Gd, c(w.title), 1)
                        ]),
                        w.detail ? (a(), r("div", Zd, c(w.detail), 1)) : b("", !0),
                        w.location ? (a(), r("div", Yd, c(w.location), 1)) : b("", !0),
                        w.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (te) => o(i).acknowledge(w)
                        }, [
                          v(o(I), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Xd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((w) => w.severity !== "info") ? b("", !0) : (a(), r("p", Jd, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", Qd, [
                    me(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Zi, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", ec, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", tc, [
                    (a(!0), r(Y, null, fe(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${C(p)}`])
                    }, [
                      v(o(I), {
                        icon: o(Zn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", nc, [
                        u("div", oc, [
                          u("span", ic, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", sc, c(p.detail), 1)) : b("", !0),
                        p.location ? (a(), r("div", ac, c(p.location), 1)) : b("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : b("", !0)
              ], 512), [
                [on, o(i).activeSection.value === "scan"]
              ]),
              me(u("section", lc, [
                u("div", rc, [
                  v(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = O(" Review & install", -1))
                ]),
                u("div", uc, [
                  u("div", dc, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", cc, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", pc, [
                    v(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", fc, [
                    v(o(I), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", mc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(jo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", bc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  o(i).migrations.value.length ? (a(), r("div", hc, [
                    (a(!0), r(Y, null, fe(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(I), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", vc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", gc, c(p.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  u("p", yc, [
                    v(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", kc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", wc, [
                    u("div", Sc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", Cc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", Ic, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", _c, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", $c, [
                  u("div", xc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(Y, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Oc, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", Lc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Y, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", zc, c(o(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Ac, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Y, null, fe(o(i).resultExecution.value, (p, w) => (a(), r("div", {
                    key: `${p.step}-${w}`,
                    class: oe(["km-ledger-row", A(p.status)])
                  }, [
                    u("span", Ec, c(w + 1), 1),
                    u("span", Mc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Tc, c(p.status), 1),
                    p.message ? (a(), r("span", Pc, c(p.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                o(i).resultError.value ? (a(), r("div", Rc, [
                  o(i).resultCode.value ? (a(), r("span", Dc, c(o(i).resultCode.value), 1)) : b("", !0),
                  O(c(o(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [on, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), jc = { class: "mod-icon" }, Nc = { class: "mod-name kx-cut" }, Kc = { class: "mod-tags" }, qc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Wc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Gc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Zc = { class: "hub-tag kx-tag-sm" }, Yc = { class: "mod-org kx-cut" }, Xc = ["title"], Jc = { class: "mod-desc kx-cut" }, qo = /* @__PURE__ */ Ge({
  __name: "ModuleCard",
  props: {
    module: {}
  },
  emits: ["open"],
  setup(e) {
    const t = e, n = N(() => t.module);
    return (s, i) => (a(), r("button", {
      type: "button",
      class: "hub-card",
      style: Vt({ "--accent": o(Dn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", jc, [
        v(o(I), {
          icon: o(un)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      me((a(), r("span", Nc, [
        O(c(o(rn)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", Kc, [
        o(Vn)(n.value) ? (a(), r("span", qc, "app")) : b("", !0),
        o(An)(n.value) ? (a(), r("span", Wc, [
          v(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = O("private", -1))
        ])) : b("", !0),
        n.value.deprecated ? (a(), r("span", Gc, "deprecated")) : b("", !0),
        u("span", Zc, c(n.value.latest_version || "—"), 1)
      ]),
      me((a(), r("span", Yc, [
        O(c(o(vo)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", {
        class: "mod-downloads",
        title: `${o(dn)(n.value.total_downloads)} downloads`
      }, [
        v(o(I), {
          icon: "tabler:download",
          class: "km-i-xs",
          "aria-hidden": "true"
        }),
        O(c(o(dn)(n.value.total_downloads)), 1)
      ], 8, Xc),
      me((a(), r("span", Jc, [
        O(c(n.value.description), 1)
      ])), [
        [o(Ce)]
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
}, Cp = ["title"], Ip = {
  key: 2,
  class: "d-row"
}, _p = { class: "d-row-v kx-cut" }, $p = {
  key: 3,
  class: "d-row"
}, xp = { class: "d-row-v kx-cut" }, Op = {
  key: 4,
  class: "d-row"
}, Lp = { class: "d-row-v kx-cut" }, zp = {
  key: 5,
  class: "d-row"
}, Ap = { class: "d-row-v kx-cut" }, Ep = {
  key: 6,
  class: "d-row"
}, Mp = { class: "d-row-v kx-cut" }, Tp = {
  key: 0,
  class: "d-block"
}, Pp = { class: "d-row" }, Rp = { class: "d-row-v kx-cut" }, Dp = {
  key: 0,
  class: "d-words d-used-by"
}, Vp = {
  key: 1,
  class: "d-block"
}, Bp = { class: "d-words" }, Fp = {
  key: 2,
  class: "d-block"
}, Up = { class: "km-dep-list" }, Hp = { class: "km-trunc" }, jp = { class: "km-dim" }, Np = {
  key: 3,
  class: "d-block"
}, Kp = { class: "d-words" }, qp = { class: "d-main" }, Wp = { class: "d-tabs" }, Gp = ["disabled"], Zp = {
  key: 0,
  class: "km-dim"
}, Yp = { class: "d-tab-body" }, Xp = {
  key: 0,
  class: "km-loading"
}, Jp = {
  key: 0,
  class: "d-empty"
}, Qp = {
  key: 1,
  class: "rm"
}, ef = {
  key: 2,
  class: "km-stack-lg"
}, tf = { key: 0 }, nf = { class: "d-block-title d-accent" }, of = { class: "km-dim" }, sf = { class: "km-2col" }, af = { class: "d-field-i" }, lf = { class: "km-grow km-min0" }, rf = { class: "d-cfg-name" }, uf = {
  key: 0,
  class: "d-cfg-desc"
}, df = { key: 1 }, cf = { class: "d-block-title" }, pf = { class: "km-2col" }, ff = { class: "d-field-i d-field-i-req" }, mf = { class: "km-grow km-min0" }, bf = { class: "d-cfg-name" }, hf = {
  key: 0,
  class: "d-cfg-desc"
}, vf = { class: "d-field-i d-field-i-req" }, gf = { class: "km-grow km-min0" }, yf = { class: "d-cfg-name" }, kf = {
  key: 0,
  class: "d-cfg-desc"
}, wf = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Sf = { class: "d-block-title" }, Cf = { key: 0 }, If = { class: "d-sub" }, _f = { class: "d-words" }, $f = {
  key: 1,
  class: "km-muted"
}, xf = {
  key: 1,
  class: "km-muted"
}, Of = {
  key: 2,
  class: "km-stack"
}, Lf = { class: "km-group-head" }, zf = { class: "km-dim" }, Af = { class: "km-2col" }, Ef = { class: "d-entry-name" }, Mf = { class: "d-entry-id" }, Tf = {
  key: 0,
  class: "km-muted"
}, Pf = {
  key: 1,
  class: "d-vers"
}, Rf = { class: "d-ver-tag" }, Df = {
  key: 0,
  class: "km-dim"
}, Vf = {
  key: 1,
  class: "km-dim km-inline"
}, Bf = {
  key: 2,
  class: "km-dim"
}, Ff = /* @__PURE__ */ Ge({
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
      selectedUninstallBlockedReason: m,
      detailUpdate: h,
      detailUninstall: y,
      detailInstall: S,
      closeDetail: L,
      versionMeta: $,
      detailTab: g,
      detailReadme: k,
      detailLoading: C,
      detailVersions: j,
      envVars: K,
      requirements: A,
      selectedInstalledDep: R,
      installedUsedBy: E,
      entryIcon: d,
      entryName: F,
      entryDesc: p,
      detailGroups: w,
      installsLocked: te
    } = t.page, de = N(() => t.page.selected.value);
    return (le, M) => {
      const q = Oe("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Vt({ "--accent": o(n) ? o(Dn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: M[0] || (M[0] = //@ts-ignore
          (..._) => o(L) && o(L)(..._))
        }, [
          v(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          M[4] || (M[4] = O(" Back to modules ", -1))
        ]),
        u("header", Qc, [
          u("div", ep, [
            v(o(I), {
              icon: o(n) ? o(un)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", tp, [
            u("div", np, [
              me((a(), r("h2", op, [
                O(c(de.value.label), 1)
              ])), [
                [o(Ce)]
              ]),
              u("span", ip, c(de.value.version || "—"), 1),
              o(Vn)(o(n)) ? (a(), r("span", sp, "app")) : b("", !0),
              de.value.installed ? (a(), r("span", ap, "installed")) : b("", !0),
              o(s) ? (a(), r("span", lp, [
                v(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                M[5] || (M[5] = O("private", -1))
              ])) : b("", !0),
              o(n)?.deprecated ? (a(), r("span", rp, "deprecated")) : b("", !0)
            ]),
            me((a(), r("div", up, [
              O(c(de.value.component), 1)
            ])), [
              [o(Ce)]
            ])
          ]),
          u("div", dp, [
            de.value.description ? (a(), r("p", cp, c(de.value.description), 1)) : b("", !0),
            u("div", pp, [
              de.value.installed ? (a(), r(Y, { key: 0 }, [
                o(i) ? (a(), ae(o(ce), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(te),
                  title: o(te) ? "Modules are still installing" : void 0,
                  onClick: o(h)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[6] || (M[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), ae(o(ce), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[7] || (M[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), ae(o(ce), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(y)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[8] || (M[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(m) ? (a(), ae(o(ce), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(m)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    M[9] || (M[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : b("", !0)
              ], 64)) : (a(), ae(o(ce), {
                key: 1,
                size: "small",
                disabled: o(te),
                title: o(te) ? "Modules are still installing" : void 0,
                onClick: o(S)
              }, {
                default: J(() => [
                  v(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  M[10] || (M[10] = O(" Install ", -1))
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
                v(o(I), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                M[11] || (M[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, fp)) : b("", !0),
              o(n)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(o(n).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link",
                title: "Homepage",
                "aria-label": "Homepage"
              }, [
                v(o(I), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                M[12] || (M[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, mp)) : b("", !0)
            ])
          ])
        ]),
        u("div", bp, [
          u("aside", hp, [
            u("section", vp, [
              u("div", gp, [
                v(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[13] || (M[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                me((a(), r("span", yp, [
                  O(c(o(dn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", kp, [
                v(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[14] || (M[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                me((a(), r("span", wp, [
                  O(c(o(n).favorites_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.license ? (a(), r("div", Sp, [
                v(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[15] || (M[15] = u("span", { class: "d-row-k" }, "License", -1)),
                me((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  O(c(o(si)(o(n).license)), 1)
                ], 8, Cp)), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.type ? (a(), r("div", Ip, [
                v(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[16] || (M[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                me((a(), r("span", _p, [
                  O(c(o(n).type), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(s) ? (a(), r("div", $p, [
                v(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[18] || (M[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                me((a(), r("span", xp, [...M[17] || (M[17] = [
                  O("Private", -1)
                ])])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o(n)?.update_time ? (a(), r("div", Op, [
                v(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[19] || (M[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                me((a(), r("span", Lp, [
                  O(c(o(fo)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o($)?.entry_count ? (a(), r("div", zp, [
                v(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[20] || (M[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                me((a(), r("span", Ap, [
                  O(c(o($).entry_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0),
              o($)?.size_bytes ? (a(), r("div", Ep, [
                v(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[21] || (M[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                me((a(), r("span", Mp, [
                  O(c(o(Gt)(o($).size_bytes)), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : b("", !0)
            ]),
            o(R) ? (a(), r("section", Tp, [
              M[23] || (M[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", Pp, [
                v(o(I), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                M[22] || (M[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                me((a(), r("span", Rp, [
                  O(c(o(R).id), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(E)(o(R)) ? (a(), r("p", Dp, c(o(E)(o(R)).replace(/^used/, "Used")), 1)) : b("", !0)
            ])) : b("", !0),
            (o(n)?.keywords || []).length ? (a(), r("section", Vp, [
              M[24] || (M[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Bp, c(o(n).keywords.join(", ")), 1)
            ])) : b("", !0),
            (o($)?.dependencies || []).length ? (a(), r("section", Fp, [
              M[25] || (M[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Up, [
                (a(!0), r(Y, null, fe(o($).dependencies, (_, Q) => (a(), r("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  u("span", Hp, c(_.org) + "/" + c(_.name), 1),
                  u("span", jp, c(_.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (o($)?.lua_modules || []).length ? (a(), r("section", Np, [
              M[26] || (M[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Kp, c(o($).lua_modules.join(", ")), 1)
            ])) : b("", !0)
          ]),
          u("main", qp, [
            u("div", Wp, [
              u("button", {
                class: oe(["d-tab", { active: o(g) === "readme" }]),
                disabled: !o(k) && !o(C),
                onClick: M[1] || (M[1] = (_) => g.value = "readme")
              }, "Readme", 10, Gp),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "overview" }]),
                onClick: M[2] || (M[2] = (_) => g.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "versions" }]),
                onClick: M[3] || (M[3] = (_) => g.value = "versions")
              }, [
                M[27] || (M[27] = O("Versions ", -1)),
                o(j).length ? (a(), r("span", Zp, c(o(j).length), 1)) : b("", !0)
              ], 2)
            ]),
            u("div", Yp, [
              o(C) ? (a(), r("div", Xp, [
                v(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                M[28] || (M[28] = O(" Loading… ", -1))
              ])) : o(g) === "readme" ? (a(), r(Y, { key: 1 }, [
                o(k) ? (a(), r("article", Qp, [
                  v(q, { source: o(k) }, null, 8, ["source"])
                ])) : (a(), r("div", Jp, [
                  v(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  M[29] || (M[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(g) === "overview" ? (a(), r("div", ef, [
                o(K).length ? (a(), r("section", tf, [
                  u("div", nf, [
                    v(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    M[30] || (M[30] = O(" Environment ", -1)),
                    u("span", of, c(o(K).length), 1)
                  ]),
                  M[31] || (M[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", sf, [
                    (a(!0), r(Y, null, fe(o(K), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", af, [
                        v(o(I), {
                          icon: o(d)(_, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", lf, [
                        u("span", rf, c(o(F)(_)), 1),
                        o(p)(_) ? (a(), r("span", uf, c(o(p)(_)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                o(A).length || (o($)?.requirements || []).length ? (a(), r("section", df, [
                  u("div", cf, [
                    v(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    M[32] || (M[32] = O(" Requires", -1))
                  ]),
                  M[33] || (M[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", pf, [
                    o(A).length ? (a(!0), r(Y, { key: 0 }, fe(o(A), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", ff, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", mf, [
                        u("span", bf, c(o(F)(_)), 1),
                        o(p)(_) ? (a(), r("span", hf, c(o(p)(_)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Y, { key: 1 }, fe(o($).requirements, (_, Q) => (a(), r("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      u("span", vf, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", gf, [
                        u("span", yf, c(_.name), 1),
                        _.description ? (a(), r("span", kf, c(_.description), 1)) : b("", !0),
                        _.default ? (a(), r("span", wf, "default: " + c(_.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                u("section", null, [
                  u("div", Sf, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    M[34] || (M[34] = O(" Provides", -1))
                  ]),
                  de.value.installed ? o(w).length ? (a(), r("div", Of, [
                    (a(!0), r(Y, null, fe(o(w), (_) => (a(), r("div", {
                      key: _.key
                    }, [
                      u("div", Lf, [
                        v(o(I), {
                          icon: _.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(_.label) + " ", 1),
                        u("span", zf, c(_.items.length), 1)
                      ]),
                      u("div", Af, [
                        (a(!0), r(Y, null, fe(_.items, (Q) => (a(), r("div", {
                          key: Q.id,
                          class: "d-entry"
                        }, [
                          u("div", Ef, c(Q.meta && Q.meta.title || o(F)(Q)), 1),
                          u("div", Mf, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", xf, "No registry entries.")) : (a(), r("div", Cf, [
                    (o($)?.entry_kinds || []).length ? (a(), r(Y, { key: 0 }, [
                      u("p", If, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", _f, c(o($).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", $f, [...M[35] || (M[35] = [
                      O("See the ", -1),
                      u("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Y, { key: 3 }, [
                o(j).length ? (a(), r("div", Pf, [
                  (a(!0), r(Y, null, fe(o(j), (_) => (a(), r("div", {
                    key: _.version,
                    class: "d-ver-row"
                  }, [
                    u("span", Rf, c(_.version), 1),
                    _.create_time ? (a(), r("span", Df, c(o(fo)(_.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    M[36] || (M[36] = u("span", { class: "km-grow" }, null, -1)),
                    _.download_count ? (a(), r("span", Vf, [
                      v(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(o(dn)(_.download_count)), 1)
                    ])) : b("", !0),
                    _.size_bytes ? (a(), r("span", Bf, c(o(Gt)(_.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Tf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Uf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Hf = { class: "km-first-boot-title" }, jf = {
  key: 0,
  class: "km-first-boot-msg"
}, Nf = { class: "km-first-boot-list" }, Kf = { class: "km-first-boot-name kx-cut" }, qf = { class: "km-first-boot-state" }, Wf = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, Gf = {
  key: 1,
  class: "km-first-boot-msg"
}, Zf = {
  key: 2,
  class: "km-first-boot-msg"
}, Yf = {
  key: 3,
  class: "km-first-boot-msg"
}, Xf = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, Jf = { class: "km-first-boot-title" }, Qf = { class: "km-first-boot-list" }, em = { class: "km-first-boot-name kx-cut" }, tm = { class: "km-first-boot-state" }, nm = {
  key: 0,
  class: "km-first-boot-msg"
}, om = {
  key: 1,
  class: "km-first-boot-msg"
}, Wo = 3e3, im = /* @__PURE__ */ Ge({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = go(Bn), s = V(null);
    let i, l = !1, f = !1, m = Wo;
    const h = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check",
      failed: "tabler:alert-circle"
    }, y = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    }, S = N(() => {
      const g = t.run;
      return !g || g.status === "none" ? null : g.status === "running" ? g.active ? "running" : "interrupted" : (t.runRows || []).some((k) => k.status === "failed") ? "failed" : null;
    }), L = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function $() {
      try {
        const g = await n.firstBootStatus();
        if (l) return;
        s.value = g;
        const k = g.retryable === !1 && g.modules.length === 0;
        g.configured && g.status !== "completed" && !k ? (f = !0, m = g.status === "failed" ? Math.min(3e4, m * 2) : Wo, i = setTimeout($, m)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout($, m), m = Math.min(3e4, m * 2);
      }
    }
    return yn($), Rn(() => {
      l = !0, i && clearTimeout(i);
    }), (g, k) => (a(), r(Y, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Uf, [
        u("p", Hf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", jf, c(s.value.message), 1)) : b("", !0),
        u("ul", Nf, [
          (a(!0), r(Y, null, fe(s.value.modules, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: oe(["km-i", C.status === "installing" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", Kf, [
              O(c(C.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", qf, c(y[C.status]), 1),
            C.status === "failed" ? (a(), ae(_o, {
              key: 0,
              code: C.code,
              detail: C.message
            }, null, 8, ["code", "detail"])) : C.message ? me((a(), r("span", Wf, [
              O(c(C.message), 1)
            ])), [
              [o(Ce)]
            ]) : b("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", Gf, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", Zf, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", Yf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
      ])) : b("", !0),
      S.value ? (a(), r("section", Xf, [
        u("p", Jf, c(L[S.value]), 1),
        u("ul", Qf, [
          (a(!0), r(Y, null, fe(e.runRows, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: oe(["km-i", C.status === "installing" && S.value === "running" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", em, [
              O(c(C.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", tm, c(C.needsSettings ? "Needs settings" : y[C.status]), 1),
            C.status === "failed" ? (a(), ae(_o, {
              key: 0,
              code: C.code,
              detail: C.detail,
              missing: C.missing
            }, null, 8, ["code", "detail", "missing"])) : b("", !0)
          ]))), 128))
        ]),
        S.value === "running" ? (a(), r("p", nm, "Install and Update wait until these modules finish.")) : S.value === "interrupted" ? (a(), r("p", om, "Open setup and resume the install to finish the rest.")) : b("", !0)
      ])) : b("", !0)
    ], 64));
  }
}), sm = { class: "km-hub-auth-panel" }, am = { class: "km-hub-auth-row" }, lm = {
  key: 0,
  class: "km-hub-auth-meta"
}, rm = {
  key: 1,
  class: "km-hub-auth-meta"
}, um = {
  key: 2,
  class: "km-hub-auth-orgs"
}, dm = { class: "km-hub-auth-org-name" }, cm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, pm = { class: "km-hub-auth-hint" }, fm = ["href"], mm = { class: "km-hub-auth-actions" }, bm = /* @__PURE__ */ Ge({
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
      hubIdentity: m,
      hubTokenStored: h,
      hubTokenExpired: y,
      hubExpiry: S,
      saveHubToken: L,
      clearHubToken: $
    } = t.page;
    return (g, k) => (a(), r("div", sm, [
      k[5] || (k[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: oe(["km-hub-auth-active", o(y) && "is-expired"])
      }, [
        u("div", am, [
          v(o(I), {
            icon: o(y) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: oe(["km-i-sm", o(y) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            O(c(o(y) ? "Token expired" : "Token active"), 1),
            o(m) ? (a(), r(Y, { key: 0 }, [
              k[2] || (k[2] = O(" — ", -1)),
              u("strong", null, c(o(m)), 1)
            ], 64)) : b("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", lm, c(o(s).registry), 1)) : b("", !0),
        o(S) ? (a(), r("div", rm, "Expires " + c(o(S)), 1)) : b("", !0),
        o(f).length ? (a(), r("div", um, [
          k[3] || (k[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Y, null, fe(o(f), (C) => (a(), r("div", {
            key: C.id || C.name,
            class: "km-hub-auth-org"
          }, [
            v(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", dm, c(C.display_name || C.name), 1),
            C.role ? (a(), r("span", cm, c(C.role), 1)) : b("", !0)
          ]))), 128))
        ])) : b("", !0)
      ], 2)) : b("", !0),
      u("p", pm, [
        O(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(Y, { key: 0 }, [
          O("create a new one")
        ], 64)) : b("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, fm)
      ]),
      me(u("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (C) => wt(i) ? i.value = C : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: k[1] || (k[1] = Yi(
          //@ts-ignore
          (...C) => o(L) && o(L)(...C),
          ["enter"]
        ))
      }, null, 544), [
        [oi, o(i)]
      ]),
      u("div", mm, [
        v(o(ce), {
          size: "small",
          disabled: o(l),
          onClick: o(L)
        }, {
          default: J(() => [
            v(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: oe(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            O(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), ae(o(ce), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o($)
        }, {
          default: J(() => [
            v(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            k[4] || (k[4] = O(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : b("", !0)
      ])
    ]));
  }
}), hm = { class: "km" }, vm = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, gm = {
  key: 2,
  class: "km-denied"
}, ym = { class: "km-denied-box" }, km = {
  key: 3,
  class: "km-scroll"
}, wm = {
  key: 1,
  class: "km-list"
}, Sm = { class: "km-controls km-sec-bar-toolbar" }, Cm = { class: "km-actions" }, Im = { class: "km-actions-note" }, _m = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, $m = { key: 0 }, xm = {
  key: 1,
  class: "km-msg km-msg-err"
}, Om = {
  key: 2,
  class: "km-msg km-msg-warn"
}, Lm = {
  key: 3,
  class: "km-msg km-msg-err"
}, zm = {
  key: 4,
  class: "km-loading km-center"
}, Am = { key: 0 }, Em = { class: "hub-section-head" }, Mm = { class: "mod-grid" }, Tm = { class: "mod-list" }, Pm = { class: "hub-section-head" }, Rm = { class: "hub-section-title" }, Dm = { class: "hub-section-sub" }, Vm = { class: "mod-grid" }, Bm = { class: "mod-list" }, Fm = {
  key: 0,
  class: "km-installed"
}, Um = ["aria-expanded"], Hm = { class: "km-sub kx-cut" }, jm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, Nm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Km = {
  key: 1,
  class: "inst-toolbar"
}, qm = {
  key: 2,
  class: "inst-grid"
}, Wm = { class: "inst-list" }, Gm = ["onClick"], Zm = { class: "inst-icon" }, Ym = { class: "inst-main" }, Xm = { class: "inst-head" }, Jm = { class: "inst-name kx-cut" }, Qm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, eb = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, tb = ["title"], nb = { class: "inst-text kx-cut" }, ob = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, ib = { class: "hub-tag kx-tag-sm inst-ver" }, sb = { class: "inst-migs" }, ab = { class: "inst-actions" }, lb = ["disabled", "aria-label", "onClick"], rb = ["disabled", "aria-label", "onClick"], ub = ["title", "aria-label"], db = ["aria-label", "onClick"], cb = ["title", "aria-label"], pb = { class: "km-modal-body" }, fb = { class: "km-uninstall-target" }, mb = { class: "km-mono" }, bb = { class: "km-dim" }, hb = {
  key: 0,
  class: "km-msg km-msg-err"
}, vb = {
  key: 0,
  class: "km-code"
}, gb = {
  key: 1,
  class: "km-mt"
}, yb = {
  key: 1,
  class: "km-msg km-msg-info"
}, kb = {
  key: 2,
  class: "km-running"
}, wb = {
  key: 3,
  class: "km-uninstall-preview"
}, Sb = {
  key: 0,
  class: "km-msg"
}, Cb = {
  key: 1,
  class: "km-preview-block"
}, Ib = { class: "km-mono" }, _b = { class: "km-dim" }, $b = {
  key: 2,
  class: "km-preview-block"
}, xb = { class: "km-mono" }, Ob = { class: "km-dim" }, Lb = {
  key: 3,
  class: "km-preview-block"
}, zb = { class: "km-mono" }, Ab = { class: "km-dim" }, Eb = {
  key: 4,
  class: "km-ledger"
}, Mb = { class: "km-ledger-step" }, Tb = { class: "km-grow" }, Pb = { class: "km-chip" }, Rb = {
  key: 0,
  class: "km-ledger-msg"
}, Db = {
  key: 5,
  class: "km-running"
}, Vb = { class: "km-grow km-running-label" }, Bb = { class: "km-dim" }, Fb = 168, Ub = /* @__PURE__ */ Ge({
  __name: "modules",
  setup(e) {
    const t = pr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: m,
      hubError: h,
      hubTokenExpired: y,
      hubTokenActionLabel: S,
      showTokenPanel: L,
      selected: $,
      openDetail: g,
      installed: k,
      installedFilter: C,
      installedKindFilter: j,
      installedTotal: K,
      updateScanLoading: A,
      updateAllRunning: R,
      updateAllError: E,
      availableUpdates: d,
      installedLoading: F,
      installedError: p,
      installedOpen: w,
      catalog: te,
      catalogLoading: de,
      catalogError: le,
      browseFilter: M,
      sortBy: q,
      availableItems: _,
      featured: Q,
      sortedItems: T,
      visibleInstalled: B,
      catalogItemFor: Z,
      installedAccent: ee,
      installedIcon: ie,
      installedIsRoot: ne,
      installedIsPrivate: ve,
      installedRole: ge,
      installedSummary: Me,
      installedCanUpdate: Qe,
      installedUpdateDisabledReason: ht,
      installedCanUninstall: vt,
      installedUninstallDisabledReason: Le,
      installedMigrationSummary: It,
      updateInfoForDep: Ne,
      updateStatusLabel: et,
      updateStatusIcon: dt,
      updateStatusBusy: Ze,
      scanInstalledUpdates: ct,
      updateInstalledDependency: _t,
      updateAllAvailable: $t,
      refreshAll: Ke,
      installTarget: Fe,
      closeInstallDialog: pt,
      onInstallChanged: ft,
      openUpdateDialog: xt,
      uninstallDialogOpen: x,
      uninstallDep: P,
      uninstallPolicy: U,
      uninstallRunning: X,
      uninstallPreviewLoading: se,
      uninstallPreview: re,
      uninstallExecution: be,
      uninstallCode: Te,
      uninstallError: qe,
      uninstallRequiredBy: Pe,
      uninstallBlockedReason: tt,
      uninstallActionBlockedReason: nt,
      uninstallPhase: Ue,
      uninstallElapsedSec: ke,
      installRun: Ye,
      installsLocked: Xe,
      openUninstallDialog: Se,
      previewUninstall: He,
      executionStepLabel: ot,
      runUninstall: Xt
    } = t, Ot = N(() => R.value || d.value.length > 0);
    function Lt(Ie) {
      const H = Ne(Ie);
      return !!(H && H.status !== "current");
    }
    const zt = V(null), it = V(null), Bt = N(() => [
      { label: "Refresh", action: () => {
        Ke();
      }, disabled: F.value || de.value },
      ...Ot.value ? [{ label: "Scan updates again", action: () => {
        ct();
      }, disabled: A.value || R.value || F.value }] : [],
      { label: S.value, action: Et }
    ]);
    function At() {
      const Ie = zt.value?.getBoundingClientRect();
      Ie && (it.value = { x: Ie.right - Fb, y: Ie.bottom + 4 });
    }
    function Et() {
      L.value = !0;
    }
    return (Ie, H) => (a(), r("div", hm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: oe(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : b("", !0),
      o(i) ? (a(), r("div", vm, [
        v(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        H[10] || (H[10] = O(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", gm, [
        u("div", ym, [
          v(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          H[11] || (H[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          H[12] || (H[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", km, [
        o($) ? (a(), ae(Ff, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", wm, [
          v(im, {
            run: o(Ye).run.value,
            "run-rows": o(Ye).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", Sm, [
              v(Do, {
                modelValue: o(M),
                "onUpdate:modelValue": H[0] || (H[0] = (z) => wt(M) ? M.value = z : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(xn), {
                modelValue: o(q),
                "onUpdate:modelValue": H[1] || (H[1] = (z) => wt(q) ? q.value = z : null),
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
              u("div", Cm, [
                u("span", Im, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(K)} installed`), 1),
                Ot.value ? (a(), ae(o(ce), {
                  key: 0,
                  size: "small",
                  disabled: o(Xe) || o(R) || o(A),
                  onClick: o($t)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: o(R) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(R) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    H[13] || (H[13] = O(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), ae(o(ce), {
                  key: 1,
                  size: "small",
                  disabled: o(A) || o(F) || o(K) === 0,
                  onClick: o(ct)
                }, {
                  default: J(() => [
                    v(o(I), {
                      icon: o(A) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(A) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    H[14] || (H[14] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: zt,
                  class: "km-more"
                }, [
                  v(o(ce), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!it.value,
                    onClick: At
                  }, {
                    icon: J(({ class: z }) => [
                      v(o(I), {
                        icon: "tabler:dots",
                        class: oe(z),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            o(E) ? (a(), r("div", _m, [
              O(c(o(E).message) + " ", 1),
              o(E).code ? (a(), r("code", $m, "(" + c(o(E).code) + ")", 1)) : b("", !0)
            ])) : b("", !0),
            o(h) ? (a(), r("div", xm, c(o(h)), 1)) : b("", !0),
            !o(m) && o(y) ? (a(), r("div", Om, [
              H[16] || (H[16] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(ce), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: Et
              }, {
                default: J(() => [...H[15] || (H[15] = [
                  O("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : b("", !0),
            o(le) ? (a(), r("div", Lm, c(o(le)), 1)) : b("", !0),
            o(de) || o(F) ? (a(), r("div", zm, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              H[17] || (H[17] = O(" Loading modules… ", -1))
            ])) : o(_).length > 0 ? (a(), r(Y, { key: 5 }, [
              o(Q).length ? (a(), r("div", Am, [
                u("div", Em, [
                  v(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  H[18] || (H[18] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  H[19] || (H[19] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Mm, [
                  u("div", Tm, [
                    (a(!0), r(Y, null, fe(o(Q), (z) => (a(), ae(qo, {
                      key: o(Mn)(z),
                      class: "feat-card",
                      module: z,
                      onOpen: (xe) => o(g)(z)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : b("", !0),
              u("div", null, [
                u("div", Pm, [
                  v(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Rm, c(o(Q).length ? "All modules" : "Available"), 1),
                  u("span", Dm, c(o(_).length) + " available", 1)
                ]),
                u("div", Vm, [
                  u("div", Bm, [
                    (a(!0), r(Y, null, fe(o(T), (z) => (a(), ae(qo, {
                      key: o(Mn)(z),
                      class: "mod-card",
                      module: z,
                      onOpen: (xe) => o(g)(z)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(le) && o(te).length === 0 ? (a(), ae($n, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(m) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(m) ? void 0 : "Set Hub token",
              onCta: Et
            }, null, 8, ["title", "hint", "cta"])) : !o(le) && o(M) ? (a(), ae($n, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(le) ? b("", !0) : (a(), ae($n, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(k).length > 0 || o(p) ? (a(), r("section", Fm, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(w),
              onClick: H[2] || (H[2] = (z) => w.value = !o(w))
            }, [
              v(o(I), {
                icon: o(w) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              H[20] || (H[20] = u("span", { class: "km-h2" }, "Installed", -1)),
              me((a(), r("span", Hm, [
                O(c(o(B).length), 1),
                o(B).length !== o(K) ? (a(), r(Y, { key: 0 }, [
                  O(" of " + c(o(K)), 1)
                ], 64)) : b("", !0),
                O(" module" + c(o(B).length === 1 ? "" : "s"), 1)
              ])), [
                [o(Ce)]
              ]),
              o(d).length ? (a(), r("span", jm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, Um),
            o(w) ? (a(), r(Y, { key: 0 }, [
              o(p) ? (a(), r("div", Nm, c(o(p)), 1)) : b("", !0),
              o(k).length > 0 ? (a(), r("div", Km, [
                v(Do, {
                  modelValue: o(C),
                  "onUpdate:modelValue": H[3] || (H[3] = (z) => wt(C) ? C.value = z : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(xn), {
                  modelValue: o(j),
                  "onUpdate:modelValue": H[4] || (H[4] = (z) => wt(j) ? j.value = z : null),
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
              ])) : b("", !0),
              o(B).length > 0 ? (a(), r("div", qm, [
                u("div", Wm, [
                  (a(!0), r(Y, null, fe(o(B), (z) => (a(), r("button", {
                    key: z.id,
                    class: oe(["inst-row", Lt(z) && "has-update"]),
                    style: Vt({ "--accent": o(ee)(z) }),
                    onClick: (xe) => o(g)(z)
                  }, [
                    u("span", Zm, [
                      v(o(I), {
                        icon: o(ie)(z),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", Ym, [
                      u("span", Xm, [
                        me((a(), r("span", Jm, [
                          O(c(z.component), 1)
                        ])), [
                          [o(Ce)]
                        ]),
                        o(Vn)(o(Z)(z.component)) ? (a(), r("span", Qm, "app")) : b("", !0),
                        u("span", {
                          class: oe(["hub-tag kx-tag-sm", o(ne)(z) && "inst-common badge-installed"])
                        }, c(o(ge)(z)), 3),
                        o(ve)(z) ? (a(), r("span", eb, [
                          v(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          H[21] || (H[21] = O("private", -1))
                        ])) : b("", !0),
                        z.source ? (a(), r("span", {
                          key: 2,
                          class: oe(["hub-tag kx-tag-sm", z.source === "hub" && "inst-common"])
                        }, c(z.source), 3)) : b("", !0),
                        Lt(z) ? (a(), r("span", {
                          key: 3,
                          class: oe(["hub-tag kx-tag-sm inst-update", o(Ne)(z)?.status]),
                          title: o(Ne)(z)?.message || ""
                        }, [
                          v(o(I), {
                            icon: o(dt)(z),
                            class: oe(o(Ze)(z) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          O(c(o(et)(z)), 1)
                        ], 10, tb)) : b("", !0)
                      ]),
                      me((a(), r("span", nb, [
                        O(c(o(Me)(z)), 1)
                      ])), [
                        [o(Ce)]
                      ]),
                      o(Ne)(z)?.message ? me((a(), r("span", ob, [
                        O(c(o(Ne)(z)?.message), 1)
                      ])), [
                        [o(Ce)]
                      ]) : b("", !0)
                    ]),
                    u("span", ib, c(o(rt)(z)), 1),
                    u("span", sb, c(o(It)(z)), 1),
                    u("div", ab, [
                      o(Ne)(z)?.status === "available" || o(Ze)(z) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Xe) || o(Ze)(z) || o(R),
                        "aria-label": `Update ${z.component}`,
                        onClick: Rt((xe) => o(_t)(z), ["stop"])
                      }, [
                        v(o(I), {
                          icon: o(dt)(z),
                          class: oe(["km-i", o(Ze)(z) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, lb)) : o(Qe)(z) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(Xe) || o(R),
                        "aria-label": `Open update planner for ${z.component}`,
                        onClick: Rt((xe) => o(xt)(z), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, rb)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(ht)(z),
                        "aria-label": `Cannot update ${z.component}: ${o(ht)(z)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, ub)),
                      o(vt)(z) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${z.component}`,
                        onClick: Rt((xe) => o(Se)(z), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, db)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Le)(z),
                        "aria-label": `Cannot uninstall ${z.component}: ${o(Le)(z)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, cb))
                    ]),
                    v(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, Gm))), 128))
                ])
              ])) : o(k).length > 0 ? (a(), ae($n, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      it.value ? (a(), ae(Ul, {
        key: 4,
        x: it.value.x,
        y: it.value.y,
        items: Bt.value,
        onClose: H[5] || (H[5] = (z) => it.value = null)
      }, null, 8, ["x", "y", "items"])) : b("", !0),
      v(Si, {
        open: o(L),
        "onUpdate:open": H[6] || (H[6] = (z) => wt(L) ? L.value = z : null),
        anchor: zt.value,
        align: "right",
        width: 300
      }, {
        default: J(() => [
          v(bm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(Fe) ? (a(), ae(Hc, {
        key: 5,
        open: !0,
        mode: o(Fe).mode,
        component: o(Fe).component,
        version: o(Fe).version,
        "current-id": o(Fe).currentId,
        "catalog-item": o(Fe).catalogItem,
        "installed-dep": o(Fe).installedDep,
        onClose: o(pt),
        onChanged: o(ft)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      v(o(ci), {
        visible: o(x),
        "onUpdate:visible": H[9] || (H[9] = (z) => wt(x) ? x.value = z : null),
        modal: "",
        closable: !o(X),
        "dismissable-mask": !o(X),
        "close-on-escape": !o(X),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: J(() => [...H[22] || (H[22] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: J(() => [
          v(o(ce), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(X),
            onClick: H[8] || (H[8] = (z) => x.value = !1)
          }, {
            default: J(() => [...H[35] || (H[35] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(ce), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(X) || o(se),
            onClick: o(He)
          }, {
            default: J(() => [
              v(o(I), {
                icon: o(se) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(se) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              H[36] || (H[36] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(ce), {
            size: "small",
            severity: "danger",
            disabled: !!o(nt),
            title: o(nt) || void 0,
            onClick: o(Xt)
          }, {
            default: J(() => [
              v(o(I), {
                icon: o(X) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(X) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              H[37] || (H[37] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: J(() => [
          u("div", pb, [
            u("p", fb, [
              H[23] || (H[23] = O(" Uninstall ", -1)),
              u("code", mb, c(o(P)?.component), 1),
              u("span", bb, "(" + c(o(P)?.id) + ")", 1)
            ]),
            u("div", null, [
              H[24] || (H[24] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(xn), {
                modelValue: o(U),
                "onUpdate:modelValue": H[7] || (H[7] = (z) => wt(U) ? U.value = z : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              H[25] || (H[25] = u("p", { class: "km-req-desc" }, [
                O("Default "),
                u("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(qe) ? (a(), r("div", hb, [
              o(Te) ? (a(), r("span", vb, c(o(Te)), 1)) : b("", !0),
              O(c(o(qe)) + " ", 1),
              o(Pe).length ? (a(), r("div", gb, "required by: " + c(o(Pe).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            o(tt) ? (a(), r("div", yb, [
              H[26] || (H[26] = u("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(o(tt)), 1)
            ])) : b("", !0),
            o(se) ? (a(), r("div", kb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              H[27] || (H[27] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(re) ? (a(), r("div", wb, [
              o(re).warnings?.length ? (a(), r("div", Sb, [
                (a(!0), r(Y, null, fe(o(re).warnings, (z) => (a(), r("div", { key: z }, c(z), 1))), 128))
              ])) : b("", !0),
              o(re).removed?.length ? (a(), r("div", Cb, [
                H[29] || (H[29] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Y, null, fe(o(re).removed, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", Ib, c(z.name || z.component), 1),
                  H[28] || (H[28] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", _b, c(z.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(re).kept?.length ? (a(), r("div", $b, [
                H[31] || (H[31] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Y, null, fe(o(re).kept, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", xb, c(z.name || z.component), 1),
                  H[30] || (H[30] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Ob, c(z.version), 1)
                ]))), 128))
              ])) : b("", !0),
              o(re).kept_under_uncertainty?.length ? (a(), r("div", Lb, [
                H[33] || (H[33] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Y, null, fe(o(re).kept_under_uncertainty, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", zb, c(z.name || z.component), 1),
                  H[32] || (H[32] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Ab, c(z.reason || z.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            o(be).length ? (a(), r("div", Eb, [
              H[34] || (H[34] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Y, null, fe(o(be), (z, xe) => (a(), r("div", {
                key: `${z.step}-${xe}`,
                class: oe(["km-ledger-row", z.status === "failed" || z.status === "rollback_failed" ? "km-ledger-bad" : z.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Mb, c(xe + 1), 1),
                u("span", Tb, c(o(ot)(z)), 1),
                u("span", Pb, c(z.status), 1),
                z.message ? (a(), r("span", Rb, c(z.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            o(X) ? (a(), r("div", Db, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Vb, c(o(Ue)), 1),
              u("span", Bb, c(o(ke)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Gb = {
  rootComponent: Ub,
  plugins: [qi]
};
export {
  Gb as mountConfig
};
//# sourceMappingURL=lazy-mount-qHlb-1pC.js.map
