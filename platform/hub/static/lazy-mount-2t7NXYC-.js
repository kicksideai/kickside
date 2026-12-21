import { s as _t, B as ht, a as ei, b as Yt, c as Qt, f as ut, R as go, L as ti, d as Ee, v as Zt, e as Ei, U as Mi, I as $o, g as Ti, r as ni, h as Pi, i as oi, j as ii, C as Ri, k as Di, S as si, _ as Vi, x as Jt, m as Bi, z as ai, n as Tn, o as an, T as ln, F as Fi, M as xo, p as Ui, q as Hi, Y as ji, t as Ni, u as Ki, D as qi, O as Wi, $ as Gi, J as Zi, w as Gt, y as Yi, P as Xi } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as pe, createTextVNode as O, toDisplayString as c, resolveComponent as Oe, resolveDirective as yo, withDirectives as me, createBlock as ae, resolveDynamicComponent as pn, withCtx as ee, createCommentVNode as m, normalizeClass as oe, computed as N, createVNode as v, Transition as li, Fragment as Y, renderList as ce, normalizeProps as Ji, createSlots as ri, withModifiers as Rt, defineComponent as Ye, unref as o, ref as D, watch as Te, nextTick as Dt, onMounted as Cn, onBeforeUnmount as Un, normalizeStyle as Vt, onUnmounted as ko, useId as Qi, vModelText as ui, vShow as rn, vModelCheckbox as es, withKeys as ts, isRef as Ct } from "vue";
import { Icon as C } from "@iconify/vue";
import { s as ns, m as Pn, r as dt, a as wo, b as fn, c as Rn, K as Ke, e as Me, d as oo, f as os, i as Oo, u as is, g as Lo, h as ss, j as zo, k as Ao, l as cn, n as as, o as ls, p as rs, q as us, t as di, v as So, w as ds, x as cs, y as mn, z as Hn, A as Ln, B as be, C as ps, D as fs, E as ms, F as bs, G as hs, H as jn, I as Dn, J as Co, L as Xt, _ as Eo } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Cmzt2KIl.js";
import { api as Nn, loadByTagName as ci, host as pi, on as vs } from "@wippy-fe/proxy";
var Kn = {
  name: "SpinnerIcon",
  extends: _t
};
function gs(e) {
  return Ss(e) || ws(e) || ks(e) || ys();
}
function ys() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ks(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? io(e, t) : void 0;
  }
}
function ws(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ss(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Cs(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), gs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Kn.render = Cs;
var Is = `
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
`, _s = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Yt(n.value) && String(n.value).length === 1,
      "p-badge-dot": ei(n.value) && !s.$slots.default,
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
}, $s = ht.extend({
  name: "badge",
  style: Is,
  classes: _s
}), xs = {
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
  style: $s,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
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
function Mo(e, t, n) {
  return (t = Os(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Os(e) {
  var t = Ls(e, "string");
  return bn(t) == "symbol" ? t : t + "";
}
function Ls(e, t) {
  if (bn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (bn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fi = {
  name: "Badge",
  extends: xs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ut(Mo(Mo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, zs = ["data-p"];
function As(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [pe(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, zs);
}
fi.render = As;
var Es = `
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
function hn(e) {
  "@babel/helpers - typeof";
  return hn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, hn(e);
}
function rt(e, t, n) {
  return (t = Ms(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ms(e) {
  var t = Ts(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function Ts(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ps = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", rt(rt(rt(rt(rt(rt(rt(rt(rt({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", rt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Rs = ht.extend({
  name: "button",
  style: Es,
  classes: Ps
}), Ds = {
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
  style: Rs,
  provide: function() {
    return {
      $pcButton: this,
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
function Ue(e, t, n) {
  return (t = Vs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Vs(e) {
  var t = Bs(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function Bs(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var de = {
  name: "Button",
  extends: Ds,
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
      return ei(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ut(Ue(Ue(Ue(Ue(Ue(Ue(Ue(Ue(Ue(Ue({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ut(Ue(Ue({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ut(Ue(Ue({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Kn,
    Badge: fi
  },
  directives: {
    ripple: go
  }
}, Fs = ["data-p"], Us = ["data-p"];
function Hs(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("Badge"), h = yo("ripple");
  return e.asChild ? pe(e.$slots, "default", {
    key: 1,
    class: oe(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : me((a(), ae(pn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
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
          }, e.ptm("icon")), null, 16, Fs)) : m("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Us)) : m("", !0), e.badge ? (a(), ae(b, {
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
de.render = Hs;
var Io = {
  name: "TimesIcon",
  extends: _t
};
function js(e) {
  return Ws(e) || qs(e) || Ks(e) || Ns();
}
function Ns() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ks(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ws(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Gs(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), js(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Io.render = Gs;
var mi = {
  name: "WindowMaximizeIcon",
  extends: _t
};
function Zs(e) {
  return Qs(e) || Js(e) || Xs(e) || Ys();
}
function Ys() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xs(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function Js(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Qs(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ea(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Zs(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = ea;
var bi = {
  name: "WindowMinimizeIcon",
  extends: _t
};
function ta(e) {
  return sa(e) || ia(e) || oa(e) || na();
}
function na() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function oa(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function ia(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function sa(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function aa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ta(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
bi.render = aa;
var la = ht.extend({
  name: "focustrap-directive"
}), ra = Ei.extend({
  style: la
});
function gn(e) {
  "@babel/helpers - typeof";
  return gn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, gn(e);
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
function Po(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? To(Object(n), !0).forEach(function(s) {
      ua(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : To(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ua(e, t, n) {
  return (t = da(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function da(e) {
  var t = ca(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function ca(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pa = ra.extend("focustrap", {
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
            var y = function(L) {
              var $ = $o(L) ? $o(L, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? L : Zt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Zt(L);
              return Yt($) ? $ : L.nextSibling && y(L.nextSibling);
            };
            Ee(y(h.nextSibling));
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
        value: Po(Po({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, h = s.autoFocus, y = h === void 0 ? !1 : h, S = Zt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !S && (S = Zt(t, this.getComputedSelector(b))), Ee(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Zt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ee(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? ti(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ee(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, h = b === void 0 ? "" : b, y = i.lastFocusableSelector, S = y === void 0 ? "" : y, L = function(I) {
        return Mi("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: I?.bind(s)
        });
      }, $ = L(this.onFirstHiddenElementFocus), g = L(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = g, $.$_pfocustrap_focusableselector = h, $.setAttribute("data-pc-section", "firstfocusableelement"), g.$_pfocustrap_firsthiddenfocusableelement = $, g.$_pfocustrap_focusableselector = S, g.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(g);
    }
  }
});
function Ro() {
  Pi({
    variableName: ni("scrollbar.width").name
  });
}
function Do() {
  Ti({
    variableName: ni("scrollbar.width").name
  });
}
var fa = `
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
`, ma = {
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
}, ba = {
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
}, ha = ht.extend({
  name: "dialog",
  style: fa,
  classes: ba,
  inlineStyles: ma
}), va = {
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
  style: ha,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, hi = {
  name: "Dialog",
  extends: va,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && Jt.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && Jt.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Bi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Ee(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && Jt.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Ee(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Ro() : Do());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ro();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Do();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Vi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && si(document.body, {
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
          var s = ii(t.container), i = Ri(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), h = b.left + l, y = b.top + f, S = Di(), L = getComputedStyle(t.container), $ = parseFloat(L.marginLeft), g = parseFloat(L.marginTop);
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
      return ut({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: go,
    focustrap: pa
  },
  components: {
    Button: de,
    Portal: oi,
    WindowMinimizeIcon: bi,
    WindowMaximizeIcon: mi,
    TimesIcon: Io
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
function Vo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Bo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vo(Object(n), !0).forEach(function(s) {
      ga(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ga(e, t, n) {
  return (t = ya(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ya(e) {
  var t = ka(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function ka(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wa = ["data-p"], Sa = ["aria-labelledby", "aria-modal", "data-p"], Ca = ["id"], Ia = ["data-p"];
function _a(e, t, n, s, i, l) {
  var f = Oe("Button"), b = Oe("Portal"), h = yo("focustrap");
  return a(), ae(b, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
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
      }, e.ptm("mask")), [v(li, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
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
            }, e.ptm("title")), c(e.header), 17, Ca)) : m("", !0)];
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
              icon: ee(function(y) {
                return [pe(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), ae(pn(l.maximizeIconComponent), G({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? pe(e.$slots, "closebutton", {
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
              icon: ee(function(y) {
                return [pe(e.$slots, "closeicon", {}, function() {
                  return [(a(), ae(pn(e.closeIcon ? "span" : "TimesIcon"), G({
                    class: [e.closeIcon, y.class]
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
          }, Bo(Bo({}, e.contentProps), e.ptm("content"))), [pe(e.$slots, "default")], 16, Ia), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [pe(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, Sa)), [[h, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, wa)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
hi.render = _a;
var vi = {
  name: "BlankIcon",
  extends: _t
};
function $a(e) {
  return za(e) || La(e) || Oa(e) || xa();
}
function xa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Oa(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function La(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function za(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Aa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), $a(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
vi.render = Aa;
var gi = {
  name: "CheckIcon",
  extends: _t
};
function Ea(e) {
  return Ra(e) || Pa(e) || Ta(e) || Ma();
}
function Ma() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ta(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? uo(e, t) : void 0;
  }
}
function Pa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ra(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Da(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ea(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
gi.render = Da;
var yi = {
  name: "ChevronDownIcon",
  extends: _t
};
function Va(e) {
  return Ha(e) || Ua(e) || Fa(e) || Ba();
}
function Ba() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fa(e, t) {
  if (e) {
    if (typeof e == "string") return co(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? co(e, t) : void 0;
  }
}
function Ua(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ha(e) {
  if (Array.isArray(e)) return co(e);
}
function co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ja(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Va(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
yi.render = ja;
var ki = {
  name: "SearchIcon",
  extends: _t
};
function Na(e) {
  return Ga(e) || Wa(e) || qa(e) || Ka();
}
function Ka() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qa(e, t) {
  if (e) {
    if (typeof e == "string") return po(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? po(e, t) : void 0;
  }
}
function Wa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ga(e) {
  if (Array.isArray(e)) return po(e);
}
function po(e, t) {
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
  }, e.pti()), Na(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ki.render = Za;
var Ya = `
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
`, Xa = {
  root: "p-iconfield"
}, Ja = ht.extend({
  name: "iconfield",
  style: Ya,
  classes: Xa
}), Qa = {
  name: "BaseIconField",
  extends: Qt,
  style: Ja,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, wi = {
  name: "IconField",
  extends: Qa,
  inheritAttrs: !1
};
function el(e, t, n, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [pe(e.$slots, "default")], 16);
}
wi.render = el;
var tl = {
  root: "p-inputicon"
}, nl = ht.extend({
  name: "inputicon",
  classes: tl
}), ol = {
  name: "BaseInputIcon",
  extends: Qt,
  style: nl,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Si = {
  name: "InputIcon",
  extends: ol,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function il(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [pe(e.$slots, "default")], 16);
}
Si.render = il;
var Ci = {
  name: "BaseInput",
  extends: ns,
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
}, sl = `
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
`, al = {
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
}, ll = ht.extend({
  name: "inputtext",
  style: sl,
  classes: al
}), rl = {
  name: "BaseInputText",
  extends: Ci,
  style: ll,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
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
function ul(e, t, n) {
  return (t = dl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function dl(e) {
  var t = cl(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function cl(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ii = {
  name: "InputText",
  extends: rl,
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
      return ut(ul({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, pl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function fl(e, t, n, s, i, l) {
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
  }, l.attrs), null, 16, pl);
}
Ii.render = fl;
var ml = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, bl = `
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
`, Fo = ht.extend({
  name: "virtualscroller",
  css: bl,
  style: ml
}), hl = {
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
  style: Fo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Fo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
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
function un(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Uo(Object(n), !0).forEach(function(s) {
      _i(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Uo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function _i(e, t, n) {
  return (t = vl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function vl(e) {
  var t = gl(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function gl(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var $i = {
  name: "VirtualScroller",
  extends: hl,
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
      Tn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = an(this.element), this.defaultHeight = ln(this.element), this.defaultContentWidth = an(this.content), this.defaultContentHeight = ln(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, h = this.element, y = h.scrollTop, S = y === void 0 ? 0 : y, L = h.scrollLeft, $ = L === void 0 ? 0 : L, g = this.calculateNumItems(), k = g.numToleratedItems, I = this.getContentPosition(), j = this.itemSize, K = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, te = arguments.length > 1 ? arguments[1] : void 0;
          return w <= te ? 0 : w;
        }, A = function(w, te, ue) {
          return w * te + ue;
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
        } : 0, d = !1, V = !1;
        i ? (E = {
          rows: K(t[0], k[0]),
          cols: K(t[1], k[1])
        }, R(A(E.cols, j[1], I.left), A(E.rows, j[0], I.top)), V = this.lastScrollPos.top !== S || this.lastScrollPos.left !== $, d = E.rows !== b.rows || E.cols !== b.cols) : (E = K(t, k), l ? R(A(E, j, I.left), S) : R($, A(E, j, I.top)), V = this.lastScrollPos !== (l ? $ : S), d = E !== b), this.isRangeChanged = d, V && (this.first = E);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(j) {
          return j > -1;
        }) : t > -1;
        if (b) {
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
              var I = (S.first + 1) * this.itemSize;
              f ? L(I, 0) : L(0, I);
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
          var y = l ? h : b;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function($, g) {
        return Math.ceil($ / (g || $));
      }, h = function($) {
        return Math.ceil($ / 2);
      }, y = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : f, s), S = this.d_numToleratedItems || (t ? [h(y.rows), h(y.cols)] : h(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, L, $) {
        var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + L + (S < $ ? 2 : 3) * $, g);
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
          var l = [an(t.element), ln(t.element)], f = l[0], b = l[1];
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(y, S) {
          return t.element.style[y] = S;
        };
        n || s ? (b("height", f), b("width", l)) : b("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, y, S) {
          var L = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = un(un({}, t.spacerStyle), _i({}, "".concat(h), (y || []).length * S + L + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, L) {
          return S * L;
        }, b = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = un(un({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(L, "px, 0)")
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
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(le, T) {
        return le ? le > T ? le - T : le : 0;
      }, h = function(le, T) {
        return Math.floor(le / (T || le));
      }, y = function(le, T, q, _, Q, M) {
        return le <= Q ? Q : M ? q - _ - Q : T + Q - 1;
      }, S = function(le, T, q, _, Q, M, B, Z) {
        if (le <= M) return 0;
        var X = Math.max(0, B ? le < T ? q : le - M : le > T ? q : le - 2 * M), ie = n.getLast(X, Z);
        return X > ie ? ie - Q : X;
      }, L = function(le, T, q, _, Q, M) {
        var B = T + _ + 2 * Q;
        return le >= Q && (B += Q + 1), n.getLast(B, M);
      }, $ = b(s.scrollTop, f.top), g = b(s.scrollLeft, f.left), k = i ? {
        rows: 0,
        cols: 0
      } : 0, I = this.last, j = !1, K = this.lastScrollPos;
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
          }, I = {
            rows: L(E.rows, k.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: L(E.cols, k.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, j = k.rows !== this.first.rows || I.rows !== this.last.rows || k.cols !== this.first.cols || I.cols !== this.last.cols || this.isRangeChanged, K = {
            top: $,
            left: g
          };
        }
      } else {
        var V = l ? g : $, p = this.lastScrollPos <= V;
        if (!this.appendOnly || this.appendOnly && p) {
          var w = h(V, this.itemSize), te = y(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          k = S(w, te, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), I = L(w, k, this.last, this.numItemsInViewport, this.d_numToleratedItems), j = k !== this.first || I !== this.last || this.isRangeChanged, K = V;
        }
      }
      return {
        first: k,
        last: I,
        isRangeChanged: j,
        scrollPos: K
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
        if (Tn(t.element)) {
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [an(t.element), ln(t.element)], f = l[0], b = l[1], h = f !== t.defaultWidth, y = b !== t.defaultHeight, S = n ? h || y : i ? h : s ? y : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = an(t.content), t.defaultContentHeight = ln(t.content), t.init());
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
      return un({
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
      this.content = t || this.content || ai(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Kn
  }
}, yl = ["tabindex"];
function kl(e, t, n, s, i, l) {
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
    }, e.ptm("content")), [(a(!0), r(Y, null, ce(l.loadedItems, function(b, h) {
      return pe(e.$slots, "item", {
        key: h,
        item: b,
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
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Y, {
    key: 0
  }, ce(i.loaderArr, function(b, h) {
    return pe(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), pe(e.$slots, "loadingicon", {}, function() {
    return [v(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, yl));
}
$i.render = kl;
var wl = `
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
`, Sl = {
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
}, Cl = ht.extend({
  name: "select",
  style: wl,
  classes: Sl
}), Il = {
  name: "BaseSelect",
  extends: Ci,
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
  style: Cl,
  provide: function() {
    return {
      $pcSelect: this,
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
function _l(e) {
  return Ll(e) || Ol(e) || xl(e) || $l();
}
function $l() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function xl(e, t) {
  if (e) {
    if (typeof e == "string") return fo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fo(e, t) : void 0;
  }
}
function Ol(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ll(e) {
  if (Array.isArray(e)) return fo(e);
}
function fo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ho(e, t) {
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
    t % 2 ? Ho(Object(n), !0).forEach(function(s) {
      Pt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ho(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Pt(e, t, n) {
  return (t = zl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function zl(e) {
  var t = Al(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Al(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var An = {
  name: "Select",
  extends: Il,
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
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (Jt.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Gt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Gt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Gt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      return this.optionDisabled ? Gt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Gt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Gt(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Ee(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Ee(n.$refs.focusInput);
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
      if (Gi())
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
          !s && Zi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Ee(n.$refs.filterInput.$el);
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
      var n = t.relatedTarget === this.$refs.focusInput ? Zt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? ti(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Ee(n);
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
      Wi.emit("overlay-click", {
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Ee(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Jt.set("overlay", t, this.$primevue.config.zIndex.overlay), si(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Ee(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Ee(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Jt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Ki(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = ii(this.$el) + "px", qi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Ni(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !ji() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Tn(n) && (this.labelClickListener = function() {
          Ee(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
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
      return Hi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Ui(this.d_value, this.getOptionValue(t), this.equalityKey);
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = ai(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = Fi.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), h = b.filter(function(y) {
              return s.includes(y);
            });
            h.length > 0 && l.push(jo(jo({}, f), {}, Pt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", _l(h))));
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
      return ut(Pt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ut(Pt(Pt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ut(Pt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ut(Pt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: go
  },
  components: {
    InputText: Ii,
    VirtualScroller: $i,
    Portal: oi,
    InputIcon: Si,
    IconField: wi,
    TimesIcon: Io,
    ChevronDownIcon: yi,
    SpinnerIcon: Kn,
    SearchIcon: ki,
    CheckIcon: gi,
    BlankIcon: vi
  }
}, El = ["id", "data-p"], Ml = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Tl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Pl = ["data-p"], Rl = ["id"], Dl = ["id"], Vl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Bl(e, t, n, s, i, l) {
  var f = Oe("SpinnerIcon"), b = Oe("InputText"), h = Oe("SearchIcon"), y = Oe("InputIcon"), S = Oe("IconField"), L = Oe("CheckIcon"), $ = Oe("BlankIcon"), g = Oe("VirtualScroller"), k = Oe("Portal"), I = yo("ripple");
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
  }, e.ptm("label")), null, 16, Ml)) : (a(), r("span", G({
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
  })], 16, Tl)), l.isClearIconVisible ? pe(e.$slots, "clearicon", {
    key: 2,
    class: oe(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), ae(pn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", G({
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
    return [(a(), ae(pn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(k, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [v(li, G({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [pe(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), ae(h, Ji(G({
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
          }), ri({
            content: ee(function(j) {
              var K = j.styleClass, A = j.contentRef, R = j.items, E = j.getItemOptions, d = j.contentStyle, V = j.itemSize;
              return [u("ul", G({
                ref: function(w) {
                  return l.listRef(w, A);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), K],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Y, null, ce(R, function(p, w) {
                return a(), r(Y, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(w, E))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  style: {
                    height: V ? V + "px" : void 0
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
                })], 16, Dl)) : me((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, E),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(w, E)
                  }),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, E)),
                  onMousedown: function(ue) {
                    return l.onOptionSelect(ue, p);
                  },
                  onMousemove: function(ue) {
                    return l.onOptionMouseMove(ue, l.getOptionIndex(w, E));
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
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), pe(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(w, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Vl)), [[I]])], 64);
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
              })], 16)) : m("", !0)], 16, Rl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(j) {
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
          }), null, 16)], 16, Pl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, El);
}
An.render = Bl;
const Fl = ["role"], Ul = { class: "kx-empty-title" }, Hl = {
  key: 0,
  class: "kx-empty-sub"
}, zn = /* @__PURE__ */ Ye({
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
      u("div", Ul, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Hl, [
        pe(t.$slots, "hint", {}, () => [
          O(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), ae(o(de), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, ri({ _: 2 }, [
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
    ], 8, Fl));
  }
}), jl = ["disabled", "onClick"], Nl = /* @__PURE__ */ Ye({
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
      const g = i.value?.getBoundingClientRect(), k = l.value?.getBoundingClientRect();
      if (!g || !k) return;
      const I = Math.max(0, Math.min(n.x - g.left, g.width - k.width)), j = Math.max(0, Math.min(n.y - g.top, g.height - k.height));
      f.value = { left: `${I}px`, top: `${j}px`, visibility: "visible" };
    }
    function y() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(g) {
      const k = y();
      if (!k.length) return;
      const I = k.indexOf(document.activeElement), j = g === "first" ? 0 : g === "last" ? k.length - 1 : (I + g + k.length) % k.length;
      k[j]?.focus();
    }
    function L(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), S(1)) : g.key === "ArrowUp" ? (g.preventDefault(), S(-1)) : g.key === "Home" ? (g.preventDefault(), S("first")) : g.key === "End" ? (g.preventDefault(), S("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), S(g.shiftKey ? -1 : 1));
    }
    function $(g) {
      g.action(), s("close");
    }
    return Te(() => [n.x, n.y], () => {
      Dt(h);
    }), Cn(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Dt(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), Un(() => {
      window.removeEventListener("resize", h), b?.focus?.();
    }), (g, k) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: k[2] || (k[2] = (I) => s("close")),
      onContextmenu: k[3] || (k[3] = Rt((I) => s("close"), ["prevent"]))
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
        (a(!0), r(Y, null, ce(e.items, (I, j) => (a(), r("button", {
          key: j,
          type: "button",
          role: "menuitem",
          class: oe(["kx-ctx-item", { danger: I.danger }]),
          disabled: I.disabled,
          onClick: (K) => $(I)
        }, c(I.label), 11, jl))), 128))
      ], 36)
    ], 544));
  }
}), Kl = { class: "kx-search" }, ql = ["aria-label", "value", "placeholder"], No = /* @__PURE__ */ Ye({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Kl, [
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
      }, null, 40, ql),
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
}), dn = "data-kx-cut-title";
function Wl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Jn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Wl(e))
    e.hasAttribute(dn) || e.setAttribute(dn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(dn)) {
    const s = e.getAttribute(dn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(dn);
  }
}
const Ce = {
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
}, Gl = 2e3;
function Ko(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(b, s - t - f)), y = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), L = y < e.requestedMaxHeight && S > y ? "above" : "below", $ = L === "above" ? S : y, g = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), k = Math.min(Math.max(0, e.panelHeight ?? g), g), I = L === "above" ? e.anchor.top - n - k : e.anchor.bottom + n, j = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - j.left),
    width: Math.round(f),
    maxHeight: g,
    side: L,
    top: Math.round(I - j.top)
  };
}
const xi = /* @__PURE__ */ Ye({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Gl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = D(null), l = D({ position: "fixed", visibility: "hidden" });
    function f() {
      const I = n.anchor, j = i.value;
      if (!I || !j) return;
      const K = I.getBoundingClientRect(), A = n.width === "anchor" ? Math.max(n.minWidth, K.width) : Math.max(n.minWidth, n.width), R = {
        anchor: K,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: A,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, E = Ko(R);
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
      const d = j.getBoundingClientRect(), V = Ko({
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
    function y() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(y), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function L() {
      b?.disconnect(), b = null, h = !1;
    }
    Te(() => n.open, async (I) => {
      L(), I && (l.value = { position: "fixed", visibility: "hidden" }, await Dt(), f(), S());
    }, { immediate: !0 });
    function $(I) {
      if (!n.open) return;
      const j = I.composedPath();
      i.value && j.includes(i.value) || n.anchor && j.includes(n.anchor) || s("update:open", !1);
    }
    function g(I) {
      !n.open || I.key !== "Escape" || (I.preventDefault(), I.stopImmediatePropagation(), s("update:open", !1));
    }
    function k() {
      n.open && f();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", g, !0), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), Un(() => {
      L(), document.removeEventListener("click", $), document.removeEventListener("keydown", g, !0), window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
    }), (I, j) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Vt(l.value)
    }, [
      pe(I.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function Zl(e, t) {
  if (e && typeof e == "object") {
    const n = e, s = n.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const mo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Yl(e) {
  const t = e.meta?.type || "";
  return t && mo[t] ? t : e.kind;
}
function Xl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Jl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Ql(e, t) {
  return String(e.meta?.icon || t);
}
function ct(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function bo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function er(e) {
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
function qo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function tr({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const h = D(null), y = D(null), S = D(""), L = D([]), $ = D(!1), g = D("readme"), k = D([]), I = N(() => L.value.filter((q) => q.kind === "env.variable")), j = N(() => L.value.filter((q) => q.kind === "ns.requirement")), K = N(() => {
    const q = {};
    for (const _ of L.value) {
      if (_.kind === "env.variable" || _.kind === "ns.requirement") continue;
      const Q = Yl(_);
      (q[Q] ||= []).push(_);
    }
    return Object.entries(q).map(([_, Q]) => ({
      key: _,
      label: mo[_]?.label || _,
      icon: mo[_]?.icon || "tabler:point",
      items: Q
    })).sort((_, Q) => Q.items.length - _.items.length);
  }), A = N(() => k.value.find((q) => q.version === h.value?.version) || k.value[0]), R = N(() => h.value ? s(h.value.component) : void 0), E = N(() => !!(R.value && i(R.value))), d = N(() => R.value && !i(R.value) ? l(R.value) : ""), V = N(() => !!(R.value && f(R.value))), p = N(() => Pn(y.value) || !!(R.value && b(R.value)));
  async function w(q) {
    try {
      const _ = t.value.find((B) => B.component === q);
      return _?.entries ? _.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((B) => B.component === q)?.entries || [];
    } catch (_) {
      return ct("modules:entries", _), [];
    }
  }
  async function te(q, _) {
    if (_ && _.full_name) return _;
    const Q = n.value.find((M) => Rn(M, q));
    if (Q) return Q;
    try {
      const M = q.split("/").pop() || q, Z = ((await e.browseModules({ query: M, pageSize: 50 })).items || []).find((X) => Rn(X, q));
      if (Z) return Z;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function ue(q) {
    const _ = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : wo(q), Q = s(_), M = "full_name" in q ? q : void 0;
    h.value = {
      component: _,
      label: M ? fn(M) : _,
      description: M?.description || "",
      version: Q ? dt(Q) : String(M?.latest_version || ""),
      installed: !!Q,
      installedId: Q?.id
    }, y.value = M || null, S.value = "", L.value = [], k.value = [], g.value = "readme", $.value = !0;
    try {
      const [B, Z, X, ie] = await Promise.all([
        te(_, M),
        e.getReadme(_).then((ne) => ne.content || "").catch(() => ""),
        Q ? w(_) : Promise.resolve([]),
        e.listVersions(_).then((ne) => ne.items || []).catch(() => [])
      ]);
      y.value = B, S.value = Z, L.value = X, k.value = ie, h.value && (h.value = {
        ...h.value,
        label: fn(B),
        description: B.description || h.value.description,
        version: Q ? dt(Q) : String(B.latest_version || h.value.version)
      }), Z || (g.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function le() {
    h.value = null;
  }
  async function T() {
    if (!h.value) return;
    const q = h.value.component, _ = s(q);
    h.value = {
      ...h.value,
      installed: !!_,
      installedId: _?.id,
      version: _ ? dt(_) : h.value.version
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
    envVars: I,
    requirements: j,
    detailGroups: K,
    versionMeta: A,
    selectedInstalledDep: R,
    selectedCanUpdate: E,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: V,
    selectedIsPrivate: p,
    loadEntriesFor: w,
    findModule: te,
    openDetail: ue,
    closeDetail: le,
    refreshSelectedDetail: T
  };
}
const nr = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function or(e, t) {
  const n = D(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Te(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), ko(l);
  const f = N(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), b = N(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function Wo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function ir({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: h, notifyModulesChanged: y }) {
  const S = D(!1), L = D(null), $ = D("block"), g = D(!1), k = D(!1), I = D(null), j = D(null), K = D([]), A = D(null), R = D(null), E = D([]), { phase: d, elapsedSec: V } = or(g, nr), p = N(() => {
    const q = n.value;
    return !t.value?.installed || !q || s(q) ? "" : i(q);
  }), w = N(() => L.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Wo(j.value) : R.value && !I.value ? R.value : I.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), te = N(() => L.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : E.value.length > 0 ? `Still required by: ${E.value.join(", ")}. Uninstall those root modules first.` : j.value ? Wo(j.value) : "" : "No module selected.");
  async function ue(q) {
    l(q) && (L.value = q, $.value = "block", A.value = null, R.value = null, E.value = [], I.value = null, j.value = null, K.value = [], S.value = !0, le());
  }
  async function le() {
    const q = L.value;
    if (q) {
      k.value = !0, A.value = null, R.value = null, E.value = [], I.value = null, j.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, dry_run: !0, migration_policy: $.value });
        I.value = _.preview || _.payload?.preview || null, j.value = _.applicable === !1 ? _.blocked ?? null : null, !I.value && !j.value && (R.value = "Uninstall preview returned no preview data.");
      } catch (_) {
        if (_ instanceof Ke && _.code === "NOT_FOUND") {
          S.value = !1, L.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        ct("modules:uninstall-preview", _), _ instanceof Ke && (A.value = _.code), R.value = Me(_, "uninstall preview failed");
      } finally {
        k.value = !1;
      }
    }
  }
  async function T() {
    const q = L.value;
    if (!(!q || te.value)) {
      g.value = !0, A.value = null, R.value = null, K.value = [];
      try {
        const _ = await e.uninstall({ id: q.id, component: q.component, migration_policy: $.value });
        K.value = oo(_), h("ok", `Module uninstalled: ${q.id}`), y(), await f(), await b();
      } catch (_) {
        if (ct("modules:uninstall", _), _ instanceof Ke && (A.value = _.code, E.value = os(_.details), K.value = oo(_.details), _.code === "NOT_FOUND")) {
          S.value = !1, L.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        R.value = Me(_, "uninstall failed");
      } finally {
        g.value = !1;
      }
    }
  }
  return Te($, () => {
    S.value && L.value && !g.value && le();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: L,
    uninstallPolicy: $,
    uninstallRunning: g,
    uninstallPreviewLoading: k,
    uninstallPreview: I,
    uninstallExecution: K,
    uninstallCode: A,
    uninstallError: R,
    uninstallRequiredBy: E,
    uninstallPhase: d,
    uninstallElapsedSec: V,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: w,
    uninstallActionBlockedReason: te,
    openUninstallDialog: ue,
    previewUninstall: le,
    runUninstall: T
  };
}
function It(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function sr(e) {
  for (const t of e.plans || []) {
    const n = It(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Vn(e, t, n = !1) {
  const s = "plans" in t ? sr(t) : It(t);
  if (s) throw new Ke("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Ke("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new Ke("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Bn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const ho = "kickside/kickside", Qe = "keeper/keeper", _o = "0.5.116", ar = `>=${_o}`, Oi = { includeEntries: !1, includeMigrations: !1 };
function Li(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function En(e) {
  const t = Li(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function zi(e) {
  return e.modules?.find((t) => t.name === Qe && t.installed !== !1);
}
async function vo(e) {
  const t = await e.listDependencies(Oi), n = zi(t);
  if (En(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === Qe && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${_o} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Go(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function lr(e, t) {
  const n = Bn(e), s = Bn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Go(f[0].value) !== Go(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const Ai = `Update Keeper to ${_o} or newer first, then retry the KickSide update.`;
async function rr(e, t, n) {
  const s = t.root, i = En(n) ? `>=${Li(n)}` : ar, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: Qe, version: i, parameters: Bn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && It(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const h = l.install_payload?.dependencies, y = h?.[0], S = f?.graph?.find(($) => $.module === Qe)?.version, L = new Map(t.state.modules?.map(($) => [$.name, $.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || y?.component !== Qe || y.id !== s.id || y.version !== i || !lr(s.parameters, y.parameters) || !En(S) || f?.graph?.some(($) => $.module !== Qe && L.get($.module) !== $.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Ai}`);
  await Vn(e, l);
  for (let $ = 0; $ < 12; $++) {
    try {
      const g = await e.listDependencies(Oi), k = zi(g), I = await e.securityProjectionStatus();
      if (k?.version && En(k.version) && I.current) return k.version;
    } catch {
    }
    $ < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function ur({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: h }) {
  const y = D({}), S = D(!1), L = D(!1), $ = D(null);
  let g = !1;
  const k = N(() => t.value.filter((M) => {
    const B = E(M);
    return s(M) && i(M) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && A(B.latestVersion, dt(M));
  }));
  function I(M) {
    return (String(M || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function j(M, B) {
    const Z = I(M), X = I(B), ie = Math.max(Z.length, X.length);
    for (let ne = 0; ne < ie; ne++) {
      const he = Z[ne] || 0, ye = X[ne] || 0;
      if (he !== ye) return he > ye ? 1 : -1;
    }
    return String(M || "").localeCompare(String(B || ""));
  }
  function K(M = []) {
    const B = M.find((Z) => Z.is_latest) || M[0];
    return String(B?.version || "");
  }
  function A(M, B) {
    return !!(M && B && M !== B && j(M, B) > 0);
  }
  function R(M) {
    const B = String(M || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function E(M) {
    return M?.component && y.value[M.component] || null;
  }
  function d(M, B) {
    const Z = y.value[M];
    y.value = {
      ...y.value,
      [M]: {
        component: M,
        currentVersion: B.currentVersion ?? Z?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Z?.latestVersion ?? "",
        status: B.status ?? Z?.status ?? "current",
        message: B.message
      }
    };
  }
  function V(M) {
    const B = E(M);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(M) {
    const B = E(M)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function w(M) {
    const B = E(M)?.status;
    return B === "planning" || B === "updating";
  }
  async function te() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const M = {};
    let B = 0, Z = 0;
    try {
      for (const X of t.value) {
        if (!s(X) || !i(X)) continue;
        const ie = dt(X);
        try {
          const ne = await e.listVersions(X.component), he = K(ne.items), ye = A(he, ie) ? "available" : "current";
          ye === "available" && B++, M[X.component] = { component: X.component, currentVersion: ie, latestVersion: he, status: ye }, y.value = { ...M };
        } catch (ne) {
          Z++, M[X.component] = {
            component: X.component,
            currentVersion: ie,
            latestVersion: "",
            status: "failed",
            message: Me(ne, "version scan failed")
          }, y.value = { ...M };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Z ? `, ${Z} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function ue(M, B) {
    const Z = M.component;
    d(Z, { status: "planning", message: void 0 });
    try {
      const X = await e.planInstall({ id: M.dependencyId, component: Z, version: B, migration_policy: "up" }), ie = It(X);
      return ie ? (d(Z, { status: "blocked", message: ie }), null) : X;
    } catch (X) {
      const ie = Me(X, "update plan failed");
      return d(Z, { status: "failed", message: ie }), null;
    }
  }
  async function le(M) {
    const B = y.value[Qe]?.latestVersion;
    d(Qe, { currentVersion: M.active, status: "planning" });
    try {
      const Z = await rr(e, M, B);
      d(Qe, { status: "updated", currentVersion: Z, latestVersion: Z });
    } catch (Z) {
      throw d(Qe, { status: "failed", message: Me(Z, "Keeper update failed") }), Z;
    }
  }
  async function T(M) {
    if (!e || !M.component || L.value || g) return !1;
    g = !0;
    let B = !1;
    try {
      let Z = E(M);
      if (!Z) {
        const he = dt(M), ye = await e.listVersions(M.component), Pe = K(ye.items);
        Z = {
          component: M.component,
          currentVersion: he,
          latestVersion: Pe,
          status: A(Pe, he) ? "available" : "current"
        }, d(M.component, Z);
      }
      if (!Z.latestVersion || !A(Z.latestVersion, dt(M))) return !0;
      const X = R(Z.latestVersion), ie = M.component === ho ? await vo(e) : null;
      let ne = await ue(M, X);
      if (!ne) return !1;
      if (ie && (await le(ie), B = !0, ne = await ue(M, X), !ne)) {
        const he = E(M)?.message || "KickSide update paused";
        return d(M.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(M.component, { status: "updating" }), await Vn(e, ne), d(M.component, {
        status: "updated",
        currentVersion: Z.latestVersion,
        latestVersion: Z.latestVersion
      }), B || f(), !0;
    } catch (Z) {
      const X = Me(Z, "update failed");
      return d(M.component, { status: "failed", message: B ? `Keeper was updated. ${X}` : X }), !1;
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
      await b(), await h();
    } catch (M) {
      l("error", `Module status could not be refreshed: ${Me(M, "refresh failed")}`);
    }
  }
  async function _(M, B) {
    for (const ie of M) d(ie.component, { status: "planning" });
    const Z = await e.planBatchInstall({
      dependencies: M.map((ie) => ({
        id: ie.dependencyId,
        component: ie.component,
        version: R(E(ie).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), X = /* @__PURE__ */ new Map();
    for (const ie of Z.plans) {
      const ne = It(ie);
      ne && X.set(ie.dependency?.component || "Unknown module", ne);
    }
    if (!Z.applicable || X.size) {
      for (const ne of M) d(ne.component, {
        status: X.has(ne.component) ? "blocked" : "skipped",
        message: X.get(ne.component) || "Batch not applied because its plan is blocked"
      });
      const ie = X.size ? [...X].map(([ne, he]) => `${ne}: ${he}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return $.value = {
        message: B ? `Keeper was updated. ${ie}` : ie,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", $.value.message), null;
    }
    if (!Z.install_payload?.dependencies?.length)
      throw new Ke("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Z;
  }
  async function Q() {
    if (L.value || g || k.value.length === 0) return;
    L.value = !0, $.value = null;
    let M = [...k.value], B = !1, Z = !1, X = "plan";
    try {
      const ie = M.some((ye) => ye.component === ho) ? await vo(e) : null;
      let ne = await _(M, !1);
      if (!ne || ie && (X = "install", await le(ie), B = !0, M = M.filter((ye) => ye.component !== Qe), X = "plan", ne = await _(M, !0), !ne))
        return;
      const he = M.length + (B ? 1 : 0);
      for (const ye of M) d(ye.component, { status: "updating" });
      X = "install", await Vn(e, ne), Z = !0;
      for (const ye of M) d(ye.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (ie) {
      const ne = Me(ie, "update failed"), he = B ? `Keeper was updated. ${ne}` : ne;
      for (const ye of M) d(ye.component, { status: "failed", message: he });
      $.value = {
        message: `Could not ${X} updates. ${he}`,
        code: ie instanceof Ke ? ie.code : void 0
      }, l("error", he);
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
    updateStatusLabel: V,
    updateStatusIcon: p,
    updateStatusBusy: w,
    scanInstalledUpdates: te,
    updateInstalledDependency: T,
    updateAllAvailable: Q
  };
}
function dr({ hub: e, loadCatalog: t }) {
  const n = D(!1), s = D(!1), i = D(!1), l = D(!1), f = D(null), b = D(""), h = D(!1), y = D(!1), S = D(null), L = N(() => f.value?.orgs || []), $ = N(() => f.value?.username || f.value?.user_id || ""), g = N(() => !!f.value?.authenticated), k = N(() => !!(f.value?.authenticated && f.value?.expired)), I = N(() => g.value ? "Hub token" : "Set Hub token"), j = N(() => {
    const V = f.value?.expires_at;
    if (!V) return "";
    const p = new Date(V);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function K(V) {
    f.value = V?.authenticated ? V : null;
    const p = Oo(V);
    i.value = p, l.value = p;
  }
  async function A() {
    try {
      const { data: V } = await Nn.get("/api/v1/user/me");
      n.value = !!(V?.success && V?.security?.is_admin);
    } catch (V) {
      ct("modules:auth", V), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function R() {
    try {
      const V = await e.authStatus();
      K(V);
    } catch (V) {
      ct("modules:hub-auth", V);
    }
  }
  async function E() {
    const V = b.value.trim();
    if (!V) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, y.value = !0;
    try {
      const p = await e.authenticate(V);
      K(p), Oo(p) ? (b.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Me(p, "failed to save Hub token");
    } finally {
      y.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (V) {
      S.value = Me(V, "failed to clear Hub token");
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
    hubToken: b,
    showTokenPanel: h,
    hubConnecting: y,
    hubError: S,
    hubOrgs: L,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: k,
    hubTokenActionLabel: I,
    hubExpiry: j,
    applyHubAuthStatus: K,
    loadAuth: A,
    loadHubAuth: R,
    saveHubToken: E,
    clearHubToken: d
  };
}
const cr = ["kickside", "kickside-plugin"], Zo = "kickside", pr = "https://portal.wippy.ai/account/tokens", fr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", mr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function br() {
  const e = So(Nn), t = D(!0), n = D(null), s = dr({ hub: e, loadCatalog: W }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: L,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: I,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: A,
    loadAuth: R,
    loadHubAuth: E,
    saveHubToken: d,
    clearHubToken: V
  } = s, p = D([]), w = is(e, N(() => new Set(p.value.map((H) => H.component.toLowerCase()))), Zl), te = w.running;
  Te(te, (H, ve) => {
    ve && !H && ge();
  });
  const ue = D(""), le = D("all"), T = D(!1), q = D(null), _ = D(!0), Q = D([]), M = D(!1), B = D(null), Z = D(""), X = D("downloads"), ie = tr({
    hub: e,
    installed: p,
    catalog: Q,
    installedDepFor: sn,
    installedCanUpdate: Mt,
    installedUpdateDisabledReason: Tt,
    installedCanUninstall: xe,
    installedIsPrivate: Je
  }), {
    selected: ne,
    selectedModule: he,
    detailReadme: ye,
    detailEntries: Pe,
    detailLoading: et,
    detailTab: $t,
    detailVersions: vt,
    envVars: Le,
    requirements: xt,
    detailGroups: gt,
    versionMeta: tt,
    selectedInstalledDep: He,
    selectedCanUpdate: yt,
    selectedUpdateDisabledReason: pt,
    selectedCanUninstall: nt,
    selectedIsPrivate: kt,
    openDetail: qe,
    closeDetail: Ot,
    refreshSelectedDetail: ft
  } = ie, ze = ir({
    hub: e,
    selected: ne,
    selectedInstalledDep: He,
    installedIsRoot: lt,
    installedUninstallDisabledReason: xn,
    installedCanUninstall: xe,
    refreshAll: ge,
    refreshSelectedDetail: ft,
    showToast: On,
    notifyModulesChanged: bo
  }), {
    uninstallDialogOpen: Lt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: U,
    uninstallPreviewLoading: J,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: fe,
    uninstallError: Ie,
    uninstallRequiredBy: We,
    uninstallPhase: Re,
    uninstallElapsedSec: ot,
    selectedUninstallBlockedReason: it,
    uninstallBlockedReason: De,
    uninstallActionBlockedReason: ke,
    openUninstallDialog: st,
    previewUninstall: mt,
    runUninstall: we
  } = ze, Ae = ur({
    hub: e,
    installed: p,
    installedError: q,
    installedCanUpdate: Mt,
    installedIsRoot: lt,
    showToast: On,
    notifyModulesChanged: bo,
    refreshAll: ge,
    refreshSelectedDetail: ft
  }), {
    updateScanLoading: at,
    updateAllRunning: en,
    updateAllError: Bt,
    availableUpdates: Ft,
    updateInfoForDep: Ut,
    updateStatusLabel: Ht,
    updateStatusIcon: wt,
    updateStatusBusy: Ge,
    scanInstalledUpdates: tn,
    updateInstalledDependency: je,
    updateAllAvailable: Ve
  } = Ae, Be = N(() => {
    const H = /* @__PURE__ */ new Set();
    for (const ve of p.value)
      if (ve.installed !== !1)
        for (const Wt of Lo(ve)) H.add(Wt);
    return H;
  }), F = N(() => ss(Q.value, Z.value)), z = N(() => F.value.filter((H) => !on(H))), _e = N(() => z.value.filter((H) => !zo(H))), qn = N(() => Ao(z.value.filter(zo), X.value)), zt = D(!1);
  Te(Z, (H) => {
    zt.value = !!H.trim();
  });
  const jt = N(() => Z.value.trim() || _e.value.length < 7 ? [] : [..._e.value].sort((H, ve) => (ve.total_downloads || 0) - (H.total_downloads || 0)).slice(0, 6)), Nt = N(() => new Set(jt.value.map(cn))), At = N(() => Ao(_e.value.filter((H) => !Nt.value.has(cn(H))), X.value)), Xe = N(() => p.value.filter((H) => H.installed !== !1).length), Kt = N(() => {
    const H = ue.value.trim().toLowerCase(), ve = le.value, Wt = p.value.filter((Fe) => Fe.installed === !1 || ve === "root" && !lt(Fe) || ve === "transitive" && lt(Fe) || ve === "local" && Fe.source !== "local" ? !1 : H ? [
      Fe.component,
      Fe.id,
      Fe.name,
      Fe.namespace,
      Fe.version,
      Fe.source,
      $n(Fe),
      nn(Fe),
      qo(Fe),
      dt(Fe)
    ].filter(Boolean).join(" ").toLowerCase().includes(H) : !0);
    return as(Wt, bt);
  }), St = N(() => l.value && !i.value), Et = D(null), qt = N(() => Et.value !== null);
  function bt(H) {
    return Q.value.find((ve) => Rn(ve, H));
  }
  function In(H) {
    return Hn({ full_name: H.component });
  }
  function _n(H) {
    const ve = bt(H.component);
    return ve ? mn(ve) : "tabler:package";
  }
  function Je(H) {
    return Pn(bt(H.component)) || Pn(H);
  }
  function lt(H) {
    return ls(H || {});
  }
  function $n(H) {
    return rs(H);
  }
  function nn(H) {
    return us(H);
  }
  function Wn(H) {
    return bt(H.component)?.description || cs(H);
  }
  function xn(H) {
    if (lt(H)) return "";
    const ve = nn(H);
    return ve ? `Installed as a dependency; ${ve}` : "Installed as a dependency of another module";
  }
  function Mt(H) {
    return !!(H?.component && H.source !== "local");
  }
  function Tt(H) {
    return H.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function xe(H) {
    return !!(H && lt(H));
  }
  function on(H) {
    return Lo(H).some((ve) => Be.value.has(ve));
  }
  function sn(H) {
    return p.value.find((ve) => Rn(ve, H));
  }
  function On(H, ve) {
    const Wt = pi?.toast;
    typeof Wt == "function" ? Wt({ severity: H === "ok" ? "success" : "error", summary: ve }) : (n.value = { kind: H, message: ve }, setTimeout(() => {
      n.value?.message === ve && (n.value = null);
    }, 5e3));
  }
  function Gn() {
    ne.value && Se({
      full_name: ne.value.component,
      latest_version: ne.value.version,
      description: ne.value.description
    });
  }
  function Zn() {
    const H = ne.value && sn(ne.value.component);
    H && Mt(H) && $e(H);
  }
  function Yn() {
    const H = ne.value && sn(ne.value.component);
    H && xe(H) && st(H);
  }
  async function Xn() {
    T.value = !0, q.value = null;
    try {
      p.value = er(await e.listDependencies());
    } catch (H) {
      p.value = [], ct("modules:listDependencies", H), q.value = Me(H, "dependency graph unavailable");
    }
    T.value = !1;
  }
  async function W() {
    M.value = !0, B.value = null;
    try {
      Q.value = (await e.fetchAllByKeyword(cr, 100, !0)).filter(ds);
    } catch (H) {
      H instanceof Ke && (H.code === "UNAUTHORIZED" || H.code === "FORBIDDEN") ? b.value = !1 : H instanceof Ke && H.status === 503 ? B.value = fr : (ct("modules:catalog", H), B.value = Me(H, `failed to load ${Zo} catalog`));
    } finally {
      M.value = !1;
    }
  }
  async function ge() {
    await Promise.all([Xn(), W()]);
  }
  function Se(H) {
    const ve = wo(H);
    Et.value = {
      mode: "install",
      component: ve,
      version: H.latest_version ? String(H.latest_version) : "",
      currentId: null,
      catalogItem: bt(ve) || H,
      installedDep: null
    };
  }
  function $e(H) {
    Mt(H) && (Et.value = {
      mode: "update",
      component: H.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: H.dependencyId || null,
      catalogItem: bt(H.component) || null,
      installedDep: H
    });
  }
  function Ze() {
    Et.value = null;
  }
  async function Ne() {
    await ge(), await ft(), Ze();
  }
  return Cn(() => {
    ci("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Yi(async () => {
    try {
      if (await R(), !i.value) return;
      await E(), await Promise.all([ge(), w.refresh()]);
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Zo,
    HUB_PORTAL: pr,
    UNINSTALL_MIGRATION_OPTIONS: mr,
    initialLoading: t,
    accessDenied: St,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: L,
    hubError: $,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: I,
    hubTokenExpired: j,
    hubTokenActionLabel: K,
    hubExpiry: A,
    selected: ne,
    selectedModule: he,
    detailReadme: ye,
    detailEntries: Pe,
    detailLoading: et,
    detailTab: $t,
    detailVersions: vt,
    envVars: Le,
    requirements: xt,
    detailGroups: gt,
    versionMeta: tt,
    selectedInstalledDep: He,
    selectedCanUpdate: yt,
    selectedUpdateDisabledReason: pt,
    selectedCanUninstall: nt,
    selectedIsPrivate: kt,
    selectedUninstallBlockedReason: it,
    entryName: Xl,
    entryDesc: Jl,
    entryIcon: Ql,
    installed: p,
    installedFilter: ue,
    installedKindFilter: le,
    installedTotal: Xe,
    updateScanLoading: at,
    updateAllRunning: en,
    updateAllError: Bt,
    availableUpdates: Ft,
    installedLoading: T,
    installedError: q,
    installedOpen: _,
    catalog: Q,
    catalogLoading: M,
    catalogError: B,
    browseFilter: Z,
    sortBy: X,
    availableItems: _e,
    libraryItems: qn,
    librariesOpen: zt,
    featured: jt,
    sortedItems: At,
    visibleInstalled: Kt,
    catalogItemFor: bt,
    installedAccent: In,
    installedIcon: _n,
    installedIsPrivate: Je,
    installedIsRoot: lt,
    installedRole: $n,
    installedSummary: Wn,
    installedUsedBy: nn,
    installedCanUpdate: Mt,
    installedUpdateDisabledReason: Tt,
    installedCanUninstall: xe,
    installedMigrationSummary: qo,
    updateInfoForDep: Ut,
    updateStatusLabel: Ht,
    updateStatusIcon: wt,
    updateStatusBusy: Ge,
    scanInstalledUpdates: tn,
    updateInstalledDependency: je,
    updateAllAvailable: Ve,
    installDialogOpen: qt,
    installTarget: Et,
    closeInstallDialog: Ze,
    onInstallChanged: Ne,
    uninstallDialogOpen: Lt,
    uninstallDep: x,
    uninstallPolicy: P,
    uninstallRunning: U,
    uninstallPreviewLoading: J,
    uninstallPreview: se,
    uninstallExecution: re,
    uninstallCode: fe,
    uninstallError: Ie,
    uninstallRequiredBy: We,
    uninstallBlockedReason: De,
    uninstallActionBlockedReason: ke,
    uninstallPhase: Re,
    uninstallElapsedSec: ot,
    previewUninstall: mt,
    executionStepLabel: di,
    openDetail: qe,
    closeDetail: Ot,
    detailInstall: Gn,
    detailUpdate: Zn,
    detailUninstall: Yn,
    refreshAll: ge,
    saveHubToken: d,
    clearHubToken: V,
    openUpdateDialog: $e,
    openUninstallDialog: st,
    installedUninstallDisabledReason: xn,
    runUninstall: we,
    installRun: w,
    installsLocked: te
  };
}
const hr = ["aria-label", "aria-busy"], vr = /* @__PURE__ */ Ye({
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
      await Dt();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return Te(() => n.visible, l), Cn(l), Un(() => {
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
        pe(b.$slots, "header"),
        v(o(de), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (y) => s("close"))
        }, {
          default: ee(() => [...h[2] || (h[2] = [
            O("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: oe(e.contentClass)
      }, [
        pe(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: oe(e.footerClass)
      }, [
        pe(b.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, hr));
  }
}), gr = ["aria-expanded", "aria-controls", "aria-label", "disabled"], yr = { class: "p-select-label" }, kr = {
  key: 0,
  class: "kx-ps-val"
}, wr = { class: "kx-ps-val-label" }, Sr = {
  key: 1,
  class: "kx-ps-ph"
}, Cr = { class: "p-select-dropdown" }, Ir = { class: "p-select-overlay kx-ps-panel" }, _r = {
  key: 0,
  class: "p-select-header"
}, $r = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], xr = ["id", "aria-label"], Or = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Lr = ["id", "aria-selected", "onClick", "onMousemove"], zr = { class: "kx-ps-opt-body" }, Ar = { class: "kx-ps-opt-title" }, Er = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Mr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Tr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, Pr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Rr = ["disabled"], Dr = 8, Yo = /* @__PURE__ */ Ye({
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
    const n = e, s = t, i = D(null), l = D(null), f = D(!1), b = D(""), h = D(0), y = Qi(), S = N(() => n.remote || n.items.length > Dr), L = N(() => n.items.some((A) => A.group)), $ = N(() => {
      const A = b.value.trim().toLowerCase(), R = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && A && ![d.title, d.subtitle, d.id, d.group].some((w) => w?.toLowerCase().includes(A))) continue;
        const V = d.group || "Other", p = R.get(V);
        p ? p.push(d) : R.set(V, [d]);
      }
      let E = 0;
      return [...R.entries()].sort((d, V) => d[0].localeCompare(V[0])).map(([d, V]) => ({ group: d, items: V.map((p) => ({ item: p, index: E++ })) }));
    }), g = N(() => $.value.flatMap((A) => A.items)), k = N(() => n.items.find((A) => A.id === n.modelValue)), I = N(() => g.value[h.value] ? `${y}-${h.value}` : void 0);
    Te(b, () => {
      h.value = 0;
    }), Te([f, b], ([A, R]) => {
      A && n.remote && s("search", R);
    }), Te(() => n.disabled, (A) => {
      A && (f.value = !1);
    }), Te(f, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      b.value = "", h.value = Math.max(0, g.value.findIndex(({ item: R }) => R.id === n.modelValue)), await Dt(), l.value?.focus();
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
      h.value = A.key === "Home" ? 0 : A.key === "End" ? R : Math.max(0, Math.min(R, h.value + (A.key === "ArrowDown" ? 1 : -1))), await Dt(), i.value?.getRootNode()?.querySelector(`[id="${I.value}"]`)?.scrollIntoView({ block: "nearest" });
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
        u("span", yr, [
          k.value ? (a(), r("span", kr, [
            k.value.icon ? (a(), ae(o(C), {
              key: 0,
              icon: k.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", wr, c(k.value.title), 1)
          ])) : (a(), r("span", Sr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", Cr, [
          v(o(C), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, gr),
      v(xi, {
        open: f.value,
        "onUpdate:open": R[3] || (R[3] = (E) => f.value = E),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", Ir, [
            S.value ? (a(), r("div", _r, [
              me(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": R[1] || (R[1] = (E) => b.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(y),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": I.value,
                onKeydown: K
              }, null, 40, $r), [
                [ui, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Y, null, ce($.value, (E) => (a(), r(Y, {
                key: E.group
              }, [
                L.value ? (a(), r("li", Or, c(E.group), 1)) : m("", !0),
                (a(!0), r(Y, null, ce(E.items, ({ item: d, index: V }) => (a(), r("li", {
                  id: `${o(y)}-${V}`,
                  key: d.id,
                  class: oe(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": V === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => j(d),
                  onMousemove: (p) => h.value = V
                }, [
                  d.icon ? (a(), ae(o(C), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", zr, [
                    u("span", Ar, c(d.title), 1),
                    d.subtitle ? (a(), r("span", Er, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, Lr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", Mr, "Loading…")) : !g.value.length && !e.error ? (a(), r("li", Tr, "No matches")) : m("", !0)
            ], 8, xr),
            e.error ? (a(), r("div", Pr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: R[2] || (R[2] = (E) => s("more"))
            }, "Load more", 8, Rr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Vr(e) {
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
function Fn(e, t) {
  const n = Vr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, h = 60 * b, y = 24 * h, S = 30 * y, L = 365 * y, $ = s - n;
  if (f && $ < 0) {
    const I = -$;
    return I < b ? "in <1m" : I < h ? `in ${Math.floor(I / b)}m` : I < y ? `in ${Math.floor(I / h)}h` : `in ${Math.floor(I / y)}d`;
  }
  const g = Math.max(0, $);
  if (g < b) return "just now";
  const k = i ? " ago" : "";
  return g < h ? `${Math.floor(g / b)}m${k}` : g < y ? `${Math.floor(g / h)}h${k}` : l === "year" ? g < S ? `${Math.floor(g / y)}d${k}` : g < L ? `${Math.floor(g / S)}mo${k}` : `${Math.floor(g / L)}y${k}` : `${Math.floor(g / y)}d${k}`;
}
function Mn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Br(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Xo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const Qn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Fr(e) {
  return e.severity === "warning";
}
function Ur(e) {
  return e.severity === "info";
}
const Hr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Jo(e) {
  return Hr.includes(e) ? e : "clean";
}
function jr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Nr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const y = String(h.module || ""), S = h.version ? String(h.version) : void 0, L = h.outcome_code === "TIMEOUT";
    L && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (L ? [] : h.findings || []).map((g, k) => ({
      id: `${y}#${k}`,
      module: y,
      version: S,
      severity: jr(g.severity),
      title: String(g.title || "Issue"),
      detail: g.detail ? String(g.detail) : void 0,
      location: g.location ? String(g.location) : void 0
    }));
    for (const g of $) s.push(g);
    n.push({
      module: y,
      version: S,
      status: Xo(Jo(h.status), $),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: $
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? Xo(Jo(t.overall_status), s) : Br(s);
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
const Kr = "existing_short";
function qr({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = D([]), h = D({}), y = D({}), S = N(() => {
    const x = /* @__PURE__ */ new Map();
    for (const P of b.value) {
      const U = String(P.module || "");
      x.has(U) || x.set(U, []), x.get(U).push(P);
    }
    return Array.from(x.entries()).map(([P, U]) => ({ module: P, items: U, direct: !U.every((J) => Ln(J, e.component)) })).sort((P, U) => P.direct === U.direct ? P.module.localeCompare(U.module) : P.direct ? -1 : 1);
  }), L = N(() => b.value.filter((x) => !Ln(x, e.component))), $ = N(() => b.value.filter((x) => !ie(x))), g = N(() => b.value.length - L.value.length), k = N(() => b.value.filter((x) => x.missing === !0).map(be).filter(Boolean)), I = N(() => b.value.filter((x) => !w(x.value)).length), j = N(() => vt().length), K = D(!1), A = D(null);
  let R = null;
  const E = D(0), d = D({}), V = N(() => Object.keys(d.value).length);
  let p = 0;
  function w(x) {
    return x == null || typeof x == "string" && !x.trim();
  }
  function te(x) {
    return x == null ? "" : typeof x == "object" ? JSON.stringify(x) : String(x);
  }
  function ue(x) {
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
    const U = P.trim(), J = ue(x);
    if (J === "boolean") return /^(true|false)$/.test(U) ? U === "true" : P;
    if (J === "number" || J === "integer") return U && Number.isFinite(Number(U)) ? Number(U) : P;
    if (J === "array" || J === "object")
      try {
        return JSON.parse(U);
      } catch {
        return P;
      }
    return P;
  }
  function T(x, P) {
    const U = ue(x);
    return U === "array" ? Array.isArray(P) : U === "object" ? P !== null && typeof P == "object" && !Array.isArray(P) : U === "integer" ? typeof P == "number" && Number.isInteger(P) : typeof P === U && (U !== "number" || Number.isFinite(P));
  }
  function q(x) {
    const P = y.value[be(x)];
    return P !== void 0 && !w(P) && !T(x, le(x, P));
  }
  function _(x, P) {
    const U = be(x);
    if (!U || ie(x)) return;
    const J = te(P ?? ""), se = le(x, P ?? ""), re = w(se) || !T(x, se) ? void 0 : { value: typeof se == "string" ? se.trim() : se, transitive: Ln(x, e.component) };
    if (y.value[U] === J && JSON.stringify(h.value[U]) === JSON.stringify(re)) return;
    y.value = { ...y.value, [U]: J };
    const fe = { ...h.value };
    re ? fe[U] = re : delete fe[U], h.value = fe, i();
  }
  function Q(x) {
    return q(x);
  }
  function M(x) {
    const P = ue(x);
    return P === "boolean" ? "expects true or false" : `expects ${P === "integer" || P === "object" || P === "array" ? "an" : "a"} ${P}`;
  }
  const B = N(() => b.value.filter(q).map(be).filter(Boolean));
  function Z(x) {
    const P = y.value[be(x)];
    return P !== void 0 ? P : te(x.value);
  }
  function X(x) {
    return x.missing === !0;
  }
  function ie(x) {
    return Ln(x, e.component) && x.missing !== !0 && x.value_source !== "provided" && x.value_source !== "provided_bare" && !(be(x) in h.value) && !(be(x) in y.value);
  }
  function ne() {
    const x = [], P = [];
    for (const [U, J] of Object.entries(h.value))
      (J.transitive ? P : x).push({ name: U, value: J.value });
    return { parameters: x, requirement_bindings: P };
  }
  function he(x) {
    const P = /* @__PURE__ */ new Set(), U = [];
    for (const J of x.suggestions || []) {
      const se = te(J.value).trim();
      if (!se || P.has(se)) continue;
      P.add(se);
      const re = String(J.label || se).trim(), fe = [J.kind, J.source, J.description].filter(Boolean).map(String).join(" | ");
      U.push({ label: re && re !== se ? `${re} (${se})` : se, value: se, title: fe });
    }
    return U;
  }
  function ye(x) {
    for (const P of t.value?.recommended_parameters || [])
      if (P.name === x && te(P.value).trim() !== "") return te(P.value);
    return "";
  }
  function Pe(x) {
    const P = new Set((x.suggestions || []).filter((U) => U.source === Kr).map((U) => te(U.value).trim()).filter(Boolean));
    return P.size === 1 ? [...P][0] : "";
  }
  function et(x) {
    const P = be(x);
    if (!P || ie(x) || !w(Z(x))) return "";
    const U = Pe(x);
    if (U) return U;
    const J = ye(P).trim();
    if (J) return J;
    const se = te(x.default).trim();
    if (se) return se;
    const re = he(x).map((Ie) => Ie.value).filter(Boolean);
    if (re.length === 1) return re[0];
    const fe = $t(x);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function $t(x) {
    return String(x.expected_kind || "").trim() !== "security.scope" ? [] : (x.suggestions || []).map((P) => {
      const U = te(P.value).trim(), J = String(P.label || "").toLowerCase(), se = String(P.description || "").toLowerCase();
      let re = 0;
      return U || (re -= 1e3), (J.includes("system") || se.includes("system") || se.includes("internal")) && (re -= 50), (J.includes("admin") || se.includes("full access") || se.includes("assign sparingly")) && (re -= 50), (se.includes("signed-in") || se.includes("authenticated")) && (re += 30), (J === "user" || J === "member") && (re += 20), { value: U, score: re };
    }).filter((P) => P.value).sort((P, U) => U.score - P.score || P.value.localeCompare(U.value));
  }
  function vt() {
    const x = [];
    for (const P of $.value) {
      if (!X(P)) continue;
      const U = be(P), J = et(P);
      U && J && x.push({ name: U, value: J });
    }
    return x;
  }
  function Le(x) {
    return et(x) !== "";
  }
  function xt(x) {
    const P = be(x), U = et(x);
    if (!P || !U) {
      s.value = "requirements", E.value++;
      return;
    }
    _(x, U);
  }
  function gt() {
    const x = vt();
    if (!x.length) {
      s.value = "requirements", E.value++;
      return;
    }
    for (const P of x) {
      const U = b.value.find((J) => be(J) === P.name);
      U && _(U, String(P.value));
    }
  }
  function tt() {
    return $.value.filter((x) => w(Z(x)) && (x.missing || x.value_source === "conflict" || x.expected_type || he(x).length)).map((x) => ({ name: x.full_id || be(x) }));
  }
  const He = N(() => tt().length);
  function yt(x, P) {
    return w(P) || !T(x, P) ? !1 : !x.expected_kind || !!x.suggestions?.some((U) => U.value === P);
  }
  function pt(x) {
    const P = { ...d.value };
    for (const U of x) {
      const J = P[U];
      J?.value !== void 0 && (delete P[U], _(J, J.value));
    }
    return P;
  }
  async function nt(x) {
    if (!f.value || K.value) return;
    const P = pt(x), U = p;
    if (await l(), U !== p || !f.value) return;
    const J = {};
    for (const se of $.value) {
      const re = be(se), fe = P[re];
      fe && w(Z(se)) && se.expected_type === fe.expected_type && se.expected_kind === fe.expected_kind && yt(se, fe.value) && (J[re] = fe);
    }
    d.value = J;
  }
  function kt(x) {
    const P = { ...d.value };
    for (const U of x) delete P[U];
    d.value = P;
  }
  function qe(x) {
    !f.value || K.value || pt(x);
  }
  async function Ot(x) {
    const P = tt();
    if (!f.value || !P.length || K.value) return;
    ze();
    const U = p, J = new AbortController();
    R = J, K.value = !0, A.value = null, d.value = {}, await new Promise((se) => {
      let re = !1, fe = !1;
      const Ie = (it) => {
        if (re) return;
        if (re = !0, clearTimeout(We), J.signal.aborted || U !== p || R !== J) {
          se();
          return;
        }
        R = null;
        const De = it && typeof it == "object" ? it : {};
        if (De.success === !0) {
          const ke = new Set(P.map((we) => we.name)), st = {}, mt = new Map((De.requirements || []).map((we) => [we.full_id, we]));
          b.value = b.value.map((we) => ({
            ...we,
            resolution_error: mt.get(we.full_id)?.resolution_error
          }));
          for (const we of De.parameters || []) {
            const Ae = b.value.find((at) => (at.full_id || be(at)) === we.name || be(at) === we.name);
            if (!Ae || !ke.has(Ae.full_id || be(Ae)) || !yt(Ae, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            st[be(Ae)] = { ...Ae, value: we.value, choice_reason: we.reason };
          }
          d.value = st, Object.keys(st).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: De.code,
            kind: De.kind,
            details: De.details,
            message: De.error || "AI could not resolve these settings. Choose a value manually."
          };
        K.value = !1, se();
      }, We = setTimeout(() => {
        Ie({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), J.abort();
      }, 2e4);
      J.signal.addEventListener("abort", () => {
        re || (re = !0, clearTimeout(We), se());
      }, { once: !0 });
      const Re = n.value, ot = {
        component: Re?.component || e.component,
        ...Re?.version ? { version: Re.version } : {},
        ...Re?.id ? { current_id: Re.id } : {},
        parameters: Re?.parameters || [],
        requirement_bindings: Re?.requirement_bindings || [],
        requirements: P,
        signal: J.signal,
        accept: () => {
          re || (fe = !0);
        },
        respond: Ie
      };
      x?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: ot, bubbles: !0, composed: !0 })), fe || Ie({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function ft(x) {
    t.value = x, b.value = (x.requirements || []).filter((U) => U.name !== "required_setup" && U.short_name !== "required_setup");
    const P = new Set(b.value.map(be));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([U]) => P.has(U))), y.value = Object.fromEntries(Object.entries(y.value).filter(([U]) => {
      const J = b.value.find((se) => be(se) === U);
      return J !== void 0 && q(J);
    }));
  }
  function ze() {
    R?.abort(), R = null, K.value = !1, p++, d.value = {}, A.value = null;
  }
  function Lt() {
    ze(), b.value = [], h.value = {}, y.value = {}, K.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: V,
    acceptSuggestions: nt,
    rejectSuggestions: kt,
    editSuggestions: qe,
    displayValue: te,
    requirements: b,
    requirementGroups: S,
    rootRequirements: L,
    editableRequirements: $,
    transitiveRequirementCount: g,
    missingRequirements: k,
    boundRequirementCount: I,
    autoFitCount: j,
    aiResolving: K,
    aiResolutionNotice: A,
    typeInvalidRequirements: B,
    highlightTick: E,
    aiResolvableCount: He,
    setParameter: _,
    requirementTypeInvalid: Q,
    requirementTypeHint: M,
    requirementValue: Z,
    requirementMissing: X,
    requirementReadOnly: ie,
    requirementOptions: he,
    intent: ne,
    applyPlan: ft,
    recommendedValueFor: ye,
    autoFitValue: et,
    canAutoFitRequirement: Le,
    autoFitRequirement: xt,
    autoFitRequirements: gt,
    resolveRequirementsWithAI: Ot,
    abortAI: ze,
    resetRequirements: Lt
  };
}
function eo(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Wr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = D(Mn()), l = D(/* @__PURE__ */ new Set()), f = D(!1);
  let b = 0, h = null;
  const y = N(() => i.value.findings.filter(Fr)), S = N(() => i.value.findings.filter(Ur)), L = N(() => y.value.filter((A) => !l.value.has(A.id)));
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
    const R = A ? eo(A) : null;
    R !== h && (b++, h = R, i.value = { ...Mn(), total: A?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function I() {
    const A = n.value?.install_payload;
    if (!t || !e.component || !s.value || !A) return;
    const R = n.value?.graph || [], E = eo(R), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: R.length };
    try {
      const V = await t.scan({ component: A.component, version: A.version });
      if (d !== b) return;
      const p = Nr(V);
      if (eo(p.modules) !== E)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (V) {
      if (d === b) {
        let p = "error", w = Me(V, "The reviewer did not return a result.");
        V instanceof Ke && (V.code === "TIMEOUT" || V.status === 504 ? (p = "timed_out", V.code !== "TIMEOUT" && (w = "The reviewer did not respond before the deadline.")) : (V.code === "UNAVAILABLE" || V.code === "UNKNOWN" || V.code === "NETWORK" || V.status === 404 || V.status === 503) && (p = "unavailable")), i.value = { ...Mn(), status: p, total: R.length, error: w };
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
  function K() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: y, notes: S, unacknowledgedSoft: L, acknowledge: $, acknowledgeAllSoft: g, resetScanForPlan: k, runScanNow: I, skipScan: j, cancelScan: K };
}
const Gr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, to = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Zr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function Yr(e, t) {
  const n = So(Nn), s = D("overview"), i = D(""), l = D("pin"), f = D([]), b = D(!1), h = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), y = N(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function S() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const L = N(() => e.installedDep ? dt(e.installedDep) : ""), $ = D(""), g = D(!1), k = D(null), I = D(null), j = D(!1), K = D(!1), A = D(null), R = D(null), E = D(null), d = N(() => (k.value?.graph || []).filter((W) => W.direct || W.module === e.component)), V = N(() => (k.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = N(() => ps(k.value?.graph || [])), w = N(() => {
    const W = [], ge = (Se, $e) => {
      for (const Ze of Se)
        W.push({ ...Ze, level: $e }), ge(Ze.children, $e + 1);
    };
    return ge(p.value, 0), W;
  }), te = N(() => k.value?.module_count || k.value?.graph?.length || 0), ue = N(() => (k.value?.graph || []).reduce((W, ge) => W + (ge.size_bytes || 0), 0));
  function le(W) {
    return bs(W, { currentVersion: L.value, targetModule: e.component });
  }
  const T = qr({ props: e, plan: k, plannedRequest: I, activeSection: s, invalidatePlan: on, refreshPlan: Tt, planCurrent: K }), {
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Z,
    requirements: X,
    requirementGroups: ie,
    rootRequirements: ne,
    transitiveRequirementCount: he,
    editableRequirements: ye,
    missingRequirements: Pe,
    boundRequirementCount: et,
    autoFitCount: $t,
    aiResolvableCount: vt,
    aiResolving: Le,
    aiResolutionNotice: xt,
    resolveRequirementsWithAI: gt,
    highlightTick: tt,
    setParameter: He,
    requirementValue: yt,
    requirementMissing: pt,
    requirementReadOnly: nt,
    requirementOptions: kt,
    typeInvalidRequirements: qe,
    requirementTypeInvalid: Ot,
    requirementTypeHint: ft,
    canAutoFitRequirement: ze,
    autoFitRequirement: Lt,
    autoFitRequirements: x,
    intent: P,
    applyPlan: U,
    resetRequirements: J,
    abortAI: se
  } = T, re = D("up"), fe = D([]), Ie = N(() => fe.value.length > 0), We = N({
    get: () => Ie.value ? "up" : re.value,
    set: (W) => {
      re.value = W;
    }
  }), Re = N(() => Ie.value ? [to[0]] : to), ot = N(() => k.value?.migrations || []), it = N(() => k.value?.dependency?.id || k.value?.install_payload?.id || ""), De = Wr({ props: e, hub: n, plan: k, planCurrent: K }), {
    scan: ke,
    acknowledged: st,
    criticalConfirmed: mt,
    softFindings: we,
    notes: Ae,
    unacknowledgedSoft: at,
    acknowledge: en,
    acknowledgeAllSoft: Bt,
    resetScanForPlan: Ft,
    runScanNow: Ut,
    skipScan: Ht,
    cancelScan: wt
  } = De, Ge = N(() => ke.value.findings.length - Ae.value.length), tn = N(() => {
    const W = j.value || Le.value ? { tone: "loading" } : _.value ? { tone: "warn", badge: String(_.value) } : Pe.value.length || qe.value.length ? { tone: "danger", badge: String(Pe.value.length + qe.value.length) } : X.value.length ? { tone: "ok" } : { tone: "none" }, ge = {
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
      scan: { tone: ge, badge: Ge.value ? String(Ge.value) : void 0 },
      review: ot.value.length ? { tone: "none", badge: String(ot.value.length) } : { tone: "none" }
    };
  }), je = D(!1), Ve = D(!1), Be = D(null), F = D(null), z = D(null), _e = D(null), qn = N(() => oo(Be.value || _e.value)), zt = D(""), jt = D(0);
  let Nt = null, At = null, Xe = 0, Kt = 0, St = 0;
  function Et() {
    zt.value = "", jt.value = 0;
    const W = Date.now();
    Nt = setInterval(() => {
      jt.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const ge = vs("keeper.hub", (Se) => {
        const $e = Gr[Zr(Se)];
        $e && (zt.value = $e);
      });
      At = typeof ge == "function" ? ge : null;
    } catch {
      At = null;
    }
  }
  function qt() {
    if (Nt && (clearInterval(Nt), Nt = null), At) {
      try {
        At();
      } catch {
      }
      At = null;
    }
  }
  function bt() {
    const { parameters: W, requirement_bindings: ge } = P(), $e = [...(e.mode === "update" ? Bn(e.installedDep?.parameters) : []).filter((Ze) => !W.some((Ne) => Ne.name === Ze.name || !Ze.name.includes(":") && Ne.name.split(":").pop() === Ze.name)), ...W];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: We.value,
      parameters: $e.length ? $e : void 0,
      requirement_bindings: ge.length ? ge : void 0
    };
  }
  function In(W, ge) {
    const Se = pi?.toast;
    typeof Se == "function" && Se({ severity: W === "ok" ? "success" : "error", summary: ge });
  }
  async function _n(W) {
    const ge = k.value;
    if (!n || !e.component || !ge || !K.value || It(ge) || _.value || Le.value) return;
    const Se = ++St, $e = () => Se === St && e.open;
    W ? Ve.value = !0 : je.value = !0, Be.value = null, z.value = null, F.value = null, _e.value = null, W || Et();
    let Ze = !1;
    try {
      if (!W && e.mode === "update" && e.component === ho) {
        if (await vo(n)) throw new Error(Ai);
        if (!$e()) return;
      }
      const Ne = await Vn(n, ge, W);
      if (!$e() || (W || await hs(n, fe.value, {
        isCurrent: $e,
        onPhase: (H) => {
          zt.value = H;
        }
      }), !$e())) return;
      if (Be.value = Ne, !W) {
        const H = e.mode === "update" ? "updated" : "installed";
        In("ok", `Module ${H}: ${Ne.dependency?.id || e.component}`), bo(), Ze = !0;
      }
    } catch (Ne) {
      if (!$e()) return;
      ct("install:run", Ne), Ne instanceof Ke && (z.value = Ne.code, _e.value = Ne.details), F.value = Me(Ne, W ? "preview failed" : "install failed"), In("error", F.value);
    } finally {
      Se === St && (W ? Ve.value = !1 : (je.value = !1, qt()));
    }
    Ze && t("changed");
  }
  const Je = N(() => !k.value || A.value ? "modules" : _.value || Le.value || Pe.value.length || qe.value.length || !K.value || It(k.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !mt.value || at.value.length ? "scan" : null), lt = N(() => je.value || Ve.value || j.value || !k.value || !!A.value || !K.value || _.value > 0 || Le.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), $n = N(() => {
    if (_.value) return `Review ${_.value} AI suggestion${_.value === 1 ? "" : "s"}`;
    if (Le.value) return "Resolving settings…";
    if (!K.value) return "Validating settings…";
    const W = Pe.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), nn = N(() => je.value || Ve.value || j.value || !k.value || !!A.value || !K.value || _.value > 0 || Le.value), Wn = N(() => je.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : Je.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!Je.value || Je.value === "scan") ? Je.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Je.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function xn() {
    if (lt.value) return;
    const W = Je.value;
    if (W === "requirements") {
      s.value = "requirements", tt.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !mt.value || (Bt(), Je.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    _n(!1);
  }
  function Mt() {
    if (!k.value || !K.value || It(k.value) || _.value || Le.value || qe.value.length) {
      s.value = "requirements", tt.value++;
      return;
    }
    s.value = "review", _n(!0);
  }
  async function Tt() {
    if (!n || !e.component) return;
    xe && (clearTimeout(xe), xe = null);
    const W = ++Xe;
    K.value = !1, j.value = !0, A.value = null, R.value = null, E.value = null;
    const ge = bt();
    try {
      const Se = await n.planInstall(ge);
      if (W !== Xe || !e.open) return;
      const $e = ms(Se.requirements || []);
      if (fe.value = $e, W !== Xe) return;
      I.value = ge, U(Se), K.value = qe.value.length === 0, Ft(Se.graph || []);
    } catch (Se) {
      if (W !== Xe || !e.open) return;
      ct("install:plan", Se), k.value = null, I.value = null, ke.value = Mn(), A.value = Me(Se, "failed to plan install"), Se instanceof Ke && (R.value = Se.code, E.value = Se.details);
    } finally {
      W === Xe && (j.value = !1);
    }
  }
  let xe = null;
  function on() {
    Xe++, K.value = !1, se(), sn();
  }
  function sn() {
    xe && clearTimeout(xe), xe = setTimeout(() => {
      Tt();
    }, 350);
  }
  async function On() {
    if (f.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        ct("install:versions", W);
      } finally {
        b.value = !1;
      }
    }
  }
  async function Gn() {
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
  function Zn() {
    Xe++, s.value = "overview", k.value = null, I.value = null, K.value = !1, j.value = !1, fe.value = [], je.value = !1, Ve.value = !1, A.value = null, R.value = null, E.value = null, We.value = "up", Be.value = null, F.value = null, z.value = null, _e.value = null, J(), Ft(), $.value = "", f.value = [];
  }
  async function Yn() {
    const W = ++Kt;
    Zn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([On(), Gn()]), !(!e.open || W !== Kt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await Tt());
  }
  Te(() => e.open, (W) => {
    if (W) {
      Yn();
      return;
    }
    se(), qt(), St++, je.value = !1, Ve.value = !1, Kt++, Xe++, wt(), xe && (clearTimeout(xe), xe = null);
  }, { immediate: !0 }), Te([i, l], () => {
    e.open && n && on();
  }, { flush: "sync" }), Te(We, () => {
    e.open && n && (k.value || j.value) && on();
  }, { flush: "sync" }), ko(() => {
    St++, se(), qt(), Kt++, Xe++, wt(), xe && clearTimeout(xe);
  });
  function Xn() {
    se(), St++, je.value = !1, Ve.value = !1, qt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: tn,
    blockingSection: Je,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: b,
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
    transitiveModules: V,
    planTree: p,
    planRows: w,
    moduleCount: te,
    totalSize: ue,
    badgesForNode: le,
    // requirements
    requirements: X,
    requirementGroups: ie,
    rootRequirements: ne,
    editableRequirements: ye,
    transitiveRequirementCount: he,
    missingRequirements: Pe,
    boundRequirementCount: et,
    autoFitCount: $t,
    aiResolvableCount: vt,
    aiResolving: Le,
    aiResolutionNotice: xt,
    resolveRequirementsWithAI: gt,
    pendingSuggestions: q,
    pendingCount: _,
    acceptSuggestions: Q,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Z,
    highlightTick: tt,
    setParameter: He,
    requirementValue: yt,
    requirementMissing: pt,
    requirementReadOnly: nt,
    requirementOptions: kt,
    requirementConfiguredBy: fs,
    typeInvalidRequirements: qe,
    requirementTypeInvalid: Ot,
    requirementTypeHint: ft,
    canAutoFitRequirement: ze,
    autoFitRequirement: Lt,
    autoFitRequirements: x,
    // review / options
    requiredSetup: Ie,
    migrationPolicy: We,
    migrationOptions: Re,
    migrations: ot,
    destinationId: it,
    INSTALL_MIGRATION_OPTIONS: to,
    // scan
    scan: ke,
    acknowledged: st,
    criticalConfirmed: mt,
    softFindings: we,
    notes: Ae,
    scanIssueCount: Ge,
    unacknowledgedSoft: at,
    acknowledge: en,
    acknowledgeAllSoft: Bt,
    runScanNow: Ut,
    skipScan: Ht,
    // execution
    running: je,
    dryRunning: Ve,
    result: Be,
    resultError: F,
    resultCode: z,
    resultErrorDetails: _e,
    resultExecution: qn,
    executionStepLabel: di,
    progressPhase: zt,
    elapsedSec: jt,
    requirementStatusMessage: $n,
    primaryDisabled: lt,
    previewDisabled: nn,
    primaryLabel: Wn,
    primaryAction: xn,
    preview: Mt,
    refreshPlan: Tt,
    close: Xn
  };
}
const Xr = { class: "km-2p-head-icon" }, Jr = { class: "km-2p-head-text" }, Qr = { class: "km-2p-head-title" }, eu = { class: "km-2p-head-sub" }, tu = { class: "km-dim km-mono" }, nu = { class: "km-2p" }, ou = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, iu = ["onClick"], su = { class: "km-2p-navlabel" }, au = { class: "km-2p-navstatus" }, lu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, ru = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, uu = {
  key: 4,
  class: "km-navbadge"
}, du = { class: "km-sec" }, cu = { class: "km-ov-hero" }, pu = { class: "km-ov-icon" }, fu = { class: "km-grow km-min0" }, mu = { class: "km-row-wrap" }, bu = { class: "km-ov-name" }, hu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, vu = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, gu = { class: "km-ov-org km-mono" }, yu = {
  key: 0,
  class: "km-ov-desc"
}, ku = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, wu = {
  key: 2,
  class: "km-hint"
}, Su = { class: "km-field" }, Cu = { class: "km-ver-row" }, Iu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, _u = ["aria-pressed"], $u = ["title"], xu = ["aria-pressed"], Ou = { class: "km-hint" }, Lu = { class: "km-ov-meta" }, zu = { class: "km-meta-row" }, Au = {
  key: 0,
  class: "km-meta-row"
}, Eu = {
  key: 1,
  class: "km-meta-row"
}, Mu = ["title"], Tu = {
  key: 2,
  class: "km-meta-row"
}, Pu = {
  key: 3,
  class: "km-meta-row"
}, Ru = {
  key: 4,
  class: "km-meta-row"
}, Du = {
  key: 5,
  class: "km-meta-row"
}, Vu = {
  key: 3,
  class: "km-loading"
}, Bu = {
  key: 4,
  class: "km-ov-readme"
}, Fu = { class: "km-sec" }, Uu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Hu = {
  key: 0,
  class: "km-code"
}, ju = { class: "km-sec-title" }, Nu = {
  key: 0,
  class: "km-dim"
}, Ku = { class: "km-mlist" }, qu = ["title"], Wu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Gu = { class: "km-mrow-badge kx-tag-caps" }, Zu = { class: "km-mrow-name km-mono" }, Yu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Xu = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Ju = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Qu = { class: "km-sec" }, ed = {
  key: 1,
  class: "km-empty-inline"
}, td = { class: "km-sec-title" }, nd = { class: "km-dim" }, od = { class: "km-req-toolbar" }, id = {
  key: 0,
  class: "km-code"
}, sd = {
  key: 1,
  class: "km-code"
}, ad = {
  key: 2,
  class: "km-mono"
}, ld = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, rd = { class: "km-grow" }, ud = { class: "km-req-group-head" }, dd = { class: "km-mono" }, cd = {
  key: 0,
  class: "km-dim"
}, pd = { class: "km-req-meta" }, fd = { class: "km-mono km-req-name" }, md = {
  key: 0,
  class: "km-req-flag"
}, bd = {
  key: 1,
  class: "km-chip km-mono"
}, hd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], vd = ["id"], gd = ["value", "title"], yd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, kd = { class: "km-req-foot" }, wd = {
  key: 0,
  class: "km-req-src"
}, Sd = {
  key: 1,
  class: "km-req-invalid"
}, Cd = {
  key: 2,
  class: "km-req-invalid"
}, Id = {
  key: 3,
  class: "km-req-info"
}, _d = {
  key: 4,
  class: "km-req-info"
}, $d = ["aria-label"], xd = { class: "km-mono" }, Od = { class: "km-row-gap" }, Ld = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, zd = { class: "km-code" }, Ad = { key: 0 }, Ed = {
  key: 4,
  class: "km-req-desc"
}, Md = { class: "km-sec" }, Td = { class: "km-sec-title" }, Pd = {
  key: 0,
  class: "km-scan-run"
}, Rd = {
  key: 1,
  class: "km-msg km-msg-info"
}, Dd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, Vd = { class: "km-grow" }, Bd = {
  key: 3,
  class: "km-empty-inline"
}, Fd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Ud = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Hd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, jd = {
  key: 1,
  class: "km-scan-overall"
}, Nd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Kd = { class: "km-scan-mod-head" }, qd = { class: "km-mono km-scan-mod-name" }, Wd = { class: "km-chip" }, Gd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Zd = { class: "km-grow km-min0" }, Yd = { class: "km-finding-head" }, Xd = { class: "km-finding-title" }, Jd = {
  key: 0,
  class: "km-finding-detail"
}, Qd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, ec = ["onClick"], tc = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, nc = {
  key: 3,
  class: "km-check km-mt"
}, oc = {
  key: 7,
  class: "km-adv km-mt"
}, ic = { class: "km-adv-body" }, sc = { class: "km-grow km-min0" }, ac = { class: "km-finding-head" }, lc = { class: "km-finding-title" }, rc = {
  key: 0,
  class: "km-finding-detail"
}, uc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, dc = { class: "km-sec" }, cc = { class: "km-sec-title" }, pc = { class: "km-review-grid" }, fc = { class: "km-review-tile" }, mc = { class: "km-review-tile" }, bc = { class: "km-review-tile" }, hc = { class: "km-review-tile" }, vc = { class: "km-field" }, gc = {
  key: 0,
  class: "km-hint"
}, yc = {
  key: 1,
  class: "km-mig-list"
}, kc = { class: "km-mono km-trunc" }, wc = { class: "km-chip" }, Sc = { class: "km-hint" }, Cc = { class: "km-adv" }, Ic = { class: "km-adv-body" }, _c = { class: "km-meta-row" }, $c = { class: "km-mono" }, xc = { class: "km-meta-row" }, Oc = { class: "km-mono" }, Lc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, zc = { class: "km-panel-title" }, Ac = {
  key: 0,
  class: "km-dim"
}, Ec = {
  key: 1,
  class: "km-dim"
}, Mc = {
  key: 0,
  class: "km-dim"
}, Tc = {
  key: 1,
  class: "km-ledger"
}, Pc = { class: "km-ledger-step" }, Rc = { class: "km-grow" }, Dc = { class: "km-chip" }, Vc = {
  key: 0,
  class: "km-ledger-msg"
}, Bc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Fc = {
  key: 0,
  class: "km-code"
}, Uc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Hc = { class: "km-grow km-running-label" }, jc = { class: "km-dim" }, Nc = {
  key: 0,
  class: "km-foot-note"
}, Kc = /* @__PURE__ */ Ye({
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
    const n = e, i = Yr(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => n.catalogItem || { full_name: n.component, component: n.component }), b = N(() => Hn(f.value)), h = N(() => n.mode === "update" ? "Update module" : "Install module");
    function y(E) {
      const d = i.requirementOptions(E), V = i.requirementValue(E);
      return V && !d.some((p) => p.value === V) ? [{ label: `${V} (current)`, value: V }, ...d] : d;
    }
    function S(E) {
      return `km-req-options-${be(E).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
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
    const $ = D(null), g = D(!1);
    let k;
    ko(() => clearTimeout(k)), Te(() => i.highlightTick.value, async (E, d, V) => {
      let p = !0;
      if (V(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Dt(), !p)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), g.value = !0, clearTimeout(k), k = setTimeout(() => {
        g.value = !1;
      }, 1200);
    });
    function I(E) {
      return Qn[E.severity].tone;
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
    return Cn(() => {
      ci("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (E, d) => {
      const V = Oe("wc-render-markdown");
      return a(), ae(vr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Vt({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: ee(() => [
          u("span", Xr, [
            v(o(C), {
              icon: o(mn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Jr, [
            u("span", Qr, c(h.value), 1),
            u("span", eu, [
              O(c(o(fn)(f.value)) + " ", 1),
              u("span", tu, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), r("div", Uc, [
            v(o(C), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Hc, c(R.value), 1),
            u("span", jc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(Y, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Nc, [
              v(o(C), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), ae(o(de), {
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
            o(i).scan.value.status === "scanning" ? (a(), ae(o(de), {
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
                  class: oe(["km-i", o(i).dryRunning.value && "spin"]),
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
          u("div", nu, [
            u("nav", ou, [
              (a(), r(Y, null, ce(l, (p) => u("button", {
                key: p.key,
                class: oe(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (w) => o(i).activeSection.value = p.key
              }, [
                v(o(C), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", su, c(p.label), 1),
                u("span", au, [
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
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", lu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", ru)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", uu, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, iu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: $,
              class: "km-2p-main"
            }, [
              me(u("section", du, [
                u("div", cu, [
                  u("span", pu, [
                    v(o(C), {
                      icon: o(mn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", fu, [
                    u("div", mu, [
                      u("span", bu, c(o(fn)(f.value)), 1),
                      o(jn)(f.value) ? (a(), r("span", hu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", vu, "deprecated")) : m("", !0)
                    ]),
                    u("div", gu, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", yu, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", ku, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", wu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", Su, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", Cu, [
                    v(Yo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", Iu, [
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
                        d[24] || (d[24] = O()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, $u)
                      ], 10, _u),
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
                        d[25] || (d[25] = O(" Track updates ", -1))
                      ], 10, xu)
                    ])
                  ]),
                  u("p", Ou, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", Lu, [
                  u("div", zu, [
                    v(o(C), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(Dn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Au, [
                    v(o(C), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", Eu, [
                    v(o(C), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(Co)(f.value.license)), 9, Mu)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", Tu, [
                    v(o(C), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Pu, [
                    v(o(C), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Ru, [
                    v(o(C), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Xt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Du, [
                    v(o(C), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Fn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Vu, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = O(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Bu, [
                  v(V, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [rn, o(i).activeSection.value === "overview"]
              ]),
              me(u("section", Fu, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Y, null, ce(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Uu, [
                  o(i).planCode.value ? (a(), r("span", Hu, c(o(i).planCode.value), 1)) : m("", !0),
                  O(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(Y, { key: 2 }, [
                  u("div", ju, [
                    v(o(C), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Nu, "· " + c(o(Xt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Ku, [
                    (a(!0), r(Y, null, ce(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: oe(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Vt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Xt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), ae(o(C), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Wu)),
                      u("span", Gu, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", Zu, c(p.module), 1),
                      p.version ? (a(), r("span", Yu, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", Xu, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Y, null, ce(o(i).badgesForNode(p), (w) => (a(), r("span", {
                        key: w.label,
                        class: oe(K(w.tone))
                      }, c(w.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Ju, c(o(Xt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, qu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [rn, o(i).activeSection.value === "modules"]
              ]),
              me(u("section", Qu, [
                o(i).planLoading.value ? (a(), r(Y, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Y, null, ce(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(Y, { key: 2 }, [
                  u("div", td, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = O(" Configuration ", -1)),
                    u("span", nd, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", od, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), ae(o(de), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: ee(() => [
                        v(o(C), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: oe(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), ae(o(de), {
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
                    class: oe(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", id, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", sd, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    O(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", ad, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", ld, [
                    u("span", rd, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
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
                  (a(!0), r(Y, null, ce(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", ud, [
                      v(o(C), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", dd, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", cd, "dependency"))
                    ]),
                    (a(!0), r(Y, null, ce(p.items, (w) => (a(), r("div", {
                      key: o(be)(w),
                      class: oe(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": g.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      u("div", pd, [
                        u("span", fd, c(w.name || o(be)(w)), 1),
                        w.required || w.missing ? (a(), r("span", md, "required")) : m("", !0),
                        w.expected_kind ? (a(), r("span", bd, c(w.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), ae(o(de), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (te) => o(i).autoFitRequirement(w)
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
                      o(i).requirementReadOnly(w) ? (a(), r("div", yd, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), r(Y, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(be)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: y(w).length ? S(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (te) => o(i).setParameter(w, te.target.value)
                        }, null, 40, hd),
                        y(w).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(w)
                        }, [
                          (a(!0), r(Y, null, ce(y(w), (te) => (a(), r("option", {
                            key: te.value,
                            value: te.value,
                            title: te.title
                          }, c(te.label), 9, gd))), 128))
                        ], 8, vd)) : m("", !0)
                      ], 64)),
                      u("div", kd, [
                        L(w) ? (a(), r("span", wd, [
                          v(o(C), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(L(w)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), r("span", Sd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), r("span", Cd, [
                          v(o(C), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), r("span", Id, [
                          v(o(C), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = O(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(w) ? (a(), r("span", _d, [
                          v(o(C), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(be)(w)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(be)(w)}`
                      }, [
                        u("div", xd, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(be)(w)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(be)(w)].choice_reason), 1),
                        u("div", Od, [
                          v(o(de), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (te) => o(i).acceptSuggestions([o(be)(w)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).rejectSuggestions([o(be)(w)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(de), {
                            size: "small",
                            severity: "secondary",
                            onClick: (te) => o(i).editSuggestions([o(be)(w)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, $d)) : m("", !0),
                      w.resolution_error ? (a(), r("div", Ld, [
                        u("span", zd, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        O(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), r("pre", Ad, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      w.description ? (a(), r("div", Ed, c(w.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", ed, [
                  v(o(C), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [rn, o(i).activeSection.value === "requirements"]
              ]),
              me(u("section", Md, [
                u("div", Td, [
                  v(o(C), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = O(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Pd, [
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
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Rd, [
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
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Dd, [
                  v(o(C), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Vd, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Bd, [
                  v(o(C), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Fd, [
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
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Ud, [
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
                ])) : (a(), r(Y, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Hd, [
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
                  ])) : o(i).scan.value.summary ? (a(), r("p", jd, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Nd, [
                    v(o(C), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(Y, null, ce(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Kd, [
                      u("span", {
                        class: oe(["km-dot", j(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", qd, [
                        O(c(p.module), 1),
                        p.version ? (a(), r(Y, { key: 0 }, [
                          O("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Wd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Gd, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(Y, null, ce(p.findings.filter((w) => w.severity !== "info"), (w) => (a(), r("div", {
                      key: w.id,
                      class: oe(["km-finding", `km-sev-${I(w)}`])
                    }, [
                      v(o(C), {
                        icon: o(Qn)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Zd, [
                        u("div", Yd, [
                          u("span", Xd, c(w.title), 1)
                        ]),
                        w.detail ? (a(), r("div", Jd, c(w.detail), 1)) : m("", !0),
                        w.location ? (a(), r("div", Qd, c(w.location), 1)) : m("", !0),
                        w.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: oe(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (te) => o(i).acknowledge(w)
                        }, [
                          v(o(C), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, ec)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((w) => w.severity !== "info") ? m("", !0) : (a(), r("p", tc, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", nc, [
                    me(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [es, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", oc, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", ic, [
                    (a(!0), r(Y, null, ce(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: oe(["km-finding", `km-sev-${I(p)}`])
                    }, [
                      v(o(C), {
                        icon: o(Qn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", sc, [
                        u("div", ac, [
                          u("span", lc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", rc, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", uc, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [rn, o(i).activeSection.value === "scan"]
              ]),
              me(u("section", dc, [
                u("div", cc, [
                  v(o(C), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = O(" Review & install", -1))
                ]),
                u("div", pc, [
                  u("div", fc, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", mc, [
                    v(o(C), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", bc, [
                    v(o(C), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", hc, [
                    v(o(C), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", vc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(Yo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", gc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", yc, [
                    (a(!0), r(Y, null, ce(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(C), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", kc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", wc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", Sc, [
                    v(o(C), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", Cc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", Ic, [
                    u("div", _c, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", $c, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", xc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", Oc, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", Lc, [
                  u("div", zc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(Y, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Ac, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", Ec, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Y, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Mc, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Tc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Y, null, ce(o(i).resultExecution.value, (p, w) => (a(), r("div", {
                    key: `${p.step}-${w}`,
                    class: oe(["km-ledger-row", A(p.status)])
                  }, [
                    u("span", Pc, c(w + 1), 1),
                    u("span", Rc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Dc, c(p.status), 1),
                    p.message ? (a(), r("span", Vc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", Bc, [
                  o(i).resultCode.value ? (a(), r("span", Fc, c(o(i).resultCode.value), 1)) : m("", !0),
                  O(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [rn, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), qc = { class: "mod-icon" }, Wc = { class: "mod-name kx-cut" }, Gc = { class: "mod-tags" }, Zc = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, Yc = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, Xc = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, Jc = { class: "hub-tag kx-tag-sm" }, Qc = { class: "mod-org kx-cut" }, ep = { class: "mod-desc" }, tp = { class: "mod-foot" }, np = { class: "foot-stat" }, op = {
  key: 0,
  class: "foot-stat"
}, ip = ["title"], sp = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, no = /* @__PURE__ */ Ye({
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
      style: Vt({ "--accent": o(Hn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", qc, [
        v(o(C), {
          icon: o(mn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      me((a(), r("span", Wc, [
        O(c(o(fn)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", Gc, [
        o(jn)(n.value) ? (a(), r("span", Zc, "app")) : m("", !0),
        o(Pn)(n.value) ? (a(), r("span", Yc, [
          v(o(C), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = O("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", Xc, "deprecated")) : m("", !0),
        u("span", Jc, c(n.value.latest_version || "—"), 1)
      ]),
      me((a(), r("span", Qc, [
        O(c(o(wo)(n.value)), 1)
      ])), [
        [o(Ce)]
      ]),
      me((a(), r("span", ep, [
        O(c(n.value.description), 1)
      ])), [
        [o(Ce)]
      ]),
      u("span", tp, [
        u("span", np, [
          v(o(C), {
            icon: "tabler:download",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          O(" " + c(o(Dn)(n.value.total_downloads)), 1)
        ]),
        n.value.favorites_count ? (a(), r("span", op, [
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
        }, c(o(Co)(n.value.license)), 9, ip)) : m("", !0),
        n.value.update_time ? (a(), r("span", sp, c(o(Fn)(n.value.update_time, { maxUnit: "year" })), 1)) : m("", !0)
      ])
    ], 4));
  }
}), ap = { class: "d-hero" }, lp = { class: "d-hero-icon" }, rp = { class: "km-min0" }, up = { class: "d-hero-head" }, dp = { class: "d-hero-name kx-cut" }, cp = { class: "hub-tag kx-tag-sm" }, pp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, fp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, mp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, bp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, hp = { class: "d-hero-org kx-cut" }, vp = { class: "d-hero-body" }, gp = {
  key: 0,
  class: "d-hero-desc"
}, yp = { class: "d-hero-actions" }, kp = ["href"], wp = ["href"], Sp = { class: "d-grid" }, Cp = { class: "d-side" }, Ip = { class: "d-block" }, _p = { class: "d-row" }, $p = { class: "d-row-v kx-cut" }, xp = {
  key: 0,
  class: "d-row"
}, Op = { class: "d-row-v kx-cut" }, Lp = {
  key: 1,
  class: "d-row"
}, zp = ["title"], Ap = {
  key: 2,
  class: "d-row"
}, Ep = { class: "d-row-v kx-cut" }, Mp = {
  key: 3,
  class: "d-row"
}, Tp = { class: "d-row-v kx-cut" }, Pp = {
  key: 4,
  class: "d-row"
}, Rp = { class: "d-row-v kx-cut" }, Dp = {
  key: 5,
  class: "d-row"
}, Vp = { class: "d-row-v kx-cut" }, Bp = {
  key: 6,
  class: "d-row"
}, Fp = { class: "d-row-v kx-cut" }, Up = {
  key: 0,
  class: "d-block"
}, Hp = { class: "d-row" }, jp = { class: "d-row-v kx-cut" }, Np = {
  key: 0,
  class: "d-words d-used-by"
}, Kp = {
  key: 1,
  class: "d-block"
}, qp = { class: "d-words" }, Wp = {
  key: 2,
  class: "d-block"
}, Gp = { class: "km-dep-list" }, Zp = { class: "km-trunc" }, Yp = { class: "km-dim" }, Xp = {
  key: 3,
  class: "d-block"
}, Jp = { class: "d-words" }, Qp = { class: "d-main" }, ef = { class: "d-tabs" }, tf = ["disabled"], nf = {
  key: 0,
  class: "km-dim"
}, of = { class: "d-tab-body" }, sf = {
  key: 0,
  class: "km-loading"
}, af = {
  key: 0,
  class: "d-empty"
}, lf = {
  key: 1,
  class: "rm"
}, rf = {
  key: 2,
  class: "km-stack-lg"
}, uf = { key: 0 }, df = { class: "d-block-title d-accent" }, cf = { class: "km-dim" }, pf = { class: "km-2col" }, ff = { class: "d-field-i" }, mf = { class: "km-grow km-min0" }, bf = { class: "d-cfg-name" }, hf = {
  key: 0,
  class: "d-cfg-desc"
}, vf = { key: 1 }, gf = { class: "d-block-title" }, yf = { class: "km-2col" }, kf = { class: "d-field-i d-field-i-req" }, wf = { class: "km-grow km-min0" }, Sf = { class: "d-cfg-name" }, Cf = {
  key: 0,
  class: "d-cfg-desc"
}, If = { class: "d-field-i d-field-i-req" }, _f = { class: "km-grow km-min0" }, $f = { class: "d-cfg-name" }, xf = {
  key: 0,
  class: "d-cfg-desc"
}, Of = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Lf = { class: "d-block-title" }, zf = { key: 0 }, Af = { class: "d-sub" }, Ef = { class: "d-words" }, Mf = {
  key: 1,
  class: "km-muted"
}, Tf = {
  key: 1,
  class: "km-muted"
}, Pf = {
  key: 2,
  class: "km-stack"
}, Rf = { class: "km-group-head" }, Df = { class: "km-dim" }, Vf = { class: "km-2col" }, Bf = { class: "d-entry-name" }, Ff = { class: "d-entry-id" }, Uf = {
  key: 0,
  class: "km-muted"
}, Hf = {
  key: 1,
  class: "d-vers"
}, jf = { class: "d-ver-tag" }, Nf = {
  key: 0,
  class: "km-dim"
}, Kf = {
  key: 1,
  class: "km-dim km-inline"
}, qf = {
  key: 2,
  class: "km-dim"
}, Wf = /* @__PURE__ */ Ye({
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
      detailUninstall: y,
      detailInstall: S,
      closeDetail: L,
      versionMeta: $,
      detailTab: g,
      detailReadme: k,
      detailLoading: I,
      detailVersions: j,
      envVars: K,
      requirements: A,
      selectedInstalledDep: R,
      installedUsedBy: E,
      entryIcon: d,
      entryName: V,
      entryDesc: p,
      detailGroups: w,
      installsLocked: te
    } = t.page, ue = N(() => t.page.selected.value);
    return (le, T) => {
      const q = Oe("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Vt({ "--accent": o(n) ? o(Hn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: T[0] || (T[0] = //@ts-ignore
          (..._) => o(L) && o(L)(..._))
        }, [
          v(o(C), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          T[4] || (T[4] = O(" Back to modules ", -1))
        ]),
        u("header", ap, [
          u("div", lp, [
            v(o(C), {
              icon: o(n) ? o(mn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", rp, [
            u("div", up, [
              me((a(), r("h2", dp, [
                O(c(ue.value.label), 1)
              ])), [
                [o(Ce)]
              ]),
              u("span", cp, c(ue.value.version || "—"), 1),
              o(jn)(o(n)) ? (a(), r("span", pp, "app")) : m("", !0),
              ue.value.installed ? (a(), r("span", fp, "installed")) : m("", !0),
              o(s) ? (a(), r("span", mp, [
                v(o(C), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                T[5] || (T[5] = O("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", bp, "deprecated")) : m("", !0)
            ]),
            me((a(), r("div", hp, [
              O(c(ue.value.component), 1)
            ])), [
              [o(Ce)]
            ])
          ]),
          u("div", vp, [
            ue.value.description ? (a(), r("p", gp, c(ue.value.description), 1)) : m("", !0),
            u("div", yp, [
              ue.value.installed ? (a(), r(Y, { key: 0 }, [
                o(i) ? (a(), ae(o(de), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(te),
                  title: o(te) ? "Modules are still installing" : void 0,
                  onClick: o(h)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[6] || (T[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), ae(o(de), {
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
                    T[7] || (T[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), ae(o(de), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(y)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[8] || (T[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), ae(o(de), {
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
                    T[9] || (T[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), ae(o(de), {
                key: 1,
                size: "small",
                disabled: o(te),
                title: o(te) ? "Modules are still installing" : void 0,
                onClick: o(S)
              }, {
                default: ee(() => [
                  v(o(C), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  T[10] || (T[10] = O(" Install ", -1))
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
                v(o(C), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                T[11] || (T[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, kp)) : m("", !0),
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
                T[12] || (T[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, wp)) : m("", !0)
            ])
          ])
        ]),
        u("div", Sp, [
          u("aside", Cp, [
            u("section", Ip, [
              u("div", _p, [
                v(o(C), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[13] || (T[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                me((a(), r("span", $p, [
                  O(c(o(Dn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", xp, [
                v(o(C), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[14] || (T[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                me((a(), r("span", Op, [
                  O(c(o(n).favorites_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", Lp, [
                v(o(C), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[15] || (T[15] = u("span", { class: "d-row-k" }, "License", -1)),
                me((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  O(c(o(Co)(o(n).license)), 1)
                ], 8, zp)), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", Ap, [
                v(o(C), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[16] || (T[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                me((a(), r("span", Ep, [
                  O(c(o(n).type), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", Mp, [
                v(o(C), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[18] || (T[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                me((a(), r("span", Tp, [...T[17] || (T[17] = [
                  O("Private", -1)
                ])])), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", Pp, [
                v(o(C), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[19] || (T[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                me((a(), r("span", Rp, [
                  O(c(o(Fn)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o($)?.entry_count ? (a(), r("div", Dp, [
                v(o(C), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[20] || (T[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                me((a(), r("span", Vp, [
                  O(c(o($).entry_count), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : m("", !0),
              o($)?.size_bytes ? (a(), r("div", Bp, [
                v(o(C), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[21] || (T[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                me((a(), r("span", Fp, [
                  O(c(o(Xt)(o($).size_bytes)), 1)
                ])), [
                  [o(Ce)]
                ])
              ])) : m("", !0)
            ]),
            o(R) ? (a(), r("section", Up, [
              T[23] || (T[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", Hp, [
                v(o(C), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[22] || (T[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                me((a(), r("span", jp, [
                  O(c(o(R).id), 1)
                ])), [
                  [o(Ce)]
                ])
              ]),
              o(E)(o(R)) ? (a(), r("p", Np, c(o(E)(o(R)).replace(/^used/, "Used")), 1)) : m("", !0)
            ])) : m("", !0),
            (o(n)?.keywords || []).length ? (a(), r("section", Kp, [
              T[24] || (T[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", qp, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o($)?.dependencies || []).length ? (a(), r("section", Wp, [
              T[25] || (T[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Gp, [
                (a(!0), r(Y, null, ce(o($).dependencies, (_, Q) => (a(), r("div", {
                  key: Q,
                  class: "km-dep"
                }, [
                  u("span", Zp, c(_.org) + "/" + c(_.name), 1),
                  u("span", Yp, c(_.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o($)?.lua_modules || []).length ? (a(), r("section", Xp, [
              T[26] || (T[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Jp, c(o($).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", Qp, [
            u("div", ef, [
              u("button", {
                class: oe(["d-tab", { active: o(g) === "readme" }]),
                disabled: !o(k) && !o(I),
                onClick: T[1] || (T[1] = (_) => g.value = "readme")
              }, "Readme", 10, tf),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "overview" }]),
                onClick: T[2] || (T[2] = (_) => g.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: oe(["d-tab", { active: o(g) === "versions" }]),
                onClick: T[3] || (T[3] = (_) => g.value = "versions")
              }, [
                T[27] || (T[27] = O("Versions ", -1)),
                o(j).length ? (a(), r("span", nf, c(o(j).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", of, [
              o(I) ? (a(), r("div", sf, [
                v(o(C), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                T[28] || (T[28] = O(" Loading… ", -1))
              ])) : o(g) === "readme" ? (a(), r(Y, { key: 1 }, [
                o(k) ? (a(), r("article", lf, [
                  v(q, { source: o(k) }, null, 8, ["source"])
                ])) : (a(), r("div", af, [
                  v(o(C), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  T[29] || (T[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(g) === "overview" ? (a(), r("div", rf, [
                o(K).length ? (a(), r("section", uf, [
                  u("div", df, [
                    v(o(C), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    T[30] || (T[30] = O(" Environment ", -1)),
                    u("span", cf, c(o(K).length), 1)
                  ]),
                  T[31] || (T[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", pf, [
                    (a(!0), r(Y, null, ce(o(K), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", ff, [
                        v(o(C), {
                          icon: o(d)(_, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", mf, [
                        u("span", bf, c(o(V)(_)), 1),
                        o(p)(_) ? (a(), r("span", hf, c(o(p)(_)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(A).length || (o($)?.requirements || []).length ? (a(), r("section", vf, [
                  u("div", gf, [
                    v(o(C), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    T[32] || (T[32] = O(" Requires", -1))
                  ]),
                  T[33] || (T[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", yf, [
                    o(A).length ? (a(!0), r(Y, { key: 0 }, ce(o(A), (_) => (a(), r("div", {
                      key: _.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", kf, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", wf, [
                        u("span", Sf, c(o(V)(_)), 1),
                        o(p)(_) ? (a(), r("span", Cf, c(o(p)(_)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Y, { key: 1 }, ce(o($).requirements, (_, Q) => (a(), r("div", {
                      key: Q,
                      class: "d-field d-field-req"
                    }, [
                      u("span", If, [
                        v(o(C), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", _f, [
                        u("span", $f, c(_.name), 1),
                        _.description ? (a(), r("span", xf, c(_.description), 1)) : m("", !0),
                        _.default ? (a(), r("span", Of, "default: " + c(_.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", Lf, [
                    v(o(C), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    T[34] || (T[34] = O(" Provides", -1))
                  ]),
                  ue.value.installed ? o(w).length ? (a(), r("div", Pf, [
                    (a(!0), r(Y, null, ce(o(w), (_) => (a(), r("div", {
                      key: _.key
                    }, [
                      u("div", Rf, [
                        v(o(C), {
                          icon: _.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(_.label) + " ", 1),
                        u("span", Df, c(_.items.length), 1)
                      ]),
                      u("div", Vf, [
                        (a(!0), r(Y, null, ce(_.items, (Q) => (a(), r("div", {
                          key: Q.id,
                          class: "d-entry"
                        }, [
                          u("div", Bf, c(Q.meta && Q.meta.title || o(V)(Q)), 1),
                          u("div", Ff, c(Q.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", Tf, "No registry entries.")) : (a(), r("div", zf, [
                    (o($)?.entry_kinds || []).length ? (a(), r(Y, { key: 0 }, [
                      u("p", Af, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", Ef, c(o($).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", Mf, [...T[35] || (T[35] = [
                      O("See the ", -1),
                      u("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Y, { key: 3 }, [
                o(j).length ? (a(), r("div", Hf, [
                  (a(!0), r(Y, null, ce(o(j), (_) => (a(), r("div", {
                    key: _.version,
                    class: "d-ver-row"
                  }, [
                    u("span", jf, c(_.version), 1),
                    _.create_time ? (a(), r("span", Nf, c(o(Fn)(_.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    T[36] || (T[36] = u("span", { class: "km-grow" }, null, -1)),
                    _.download_count ? (a(), r("span", Kf, [
                      v(o(C), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(o(Dn)(_.download_count)), 1)
                    ])) : m("", !0),
                    _.size_bytes ? (a(), r("span", qf, c(o(Xt)(_.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Uf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Gf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Zf = { class: "km-first-boot-title" }, Yf = {
  key: 0,
  class: "km-first-boot-msg"
}, Xf = { class: "km-first-boot-list" }, Jf = { class: "km-first-boot-name kx-cut" }, Qf = { class: "km-first-boot-state" }, em = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, tm = {
  key: 1,
  class: "km-first-boot-msg"
}, nm = {
  key: 2,
  class: "km-first-boot-msg"
}, om = {
  key: 3,
  class: "km-first-boot-msg"
}, im = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, sm = { class: "km-first-boot-title" }, am = { class: "km-first-boot-list" }, lm = { class: "km-first-boot-name kx-cut" }, rm = { class: "km-first-boot-state" }, um = {
  key: 0,
  class: "km-first-boot-msg"
}, dm = {
  key: 1,
  class: "km-first-boot-msg"
}, Qo = 3e3, cm = /* @__PURE__ */ Ye({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = So(Nn), s = D(null);
    let i, l = !1, f = !1, b = Qo;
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
        g.configured && g.status !== "completed" && !k ? (f = !0, b = g.status === "failed" ? Math.min(3e4, b * 2) : Qo, i = setTimeout($, b)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout($, b), b = Math.min(3e4, b * 2);
      }
    }
    return Cn($), Un(() => {
      l = !0, i && clearTimeout(i);
    }), (g, k) => (a(), r(Y, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Gf, [
        u("p", Zf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", Yf, c(s.value.message), 1)) : m("", !0),
        u("ul", Xf, [
          (a(!0), r(Y, null, ce(s.value.modules, (I) => (a(), r("li", {
            key: I.component,
            class: "km-first-boot-item"
          }, [
            v(o(C), {
              icon: h[I.status],
              class: oe(["km-i", I.status === "installing" && "spin", `km-first-boot-${I.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", Jf, [
              O(c(I.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", Qf, c(y[I.status]), 1),
            I.status === "failed" ? (a(), ae(Eo, {
              key: 0,
              code: I.code,
              detail: I.message
            }, null, 8, ["code", "detail"])) : I.message ? me((a(), r("span", em, [
              O(c(I.message), 1)
            ])), [
              [o(Ce)]
            ]) : m("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", tm, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", nm, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", om, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
      ])) : m("", !0),
      S.value ? (a(), r("section", im, [
        u("p", sm, c(L[S.value]), 1),
        u("ul", am, [
          (a(!0), r(Y, null, ce(e.runRows, (I) => (a(), r("li", {
            key: I.component,
            class: "km-first-boot-item"
          }, [
            v(o(C), {
              icon: h[I.status],
              class: oe(["km-i", I.status === "installing" && S.value === "running" && "spin", `km-first-boot-${I.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", lm, [
              O(c(I.component), 1)
            ])), [
              [o(Ce)]
            ]),
            u("span", rm, c(I.needsSettings ? "Needs settings" : y[I.status]), 1),
            I.status === "failed" ? (a(), ae(Eo, {
              key: 0,
              code: I.code,
              detail: I.detail,
              missing: I.missing
            }, null, 8, ["code", "detail", "missing"])) : m("", !0)
          ]))), 128))
        ]),
        S.value === "running" ? (a(), r("p", um, "Install and Update wait until these modules finish.")) : S.value === "interrupted" ? (a(), r("p", dm, "Open setup and resume the install to finish the rest.")) : m("", !0)
      ])) : m("", !0)
    ], 64));
  }
}), pm = { class: "km-hub-auth-panel" }, fm = { class: "km-hub-auth-row" }, mm = {
  key: 0,
  class: "km-hub-auth-meta"
}, bm = {
  key: 1,
  class: "km-hub-auth-meta"
}, hm = {
  key: 2,
  class: "km-hub-auth-orgs"
}, vm = { class: "km-hub-auth-org-name" }, gm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, ym = { class: "km-hub-auth-hint" }, km = ["href"], wm = { class: "km-hub-auth-actions" }, Sm = /* @__PURE__ */ Ye({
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
      hubTokenExpired: y,
      hubExpiry: S,
      saveHubToken: L,
      clearHubToken: $
    } = t.page;
    return (g, k) => (a(), r("div", pm, [
      k[5] || (k[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: oe(["km-hub-auth-active", o(y) && "is-expired"])
      }, [
        u("div", fm, [
          v(o(C), {
            icon: o(y) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: oe(["km-i-sm", o(y) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            O(c(o(y) ? "Token expired" : "Token active"), 1),
            o(b) ? (a(), r(Y, { key: 0 }, [
              k[2] || (k[2] = O(" — ", -1)),
              u("strong", null, c(o(b)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", mm, c(o(s).registry), 1)) : m("", !0),
        o(S) ? (a(), r("div", bm, "Expires " + c(o(S)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", hm, [
          k[3] || (k[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Y, null, ce(o(f), (I) => (a(), r("div", {
            key: I.id || I.name,
            class: "km-hub-auth-org"
          }, [
            v(o(C), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", vm, c(I.display_name || I.name), 1),
            I.role ? (a(), r("span", gm, c(I.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", ym, [
        O(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(Y, { key: 0 }, [
          O("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, km)
      ]),
      me(u("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (I) => Ct(i) ? i.value = I : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: k[1] || (k[1] = ts(
          //@ts-ignore
          (...I) => o(L) && o(L)(...I),
          ["enter"]
        ))
      }, null, 544), [
        [ui, o(i)]
      ]),
      u("div", wm, [
        v(o(de), {
          size: "small",
          disabled: o(l),
          onClick: o(L)
        }, {
          default: ee(() => [
            v(o(C), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: oe(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            O(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), ae(o(de), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o($)
        }, {
          default: ee(() => [
            v(o(C), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            k[4] || (k[4] = O(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), Cm = { class: "km" }, Im = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, _m = {
  key: 2,
  class: "km-denied"
}, $m = { class: "km-denied-box" }, xm = {
  key: 3,
  class: "km-scroll"
}, Om = {
  key: 1,
  class: "km-list"
}, Lm = { class: "km-controls km-sec-bar-toolbar" }, zm = { class: "km-actions" }, Am = { class: "km-actions-note" }, Em = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Mm = { key: 0 }, Tm = {
  key: 1,
  class: "km-msg km-msg-err"
}, Pm = {
  key: 2,
  class: "km-msg km-msg-warn"
}, Rm = {
  key: 3,
  class: "km-msg km-msg-err"
}, Dm = {
  key: 4,
  class: "km-loading km-center"
}, Vm = { key: 0 }, Bm = { class: "hub-section-head" }, Fm = { class: "mod-grid" }, Um = { class: "mod-list" }, Hm = { key: 1 }, jm = { class: "hub-section-head" }, Nm = { class: "hub-section-title" }, Km = { class: "hub-section-sub" }, qm = { class: "mod-grid" }, Wm = { class: "mod-list" }, Gm = {
  key: 2,
  class: "km-libraries"
}, Zm = ["aria-expanded"], Ym = { class: "km-sub" }, Xm = { class: "km-sub kx-cut" }, Jm = {
  key: 0,
  class: "mod-grid"
}, Qm = { class: "mod-list" }, eb = {
  key: 0,
  class: "km-installed"
}, tb = ["aria-expanded"], nb = { class: "km-sub kx-cut" }, ob = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, ib = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, sb = {
  key: 1,
  class: "inst-toolbar"
}, ab = {
  key: 2,
  class: "inst-grid"
}, lb = { class: "inst-list" }, rb = ["onClick"], ub = { class: "inst-icon" }, db = { class: "inst-main" }, cb = { class: "inst-head" }, pb = { class: "inst-name kx-cut" }, fb = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, mb = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, bb = ["title"], hb = { class: "inst-text kx-cut" }, vb = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, gb = { class: "hub-tag kx-tag-sm inst-ver" }, yb = { class: "inst-migs" }, kb = { class: "inst-actions" }, wb = ["disabled", "aria-label", "onClick"], Sb = ["disabled", "aria-label", "onClick"], Cb = ["title", "aria-label"], Ib = ["aria-label", "onClick"], _b = ["title", "aria-label"], $b = { class: "km-modal-body" }, xb = { class: "km-uninstall-target" }, Ob = { class: "km-mono" }, Lb = { class: "km-dim" }, zb = {
  key: 0,
  class: "km-msg km-msg-err"
}, Ab = {
  key: 0,
  class: "km-code"
}, Eb = {
  key: 1,
  class: "km-mt"
}, Mb = {
  key: 1,
  class: "km-msg km-msg-info"
}, Tb = {
  key: 2,
  class: "km-running"
}, Pb = {
  key: 3,
  class: "km-uninstall-preview"
}, Rb = {
  key: 0,
  class: "km-msg"
}, Db = {
  key: 1,
  class: "km-preview-block"
}, Vb = { class: "km-mono" }, Bb = { class: "km-dim" }, Fb = {
  key: 2,
  class: "km-preview-block"
}, Ub = { class: "km-mono" }, Hb = { class: "km-dim" }, jb = {
  key: 3,
  class: "km-preview-block"
}, Nb = { class: "km-mono" }, Kb = { class: "km-dim" }, qb = {
  key: 4,
  class: "km-ledger"
}, Wb = { class: "km-ledger-step" }, Gb = { class: "km-grow" }, Zb = { class: "km-chip" }, Yb = {
  key: 0,
  class: "km-ledger-msg"
}, Xb = {
  key: 5,
  class: "km-running"
}, Jb = { class: "km-grow km-running-label" }, Qb = { class: "km-dim" }, eh = 168, th = /* @__PURE__ */ Ye({
  __name: "modules",
  setup(e) {
    const t = br(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: b,
      hubError: h,
      hubTokenExpired: y,
      hubTokenActionLabel: S,
      showTokenPanel: L,
      selected: $,
      openDetail: g,
      installed: k,
      installedFilter: I,
      installedKindFilter: j,
      installedTotal: K,
      updateScanLoading: A,
      updateAllRunning: R,
      updateAllError: E,
      availableUpdates: d,
      installedLoading: V,
      installedError: p,
      installedOpen: w,
      catalog: te,
      catalogLoading: ue,
      catalogError: le,
      browseFilter: T,
      sortBy: q,
      availableItems: _,
      libraryItems: Q,
      librariesOpen: M,
      featured: B,
      sortedItems: Z,
      visibleInstalled: X,
      catalogItemFor: ie,
      installedAccent: ne,
      installedIcon: he,
      installedIsRoot: ye,
      installedIsPrivate: Pe,
      installedRole: et,
      installedSummary: $t,
      installedCanUpdate: vt,
      installedUpdateDisabledReason: Le,
      installedCanUninstall: xt,
      installedUninstallDisabledReason: gt,
      installedMigrationSummary: tt,
      updateInfoForDep: He,
      updateStatusLabel: yt,
      updateStatusIcon: pt,
      updateStatusBusy: nt,
      scanInstalledUpdates: kt,
      updateInstalledDependency: qe,
      updateAllAvailable: Ot,
      refreshAll: ft,
      installTarget: ze,
      closeInstallDialog: Lt,
      onInstallChanged: x,
      openUpdateDialog: P,
      uninstallDialogOpen: U,
      uninstallDep: J,
      uninstallPolicy: se,
      uninstallRunning: re,
      uninstallPreviewLoading: fe,
      uninstallPreview: Ie,
      uninstallExecution: We,
      uninstallCode: Re,
      uninstallError: ot,
      uninstallRequiredBy: it,
      uninstallBlockedReason: De,
      uninstallActionBlockedReason: ke,
      uninstallPhase: st,
      uninstallElapsedSec: mt,
      installRun: we,
      installsLocked: Ae,
      openUninstallDialog: at,
      previewUninstall: en,
      executionStepLabel: Bt,
      runUninstall: Ft
    } = t, Ut = N(() => R.value || d.value.length > 0);
    function Ht(Be) {
      const F = He(Be);
      return !!(F && F.status !== "current");
    }
    const wt = D(null), Ge = D(null), tn = N(() => [
      { label: "Refresh", action: () => {
        ft();
      }, disabled: V.value || ue.value },
      ...Ut.value ? [{ label: "Scan updates again", action: () => {
        kt();
      }, disabled: A.value || R.value || V.value }] : [],
      { label: S.value, action: Ve }
    ]);
    function je() {
      const Be = wt.value?.getBoundingClientRect();
      Be && (Ge.value = { x: Be.right - eh, y: Be.bottom + 4 });
    }
    function Ve() {
      L.value = !0;
    }
    return (Be, F) => (a(), r("div", Cm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: oe(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", Im, [
        v(o(C), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        F[11] || (F[11] = O(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", _m, [
        u("div", $m, [
          v(o(C), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          F[12] || (F[12] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          F[13] || (F[13] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", xm, [
        o($) ? (a(), ae(Wf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", Om, [
          v(cm, {
            run: o(we).run.value,
            "run-rows": o(we).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", Lm, [
              v(No, {
                modelValue: o(T),
                "onUpdate:modelValue": F[0] || (F[0] = (z) => Ct(T) ? T.value = z : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(An), {
                modelValue: o(q),
                "onUpdate:modelValue": F[1] || (F[1] = (z) => Ct(q) ? q.value = z : null),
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
              u("div", zm, [
                u("span", Am, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(K)} installed`), 1),
                Ut.value ? (a(), ae(o(de), {
                  key: 0,
                  size: "small",
                  disabled: o(Ae) || o(R) || o(A),
                  onClick: o(Ot)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(R) ? "tabler:loader-2" : "tabler:download",
                      class: oe(["km-i", o(R) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    F[14] || (F[14] = O(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), ae(o(de), {
                  key: 1,
                  size: "small",
                  disabled: o(A) || o(V) || o(K) === 0,
                  onClick: o(kt)
                }, {
                  default: ee(() => [
                    v(o(C), {
                      icon: o(A) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: oe(["km-i", o(A) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    F[15] || (F[15] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: wt,
                  class: "km-more"
                }, [
                  v(o(de), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!Ge.value,
                    onClick: je
                  }, {
                    icon: ee(({ class: z }) => [
                      v(o(C), {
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
            o(E) ? (a(), r("div", Em, [
              O(c(o(E).message) + " ", 1),
              o(E).code ? (a(), r("code", Mm, "(" + c(o(E).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            o(h) ? (a(), r("div", Tm, c(o(h)), 1)) : m("", !0),
            !o(b) && o(y) ? (a(), r("div", Pm, [
              F[17] || (F[17] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(de), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: Ve
              }, {
                default: ee(() => [...F[16] || (F[16] = [
                  O("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(le) ? (a(), r("div", Rm, c(o(le)), 1)) : m("", !0),
            o(ue) || o(V) ? (a(), r("div", Dm, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              F[18] || (F[18] = O(" Loading modules… ", -1))
            ])) : o(_).length > 0 || o(Q).length > 0 ? (a(), r(Y, { key: 5 }, [
              o(B).length ? (a(), r("div", Vm, [
                u("div", Bm, [
                  v(o(C), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  F[19] || (F[19] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  F[20] || (F[20] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Fm, [
                  u("div", Um, [
                    (a(!0), r(Y, null, ce(o(B), (z) => (a(), ae(no, {
                      key: o(cn)(z),
                      class: "feat-card",
                      module: z,
                      onOpen: (_e) => o(g)(z)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(_).length ? (a(), r("div", Hm, [
                u("div", jm, [
                  v(o(C), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Nm, c(o(B).length ? "All modules" : "Available"), 1),
                  u("span", Km, c(o(_).length) + " available", 1)
                ]),
                u("div", qm, [
                  u("div", Wm, [
                    (a(!0), r(Y, null, ce(o(Z), (z) => (a(), ae(no, {
                      key: o(cn)(z),
                      class: "mod-card",
                      module: z,
                      onOpen: (_e) => o(g)(z)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(Q).length ? (a(), r("div", Gm, [
                u("button", {
                  type: "button",
                  class: "km-fold-head km-libraries-head",
                  "aria-expanded": o(M),
                  onClick: F[2] || (F[2] = (z) => M.value = !o(M))
                }, [
                  v(o(C), {
                    icon: o(M) ? "tabler:chevron-down" : "tabler:chevron-right",
                    class: "km-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  F[22] || (F[22] = u("span", { class: "km-h2" }, "Libraries", -1)),
                  u("span", Ym, c(o(Q).length), 1),
                  me((a(), r("span", Xm, [...F[21] || (F[21] = [
                    O("Building blocks other modules use.", -1)
                  ])])), [
                    [o(Ce)]
                  ])
                ], 8, Zm),
                o(M) ? (a(), r("div", Jm, [
                  u("div", Qm, [
                    (a(!0), r(Y, null, ce(o(Q), (z) => (a(), ae(no, {
                      key: o(cn)(z),
                      class: "mod-card",
                      module: z,
                      onOpen: (_e) => o(g)(z)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])) : m("", !0)
              ])) : m("", !0)
            ], 64)) : !o(le) && o(te).length === 0 ? (a(), ae(zn, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: Ve
            }, null, 8, ["title", "hint", "cta"])) : !o(le) && o(T) ? (a(), ae(zn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(le) ? m("", !0) : (a(), ae(zn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(k).length > 0 || o(p) ? (a(), r("section", eb, [
            u("button", {
              class: "km-fold-head km-collapse-head",
              "aria-expanded": o(w),
              onClick: F[3] || (F[3] = (z) => w.value = !o(w))
            }, [
              v(o(C), {
                icon: o(w) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              F[23] || (F[23] = u("span", { class: "km-h2" }, "Installed", -1)),
              me((a(), r("span", nb, [
                O(c(o(X).length), 1),
                o(X).length !== o(K) ? (a(), r(Y, { key: 0 }, [
                  O(" of " + c(o(K)), 1)
                ], 64)) : m("", !0),
                O(" module" + c(o(X).length === 1 ? "" : "s"), 1)
              ])), [
                [o(Ce)]
              ]),
              o(d).length ? (a(), r("span", ob, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, tb),
            o(w) ? (a(), r(Y, { key: 0 }, [
              o(p) ? (a(), r("div", ib, c(o(p)), 1)) : m("", !0),
              o(k).length > 0 ? (a(), r("div", sb, [
                v(No, {
                  modelValue: o(I),
                  "onUpdate:modelValue": F[4] || (F[4] = (z) => Ct(I) ? I.value = z : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(An), {
                  modelValue: o(j),
                  "onUpdate:modelValue": F[5] || (F[5] = (z) => Ct(j) ? j.value = z : null),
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
              o(X).length > 0 ? (a(), r("div", ab, [
                u("div", lb, [
                  (a(!0), r(Y, null, ce(o(X), (z) => (a(), r("button", {
                    key: z.id,
                    class: oe(["inst-row", Ht(z) && "has-update"]),
                    style: Vt({ "--accent": o(ne)(z) }),
                    onClick: (_e) => o(g)(z)
                  }, [
                    u("span", ub, [
                      v(o(C), {
                        icon: o(he)(z),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", db, [
                      u("span", cb, [
                        me((a(), r("span", pb, [
                          O(c(z.component), 1)
                        ])), [
                          [o(Ce)]
                        ]),
                        o(jn)(o(ie)(z.component)) ? (a(), r("span", fb, "app")) : m("", !0),
                        u("span", {
                          class: oe(["hub-tag kx-tag-sm", o(ye)(z) && "inst-common badge-installed"])
                        }, c(o(et)(z)), 3),
                        o(Pe)(z) ? (a(), r("span", mb, [
                          v(o(C), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          F[24] || (F[24] = O("private", -1))
                        ])) : m("", !0),
                        z.source ? (a(), r("span", {
                          key: 2,
                          class: oe(["hub-tag kx-tag-sm", z.source === "hub" && "inst-common"])
                        }, c(z.source), 3)) : m("", !0),
                        Ht(z) ? (a(), r("span", {
                          key: 3,
                          class: oe(["hub-tag kx-tag-sm inst-update", o(He)(z)?.status]),
                          title: o(He)(z)?.message || ""
                        }, [
                          v(o(C), {
                            icon: o(pt)(z),
                            class: oe(o(nt)(z) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          O(c(o(yt)(z)), 1)
                        ], 10, bb)) : m("", !0)
                      ]),
                      me((a(), r("span", hb, [
                        O(c(o($t)(z)), 1)
                      ])), [
                        [o(Ce)]
                      ]),
                      o(He)(z)?.message ? me((a(), r("span", vb, [
                        O(c(o(He)(z)?.message), 1)
                      ])), [
                        [o(Ce)]
                      ]) : m("", !0)
                    ]),
                    u("span", gb, c(o(dt)(z)), 1),
                    u("span", yb, c(o(tt)(z)), 1),
                    u("div", kb, [
                      o(He)(z)?.status === "available" || o(nt)(z) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Ae) || o(nt)(z) || o(R),
                        "aria-label": `Update ${z.component}`,
                        onClick: Rt((_e) => o(qe)(z), ["stop"])
                      }, [
                        v(o(C), {
                          icon: o(pt)(z),
                          class: oe(["km-i", o(nt)(z) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, wb)) : o(vt)(z) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(Ae) || o(R),
                        "aria-label": `Open update planner for ${z.component}`,
                        onClick: Rt((_e) => o(P)(z), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Sb)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Le)(z),
                        "aria-label": `Cannot update ${z.component}: ${o(Le)(z)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Cb)),
                      o(xt)(z) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${z.component}`,
                        onClick: Rt((_e) => o(at)(z), ["stop"])
                      }, [
                        v(o(C), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Ib)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(gt)(z),
                        "aria-label": `Cannot uninstall ${z.component}: ${o(gt)(z)}`
                      }, [
                        v(o(C), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, _b))
                    ]),
                    v(o(C), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, rb))), 128))
                ])
              ])) : o(k).length > 0 ? (a(), ae(zn, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      Ge.value ? (a(), ae(Nl, {
        key: 4,
        x: Ge.value.x,
        y: Ge.value.y,
        items: tn.value,
        onClose: F[6] || (F[6] = (z) => Ge.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      v(xi, {
        open: o(L),
        "onUpdate:open": F[7] || (F[7] = (z) => Ct(L) ? L.value = z : null),
        anchor: wt.value,
        align: "right",
        width: 300
      }, {
        default: ee(() => [
          v(Sm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(ze) ? (a(), ae(Kc, {
        key: 5,
        open: !0,
        mode: o(ze).mode,
        component: o(ze).component,
        version: o(ze).version,
        "current-id": o(ze).currentId,
        "catalog-item": o(ze).catalogItem,
        "installed-dep": o(ze).installedDep,
        onClose: o(Lt),
        onChanged: o(x)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      v(o(hi), {
        visible: o(U),
        "onUpdate:visible": F[10] || (F[10] = (z) => Ct(U) ? U.value = z : null),
        modal: "",
        closable: !o(re),
        "dismissable-mask": !o(re),
        "close-on-escape": !o(re),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...F[25] || (F[25] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          v(o(de), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(re),
            onClick: F[9] || (F[9] = (z) => U.value = !1)
          }, {
            default: ee(() => [...F[38] || (F[38] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(de), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(re) || o(fe),
            onClick: o(en)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(fe) ? "tabler:loader-2" : "tabler:eye",
                class: oe(["km-i", o(fe) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              F[39] || (F[39] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(de), {
            size: "small",
            severity: "danger",
            disabled: !!o(ke),
            title: o(ke) || void 0,
            onClick: o(Ft)
          }, {
            default: ee(() => [
              v(o(C), {
                icon: o(re) ? "tabler:loader-2" : "tabler:trash",
                class: oe(["km-i", o(re) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              F[40] || (F[40] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", $b, [
            u("p", xb, [
              F[26] || (F[26] = O(" Uninstall ", -1)),
              u("code", Ob, c(o(J)?.component), 1),
              u("span", Lb, "(" + c(o(J)?.id) + ")", 1)
            ]),
            u("div", null, [
              F[27] || (F[27] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(An), {
                modelValue: o(se),
                "onUpdate:modelValue": F[8] || (F[8] = (z) => Ct(se) ? se.value = z : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              F[28] || (F[28] = u("p", { class: "km-req-desc" }, [
                O("Default "),
                u("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(ot) ? (a(), r("div", zb, [
              o(Re) ? (a(), r("span", Ab, c(o(Re)), 1)) : m("", !0),
              O(c(o(ot)) + " ", 1),
              o(it).length ? (a(), r("div", Eb, "required by: " + c(o(it).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(De) ? (a(), r("div", Mb, [
              F[29] || (F[29] = u("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(o(De)), 1)
            ])) : m("", !0),
            o(fe) ? (a(), r("div", Tb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              F[30] || (F[30] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Ie) ? (a(), r("div", Pb, [
              o(Ie).warnings?.length ? (a(), r("div", Rb, [
                (a(!0), r(Y, null, ce(o(Ie).warnings, (z) => (a(), r("div", { key: z }, c(z), 1))), 128))
              ])) : m("", !0),
              o(Ie).removed?.length ? (a(), r("div", Db, [
                F[32] || (F[32] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Y, null, ce(o(Ie).removed, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", Vb, c(z.name || z.component), 1),
                  F[31] || (F[31] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Bb, c(z.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Ie).kept?.length ? (a(), r("div", Fb, [
                F[34] || (F[34] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Y, null, ce(o(Ie).kept, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Ub, c(z.name || z.component), 1),
                  F[33] || (F[33] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Hb, c(z.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Ie).kept_under_uncertainty?.length ? (a(), r("div", jb, [
                F[36] || (F[36] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Y, null, ce(o(Ie).kept_under_uncertainty, (z) => (a(), r("div", {
                  key: z.name || z.component,
                  class: "km-preview-row"
                }, [
                  v(o(C), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Nb, c(z.name || z.component), 1),
                  F[35] || (F[35] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Kb, c(z.reason || z.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(We).length ? (a(), r("div", qb, [
              F[37] || (F[37] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Y, null, ce(o(We), (z, _e) => (a(), r("div", {
                key: `${z.step}-${_e}`,
                class: oe(["km-ledger-row", z.status === "failed" || z.status === "rollback_failed" ? "km-ledger-bad" : z.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Wb, c(_e + 1), 1),
                u("span", Gb, c(o(Bt)(z)), 1),
                u("span", Zb, c(z.status), 1),
                z.message ? (a(), r("span", Yb, c(z.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(re) ? (a(), r("div", Xb, [
              v(o(C), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Jb, c(o(st)), 1),
              u("span", Qb, c(o(mt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), rh = {
  rootComponent: th,
  plugins: [Xi]
};
export {
  rh as mountConfig
};
//# sourceMappingURL=lazy-mount-2t7NXYC-.js.map
