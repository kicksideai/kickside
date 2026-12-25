import { s as Mt, B as It, a as ei, b as Xt, c as en, f as vt, R as wo, L as ti, d as Fe, v as Yt, e as Ti, U as Ri, I as xo, g as Di, r as ni, h as Vi, i as oi, j as ii, C as Bi, k as Fi, S as si, _ as Ui, x as Qt, m as Hi, z as ai, n as Rn, o as ln, T as rn, F as ji, M as Oo, p as Ni, q as Ki, Y as qi, t as Wi, u as Gi, D as Zi, O as Yi, $ as Xi, J as Ji, w as Zt, y as Qi, P as es } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as de, createTextVNode as L, toDisplayString as c, resolveComponent as Re, resolveDirective as So, withDirectives as he, createBlock as ie, resolveDynamicComponent as pn, withCtx as ee, createCommentVNode as m, normalizeClass as ne, computed as N, createVNode as v, Transition as li, Fragment as Z, renderList as pe, normalizeProps as ts, createSlots as ri, withModifiers as Ut, defineComponent as et, unref as o, ref as T, watch as We, nextTick as Ht, onMounted as In, onBeforeUnmount as Hn, normalizeStyle as jt, onUnmounted as jn, getCurrentInstance as ns, useId as os, vModelText as ui, vShow as un, vModelCheckbox as is, withKeys as ss, isRef as At } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as as, m as Dn, r as gt, a as Co, b as fn, c as Vn, K as Ye, e as De, d as so, f as ls, i as Lo, u as rs, g as zo, h as us, j as ds, k as Bn, l as cs, n as ps, o as fs, p as ms, q as bs, t as di, v as Io, w as hs, x as vs, y as mn, z as Nn, A as Ln, B as ve, C as gs, D as ys, E as ks, F as ws, G as Ss, H as Kn, I as bn, J as ci, L as Jt, _ as Ao } from "./InstallFailure.vue_vue_type_script_setup_true_lang-Bndac96o.js";
import { on as pi, api as qn, loadByTagName as fi, host as mi } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Mt
};
function Cs(e) {
  return xs(e) || $s(e) || _s(e) || Is();
}
function Is() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function _s(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function $s(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xs(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Os(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Cs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Wn.render = Os;
var Ls = `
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
`, zs = {
  root: function(t) {
    var n = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Xt(n.value) && String(n.value).length === 1,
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
}, As = It.extend({
  name: "badge",
  style: Ls,
  classes: zs
}), Es = {
  name: "BaseBadge",
  extends: en,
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
  style: As,
  provide: function() {
    return {
      $pcBadge: this,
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
function Eo(e, t, n) {
  return (t = Ms(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ms(e) {
  var t = Ps(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function Ps(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var bi = {
  name: "Badge",
  extends: Es,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return vt(Eo(Eo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Ts = ["data-p"];
function Rs(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [de(e.$slots, "default", {}, function() {
    return [L(c(e.value), 1)];
  })], 16, Ts);
}
bi.render = Rs;
var Ds = `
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
function vn(e) {
  "@babel/helpers - typeof";
  return vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vn(e);
}
function ht(e, t, n) {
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
var Fs = {
  root: function(t) {
    var n = t.instance, s = t.props;
    return ["p-button p-component", ht(ht(ht(ht(ht(ht(ht(ht(ht({
      "p-button-icon-only": n.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var n = t.props;
    return ["p-button-icon", ht({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Us = It.extend({
  name: "button",
  style: Ds,
  classes: Fs
}), Hs = {
  name: "BaseButton",
  extends: en,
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
  style: Us,
  provide: function() {
    return {
      $pcButton: this,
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
function qe(e, t, n) {
  return (t = js(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function js(e) {
  var t = Ns(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function Ns(e, t) {
  if (gn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (gn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ue = {
  name: "Button",
  extends: Hs,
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
      return vt(qe(qe(qe(qe(qe(qe(qe(qe(qe(qe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return vt(qe(qe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return vt(qe(qe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Wn,
    Badge: bi
  },
  directives: {
    ripple: wo
  }
}, Ks = ["data-p"], qs = ["data-p"];
function Ws(e, t, n, s, i, l) {
  var f = Re("SpinnerIcon"), b = Re("Badge"), h = So("ripple");
  return e.asChild ? de(e.$slots, "default", {
    key: 1,
    class: ne(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : he((a(), ie(pn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [de(e.$slots, "default", {}, function() {
        return [e.loading ? de(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), ie(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : de(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ks)) : m("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, qs)) : m("", !0), e.badge ? (a(), ie(b, {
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
ue.render = Ws;
var _o = {
  name: "TimesIcon",
  extends: Mt
};
function Gs(e) {
  return Js(e) || Xs(e) || Ys(e) || Zs();
}
function Zs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ys(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function Xs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Js(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Qs(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Gs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_o.render = Qs;
var hi = {
  name: "WindowMaximizeIcon",
  extends: Mt
};
function ea(e) {
  return ia(e) || oa(e) || na(e) || ta();
}
function ta() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function na(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function oa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ia(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function sa(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ea(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
hi.render = sa;
var vi = {
  name: "WindowMinimizeIcon",
  extends: Mt
};
function aa(e) {
  return da(e) || ua(e) || ra(e) || la();
}
function la() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ra(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? uo(e, t) : void 0;
  }
}
function ua(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function da(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ca(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), aa(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
vi.render = ca;
var pa = It.extend({
  name: "focustrap-directive"
}), fa = Ti.extend({
  style: pa
});
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
}
function Mo(e, t) {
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
    t % 2 ? Mo(Object(n), !0).forEach(function(s) {
      ma(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Mo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function ma(e, t, n) {
  return (t = ba(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ba(e) {
  var t = ha(e, "string");
  return yn(t) == "symbol" ? t : t + "";
}
function ha(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var va = fa.extend("focustrap", {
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
            var y = function(O) {
              var _ = xo(O) ? xo(O, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? O : Yt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Yt(O);
              return Xt(_) ? _ : O.nextSibling && y(O.nextSibling);
            };
            Fe(y(h.nextSibling));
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
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, h = s.autoFocus, y = h === void 0 ? !1 : h, C = Yt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !C && (C = Yt(t, this.getComputedSelector(b))), Fe(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Yt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Fe(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? ti(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Fe(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, h = b === void 0 ? "" : b, y = i.lastFocusableSelector, C = y === void 0 ? "" : y, O = function(S) {
        return Ri("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: S?.bind(s)
        });
      }, _ = O(this.onFirstHiddenElementFocus), g = O(this.onLastHiddenElementFocus);
      _.$_pfocustrap_lasthiddenfocusableelement = g, _.$_pfocustrap_focusableselector = h, _.setAttribute("data-pc-section", "firstfocusableelement"), g.$_pfocustrap_firsthiddenfocusableelement = _, g.$_pfocustrap_focusableselector = C, g.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(_), t.append(g);
    }
  }
});
function To() {
  Vi({
    variableName: ni("scrollbar.width").name
  });
}
function Ro() {
  Di({
    variableName: ni("scrollbar.width").name
  });
}
var ga = `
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
`, ya = {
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
}, ka = {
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
}, wa = It.extend({
  name: "dialog",
  style: ga,
  classes: ka,
  inlineStyles: ya
}), Sa = {
  name: "BaseDialog",
  extends: en,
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
  style: wa,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, gi = {
  name: "Dialog",
  extends: Sa,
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
      this.modal && !this.isUnstyled && Hi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Fe(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Fe(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? To() : Ro());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && To();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Ui(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
          var s = ii(t.container), i = Bi(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), h = b.left + l, y = b.top + f, C = Fi(), O = getComputedStyle(t.container), _ = parseFloat(O.marginLeft), g = parseFloat(O.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < C.width && (t.lastPageX = n.pageX, t.container.style.left = h - _ + "px"), y >= t.minY && y + i < C.height && (t.lastPageY = n.pageY, t.container.style.top = y - g + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - _ + "px", t.lastPageY = n.pageY, t.container.style.top = y - g + "px");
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
      return vt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: wo,
    focustrap: va
  },
  components: {
    Button: ue,
    Portal: oi,
    WindowMinimizeIcon: vi,
    WindowMaximizeIcon: hi,
    TimesIcon: _o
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
      Ca(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Do(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ca(e, t, n) {
  return (t = Ia(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ia(e) {
  var t = _a(e, "string");
  return kn(t) == "symbol" ? t : t + "";
}
function _a(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var $a = ["data-p"], xa = ["aria-labelledby", "aria-modal", "data-p"], Oa = ["id"], La = ["data-p"];
function za(e, t, n, s, i, l) {
  var f = Re("Button"), b = Re("Portal"), h = So("focustrap");
  return a(), ie(b, {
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
          return [e.visible ? he((a(), r("div", G({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? de(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(C) {
              return l.maximize(C);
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
          }, e.ptm("header")), [de(e.$slots, "header", {
            class: ne(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, Oa)) : m("", !0)];
          }), u("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? de(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return l.maximize(C);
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
                return [de(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), ie(pn(l.maximizeIconComponent), G({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? de(e.$slots, "closebutton", {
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
                return [de(e.$slots, "closeicon", {}, function() {
                  return [(a(), ie(pn(e.closeIcon ? "span" : "TimesIcon"), G({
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
          }, Vo(Vo({}, e.contentProps), e.ptm("content"))), [de(e.$slots, "default")], 16, La), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [de(e.$slots, "footer", {}, function() {
            return [L(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, xa)), [[h, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, $a)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
gi.render = za;
var yi = {
  name: "BlankIcon",
  extends: Mt
};
function Aa(e) {
  return Ta(e) || Pa(e) || Ma(e) || Ea();
}
function Ea() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ma(e, t) {
  if (e) {
    if (typeof e == "string") return co(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? co(e, t) : void 0;
  }
}
function Pa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ta(e) {
  if (Array.isArray(e)) return co(e);
}
function co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ra(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Aa(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
yi.render = Ra;
var ki = {
  name: "CheckIcon",
  extends: Mt
};
function Da(e) {
  return Ua(e) || Fa(e) || Ba(e) || Va();
}
function Va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ba(e, t) {
  if (e) {
    if (typeof e == "string") return po(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? po(e, t) : void 0;
  }
}
function Fa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ua(e) {
  if (Array.isArray(e)) return po(e);
}
function po(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ha(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Da(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ki.render = Ha;
var wi = {
  name: "ChevronDownIcon",
  extends: Mt
};
function ja(e) {
  return Wa(e) || qa(e) || Ka(e) || Na();
}
function Na() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ka(e, t) {
  if (e) {
    if (typeof e == "string") return fo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fo(e, t) : void 0;
  }
}
function qa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Wa(e) {
  if (Array.isArray(e)) return fo(e);
}
function fo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Ga(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ja(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
wi.render = Ga;
var Si = {
  name: "SearchIcon",
  extends: Mt
};
function Za(e) {
  return Qa(e) || Ja(e) || Xa(e) || Ya();
}
function Ya() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xa(e, t) {
  if (e) {
    if (typeof e == "string") return mo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? mo(e, t) : void 0;
  }
}
function Ja(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Qa(e) {
  if (Array.isArray(e)) return mo(e);
}
function mo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function el(e, t, n, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Za(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Si.render = el;
var tl = `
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
`, nl = {
  root: "p-iconfield"
}, ol = It.extend({
  name: "iconfield",
  style: tl,
  classes: nl
}), il = {
  name: "BaseIconField",
  extends: en,
  style: ol,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Ci = {
  name: "IconField",
  extends: il,
  inheritAttrs: !1
};
function sl(e, t, n, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [de(e.$slots, "default")], 16);
}
Ci.render = sl;
var al = {
  root: "p-inputicon"
}, ll = It.extend({
  name: "inputicon",
  classes: al
}), rl = {
  name: "BaseInputIcon",
  extends: en,
  style: ll,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Ii = {
  name: "InputIcon",
  extends: rl,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function ul(e, t, n, s, i, l) {
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [de(e.$slots, "default")], 16);
}
Ii.render = ul;
var _i = {
  name: "BaseInput",
  extends: as,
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
}, dl = `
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
`, cl = {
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
}, pl = It.extend({
  name: "inputtext",
  style: dl,
  classes: cl
}), fl = {
  name: "BaseInputText",
  extends: _i,
  style: pl,
  provide: function() {
    return {
      $pcInputText: this,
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
function ml(e, t, n) {
  return (t = bl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function bl(e) {
  var t = hl(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function hl(e, t) {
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
  name: "InputText",
  extends: fl,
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
      return vt(ml({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, vl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function gl(e, t, n, s, i, l) {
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
  }, l.attrs), null, 16, vl);
}
$i.render = gl;
var yl = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, kl = `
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
`, Bo = It.extend({
  name: "virtualscroller",
  css: kl,
  style: yl
}), wl = {
  name: "BaseVirtualScroller",
  extends: en,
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
function Sn(e) {
  "@babel/helpers - typeof";
  return Sn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Sn(e);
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
function dn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fo(Object(n), !0).forEach(function(s) {
      xi(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function xi(e, t, n) {
  return (t = Sl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Sl(e) {
  var t = Cl(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Cl(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Oi = {
  name: "VirtualScroller",
  extends: wl,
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
      Rn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = ln(this.element), this.defaultHeight = rn(this.element), this.defaultContentWidth = ln(this.content), this.defaultContentHeight = rn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, h = this.element, y = h.scrollTop, C = y === void 0 ? 0 : y, O = h.scrollLeft, _ = O === void 0 ? 0 : O, g = this.calculateNumItems(), k = g.numToleratedItems, S = this.getContentPosition(), B = this.itemSize, q = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, Y = arguments.length > 1 ? arguments[1] : void 0;
          return w <= Y ? 0 : w;
        }, A = function(w, Y, se) {
          return w * Y + se;
        }, D = function() {
          var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, Y = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: w,
            top: Y,
            behavior: s
          });
        }, P = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, V = !1;
        i ? (P = {
          rows: q(t[0], k[0]),
          cols: q(t[1], k[1])
        }, D(A(P.cols, B[1], S.left), A(P.rows, B[0], S.top)), V = this.lastScrollPos.top !== C || this.lastScrollPos.left !== _, d = P.rows !== b.rows || P.cols !== b.cols) : (P = q(t, k), l ? D(A(P, B, S.left), C) : D(_, A(P, B, S.top)), V = this.lastScrollPos !== (l ? _ : C), d = P !== b), this.isRangeChanged = d, V && (this.first = P);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(B) {
          return B > -1;
        }) : t > -1;
        if (b) {
          var h = this.getRenderedRange(), y = h.first, C = h.viewport, O = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: A,
              behavior: i
            });
          }, _ = n === "to-start", g = n === "to-end";
          if (_) {
            if (l)
              C.first.rows - y.rows > t[0] ? O(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - y.cols > t[1] && O((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - y > t) {
              var k = (C.first - 1) * this.itemSize;
              f ? O(k, 0) : O(0, k);
            }
          } else if (g) {
            if (l)
              C.last.rows - y.rows <= t[0] + 1 ? O(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - y.cols <= t[1] + 1 && O((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - y <= t + 1) {
              var S = (C.first + 1) * this.itemSize;
              f ? O(S, 0) : O(0, S);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(O, _) {
        return Math.floor(O / (_ || O));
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function(_, g) {
        return Math.ceil(_ / (g || _));
      }, h = function(_) {
        return Math.ceil(_ / 2);
      }, y = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : f, s), C = this.d_numToleratedItems || (t ? [h(y.rows), h(y.cols)] : h(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: C
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(C, O, _) {
        var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + O + (C < _ ? 2 : 3) * _, g);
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
          var l = [ln(t.element), rn(t.element)], f = l[0], b = l[1];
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(y, C) {
          return t.element.style[y] = C;
        };
        n || s ? (b("height", f), b("width", l)) : b("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, y, C) {
          var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = dn(dn({}, t.spacerStyle), xi({}, "".concat(h), (y || []).length * C + O + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(C, O) {
          return C * O;
        }, b = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = dn(dn({}, n.contentStyle), {
            transform: "translate3d(".concat(C, "px, ").concat(O, "px, 0)")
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
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(le, z) {
        return le ? le > z ? le - z : le : 0;
      }, h = function(le, z) {
        return Math.floor(le / (z || le));
      }, y = function(le, z, U, x, X, fe) {
        return le <= X ? X : fe ? U - x - X : z + X - 1;
      }, C = function(le, z, U, x, X, fe, ge, Ce) {
        if (le <= fe) return 0;
        var _e = Math.max(0, ge ? le < z ? U : le - fe : le > z ? U : le - 2 * fe), Me = n.getLast(_e, Ce);
        return _e > Me ? Me - X : _e;
      }, O = function(le, z, U, x, X, fe) {
        var ge = z + x + 2 * X;
        return le >= X && (ge += X + 1), n.getLast(ge, fe);
      }, _ = b(s.scrollTop, f.top), g = b(s.scrollLeft, f.left), k = i ? {
        rows: 0,
        cols: 0
      } : 0, S = this.last, B = !1, q = this.lastScrollPos;
      if (i) {
        var A = this.lastScrollPos.top <= _, D = this.lastScrollPos.left <= g;
        if (!this.appendOnly || this.appendOnly && (A || D)) {
          var P = {
            rows: h(_, this.itemSize[0]),
            cols: h(g, this.itemSize[1])
          }, d = {
            rows: y(P.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: y(P.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          k = {
            rows: C(P.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: C(P.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, S = {
            rows: O(P.rows, k.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: O(P.cols, k.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, B = k.rows !== this.first.rows || S.rows !== this.last.rows || k.cols !== this.first.cols || S.cols !== this.last.cols || this.isRangeChanged, q = {
            top: _,
            left: g
          };
        }
      } else {
        var V = l ? g : _, p = this.lastScrollPos <= V;
        if (!this.appendOnly || this.appendOnly && p) {
          var w = h(V, this.itemSize), Y = y(w, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          k = C(w, Y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), S = O(w, k, this.last, this.numItemsInViewport, this.d_numToleratedItems), B = k !== this.first || S !== this.last || this.isRangeChanged, q = V;
        }
      }
      return {
        first: k,
        last: S,
        isRangeChanged: B,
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
          var h, y, C = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, O = this.lazyLoadState.first !== C.first || this.lazyLoadState.last !== C.last;
          O && this.$emit("lazy-load", C), this.lazyLoadState = C;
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
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [ln(t.element), rn(t.element)], f = l[0], b = l[1], h = f !== t.defaultWidth, y = b !== t.defaultHeight, C = n ? h || y : i ? h : s ? y : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = ln(t.content), t.defaultContentHeight = rn(t.content), t.init());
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
      return dn({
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
    SpinnerIcon: Wn
  }
}, Il = ["tabindex"];
function _l(e, t, n, s, i, l) {
  var f = Re("SpinnerIcon");
  return e.disabled ? (a(), r(Z, {
    key: 1
  }, [de(e.$slots, "default"), de(e.$slots, "content", {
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
  }, e.ptmi("root")), [de(e.$slots, "content", {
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
    }, e.ptm("content")), [(a(!0), r(Z, null, pe(l.loadedItems, function(b, h) {
      return de(e.$slots, "item", {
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
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(Z, {
    key: 0
  }, pe(i.loaderArr, function(b, h) {
    return de(e.$slots, "loader", {
      key: h,
      options: l.getLoaderOptions(h, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), de(e.$slots, "loadingicon", {}, function() {
    return [v(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, Il));
}
Oi.render = _l;
var $l = `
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
`, xl = {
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
}, Ol = It.extend({
  name: "select",
  style: $l,
  classes: xl
}), Ll = {
  name: "BaseSelect",
  extends: _i,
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
  style: Ol,
  provide: function() {
    return {
      $pcSelect: this,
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
function zl(e) {
  return Pl(e) || Ml(e) || El(e) || Al();
}
function Al() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function El(e, t) {
  if (e) {
    if (typeof e == "string") return bo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bo(e, t) : void 0;
  }
}
function Ml(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Pl(e) {
  if (Array.isArray(e)) return bo(e);
}
function bo(e, t) {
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
function Ho(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Uo(Object(n), !0).forEach(function(s) {
      Ft(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Uo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Ft(e, t, n) {
  return (t = Tl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Tl(e) {
  var t = Rl(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Rl(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Mn = {
  name: "Select",
  extends: Ll,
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
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Zt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Zt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? Zt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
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
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(s) {
        return n.isOptionGroup(s);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Fe(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, s = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && Fe(n.$refs.focusInput);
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
      if (Xi())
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
          !s && Ji(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && Fe(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var s = this.searchOptions(t, n);
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && Xt(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Yt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Fe(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? ti(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Fe(n);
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
      Yi.emit("overlay-click", {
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
      n || (this.overlayVisible && this.hasFocusableElements() ? (Fe(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      Qt.set("overlay", t, this.$primevue.config.zIndex.overlay), si(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && Fe(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && Fe(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Qt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Gi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = ii(this.$el) + "px", Zi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Wi(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !qi() && t.hide();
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
          Fe(t.$refs.focusInput);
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
      return Ki(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Xt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Ni(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Oo(this.visibleOptions, function(n) {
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
      var n = this, s = t > 0 ? Oo(this.visibleOptions.slice(0, t), function(i) {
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
      return Xt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = ji.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), h = b.filter(function(y) {
              return s.includes(y);
            });
            h.length > 0 && l.push(Ho(Ho({}, f), {}, Ft({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", zl(h))));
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
      return vt(Ft({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return vt(Ft(Ft({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return vt(Ft({}, this.size, this.size));
    },
    overlayDataP: function() {
      return vt(Ft({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: wo
  },
  components: {
    InputText: $i,
    VirtualScroller: Oi,
    Portal: oi,
    InputIcon: Ii,
    IconField: Ci,
    TimesIcon: _o,
    ChevronDownIcon: wi,
    SpinnerIcon: Wn,
    SearchIcon: Si,
    CheckIcon: ki,
    BlankIcon: yi
  }
}, Dl = ["id", "data-p"], Vl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Bl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Fl = ["data-p"], Ul = ["id"], Hl = ["id"], jl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Nl(e, t, n, s, i, l) {
  var f = Re("SpinnerIcon"), b = Re("InputText"), h = Re("SearchIcon"), y = Re("InputIcon"), C = Re("IconField"), O = Re("CheckIcon"), _ = Re("BlankIcon"), g = Re("VirtualScroller"), k = Re("Portal"), S = So("ripple");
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
  }, e.ptm("label")), null, 16, Vl)) : (a(), r("span", G({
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
  }, e.ptm("label")), [de(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var B;
    return [L(c(l.label === "p-emptylabel" ? " " : (B = l.label) !== null && B !== void 0 ? B : "empty"), 1)];
  })], 16, Bl)), l.isClearIconVisible ? de(e.$slots, "clearicon", {
    key: 2,
    class: ne(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), ie(pn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? de(e.$slots, "loadingicon", {
    key: 0,
    class: ne(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), ie(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : de(e.$slots, "dropdownicon", {
    key: 1,
    class: ne(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), ie(pn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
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
          }), null, 16), de(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [v(C, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [de(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), ie(h, ts(G({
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
            content: ee(function(B) {
              var q = B.styleClass, A = B.contentRef, D = B.items, P = B.getItemOptions, d = B.contentStyle, V = B.itemSize;
              return [u("ul", G({
                ref: function(w) {
                  return l.listRef(w, A);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(Z, null, pe(D, function(p, w) {
                return a(), r(Z, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(w, P))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(w, P),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [de(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(w, P)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Hl)) : he((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(w, P),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(w, P)
                  }),
                  style: {
                    height: V ? V + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(w, P)),
                  onMousedown: function(se) {
                    return l.onOptionSelect(se, p);
                  },
                  onMousemove: function(se) {
                    return l.onOptionMouseMove(se, l.getOptionIndex(w, P));
                  },
                  onClick: t[8] || (t[8] = Ut(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(w, P),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, P, w, "option")), [e.checkmark ? (a(), r(Z, {
                  key: 0
                }, [l.isSelected(p) ? (a(), ie(O, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), ie(_, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), de(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(w, P)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, jl)), [[S]])], 64);
              }), 128)), i.filterValue && (!D || D && D.length === 0) ? (a(), r("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "emptyfilter", {}, function() {
                return [L(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "empty", {}, function() {
                return [L(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Ul)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(B) {
              var q = B.options;
              return [de(e.$slots, "loader", {
                options: q
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), de(e.$slots, "footer", {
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
          }), null, 16)], 16, Fl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Dl);
}
Mn.render = Nl;
const Kl = ["role"], ql = { class: "kx-empty-title" }, Wl = {
  key: 0,
  class: "kx-empty-sub"
}, zn = /* @__PURE__ */ et({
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
        v(o(I), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      u("div", ql, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Wl, [
        de(t.$slots, "hint", {}, () => [
          L(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), ie(o(ue), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, ri({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: ee(({ class: s }) => [
            v(o(I), {
              icon: e.ctaIcon,
              class: ne(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Kl));
  }
}), Gl = ["disabled", "onClick"], Zl = /* @__PURE__ */ et({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = T(null), l = T(null), f = T({ left: "0px", top: "0px", visibility: "hidden" });
    let b = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), k = l.value?.getBoundingClientRect();
      if (!g || !k) return;
      const S = Math.max(0, Math.min(n.x - g.left, g.width - k.width)), B = Math.max(0, Math.min(n.y - g.top, g.height - k.height));
      f.value = { left: `${S}px`, top: `${B}px`, visibility: "visible" };
    }
    function y() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function C(g) {
      const k = y();
      if (!k.length) return;
      const S = k.indexOf(document.activeElement), B = g === "first" ? 0 : g === "last" ? k.length - 1 : (S + g + k.length) % k.length;
      k[B]?.focus();
    }
    function O(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), C(1)) : g.key === "ArrowUp" ? (g.preventDefault(), C(-1)) : g.key === "Home" ? (g.preventDefault(), C("first")) : g.key === "End" ? (g.preventDefault(), C("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), C(g.shiftKey ? -1 : 1));
    }
    function _(g) {
      g.action(), s("close");
    }
    return We(() => [n.x, n.y], () => {
      Ht(h);
    }), In(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Ht(() => {
        h(), C("first");
      }), window.addEventListener("resize", h);
    }), Hn(() => {
      window.removeEventListener("resize", h), b?.focus?.();
    }), (g, k) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: k[2] || (k[2] = (S) => s("close")),
      onContextmenu: k[3] || (k[3] = Ut((S) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: jt(f.value),
        onClick: k[0] || (k[0] = Ut(() => {
        }, ["stop"])),
        onContextmenu: k[1] || (k[1] = Ut(() => {
        }, ["prevent", "stop"])),
        onKeydown: O
      }, [
        (a(!0), r(Z, null, pe(e.items, (S, B) => (a(), r("button", {
          key: B,
          type: "button",
          role: "menuitem",
          class: ne(["kx-ctx-item", { danger: S.danger }]),
          disabled: S.disabled,
          onClick: (q) => _(S)
        }, c(S.label), 11, Gl))), 128))
      ], 36)
    ], 544));
  }
}), Yl = { class: "kx-search" }, Xl = ["aria-label", "value", "placeholder"], jo = /* @__PURE__ */ et({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Yl, [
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
      }, null, 40, Xl),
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
      ])) : m("", !0)
    ]));
  }
}), cn = "data-kx-cut-title";
function Jl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function to(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Jl(e))
    e.hasAttribute(cn) || e.setAttribute(cn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(cn)) {
    const s = e.getAttribute(cn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(cn);
  }
}
const ze = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => to(e, n.text)), n.observer.observe(e)), to(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), to(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Ql = 2e3;
function No(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(b, s - t - f)), y = Math.max(0, i - e.anchor.bottom - n - t), C = Math.max(0, e.anchor.top - n - t), O = y < e.requestedMaxHeight && C > y ? "above" : "below", _ = O === "above" ? C : y, g = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), _)), k = Math.min(Math.max(0, e.panelHeight ?? g), g), S = O === "above" ? e.anchor.top - n - k : e.anchor.bottom + n, B = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - B.left),
    width: Math.round(f),
    maxHeight: g,
    side: O,
    top: Math.round(S - B.top)
  };
}
const Li = /* @__PURE__ */ et({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Ql }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = T(null), l = T({ position: "fixed", visibility: "hidden" });
    function f() {
      const S = n.anchor, B = i.value;
      if (!S || !B) return;
      const q = S.getBoundingClientRect(), A = n.width === "anchor" ? Math.max(n.minWidth, q.width) : Math.max(n.minWidth, n.width), D = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: A,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, P = No(D);
      Object.assign(B.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${P.width}px`,
        maxHeight: `${P.maxHeight}px`,
        visibility: "hidden"
      });
      const d = B.getBoundingClientRect(), V = No({
        ...D,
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
    function C() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(y), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function O() {
      b?.disconnect(), b = null, h = !1;
    }
    We(() => n.open, async (S) => {
      O(), S && (l.value = { position: "fixed", visibility: "hidden" }, await Ht(), f(), C());
    }, { immediate: !0 });
    function _(S) {
      if (!n.open) return;
      const B = S.composedPath();
      i.value && B.includes(i.value) || n.anchor && B.includes(n.anchor) || s("update:open", !1);
    }
    function g(S) {
      !n.open || S.key !== "Escape" || (S.preventDefault(), S.stopImmediatePropagation(), s("update:open", !1));
    }
    function k() {
      n.open && f();
    }
    return document.addEventListener("click", _), document.addEventListener("keydown", g, !0), window.addEventListener("resize", k), window.addEventListener("scroll", k, !0), Hn(() => {
      O(), document.removeEventListener("click", _), document.removeEventListener("keydown", g, !0), window.removeEventListener("resize", k), window.removeEventListener("scroll", k, !0);
    }), (S, B) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: jt(l.value)
    }, [
      de(S.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function er(e, t) {
  if (e && typeof e == "object") {
    const n = e, s = n.response?.data?.error;
    if (typeof s == "string") return s;
    if (s && typeof s == "object" && typeof s.message == "string")
      return s.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return t;
}
const ho = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function tr(e) {
  const t = e.meta?.type || "";
  return t && ho[t] ? t : e.kind;
}
function nr(e) {
  return String(e.id).split(":").pop() || e.id;
}
function or(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function ir(e, t) {
  return String(e.meta?.icon || t);
}
function yt(e, t) {
  const n = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, n, t);
}
function vo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function sr(e) {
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
function ar({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const h = T(null), y = T(null), C = T(""), O = T([]), _ = T(!1), g = T("readme"), k = T([]), S = N(() => O.value.filter((U) => U.kind === "env.variable")), B = N(() => O.value.filter((U) => U.kind === "ns.requirement")), q = N(() => {
    const U = {};
    for (const x of O.value) {
      if (x.kind === "env.variable" || x.kind === "ns.requirement") continue;
      const X = tr(x);
      (U[X] ||= []).push(x);
    }
    return Object.entries(U).map(([x, X]) => ({
      key: x,
      label: ho[x]?.label || x,
      icon: ho[x]?.icon || "tabler:point",
      items: X
    })).sort((x, X) => X.items.length - x.items.length);
  }), A = N(() => k.value.find((U) => U.version === h.value?.version) || k.value[0]), D = N(() => h.value ? s(h.value.component) : void 0), P = N(() => !!(D.value && i(D.value))), d = N(() => D.value && !i(D.value) ? l(D.value) : ""), V = N(() => !!(D.value && f(D.value))), p = N(() => Dn(y.value) || !!(D.value && b(D.value)));
  async function w(U) {
    try {
      const x = t.value.find((ge) => ge.component === U);
      return x?.entries ? x.entries : ((await e.listDependencies({ component: U, includeMigrations: !1 })).dependencies || []).find((ge) => ge.component === U)?.entries || [];
    } catch (x) {
      return yt("modules:entries", x), [];
    }
  }
  async function Y(U, x) {
    if (x && x.full_name) return x;
    const X = n.value.find((fe) => Vn(fe, U));
    if (X) return X;
    try {
      const fe = U.split("/").pop() || U, Ce = ((await e.browseModules({ query: fe, pageSize: 50 })).items || []).find((_e) => Vn(_e, U));
      if (Ce) return Ce;
    } catch {
    }
    return { full_name: U, component: U, latest_version: "", type: "library" };
  }
  async function se(U) {
    const x = "component" in U && typeof U.component == "string" && !("full_name" in U) ? U.component : Co(U), X = s(x), fe = "full_name" in U ? U : void 0;
    h.value = {
      component: x,
      label: fe ? fn(fe) : x,
      description: fe?.description || "",
      version: X ? gt(X) : String(fe?.latest_version || ""),
      installed: !!X,
      installedId: X?.id
    }, y.value = fe || null, C.value = "", O.value = [], k.value = [], g.value = "readme", _.value = !0;
    try {
      const [ge, Ce, _e, Me] = await Promise.all([
        Y(x, fe),
        e.getReadme(x).then((ke) => ke.content || "").catch(() => ""),
        X ? w(x) : Promise.resolve([]),
        e.listVersions(x).then((ke) => ke.items || []).catch(() => [])
      ]);
      y.value = ge, C.value = Ce, O.value = _e, k.value = Me, h.value && (h.value = {
        ...h.value,
        label: fn(ge),
        description: ge.description || h.value.description,
        version: X ? gt(X) : String(ge.latest_version || h.value.version)
      }), Ce || (g.value = "overview");
    } finally {
      _.value = !1;
    }
  }
  function le() {
    h.value = null;
  }
  async function z() {
    if (!h.value) return;
    const U = h.value.component, x = s(U);
    h.value = {
      ...h.value,
      installed: !!x,
      installedId: x?.id,
      version: x ? gt(x) : h.value.version
    }, O.value = x ? await w(U) : [];
  }
  return {
    selected: h,
    selectedModule: y,
    detailReadme: C,
    detailEntries: O,
    detailLoading: _,
    detailTab: g,
    detailVersions: k,
    envVars: S,
    requirements: B,
    detailGroups: q,
    versionMeta: A,
    selectedInstalledDep: D,
    selectedCanUpdate: P,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: V,
    selectedIsPrivate: p,
    loadEntriesFor: w,
    findModule: Y,
    openDetail: se,
    closeDetail: le,
    refreshSelectedDetail: z
  };
}
const lr = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function rr(e, t) {
  const n = T(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  We(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), jn(l);
  const f = N(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), b = N(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function qo(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function ur({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: h, notifyModulesChanged: y }) {
  const C = T(!1), O = T(null), _ = T("block"), g = T(!1), k = T(!1), S = T(null), B = T(null), q = T([]), A = T(null), D = T(null), P = T([]), { phase: d, elapsedSec: V } = rr(g, lr), p = N(() => {
    const U = n.value;
    return !t.value?.installed || !U || s(U) ? "" : i(U);
  }), w = N(() => O.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : B.value ? qo(B.value) : D.value && !S.value ? D.value : S.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), Y = N(() => O.value ? g.value ? "Uninstall is running." : k.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : B.value ? qo(B.value) : "" : "No module selected.");
  async function se(U) {
    l(U) && (O.value = U, _.value = "block", A.value = null, D.value = null, P.value = [], S.value = null, B.value = null, q.value = [], C.value = !0, le());
  }
  async function le() {
    const U = O.value;
    if (U) {
      k.value = !0, A.value = null, D.value = null, P.value = [], S.value = null, B.value = null, q.value = [];
      try {
        const x = await e.uninstall({ id: U.id, component: U.component, dry_run: !0, migration_policy: _.value });
        S.value = x.preview || x.payload?.preview || null, B.value = x.applicable === !1 ? x.blocked ?? null : null, !S.value && !B.value && (D.value = "Uninstall preview returned no preview data.");
      } catch (x) {
        if (x instanceof Ye && x.code === "NOT_FOUND") {
          C.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        yt("modules:uninstall-preview", x), x instanceof Ye && (A.value = x.code), D.value = De(x, "uninstall preview failed");
      } finally {
        k.value = !1;
      }
    }
  }
  async function z() {
    const U = O.value;
    if (!(!U || Y.value)) {
      g.value = !0, A.value = null, D.value = null, q.value = [];
      try {
        const x = await e.uninstall({ id: U.id, component: U.component, migration_policy: _.value });
        q.value = so(x), h("ok", `Module uninstalled: ${U.id}`), y(), await f(), await b();
      } catch (x) {
        if (yt("modules:uninstall", x), x instanceof Ye && (A.value = x.code, P.value = ls(x.details), q.value = so(x.details), x.code === "NOT_FOUND")) {
          C.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        D.value = De(x, "uninstall failed");
      } finally {
        g.value = !1;
      }
    }
  }
  return We(_, () => {
    C.value && O.value && !g.value && le();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: O,
    uninstallPolicy: _,
    uninstallRunning: g,
    uninstallPreviewLoading: k,
    uninstallPreview: S,
    uninstallExecution: q,
    uninstallCode: A,
    uninstallError: D,
    uninstallRequiredBy: P,
    uninstallPhase: d,
    uninstallElapsedSec: V,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: w,
    uninstallActionBlockedReason: Y,
    openUninstallDialog: se,
    previewUninstall: le,
    runUninstall: z
  };
}
function Et(e) {
  const t = Array.from(/* @__PURE__ */ new Set([
    ...e.missing_requirements || [],
    ...(e.requirements || []).filter((s) => s.missing).map((s) => s.full_id || s.parameter_name || s.name || "unknown requirement")
  ])), n = (e.requirements || []).filter((s) => s.invalid).map((s) => `${s.id || s.parameter_name}: ${s.invalid_reason || "invalid value"}`);
  return t.length || n.length ? [
    t.length ? `Missing required settings: ${t.join(", ")}` : "",
    n.length ? `Invalid settings: ${n.join(", ")}` : ""
  ].filter(Boolean).join(". ") : e.applicable === !0 ? null : "Install plan cannot be applied";
}
function dr(e) {
  for (const t of e.plans || []) {
    const n = Et(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Fn(e, t, n = !1) {
  const s = "plans" in t ? dr(t) : Et(t);
  if (s) throw new Ye("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Ye("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new Ye("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Un(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const go = "kickside/kickside", at = "keeper/keeper", $o = "0.5.116", cr = `>=${$o}`, zi = { includeEntries: !1, includeMigrations: !1 };
function Ai(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Pn(e) {
  const t = Ai(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Ei(e) {
  return e.modules?.find((t) => t.name === at && t.installed !== !1);
}
async function yo(e) {
  const t = await e.listDependencies(zi), n = Ei(t);
  if (Pn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === at && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${$o} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Wo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function pr(e, t) {
  const n = Un(e), s = Un(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Wo(f[0].value) !== Wo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const Mi = `Update Keeper to ${$o} or newer first, then retry the KickSide update.`;
async function fr(e, t, n) {
  const s = t.root, i = Pn(n) ? `>=${Ai(n)}` : cr, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: at, version: i, parameters: Un(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && Et(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const h = l.install_payload?.dependencies, y = h?.[0], C = f?.graph?.find((_) => _.module === at)?.version, O = new Map(t.state.modules?.map((_) => [_.name, _.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || y?.component !== at || y.id !== s.id || y.version !== i || !pr(s.parameters, y.parameters) || !Pn(C) || f?.graph?.some((_) => _.module !== at && O.get(_.module) !== _.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Mi}`);
  await Fn(e, l);
  for (let _ = 0; _ < 12; _++) {
    try {
      const g = await e.listDependencies(zi), k = Ei(g), S = await e.securityProjectionStatus();
      if (k?.version && Pn(k.version) && S.current) return k.version;
    } catch {
    }
    _ < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
const mr = 6, An = "Another module update is already running on this workspace. Wait a moment and refresh before retrying.", br = {
  "hub.install.started": "Applying changeset…",
  "hub.install.finished": "Finalizing changeset…",
  "hub.migrations.started": "Running migrations…",
  "hub.migrations.finished": "Migrations applied"
};
function hr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function no(e) {
  const t = De(e, "");
  return /operation already in progress/i.test(t);
}
function vr({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: h }) {
  const y = T({}), C = T(!1), O = T(null), _ = T(""), g = T(0), k = T(!1), S = T(null);
  let B = !1, q = null, A = null;
  function D(R) {
    P(), _.value = R, g.value = 0;
    const K = Date.now();
    q = setInterval(() => {
      g.value = Math.floor((Date.now() - K) / 1e3);
    }, 250);
    try {
      const J = pi("keeper.hub", (ae) => {
        const te = br[hr(ae)];
        te && (_.value = te);
      });
      A = typeof J == "function" ? J : null;
    } catch {
      A = null;
    }
  }
  function P() {
    if (q && (clearInterval(q), q = null), A) {
      try {
        A();
      } catch {
      }
      A = null;
    }
    _.value = "", g.value = 0;
  }
  ns() && jn(P);
  const d = N(() => C.value && O.value ? `Scanning ${O.value.done} / ${O.value.total}…` : _.value), V = N(() => t.value.filter((R) => {
    const K = z(R);
    return s(R) && i(R) && K && ["available", "failed", "blocked", "skipped"].includes(K.status) && se(K.latestVersion, gt(R));
  }));
  function p(R) {
    return (String(R || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function w(R, K) {
    const J = p(R), ae = p(K), te = Math.max(J.length, ae.length);
    for (let ce = 0; ce < te; ce++) {
      const we = J[ce] || 0, re = ae[ce] || 0;
      if (we !== re) return we > re ? 1 : -1;
    }
    return String(R || "").localeCompare(String(K || ""));
  }
  function Y(R = []) {
    const K = R.find((J) => J.is_latest) || R[0];
    return String(K?.version || "");
  }
  function se(R, K) {
    return !!(R && K && R !== K && w(R, K) > 0);
  }
  function le(R) {
    const K = String(R || "").trim().replace(/^[>=<~^]+v?/, "");
    return K ? `>=${K}` : ">=v0.0.0";
  }
  function z(R) {
    return R?.component && y.value[R.component] || null;
  }
  function U(R, K) {
    const J = y.value[R];
    y.value = {
      ...y.value,
      [R]: {
        component: R,
        currentVersion: K.currentVersion ?? J?.currentVersion ?? "",
        latestVersion: K.latestVersion ?? J?.latestVersion ?? "",
        status: K.status ?? J?.status ?? "current",
        message: K.message
      }
    };
  }
  function x(R) {
    const K = z(R);
    return K ? K.status === "available" ? `${K.currentVersion || "?"} → ${K.latestVersion || "?"}` : K.status === "queued" ? "queued" : K.status === "skipped" ? "skipped" : K.status === "planning" ? "planning" : K.status === "updating" ? "updating" : K.status === "updated" ? "updated" : K.status === "blocked" ? "blocked" : K.status === "failed" ? "failed" : "" : "";
  }
  function X(R) {
    const K = z(R)?.status;
    return K === "planning" || K === "updating" ? "tabler:loader-2" : K === "updated" ? "tabler:check" : K === "queued" ? "tabler:clock" : K === "skipped" ? "tabler:player-skip-forward" : K === "blocked" ? "tabler:lock" : K === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function fe(R) {
    const K = z(R)?.status;
    return K === "planning" || K === "updating";
  }
  async function ge() {
    if (!e || C.value) return;
    const R = t.value.filter((re) => s(re) && i(re));
    C.value = !0, n.value = null, S.value = null, O.value = { done: 0, total: R.length }, D(R.length ? `Scanning 0 / ${R.length}…` : "Scanning updates…");
    const K = {};
    let J = 0, ae = 0, te = 0, ce = 0;
    async function we() {
      for (; ce < R.length; ) {
        const re = R[ce++], Pe = gt(re);
        try {
          const Je = await e.listVersions(re.component), Te = Y(Je.items), rt = se(Te, Pe) ? "available" : "current";
          rt === "available" && J++, K[re.component] = { component: re.component, currentVersion: Pe, latestVersion: Te, status: rt };
        } catch (Je) {
          ae++, K[re.component] = {
            component: re.component,
            currentVersion: Pe,
            latestVersion: "",
            status: "failed",
            message: De(Je, "version scan failed")
          };
        }
        te++, y.value = { ...K }, O.value = { done: te, total: R.length }, _.value = `Scanning ${te} / ${R.length}…`;
      }
    }
    try {
      const re = Math.min(mr, R.length);
      await Promise.all(Array.from({ length: re }, () => we())), l("ok", `Found ${J} update${J === 1 ? "" : "s"}${ae ? `, ${ae} failed` : ""}`);
    } finally {
      P(), O.value = null, C.value = !1;
    }
  }
  async function Ce(R, K) {
    const J = R.component;
    U(J, { status: "planning", message: void 0 });
    try {
      const ae = await e.planInstall({ id: R.dependencyId, component: J, version: K, migration_policy: "up" }), te = Et(ae);
      return te ? (U(J, { status: "blocked", message: te }), null) : ae;
    } catch (ae) {
      if (no(ae))
        return U(J, { status: "available", message: void 0 }), S.value = { kind: "warn", code: "CONFLICT", message: An }, null;
      const te = De(ae, "update plan failed");
      return U(J, { status: "failed", message: te }), null;
    }
  }
  async function _e(R) {
    const K = y.value[at]?.latestVersion;
    U(at, { currentVersion: R.active, status: "planning" });
    try {
      const J = await fr(e, R, K);
      U(at, { status: "updated", currentVersion: J, latestVersion: J });
    } catch (J) {
      throw U(at, { status: "failed", message: De(J, "Keeper update failed") }), J;
    }
  }
  async function Me(R) {
    if (!e || !R.component || k.value || B) return !1;
    B = !0;
    let K = !1;
    try {
      let J = z(R);
      if (!J) {
        const we = gt(R), re = await e.listVersions(R.component), Pe = Y(re.items);
        J = {
          component: R.component,
          currentVersion: we,
          latestVersion: Pe,
          status: se(Pe, we) ? "available" : "current"
        }, U(R.component, J);
      }
      if (!J.latestVersion || !se(J.latestVersion, gt(R))) return !0;
      const ae = le(J.latestVersion), te = R.component === go ? await yo(e) : null;
      let ce = await Ce(R, ae);
      if (!ce) return !1;
      if (te && (await _e(te), K = !0, ce = await Ce(R, ae), !ce)) {
        const we = z(R)?.message || "KickSide update paused";
        return U(R.component, { message: `Keeper was updated. ${we}` }), !1;
      }
      return U(R.component, { status: "updating" }), await Fn(e, ce), U(R.component, {
        status: "updated",
        currentVersion: J.latestVersion,
        latestVersion: J.latestVersion
      }), K || f(), !0;
    } catch (J) {
      if (no(J))
        return U(R.component, { status: "available", message: void 0 }), S.value = { kind: "warn", code: "CONFLICT", message: An }, !1;
      const ae = De(J, "update failed");
      return U(R.component, { status: "failed", message: K ? `Keeper was updated. ${ae}` : ae }), !1;
    } finally {
      try {
        K && (f(), await ke());
      } finally {
        B = !1;
      }
    }
  }
  async function ke() {
    try {
      await b(), await h();
    } catch (R) {
      l("error", `Module status could not be refreshed: ${De(R, "refresh failed")}`);
    }
  }
  async function Xe(R, K) {
    for (const te of R) U(te.component, { status: "planning" });
    const J = await e.planBatchInstall({
      dependencies: R.map((te) => ({
        id: te.dependencyId,
        component: te.component,
        version: le(z(te).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ae = /* @__PURE__ */ new Map();
    for (const te of J.plans) {
      const ce = Et(te);
      ce && ae.set(te.dependency?.component || "Unknown module", ce);
    }
    if (!J.applicable || ae.size) {
      for (const ce of R) U(ce.component, {
        status: ae.has(ce.component) ? "blocked" : "skipped",
        message: ae.get(ce.component) || "Batch not applied because its plan is blocked"
      });
      const te = ae.size ? [...ae].map(([ce, we]) => `${ce}: ${we}`).join(". ") : K ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: K ? `Keeper was updated. ${te}` : te,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", S.value.message), null;
    }
    if (!J.install_payload?.dependencies?.length)
      throw new Ye("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return J;
  }
  async function lt() {
    if (k.value || B || V.value.length === 0) return;
    k.value = !0, S.value = null;
    let R = [...V.value], K = !1, J = !1, ae = "plan";
    D(`Planning batch (${R.length} module${R.length === 1 ? "" : "s"})…`);
    try {
      const te = R.some((re) => re.component === go) ? await yo(e) : null;
      let ce = await Xe(R, !1);
      if (!ce || te && (ae = "install", _.value = "Updating Keeper prerequisite…", await _e(te), K = !0, R = R.filter((re) => re.component !== at), ae = "plan", _.value = `Planning batch (${R.length} module${R.length === 1 ? "" : "s"})…`, ce = await Xe(R, !0), !ce))
        return;
      const we = R.length + (K ? 1 : 0);
      for (const re of R) U(re.component, { status: "updating" });
      ae = "install", _.value = "Applying changeset…", await Fn(e, ce), J = !0;
      for (const re of R) U(re.component, { status: "updated" });
      l("ok", `Updated ${we} module${we === 1 ? "" : "s"}`);
    } catch (te) {
      if (no(te)) {
        for (const re of R) U(re.component, { status: "available", message: void 0 });
        S.value = { kind: "warn", code: "CONFLICT", message: An }, l("error", An);
        return;
      }
      const ce = De(te, "update failed"), we = K ? `Keeper was updated. ${ce}` : ce;
      for (const re of R) U(re.component, { status: "failed", message: we });
      S.value = {
        kind: "err",
        message: `Could not ${ae} updates. ${we}`,
        code: te instanceof Ye ? te.code : void 0
      }, l("error", we);
    } finally {
      try {
        _.value = "Refreshing module status…", (K || J) && f(), await ke();
      } finally {
        P(), k.value = !1;
      }
    }
  }
  return {
    updateScan: y,
    updateScanLoading: C,
    scanProgress: O,
    updateStage: _,
    updateElapsedSec: g,
    updateProgressLabel: d,
    updateAllRunning: k,
    updateAllError: S,
    availableUpdates: V,
    updateInfoForDep: z,
    updateStatusLabel: x,
    updateStatusIcon: X,
    updateStatusBusy: fe,
    scanInstalledUpdates: ge,
    updateInstalledDependency: Me,
    updateAllAvailable: lt
  };
}
function gr({ hub: e, loadCatalog: t }) {
  const n = T(!1), s = T(!1), i = T(!1), l = T(!1), f = T(null), b = T(""), h = T(!1), y = T(!1), C = T(null), O = N(() => f.value?.orgs || []), _ = N(() => f.value?.username || f.value?.user_id || ""), g = N(() => !!f.value?.authenticated), k = N(() => !!(f.value?.authenticated && f.value?.expired)), S = N(() => g.value ? "Hub token" : "Set Hub token"), B = N(() => {
    const V = f.value?.expires_at;
    if (!V) return "";
    const p = new Date(V);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function q(V) {
    f.value = V?.authenticated ? V : null;
    const p = Lo(V);
    i.value = p, l.value = p;
  }
  async function A() {
    try {
      const { data: V } = await qn.get("/api/v1/user/me");
      n.value = !!(V?.success && V?.security?.is_admin);
    } catch (V) {
      yt("modules:auth", V), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function D() {
    try {
      const V = await e.authStatus();
      q(V);
    } catch (V) {
      yt("modules:hub-auth", V);
    }
  }
  async function P() {
    const V = b.value.trim();
    if (!V) {
      C.value = "Paste a Hub token first.";
      return;
    }
    C.value = null, y.value = !0;
    try {
      const p = await e.authenticate(V);
      q(p), Lo(p) ? (b.value = "", h.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (p) {
      C.value = De(p, "failed to save Hub token");
    } finally {
      y.value = !1;
    }
  }
  async function d() {
    C.value = null;
    try {
      await e.logout();
    } catch (V) {
      C.value = De(V, "failed to clear Hub token");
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
    hubConnecting: y,
    hubError: C,
    hubOrgs: O,
    hubIdentity: _,
    hubTokenStored: g,
    hubTokenExpired: k,
    hubTokenActionLabel: S,
    hubExpiry: B,
    applyHubAuthStatus: q,
    loadAuth: A,
    loadHubAuth: D,
    saveHubToken: P,
    clearHubToken: d
  };
}
const yr = ["kickside", "kickside-plugin"], Go = "kickside", kr = "https://portal.wippy.ai/account/tokens", wr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", Sr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Cr() {
  const e = Io(qn), t = T(!0), n = T(null), s = gr({ hub: e, loadCatalog: Se }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: C,
    hubConnecting: O,
    hubError: _,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: S,
    hubTokenExpired: B,
    hubTokenActionLabel: q,
    hubExpiry: A,
    loadAuth: D,
    loadHubAuth: P,
    saveHubToken: d,
    clearHubToken: V
  } = s, p = T([]), w = rs(e, N(() => new Set(p.value.map((H) => H.component.toLowerCase()))), er), Y = w.running;
  We(Y, (H, ye) => {
    ye && !H && xe();
  });
  const se = T(""), le = T("all"), z = T(!1), U = T(null), x = T(!0), X = T([]), fe = T(!1), ge = T(null), Ce = T(""), _e = T("downloads"), Me = ar({
    hub: e,
    installed: p,
    catalog: X,
    installedDepFor: an,
    installedCanUpdate: bt,
    installedUpdateDisabledReason: je,
    installedCanUninstall: zt,
    installedIsPrivate: on
  }), {
    selected: ke,
    selectedModule: Xe,
    detailReadme: lt,
    detailEntries: R,
    detailLoading: K,
    detailTab: J,
    detailVersions: ae,
    envVars: te,
    requirements: ce,
    detailGroups: we,
    versionMeta: re,
    selectedInstalledDep: Pe,
    selectedCanUpdate: Je,
    selectedUpdateDisabledReason: Te,
    selectedCanUninstall: rt,
    selectedIsPrivate: _t,
    openDetail: Ve,
    closeDetail: $t,
    refreshSelectedDetail: kt
  } = Me, wt = ur({
    hub: e,
    selected: ke,
    selectedInstalledDep: Pe,
    installedIsRoot: Ct,
    installedUninstallDisabledReason: xn,
    installedCanUninstall: zt,
    refreshAll: xe,
    refreshSelectedDetail: kt,
    showToast: On,
    notifyModulesChanged: vo
  }), {
    uninstallDialogOpen: Pt,
    uninstallDep: $,
    uninstallPolicy: M,
    uninstallRunning: F,
    uninstallPreviewLoading: Q,
    uninstallPreview: oe,
    uninstallExecution: me,
    uninstallCode: be,
    uninstallError: Ae,
    uninstallRequiredBy: Ue,
    uninstallPhase: Oe,
    uninstallElapsedSec: ut,
    selectedUninstallBlockedReason: dt,
    uninstallBlockedReason: He,
    uninstallActionBlockedReason: Ie,
    openUninstallDialog: tt,
    previewUninstall: ct,
    runUninstall: Le
  } = wt, Ge = vr({
    hub: e,
    installed: p,
    installedError: U,
    installedCanUpdate: bt,
    installedIsRoot: Ct,
    showToast: On,
    notifyModulesChanged: vo,
    refreshAll: xe,
    refreshSelectedDetail: kt
  }), {
    updateScanLoading: nt,
    scanProgress: Tt,
    updateStage: Nt,
    updateElapsedSec: Kt,
    updateProgressLabel: tn,
    updateAllRunning: nn,
    updateAllError: Rt,
    availableUpdates: xt,
    updateInfoForDep: Dt,
    updateStatusLabel: Ee,
    updateStatusIcon: Qe,
    updateStatusBusy: St,
    scanInstalledUpdates: ot,
    updateInstalledDependency: Ze,
    updateAllAvailable: j
  } = Ge, E = N(() => {
    const H = /* @__PURE__ */ new Set();
    for (const ye of p.value)
      if (ye.installed !== !1)
        for (const Gt of zo(ye)) H.add(Gt);
    return H;
  }), Be = N(() => us(X.value, Ce.value)), Ot = N(() => Be.value.filter((H) => !Xn(H) && !ds(H))), Vt = N(() => Ce.value.trim() || Ot.value.length < 7 ? [] : [...Ot.value].sort((H, ye) => (ye.total_downloads || 0) - (H.total_downloads || 0)).slice(0, 6)), Bt = N(() => new Set(Vt.value.map(Bn))), it = N(() => cs(Ot.value.filter((H) => !Bt.value.has(Bn(H))), _e.value)), qt = N(() => p.value.filter((H) => H.installed !== !1).length), Lt = N(() => {
    const H = se.value.trim().toLowerCase(), ye = le.value, Gt = p.value.filter((Ke) => Ke.installed === !1 || ye === "root" && !Ct(Ke) || ye === "transitive" && Ct(Ke) || ye === "local" && Ke.source !== "local" ? !1 : H ? [
      Ke.component,
      Ke.id,
      Ke.name,
      Ke.namespace,
      Ke.version,
      Ke.source,
      $n(Ke),
      sn(Ke),
      Ko(Ke),
      gt(Ke)
    ].filter(Boolean).join(" ").toLowerCase().includes(H) : !0);
    return ps(Gt, ft);
  }), Gn = N(() => l.value && !i.value), pt = T(null), Zn = N(() => pt.value !== null);
  function ft(H) {
    return X.value.find((ye) => Vn(ye, H));
  }
  function _n(H) {
    return Nn({ full_name: H.component });
  }
  function mt(H) {
    const ye = ft(H.component);
    return ye ? mn(ye) : "tabler:package";
  }
  function on(H) {
    return Dn(ft(H.component)) || Dn(H);
  }
  function Ct(H) {
    return fs(H || {});
  }
  function $n(H) {
    return ms(H);
  }
  function sn(H) {
    return bs(H);
  }
  function Yn(H) {
    return ft(H.component)?.description || vs(H);
  }
  function xn(H) {
    if (Ct(H)) return "";
    const ye = sn(H);
    return ye ? `Installed as a dependency; ${ye}` : "Installed as a dependency of another module";
  }
  function bt(H) {
    return !!(H?.component && H.source !== "local");
  }
  function je(H) {
    return H.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function zt(H) {
    return !!(H && Ct(H));
  }
  function Xn(H) {
    return zo(H).some((ye) => E.value.has(ye));
  }
  function an(H) {
    return p.value.find((ye) => Vn(ye, H));
  }
  function On(H, ye) {
    const Gt = mi?.toast;
    typeof Gt == "function" ? Gt({ severity: H === "ok" ? "success" : "error", summary: ye }) : (n.value = { kind: H, message: ye }, setTimeout(() => {
      n.value?.message === ye && (n.value = null);
    }, 5e3));
  }
  function Jn() {
    ke.value && st({
      full_name: ke.value.component,
      latest_version: ke.value.version,
      description: ke.value.description
    });
  }
  function Qn() {
    const H = ke.value && an(ke.value.component);
    H && bt(H) && Ne(H);
  }
  function eo() {
    const H = ke.value && an(ke.value.component);
    H && zt(H) && tt(H);
  }
  async function W() {
    z.value = !0, U.value = null;
    try {
      p.value = sr(await e.listDependencies());
    } catch (H) {
      p.value = [], yt("modules:listDependencies", H), U.value = De(H, "dependency graph unavailable");
    }
    z.value = !1;
  }
  async function Se() {
    fe.value = !0, ge.value = null;
    try {
      X.value = (await e.fetchAllByKeyword(yr, 100, !0)).filter(hs);
    } catch (H) {
      H instanceof Ye && (H.code === "UNAUTHORIZED" || H.code === "FORBIDDEN") ? b.value = !1 : H instanceof Ye && H.status === 503 ? ge.value = wr : (yt("modules:catalog", H), ge.value = De(H, `failed to load ${Go} catalog`));
    } finally {
      fe.value = !1;
    }
  }
  async function $e() {
    fe.value = !0, await P(), await Se();
  }
  async function xe() {
    await Promise.all([W(), Se()]);
  }
  function st(H) {
    const ye = Co(H);
    pt.value = {
      mode: "install",
      component: ye,
      version: H.latest_version ? String(H.latest_version) : "",
      currentId: null,
      catalogItem: ft(ye) || H,
      installedDep: null
    };
  }
  function Ne(H) {
    bt(H) && (pt.value = {
      mode: "update",
      component: H.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: H.dependencyId || null,
      catalogItem: ft(H.component) || null,
      installedDep: H
    });
  }
  function Wt() {
    pt.value = null;
  }
  async function Pi() {
    await xe(), await kt(), Wt();
  }
  return In(() => {
    fi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Qi(async () => {
    let H;
    try {
      if (await D(), !i.value) return;
      H = $e(), await Promise.all([W(), w.refresh()]);
    } finally {
      t.value = !1;
    }
    await H;
  }), {
    LABEL: Go,
    HUB_PORTAL: kr,
    UNINSTALL_MIGRATION_OPTIONS: Sr,
    initialLoading: t,
    accessDenied: Gn,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: y,
    showTokenPanel: C,
    hubConnecting: O,
    hubError: _,
    hubOrgs: g,
    hubIdentity: k,
    hubTokenStored: S,
    hubTokenExpired: B,
    hubTokenActionLabel: q,
    hubExpiry: A,
    selected: ke,
    selectedModule: Xe,
    detailReadme: lt,
    detailEntries: R,
    detailLoading: K,
    detailTab: J,
    detailVersions: ae,
    envVars: te,
    requirements: ce,
    detailGroups: we,
    versionMeta: re,
    selectedInstalledDep: Pe,
    selectedCanUpdate: Je,
    selectedUpdateDisabledReason: Te,
    selectedCanUninstall: rt,
    selectedIsPrivate: _t,
    selectedUninstallBlockedReason: dt,
    entryName: nr,
    entryDesc: or,
    entryIcon: ir,
    installed: p,
    installedFilter: se,
    installedKindFilter: le,
    installedTotal: qt,
    updateScanLoading: nt,
    scanProgress: Tt,
    updateStage: Nt,
    updateElapsedSec: Kt,
    updateProgressLabel: tn,
    updateAllRunning: nn,
    updateAllError: Rt,
    availableUpdates: xt,
    installedLoading: z,
    installedError: U,
    installedOpen: x,
    catalog: X,
    catalogLoading: fe,
    catalogError: ge,
    browseFilter: Ce,
    sortBy: _e,
    availableItems: Ot,
    featured: Vt,
    sortedItems: it,
    visibleInstalled: Lt,
    catalogItemFor: ft,
    installedAccent: _n,
    installedIcon: mt,
    installedIsPrivate: on,
    installedIsRoot: Ct,
    installedRole: $n,
    installedSummary: Yn,
    installedUsedBy: sn,
    installedCanUpdate: bt,
    installedUpdateDisabledReason: je,
    installedCanUninstall: zt,
    installedMigrationSummary: Ko,
    updateInfoForDep: Dt,
    updateStatusLabel: Ee,
    updateStatusIcon: Qe,
    updateStatusBusy: St,
    scanInstalledUpdates: ot,
    updateInstalledDependency: Ze,
    updateAllAvailable: j,
    installDialogOpen: Zn,
    installTarget: pt,
    closeInstallDialog: Wt,
    onInstallChanged: Pi,
    uninstallDialogOpen: Pt,
    uninstallDep: $,
    uninstallPolicy: M,
    uninstallRunning: F,
    uninstallPreviewLoading: Q,
    uninstallPreview: oe,
    uninstallExecution: me,
    uninstallCode: be,
    uninstallError: Ae,
    uninstallRequiredBy: Ue,
    uninstallBlockedReason: He,
    uninstallActionBlockedReason: Ie,
    uninstallPhase: Oe,
    uninstallElapsedSec: ut,
    previewUninstall: ct,
    executionStepLabel: di,
    openDetail: Ve,
    closeDetail: $t,
    detailInstall: Jn,
    detailUpdate: Qn,
    detailUninstall: eo,
    refreshAll: xe,
    saveHubToken: d,
    clearHubToken: V,
    openUpdateDialog: Ne,
    openUninstallDialog: tt,
    installedUninstallDisabledReason: xn,
    runUninstall: Le,
    installRun: w,
    installsLocked: Y
  };
}
const Ir = ["aria-label", "aria-busy"], _r = /* @__PURE__ */ et({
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
    const n = e, s = t, i = T(null);
    async function l() {
      await Ht();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return We(() => n.visible, l), In(l), Hn(() => {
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
        de(b.$slots, "header"),
        v(o(ue), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (y) => s("close"))
        }, {
          icon: ee(({ class: y }) => [
            v(o(I), {
              icon: "tabler:x",
              "aria-hidden": "true",
              class: ne(y)
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: ne(e.contentClass)
      }, [
        de(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: ne(e.footerClass)
      }, [
        de(b.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, Ir));
  }
}), $r = ["aria-expanded", "aria-controls", "aria-label", "disabled"], xr = { class: "p-select-label" }, Or = {
  key: 0,
  class: "kx-ps-val"
}, Lr = { class: "kx-ps-val-label" }, zr = {
  key: 1,
  class: "kx-ps-ph"
}, Ar = { class: "p-select-dropdown" }, Er = { class: "p-select-overlay kx-ps-panel" }, Mr = {
  key: 0,
  class: "p-select-header"
}, Pr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], Tr = ["id", "aria-label"], Rr = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, Dr = ["id", "aria-selected", "onClick", "onMousemove"], Vr = { class: "kx-ps-opt-body" }, Br = { class: "kx-ps-opt-title" }, Fr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, Ur = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, Hr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, jr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Nr = ["disabled"], Kr = 8, Zo = /* @__PURE__ */ et({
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
    const n = e, s = t, i = T(null), l = T(null), f = T(!1), b = T(""), h = T(0), y = os(), C = N(() => n.remote || n.items.length > Kr), O = N(() => n.items.some((A) => A.group)), _ = N(() => {
      const A = b.value.trim().toLowerCase(), D = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && A && ![d.title, d.subtitle, d.id, d.group].some((w) => w?.toLowerCase().includes(A))) continue;
        const V = d.group || "Other", p = D.get(V);
        p ? p.push(d) : D.set(V, [d]);
      }
      let P = 0;
      return [...D.entries()].sort((d, V) => d[0].localeCompare(V[0])).map(([d, V]) => ({ group: d, items: V.map((p) => ({ item: p, index: P++ })) }));
    }), g = N(() => _.value.flatMap((A) => A.items)), k = N(() => n.items.find((A) => A.id === n.modelValue)), S = N(() => g.value[h.value] ? `${y}-${h.value}` : void 0);
    We(b, () => {
      h.value = 0;
    }), We([f, b], ([A, D]) => {
      A && n.remote && s("search", D);
    }), We(() => n.disabled, (A) => {
      A && (f.value = !1);
    }), We(f, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      b.value = "", h.value = Math.max(0, g.value.findIndex(({ item: D }) => D.id === n.modelValue)), await Ht(), l.value?.focus();
    });
    function B(A) {
      n.disabled || n.loading || (s("update:modelValue", A.id), f.value = !1);
    }
    async function q(A) {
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
        d && B(d.item);
        return;
      }
      const D = g.value.length - 1;
      h.value = A.key === "Home" ? 0 : A.key === "End" ? D : Math.max(0, Math.min(D, h.value + (A.key === "ArrowDown" ? 1 : -1))), await Ht(), i.value?.getRootNode()?.querySelector(`[id="${S.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (A, D) => (a(), r(Z, null, [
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
        onClick: D[0] || (D[0] = (P) => f.value = !f.value),
        onKeydown: q
      }, [
        u("span", xr, [
          k.value ? (a(), r("span", Or, [
            k.value.icon ? (a(), ie(o(I), {
              key: 0,
              icon: k.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", Lr, c(k.value.title), 1)
          ])) : (a(), r("span", zr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", Ar, [
          v(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, $r),
      v(Li, {
        open: f.value,
        "onUpdate:open": D[3] || (D[3] = (P) => f.value = P),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", Er, [
            C.value ? (a(), r("div", Mr, [
              he(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": D[1] || (D[1] = (P) => b.value = P),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(y),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": S.value,
                onKeydown: q
              }, null, 40, Pr), [
                [ui, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(Z, null, pe(_.value, (P) => (a(), r(Z, {
                key: P.group
              }, [
                O.value ? (a(), r("li", Rr, c(P.group), 1)) : m("", !0),
                (a(!0), r(Z, null, pe(P.items, ({ item: d, index: V }) => (a(), r("li", {
                  id: `${o(y)}-${V}`,
                  key: d.id,
                  class: ne(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": V === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => B(d),
                  onMousemove: (p) => h.value = V
                }, [
                  d.icon ? (a(), ie(o(I), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", Vr, [
                    u("span", Br, c(d.title), 1),
                    d.subtitle ? (a(), r("span", Fr, c(d.subtitle), 1)) : m("", !0)
                  ])
                ], 42, Dr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", Ur, "Loading…")) : !g.value.length && !e.error ? (a(), r("li", Hr, "No matches")) : m("", !0)
            ], 8, Tr),
            e.error ? (a(), r("div", jr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: D[2] || (D[2] = (P) => s("more"))
            }, "Load more", 8, Nr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function qr(e) {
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
function ko(e, t) {
  const n = qr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, h = 60 * b, y = 24 * h, C = 30 * y, O = 365 * y, _ = s - n;
  if (f && _ < 0) {
    const S = -_;
    return S < b ? "in <1m" : S < h ? `in ${Math.floor(S / b)}m` : S < y ? `in ${Math.floor(S / h)}h` : `in ${Math.floor(S / y)}d`;
  }
  const g = Math.max(0, _);
  if (g < b) return "just now";
  const k = i ? " ago" : "";
  return g < h ? `${Math.floor(g / b)}m${k}` : g < y ? `${Math.floor(g / h)}h${k}` : l === "year" ? g < C ? `${Math.floor(g / y)}d${k}` : g < O ? `${Math.floor(g / C)}mo${k}` : `${Math.floor(g / O)}y${k}` : `${Math.floor(g / y)}d${k}`;
}
function Tn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Wr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Yo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const oo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Gr(e) {
  return e.severity === "warning";
}
function Zr(e) {
  return e.severity === "info";
}
const Yr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Xo(e) {
  return Yr.includes(e) ? e : "clean";
}
function Xr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Jr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const y = String(h.module || ""), C = h.version ? String(h.version) : void 0, O = h.outcome_code === "TIMEOUT";
    O && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const _ = (O ? [] : h.findings || []).map((g, k) => ({
      id: `${y}#${k}`,
      module: y,
      version: C,
      severity: Xr(g.severity),
      title: String(g.title || "Issue"),
      detail: g.detail ? String(g.detail) : void 0,
      location: g.location ? String(g.location) : void 0
    }));
    for (const g of _) s.push(g);
    n.push({
      module: y,
      version: C,
      status: Yo(Xo(h.status), _),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: _
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? Yo(Xo(t.overall_status), s) : Wr(s);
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
const Qr = "existing_short";
function eu({ props: e, plan: t, plannedRequest: n, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = T([]), h = T({}), y = T({}), C = N(() => {
    const $ = /* @__PURE__ */ new Map();
    for (const M of b.value) {
      const F = String(M.module || "");
      $.has(F) || $.set(F, []), $.get(F).push(M);
    }
    return Array.from($.entries()).map(([M, F]) => ({ module: M, items: F, direct: !F.every((Q) => Ln(Q, e.component)) })).sort((M, F) => M.direct === F.direct ? M.module.localeCompare(F.module) : M.direct ? -1 : 1);
  }), O = N(() => b.value.filter(($) => !Ln($, e.component))), _ = N(() => b.value.filter(($) => !Me($))), g = N(() => b.value.length - O.value.length), k = N(() => b.value.filter(($) => $.missing === !0).map(ve).filter(Boolean)), S = N(() => b.value.filter(($) => !w($.value)).length), B = N(() => ae().length), q = T(!1), A = T(null);
  let D = null;
  const P = T(0), d = T({}), V = N(() => Object.keys(d.value).length);
  let p = 0;
  function w($) {
    return $ == null || typeof $ == "string" && !$.trim();
  }
  function Y($) {
    return $ == null ? "" : typeof $ == "object" ? JSON.stringify($) : String($);
  }
  function se($) {
    if ($.expected_type) return $.expected_type;
    const M = [$.value, $.default, ...($.suggestions || []).map((F) => F.value)];
    for (const F of M) {
      if (typeof F == "boolean" || typeof F == "number") return typeof F;
      if (Array.isArray(F)) return "array";
      if (F && typeof F == "object") return "object";
    }
    return "string";
  }
  function le($, M) {
    if (typeof M != "string") return M;
    const F = M.trim(), Q = se($);
    if (Q === "boolean") return /^(true|false)$/.test(F) ? F === "true" : M;
    if (Q === "number" || Q === "integer") return F && Number.isFinite(Number(F)) ? Number(F) : M;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(F);
      } catch {
        return M;
      }
    return M;
  }
  function z($, M) {
    const F = se($);
    return F === "array" ? Array.isArray(M) : F === "object" ? M !== null && typeof M == "object" && !Array.isArray(M) : F === "integer" ? typeof M == "number" && Number.isInteger(M) : typeof M === F && (F !== "number" || Number.isFinite(M));
  }
  function U($) {
    const M = y.value[ve($)];
    return M !== void 0 && !w(M) && !z($, le($, M));
  }
  function x($, M) {
    const F = ve($);
    if (!F || Me($)) return;
    const Q = Y(M ?? ""), oe = le($, M ?? ""), me = w(oe) || !z($, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: Ln($, e.component) };
    if (y.value[F] === Q && JSON.stringify(h.value[F]) === JSON.stringify(me)) return;
    y.value = { ...y.value, [F]: Q };
    const be = { ...h.value };
    me ? be[F] = me : delete be[F], h.value = be, i();
  }
  function X($) {
    return U($);
  }
  function fe($) {
    const M = se($);
    return M === "boolean" ? "expects true or false" : `expects ${M === "integer" || M === "object" || M === "array" ? "an" : "a"} ${M}`;
  }
  const ge = N(() => b.value.filter(U).map(ve).filter(Boolean));
  function Ce($) {
    const M = y.value[ve($)];
    return M !== void 0 ? M : Y($.value);
  }
  function _e($) {
    return $.missing === !0;
  }
  function Me($) {
    return Ln($, e.component) && $.missing !== !0 && $.value_source !== "provided" && $.value_source !== "provided_bare" && !(ve($) in h.value) && !(ve($) in y.value);
  }
  function ke() {
    const $ = [], M = [];
    for (const [F, Q] of Object.entries(h.value))
      (Q.transitive ? M : $).push({ name: F, value: Q.value });
    return { parameters: $, requirement_bindings: M };
  }
  function Xe($) {
    const M = /* @__PURE__ */ new Set(), F = [];
    for (const Q of $.suggestions || []) {
      const oe = Y(Q.value).trim();
      if (!oe || M.has(oe)) continue;
      M.add(oe);
      const me = String(Q.label || oe).trim(), be = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      F.push({ label: me && me !== oe ? `${me} (${oe})` : oe, value: oe, title: be });
    }
    return F;
  }
  function lt($) {
    for (const M of t.value?.recommended_parameters || [])
      if (M.name === $ && Y(M.value).trim() !== "") return Y(M.value);
    return "";
  }
  function R($) {
    const M = new Set(($.suggestions || []).filter((F) => F.source === Qr).map((F) => Y(F.value).trim()).filter(Boolean));
    return M.size === 1 ? [...M][0] : "";
  }
  function K($) {
    const M = ve($);
    if (!M || Me($) || !w(Ce($))) return "";
    const F = R($);
    if (F) return F;
    const Q = lt(M).trim();
    if (Q) return Q;
    const oe = Y($.default).trim();
    if (oe) return oe;
    const me = Xe($).map((Ae) => Ae.value).filter(Boolean);
    if (me.length === 1) return me[0];
    const be = J($);
    return be.length && be[0].score > 0 && (be.length === 1 || be[0].score > be[1].score) ? be[0].value : "";
  }
  function J($) {
    return String($.expected_kind || "").trim() !== "security.scope" ? [] : ($.suggestions || []).map((M) => {
      const F = Y(M.value).trim(), Q = String(M.label || "").toLowerCase(), oe = String(M.description || "").toLowerCase();
      let me = 0;
      return F || (me -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (me -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (me -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (me += 30), (Q === "user" || Q === "member") && (me += 20), { value: F, score: me };
    }).filter((M) => M.value).sort((M, F) => F.score - M.score || M.value.localeCompare(F.value));
  }
  function ae() {
    const $ = [];
    for (const M of _.value) {
      if (!_e(M)) continue;
      const F = ve(M), Q = K(M);
      F && Q && $.push({ name: F, value: Q });
    }
    return $;
  }
  function te($) {
    return K($) !== "";
  }
  function ce($) {
    const M = ve($), F = K($);
    if (!M || !F) {
      s.value = "requirements", P.value++;
      return;
    }
    x($, F);
  }
  function we() {
    const $ = ae();
    if (!$.length) {
      s.value = "requirements", P.value++;
      return;
    }
    for (const M of $) {
      const F = b.value.find((Q) => ve(Q) === M.name);
      F && x(F, String(M.value));
    }
  }
  function re() {
    return _.value.filter(($) => w(Ce($)) && ($.missing || $.value_source === "conflict" || $.expected_type || Xe($).length)).map(($) => ({ name: $.full_id || ve($) }));
  }
  const Pe = N(() => re().length);
  function Je($, M) {
    return w(M) || !z($, M) ? !1 : !$.expected_kind || !!$.suggestions?.some((F) => F.value === M);
  }
  function Te($) {
    const M = { ...d.value };
    for (const F of $) {
      const Q = M[F];
      Q?.value !== void 0 && (delete M[F], x(Q, Q.value));
    }
    return M;
  }
  async function rt($) {
    if (!f.value || q.value) return;
    const M = Te($), F = p;
    if (await l(), F !== p || !f.value) return;
    const Q = {};
    for (const oe of _.value) {
      const me = ve(oe), be = M[me];
      be && w(Ce(oe)) && oe.expected_type === be.expected_type && oe.expected_kind === be.expected_kind && Je(oe, be.value) && (Q[me] = be);
    }
    d.value = Q;
  }
  function _t($) {
    const M = { ...d.value };
    for (const F of $) delete M[F];
    d.value = M;
  }
  function Ve($) {
    !f.value || q.value || Te($);
  }
  async function $t($) {
    const M = re();
    if (!f.value || !M.length || q.value) return;
    wt();
    const F = p, Q = new AbortController();
    D = Q, q.value = !0, A.value = null, d.value = {}, await new Promise((oe) => {
      let me = !1, be = !1;
      const Ae = (dt) => {
        if (me) return;
        if (me = !0, clearTimeout(Ue), Q.signal.aborted || F !== p || D !== Q) {
          oe();
          return;
        }
        D = null;
        const He = dt && typeof dt == "object" ? dt : {};
        if (He.success === !0) {
          const Ie = new Set(M.map((Le) => Le.name)), tt = {}, ct = new Map((He.requirements || []).map((Le) => [Le.full_id, Le]));
          b.value = b.value.map((Le) => ({
            ...Le,
            resolution_error: ct.get(Le.full_id)?.resolution_error
          }));
          for (const Le of He.parameters || []) {
            const Ge = b.value.find((nt) => (nt.full_id || ve(nt)) === Le.name || ve(nt) === Le.name);
            if (!Ge || !Ie.has(Ge.full_id || ve(Ge)) || !Je(Ge, Le.value) || typeof Le.reason != "string" || !Le.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            tt[ve(Ge)] = { ...Ge, value: Le.value, choice_reason: Le.reason };
          }
          d.value = tt, Object.keys(tt).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: He.code,
            kind: He.kind,
            details: He.details,
            message: He.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, oe();
      }, Ue = setTimeout(() => {
        Ae({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        me || (me = !0, clearTimeout(Ue), oe());
      }, { once: !0 });
      const Oe = n.value, ut = {
        component: Oe?.component || e.component,
        ...Oe?.version ? { version: Oe.version } : {},
        ...Oe?.id ? { current_id: Oe.id } : {},
        parameters: Oe?.parameters || [],
        requirement_bindings: Oe?.requirement_bindings || [],
        requirements: M,
        signal: Q.signal,
        accept: () => {
          me || (be = !0);
        },
        respond: Ae
      };
      $?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: ut, bubbles: !0, composed: !0 })), be || Ae({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function kt($) {
    t.value = $, b.value = ($.requirements || []).filter((F) => F.name !== "required_setup" && F.short_name !== "required_setup");
    const M = new Set(b.value.map(ve));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([F]) => M.has(F))), y.value = Object.fromEntries(Object.entries(y.value).filter(([F]) => {
      const Q = b.value.find((oe) => ve(oe) === F);
      return Q !== void 0 && U(Q);
    }));
  }
  function wt() {
    D?.abort(), D = null, q.value = !1, p++, d.value = {}, A.value = null;
  }
  function Pt() {
    wt(), b.value = [], h.value = {}, y.value = {}, q.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: V,
    acceptSuggestions: rt,
    rejectSuggestions: _t,
    editSuggestions: Ve,
    displayValue: Y,
    requirements: b,
    requirementGroups: C,
    rootRequirements: O,
    editableRequirements: _,
    transitiveRequirementCount: g,
    missingRequirements: k,
    boundRequirementCount: S,
    autoFitCount: B,
    aiResolving: q,
    aiResolutionNotice: A,
    typeInvalidRequirements: ge,
    highlightTick: P,
    aiResolvableCount: Pe,
    setParameter: x,
    requirementTypeInvalid: X,
    requirementTypeHint: fe,
    requirementValue: Ce,
    requirementMissing: _e,
    requirementReadOnly: Me,
    requirementOptions: Xe,
    intent: ke,
    applyPlan: kt,
    recommendedValueFor: lt,
    autoFitValue: K,
    canAutoFitRequirement: te,
    autoFitRequirement: ce,
    autoFitRequirements: we,
    resolveRequirementsWithAI: $t,
    abortAI: wt,
    resetRequirements: Pt
  };
}
function En(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function tu({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = T(Tn()), l = T(/* @__PURE__ */ new Set()), f = T(!1);
  let b = 0, h = null;
  const y = N(() => i.value.findings.filter(Gr)), C = N(() => i.value.findings.filter(Zr)), O = N(() => y.value.filter((A) => !l.value.has(A.id)));
  function _(A) {
    const D = new Set(l.value);
    D.add(A.id), l.value = D;
  }
  function g() {
    const A = new Set(l.value);
    for (const D of y.value) A.add(D.id);
    l.value = A;
  }
  function k(A) {
    const D = A ? En(A) : null;
    D !== h && (b++, h = D, i.value = { ...Tn(), total: A?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function S() {
    const A = n.value?.install_payload;
    if (!t || !e.component || !s.value || !A) return;
    const D = n.value?.graph || [], P = En(D), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: D.length };
    try {
      const V = await t.scan({ component: A.component, version: A.version });
      if (d !== b) return;
      const p = Jr(V);
      if (En(p.modules) !== P)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (V) {
      if (d === b) {
        let p = "error", w = De(V, "The reviewer did not return a result.");
        V instanceof Ye && (V.code === "TIMEOUT" || V.status === 504 ? (p = "timed_out", V.code !== "TIMEOUT" && (w = "The reviewer did not respond before the deadline.")) : (V.code === "UNAVAILABLE" || V.code === "UNKNOWN" || V.code === "NETWORK" || V.status === 404 || V.status === 503) && (p = "unavailable")), i.value = { ...Tn(), status: p, total: D.length, error: w };
      }
    }
  }
  function B() {
    if (!s.value || !n.value) return;
    const A = n.value.graph || [];
    b++, h = En(A), i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: A.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function q() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: y, notes: C, unacknowledgedSoft: O, acknowledge: _, acknowledgeAllSoft: g, resetScanForPlan: k, runScanNow: S, skipScan: B, cancelScan: q };
}
const nu = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, io = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function ou(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const n of t)
    if (n && typeof n == "object" && typeof n.event == "string")
      return String(n.event);
  return "";
}
function iu(e, t) {
  const n = Io(qn), s = T("overview"), i = T(""), l = T("pin"), f = T([]), b = T(!1), h = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((W) => String(W.version || "")).filter(Boolean).map((W) => ({ label: W, value: W }))
  ]), y = N(() => f.value.find((W) => W.version === i.value) || f.value[0]);
  function C() {
    const W = i.value.trim().replace(/^>=?/, "");
    if (W)
      return l.value === "track" ? `>=${W}` : W;
  }
  const O = N(() => e.installedDep ? gt(e.installedDep) : ""), _ = T(""), g = T(!1), k = T(null), S = T(null), B = T(!1), q = T(!1), A = T(null), D = T(null), P = T(null), d = N(() => (k.value?.graph || []).filter((W) => W.direct || W.module === e.component)), V = N(() => (k.value?.graph || []).filter((W) => !W.direct && W.module !== e.component)), p = N(() => gs(k.value?.graph || [])), w = N(() => {
    const W = [], Se = ($e, xe) => {
      for (const st of $e)
        W.push({ ...st, level: xe }), Se(st.children, xe + 1);
    };
    return Se(p.value, 0), W;
  }), Y = N(() => k.value?.module_count || k.value?.graph?.length || 0), se = N(() => (k.value?.graph || []).reduce((W, Se) => W + (Se.size_bytes || 0), 0));
  function le(W) {
    return ws(W, { currentVersion: O.value, targetModule: e.component });
  }
  const z = eu({ props: e, plan: k, plannedRequest: S, activeSection: s, invalidatePlan: zt, refreshPlan: bt, planCurrent: q }), {
    pendingSuggestions: U,
    pendingCount: x,
    acceptSuggestions: X,
    rejectSuggestions: fe,
    editSuggestions: ge,
    displayValue: Ce,
    requirements: _e,
    requirementGroups: Me,
    rootRequirements: ke,
    transitiveRequirementCount: Xe,
    editableRequirements: lt,
    missingRequirements: R,
    boundRequirementCount: K,
    autoFitCount: J,
    aiResolvableCount: ae,
    aiResolving: te,
    aiResolutionNotice: ce,
    resolveRequirementsWithAI: we,
    highlightTick: re,
    setParameter: Pe,
    requirementValue: Je,
    requirementMissing: Te,
    requirementReadOnly: rt,
    requirementOptions: _t,
    typeInvalidRequirements: Ve,
    requirementTypeInvalid: $t,
    requirementTypeHint: kt,
    canAutoFitRequirement: wt,
    autoFitRequirement: Pt,
    autoFitRequirements: $,
    intent: M,
    applyPlan: F,
    resetRequirements: Q,
    abortAI: oe
  } = z, me = T("up"), be = T([]), Ae = N(() => be.value.length > 0), Ue = N({
    get: () => Ae.value ? "up" : me.value,
    set: (W) => {
      me.value = W;
    }
  }), Oe = N(() => Ae.value ? [io[0]] : io), ut = N(() => k.value?.migrations || []), dt = N(() => k.value?.dependency?.id || k.value?.install_payload?.id || ""), He = tu({ props: e, hub: n, plan: k, planCurrent: q }), {
    scan: Ie,
    acknowledged: tt,
    criticalConfirmed: ct,
    softFindings: Le,
    notes: Ge,
    unacknowledgedSoft: nt,
    acknowledge: Tt,
    acknowledgeAllSoft: Nt,
    resetScanForPlan: Kt,
    runScanNow: tn,
    skipScan: nn,
    cancelScan: Rt
  } = He, xt = N(() => Ie.value.findings.length - Ge.value.length), Dt = N(() => {
    const W = B.value || te.value ? { tone: "loading" } : x.value ? { tone: "warn", badge: String(x.value) } : R.value.length || Ve.value.length ? { tone: "danger", badge: String(R.value.length + Ve.value.length) } : _e.value.length ? { tone: "ok" } : { tone: "none" }, Se = {
      scanning: "loading",
      clean: "ok",
      warnings: "warn",
      critical: "danger",
      error: "danger",
      timed_out: "warn",
      unavailable: "none",
      idle: "none",
      skipped: "none"
    }[Ie.value.status] || "none";
    return {
      overview: { tone: "none" },
      modules: B.value ? { tone: "loading" } : A.value ? { tone: "danger" } : k.value ? { tone: "none", badge: String(Y.value) } : { tone: "none" },
      requirements: W,
      scan: { tone: Se, badge: xt.value ? String(xt.value) : void 0 },
      review: ut.value.length ? { tone: "none", badge: String(ut.value.length) } : { tone: "none" }
    };
  }), Ee = T(!1), Qe = T(!1), St = T(null), ot = T(null), Ze = T(null), j = T(null), E = N(() => so(St.value || j.value)), Be = T(""), Ot = T(0);
  let Vt = null, Bt = null, it = 0, qt = 0, Lt = 0;
  function Gn() {
    Be.value = "", Ot.value = 0;
    const W = Date.now();
    Vt = setInterval(() => {
      Ot.value = Math.floor((Date.now() - W) / 1e3);
    }, 250);
    try {
      const Se = pi("keeper.hub", ($e) => {
        const xe = nu[ou($e)];
        xe && (Be.value = xe);
      });
      Bt = typeof Se == "function" ? Se : null;
    } catch {
      Bt = null;
    }
  }
  function pt() {
    if (Vt && (clearInterval(Vt), Vt = null), Bt) {
      try {
        Bt();
      } catch {
      }
      Bt = null;
    }
  }
  function Zn() {
    const { parameters: W, requirement_bindings: Se } = M(), xe = [...(e.mode === "update" ? Un(e.installedDep?.parameters) : []).filter((st) => !W.some((Ne) => Ne.name === st.name || !st.name.includes(":") && Ne.name.split(":").pop() === st.name)), ...W];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Ue.value,
      parameters: xe.length ? xe : void 0,
      requirement_bindings: Se.length ? Se : void 0
    };
  }
  function ft(W, Se) {
    const $e = mi?.toast;
    typeof $e == "function" && $e({ severity: W === "ok" ? "success" : "error", summary: Se });
  }
  async function _n(W) {
    const Se = k.value;
    if (!n || !e.component || !Se || !q.value || Et(Se) || x.value || te.value) return;
    const $e = ++Lt, xe = () => $e === Lt && e.open;
    W ? Qe.value = !0 : Ee.value = !0, St.value = null, Ze.value = null, ot.value = null, j.value = null, W || Gn();
    let st = !1;
    try {
      if (!W && e.mode === "update" && e.component === go) {
        if (await yo(n)) throw new Error(Mi);
        if (!xe()) return;
      }
      const Ne = await Fn(n, Se, W);
      if (!xe() || (W || await Ss(n, be.value, {
        isCurrent: xe,
        onPhase: (Wt) => {
          Be.value = Wt;
        }
      }), !xe())) return;
      if (St.value = Ne, !W) {
        const Wt = e.mode === "update" ? "updated" : "installed";
        ft("ok", `Module ${Wt}: ${Ne.dependency?.id || e.component}`), vo(), st = !0;
      }
    } catch (Ne) {
      if (!xe()) return;
      yt("install:run", Ne), Ne instanceof Ye && (Ze.value = Ne.code, j.value = Ne.details), ot.value = De(Ne, W ? "preview failed" : "install failed"), ft("error", ot.value);
    } finally {
      $e === Lt && (W ? Qe.value = !1 : (Ee.value = !1, pt()));
    }
    st && t("changed");
  }
  const mt = N(() => !k.value || A.value ? "modules" : x.value || te.value || R.value.length || Ve.value.length || !q.value || Et(k.value) ? "requirements" : Ie.value.status === "idle" || Ie.value.status === "scanning" || Ie.value.status === "critical" && !ct.value || nt.value.length ? "scan" : null), on = N(() => Ee.value || Qe.value || B.value || !k.value || !!A.value || !q.value || x.value > 0 || te.value || Ie.value.status === "scanning" || s.value === "scan" && Ie.value.status === "idle"), Ct = N(() => {
    if (x.value) return `Review ${x.value} AI suggestion${x.value === 1 ? "" : "s"}`;
    if (te.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const W = R.value.length;
    return W ? `${W} required setting${W === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), $n = N(() => Ee.value || Qe.value || B.value || !k.value || !!A.value || !q.value || x.value > 0 || te.value), sn = N(() => Ee.value ? e.mode === "update" ? "Updating…" : "Installing…" : Ie.value.status === "scanning" ? "Waiting for security scan…" : mt.value === "scan" && Ie.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : Ie.value.status === "timed_out" && (!mt.value || mt.value === "scan") ? mt.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : mt.value === "scan" && s.value === "scan" && (Ie.value.status === "warnings" || Ie.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function Yn() {
    if (on.value) return;
    const W = mt.value;
    if (W === "requirements") {
      s.value = "requirements", re.value++;
      return;
    }
    if (W === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (Ie.value.status === "idle" || Ie.value.status === "scanning" || Ie.value.status === "critical" && !ct.value || (Nt(), mt.value)) return;
    }
    if (W === "modules") {
      s.value = "modules";
      return;
    }
    _n(!1);
  }
  function xn() {
    if (!k.value || !q.value || Et(k.value) || x.value || te.value || Ve.value.length) {
      s.value = "requirements", re.value++;
      return;
    }
    s.value = "review", _n(!0);
  }
  async function bt() {
    if (!n || !e.component) return;
    je && (clearTimeout(je), je = null);
    const W = ++it;
    q.value = !1, B.value = !0, A.value = null, D.value = null, P.value = null;
    const Se = Zn();
    try {
      const $e = await n.planInstall(Se);
      if (W !== it || !e.open) return;
      const xe = ks($e.requirements || []);
      if (be.value = xe, W !== it) return;
      S.value = Se, F($e), q.value = Ve.value.length === 0, Kt($e.graph || []);
    } catch ($e) {
      if (W !== it || !e.open) return;
      yt("install:plan", $e), k.value = null, S.value = null, Ie.value = Tn(), A.value = De($e, "failed to plan install"), $e instanceof Ye && (D.value = $e.code, P.value = $e.details);
    } finally {
      W === it && (B.value = !1);
    }
  }
  let je = null;
  function zt() {
    it++, q.value = !1, oe(), Xn();
  }
  function Xn() {
    je && clearTimeout(je), je = setTimeout(() => {
      bt();
    }, 350);
  }
  async function an() {
    if (f.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const W = await n.listVersions(e.component);
        f.value = W.items || [];
      } catch (W) {
        yt("install:versions", W);
      } finally {
        b.value = !1;
      }
    }
  }
  async function On() {
    if (_.value = "", !(!n || !e.component)) {
      g.value = !0;
      try {
        const W = await n.getReadme(e.component);
        _.value = W.content || "";
      } catch {
      } finally {
        g.value = !1;
      }
    }
  }
  function Jn() {
    it++, s.value = "overview", k.value = null, S.value = null, q.value = !1, B.value = !1, be.value = [], Ee.value = !1, Qe.value = !1, A.value = null, D.value = null, P.value = null, Ue.value = "up", St.value = null, ot.value = null, Ze.value = null, j.value = null, Q(), Kt(), _.value = "", f.value = [];
  }
  async function Qn() {
    const W = ++qt;
    Jn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([an(), On()]), !(!e.open || W !== qt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await bt());
  }
  We(() => e.open, (W) => {
    if (W) {
      Qn();
      return;
    }
    oe(), pt(), Lt++, Ee.value = !1, Qe.value = !1, qt++, it++, Rt(), je && (clearTimeout(je), je = null);
  }, { immediate: !0 }), We([i, l], () => {
    e.open && n && zt();
  }, { flush: "sync" }), We(Ue, () => {
    e.open && n && (k.value || B.value) && zt();
  }, { flush: "sync" }), jn(() => {
    Lt++, oe(), pt(), qt++, it++, Rt(), je && clearTimeout(je);
  });
  function eo() {
    oe(), Lt++, Ee.value = !1, Qe.value = !1, pt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Dt,
    blockingSection: mt,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: b,
    versionMeta: y,
    currentVersion: O,
    // overview
    readme: _,
    readmeLoading: g,
    // plan
    plan: k,
    planCurrent: q,
    planLoading: B,
    planError: A,
    planCode: D,
    planErrorDetails: P,
    directModules: d,
    transitiveModules: V,
    planTree: p,
    planRows: w,
    moduleCount: Y,
    totalSize: se,
    badgesForNode: le,
    // requirements
    requirements: _e,
    requirementGroups: Me,
    rootRequirements: ke,
    editableRequirements: lt,
    transitiveRequirementCount: Xe,
    missingRequirements: R,
    boundRequirementCount: K,
    autoFitCount: J,
    aiResolvableCount: ae,
    aiResolving: te,
    aiResolutionNotice: ce,
    resolveRequirementsWithAI: we,
    pendingSuggestions: U,
    pendingCount: x,
    acceptSuggestions: X,
    rejectSuggestions: fe,
    editSuggestions: ge,
    displayValue: Ce,
    highlightTick: re,
    setParameter: Pe,
    requirementValue: Je,
    requirementMissing: Te,
    requirementReadOnly: rt,
    requirementOptions: _t,
    requirementConfiguredBy: ys,
    typeInvalidRequirements: Ve,
    requirementTypeInvalid: $t,
    requirementTypeHint: kt,
    canAutoFitRequirement: wt,
    autoFitRequirement: Pt,
    autoFitRequirements: $,
    // review / options
    requiredSetup: Ae,
    migrationPolicy: Ue,
    migrationOptions: Oe,
    migrations: ut,
    destinationId: dt,
    INSTALL_MIGRATION_OPTIONS: io,
    // scan
    scan: Ie,
    acknowledged: tt,
    criticalConfirmed: ct,
    softFindings: Le,
    notes: Ge,
    scanIssueCount: xt,
    unacknowledgedSoft: nt,
    acknowledge: Tt,
    acknowledgeAllSoft: Nt,
    runScanNow: tn,
    skipScan: nn,
    // execution
    running: Ee,
    dryRunning: Qe,
    result: St,
    resultError: ot,
    resultCode: Ze,
    resultErrorDetails: j,
    resultExecution: E,
    executionStepLabel: di,
    progressPhase: Be,
    elapsedSec: Ot,
    requirementStatusMessage: Ct,
    primaryDisabled: on,
    previewDisabled: $n,
    primaryLabel: sn,
    primaryAction: Yn,
    preview: xn,
    refreshPlan: bt,
    close: eo
  };
}
const su = { class: "km-2p-head-icon" }, au = { class: "km-2p-head-text" }, lu = { class: "km-2p-head-title" }, ru = { class: "km-2p-head-sub" }, uu = { class: "km-dim km-mono" }, du = { class: "km-2p" }, cu = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, pu = ["onClick"], fu = { class: "km-2p-navlabel" }, mu = { class: "km-2p-navstatus" }, bu = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, hu = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, vu = {
  key: 4,
  class: "km-navbadge"
}, gu = { class: "km-sec" }, yu = { class: "km-ov-hero" }, ku = { class: "km-ov-icon" }, wu = { class: "km-grow km-min0" }, Su = { class: "km-row-wrap" }, Cu = { class: "km-ov-name" }, Iu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, _u = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, $u = { class: "km-ov-org km-mono" }, xu = {
  key: 0,
  class: "km-ov-desc"
}, Ou = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, Lu = {
  key: 2,
  class: "km-hint"
}, zu = { class: "km-field" }, Au = { class: "km-ver-row" }, Eu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, Mu = ["aria-pressed"], Pu = ["title"], Tu = ["aria-pressed"], Ru = { class: "km-hint" }, Du = { class: "km-ov-meta" }, Vu = { class: "km-meta-row" }, Bu = {
  key: 0,
  class: "km-meta-row"
}, Fu = {
  key: 1,
  class: "km-meta-row"
}, Uu = ["title"], Hu = {
  key: 2,
  class: "km-meta-row"
}, ju = {
  key: 3,
  class: "km-meta-row"
}, Nu = {
  key: 4,
  class: "km-meta-row"
}, Ku = {
  key: 5,
  class: "km-meta-row"
}, qu = {
  key: 3,
  class: "km-loading"
}, Wu = {
  key: 4,
  class: "km-ov-readme"
}, Gu = { class: "km-sec" }, Zu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Yu = {
  key: 0,
  class: "km-code"
}, Xu = { class: "km-sec-title" }, Ju = {
  key: 0,
  class: "km-dim"
}, Qu = { class: "km-mlist" }, ed = ["title"], td = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, nd = { class: "km-mrow-badge kx-tag-caps" }, od = { class: "km-mrow-name km-mono" }, id = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, sd = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, ad = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, ld = { class: "km-sec" }, rd = {
  key: 1,
  class: "km-empty-inline"
}, ud = { class: "km-sec-title" }, dd = { class: "km-dim" }, cd = { class: "km-req-toolbar" }, pd = {
  key: 0,
  class: "km-code"
}, fd = {
  key: 1,
  class: "km-code"
}, md = {
  key: 2,
  class: "km-mono"
}, bd = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, hd = { class: "km-grow" }, vd = { class: "km-req-group-head" }, gd = { class: "km-mono" }, yd = {
  key: 0,
  class: "km-dim"
}, kd = { class: "km-req-meta" }, wd = { class: "km-mono km-req-name" }, Sd = {
  key: 0,
  class: "km-req-flag"
}, Cd = {
  key: 1,
  class: "km-chip km-mono"
}, Id = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], _d = ["id"], $d = ["value", "title"], xd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Od = { class: "km-req-foot" }, Ld = {
  key: 0,
  class: "km-req-src"
}, zd = {
  key: 1,
  class: "km-req-invalid"
}, Ad = {
  key: 2,
  class: "km-req-invalid"
}, Ed = {
  key: 3,
  class: "km-req-info"
}, Md = {
  key: 4,
  class: "km-req-info"
}, Pd = ["aria-label"], Td = { class: "km-mono" }, Rd = { class: "km-row-gap" }, Dd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, Vd = { class: "km-code" }, Bd = { key: 0 }, Fd = {
  key: 4,
  class: "km-req-desc"
}, Ud = { class: "km-sec" }, Hd = { class: "km-sec-title" }, jd = {
  key: 0,
  class: "km-scan-run"
}, Nd = {
  key: 1,
  class: "km-msg km-msg-info"
}, Kd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, qd = { class: "km-grow" }, Wd = {
  key: 3,
  class: "km-empty-inline"
}, Gd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, Zd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Yd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, Xd = {
  key: 1,
  class: "km-scan-overall"
}, Jd = {
  key: 2,
  class: "km-msg km-msg-err"
}, Qd = { class: "km-scan-mod-head" }, ec = { class: "km-mono km-scan-mod-name" }, tc = { class: "km-chip" }, nc = {
  key: 0,
  class: "km-scan-mod-sum"
}, oc = { class: "km-grow km-min0" }, ic = { class: "km-finding-head" }, sc = { class: "km-finding-title" }, ac = {
  key: 0,
  class: "km-finding-detail"
}, lc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, rc = ["onClick"], uc = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, dc = {
  key: 3,
  class: "km-check km-mt"
}, cc = {
  key: 7,
  class: "km-adv km-mt"
}, pc = { class: "km-adv-body" }, fc = { class: "km-grow km-min0" }, mc = { class: "km-finding-head" }, bc = { class: "km-finding-title" }, hc = {
  key: 0,
  class: "km-finding-detail"
}, vc = {
  key: 1,
  class: "km-finding-loc km-mono"
}, gc = { class: "km-sec" }, yc = { class: "km-sec-title" }, kc = { class: "km-review-grid" }, wc = { class: "km-review-tile" }, Sc = { class: "km-review-tile" }, Cc = { class: "km-review-tile" }, Ic = { class: "km-review-tile" }, _c = { class: "km-field" }, $c = {
  key: 0,
  class: "km-hint"
}, xc = {
  key: 1,
  class: "km-mig-list"
}, Oc = { class: "km-mono km-trunc" }, Lc = { class: "km-chip" }, zc = { class: "km-hint" }, Ac = { class: "km-adv" }, Ec = { class: "km-adv-body" }, Mc = { class: "km-meta-row" }, Pc = { class: "km-mono" }, Tc = { class: "km-meta-row" }, Rc = { class: "km-mono" }, Dc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, Vc = { class: "km-panel-title" }, Bc = {
  key: 0,
  class: "km-dim"
}, Fc = {
  key: 1,
  class: "km-dim"
}, Uc = {
  key: 0,
  class: "km-dim"
}, Hc = {
  key: 1,
  class: "km-ledger"
}, jc = { class: "km-ledger-step" }, Nc = { class: "km-grow" }, Kc = { class: "km-chip" }, qc = {
  key: 0,
  class: "km-ledger-msg"
}, Wc = {
  key: 2,
  class: "km-msg km-msg-err"
}, Gc = {
  key: 0,
  class: "km-code"
}, Zc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Yc = { class: "km-grow km-running-label" }, Xc = { class: "km-dim" }, Jc = {
  key: 0,
  class: "km-foot-note"
}, Qc = /* @__PURE__ */ et({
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
    const n = e, i = iu(n, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => n.catalogItem || { full_name: n.component, component: n.component }), b = N(() => Nn(f.value)), h = N(() => n.mode === "update" ? "Update module" : "Install module");
    function y(P) {
      const d = i.requirementOptions(P), V = i.requirementValue(P);
      return V && !d.some((p) => p.value === V) ? [{ label: `${V} (current)`, value: V }, ...d] : d;
    }
    function C(P) {
      return `km-req-options-${ve(P).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function O(P) {
      return {
        provided: "you set this",
        provided_bare: "you set this",
        existing: "auto-detected",
        existing_bare: "auto-detected",
        default: "package default",
        registry: "from registry",
        conflict: "multiple candidates — pick one"
      }[String(P.value_source || "")] || "";
    }
    const _ = T(null), g = T(!1);
    let k;
    jn(() => clearTimeout(k)), We(() => i.highlightTick.value, async (P, d, V) => {
      let p = !0;
      if (V(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Ht(), !p)) return;
      _.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), g.value = !0, clearTimeout(k), k = setTimeout(() => {
        g.value = !1;
      }, 1200);
    });
    function S(P) {
      return oo[P.severity].tone;
    }
    function B(P) {
      return P === "critical" || P === "error" ? "km-dot-danger" : P === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function q(P) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${P}`;
    }
    function A(P) {
      return P === "failed" || P === "rollback_failed" ? "km-ledger-bad" : P === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const D = N(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return In(() => {
      fi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (P, d) => {
      const V = Re("wc-render-markdown");
      return a(), ie(_r, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: jt({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: ee(() => [
          u("span", su, [
            v(o(I), {
              icon: o(mn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", au, [
            u("span", lu, c(h.value), 1),
            u("span", ru, [
              L(c(o(fn)(f.value)) + " ", 1),
              u("span", uu, c(n.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          o(i).running.value ? (a(), r("div", Zc, [
            v(o(I), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Yc, c(D.value), 1),
            u("span", Xc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(Z, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Jc, [
              v(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              L(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), ie(o(ue), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: ee(() => [
                v(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = L(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            v(o(ue), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => o(i).close())
            }, {
              default: ee(() => [...d[83] || (d[83] = [
                L("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), ie(o(ue), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: !o(i).planCurrent.value,
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: ee(() => [
                v(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = L(" Skip scan ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            v(o(ue), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: ee(() => [
                v(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ne(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = L(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(ue), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: ee(() => [
                v(o(I), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                L(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          u("div", du, [
            u("nav", cu, [
              (a(), r(Z, null, pe(l, (p) => u("button", {
                key: p.key,
                class: ne(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (w) => o(i).activeSection.value = p.key
              }, [
                v(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", fu, c(p.label), 1),
                u("span", mu, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), ie(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), ie(o(I), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", bu)) : o(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", hu)) : m("", !0),
                  o(i).sectionStatus.value[p.key].badge ? (a(), r("span", vu, c(o(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, pu)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: _,
              class: "km-2p-main"
            }, [
              he(u("section", gu, [
                u("div", yu, [
                  u("span", ku, [
                    v(o(I), {
                      icon: o(mn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", wu, [
                    u("div", Su, [
                      u("span", Cu, c(o(fn)(f.value)), 1),
                      o(Kn)(f.value) ? (a(), r("span", Iu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", _u, "deprecated")) : m("", !0)
                    ]),
                    u("div", $u, c(n.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", xu, c(f.value.description), 1)) : m("", !0),
                o(i).planError.value && !o(i).planLoading.value ? (a(), r("div", Ou, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => o(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                n.mode === "update" && !n.currentId ? (a(), r("p", Lu, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", zu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", Au, [
                    v(Zo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", Eu, [
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "pin" }]),
                        "aria-pressed": o(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => o(i).versionMode.value = "pin")
                      }, [
                        v(o(I), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = L()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, Pu)
                      ], 10, Mu),
                      u("button", {
                        class: ne(["km-seg-btn", { active: o(i).versionMode.value === "track" }]),
                        "aria-pressed": o(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => o(i).versionMode.value = "track")
                      }, [
                        v(o(I), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = L(" Track updates ", -1))
                      ], 10, Tu)
                    ])
                  ]),
                  u("p", Ru, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", Du, [
                  u("div", Vu, [
                    v(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(bn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Bu, [
                    v(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", Fu, [
                    v(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(ci)(f.value.license)), 9, Uu)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", Hu, [
                    v(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", ju, [
                    v(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Nu, [
                    v(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Jt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Ku, [
                    v(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(ko)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", qu, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = L(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Wu, [
                  v(V, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "overview"]
              ]),
              he(u("section", Gu, [
                o(i).planLoading.value ? (a(), r(Z, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(Z, null, pe(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Zu, [
                  o(i).planCode.value ? (a(), r("span", Yu, c(o(i).planCode.value), 1)) : m("", !0),
                  L(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(Z, { key: 2 }, [
                  u("div", Xu, [
                    v(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    L(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Ju, "· " + c(o(Jt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Qu, [
                    (a(!0), r(Z, null, pe(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ne(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: jt({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Jt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), ie(o(I), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", td)),
                      u("span", nd, c(p.direct || p.module === n.component ? "direct" : "transitive"), 1),
                      u("span", od, c(p.module), 1),
                      p.version ? (a(), r("span", id, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", sd, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(Z, null, pe(o(i).badgesForNode(p), (w) => (a(), r("span", {
                        key: w.label,
                        class: ne(q(w.tone))
                      }, c(w.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", ad, c(o(Jt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, ed))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "modules"]
              ]),
              he(u("section", ld, [
                o(i).planLoading.value ? (a(), r(Z, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(Z, null, pe(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : o(i).requirements.value.length ? (a(), r(Z, { key: 2 }, [
                  u("div", ud, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = L(" Configuration ", -1)),
                    u("span", dd, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", cd, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), ie(o(ue), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI(_.value))
                    }, {
                      default: ee(() => [
                        v(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ne(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        L(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), ie(o(ue), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        v(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = L(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ne(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", pd, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", fd, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    L(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", md, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", bd, [
                    u("span", hd, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(ue), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        L("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        L("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[45] || (d[45] = [
                        L("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(Z, null, pe(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", vd, [
                      v(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", gd, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", yd, "dependency"))
                    ]),
                    (a(!0), r(Z, null, pe(p.items, (w) => (a(), r("div", {
                      key: o(ve)(w),
                      class: ne(["km-req", { "is-missing": o(i).requirementMissing(w), "is-invalid": o(i).requirementTypeInvalid(w), "is-flash": g.value && (o(i).requirementMissing(w) || o(i).requirementTypeInvalid(w)) }])
                    }, [
                      u("div", kd, [
                        u("span", wd, c(w.name || o(ve)(w)), 1),
                        w.required || w.missing ? (a(), r("span", Sd, "required")) : m("", !0),
                        w.expected_kind ? (a(), r("span", Cd, c(w.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(w) && o(i).canAutoFitRequirement(w) ? (a(), ie(o(ue), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (Y) => o(i).autoFitRequirement(w)
                        }, {
                          default: ee(() => [
                            v(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = L(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(w) ? (a(), r("div", xd, c(o(i).requirementValue(w) || o(i).displayValue(w.default) || "not set"), 1)) : (a(), r(Z, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": w.name || o(ve)(w),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(w),
                          list: y(w).length ? C(w) : void 0,
                          placeholder: o(i).displayValue(w.default) || (w.expected_kind ? `Enter ${w.expected_kind} id` : "Enter registry id or value"),
                          onInput: (Y) => o(i).setParameter(w, Y.target.value)
                        }, null, 40, Id),
                        y(w).length ? (a(), r("datalist", {
                          key: 0,
                          id: C(w)
                        }, [
                          (a(!0), r(Z, null, pe(y(w), (Y) => (a(), r("option", {
                            key: Y.value,
                            value: Y.value,
                            title: Y.title
                          }, c(Y.label), 9, $d))), 128))
                        ], 8, _d)) : m("", !0)
                      ], 64)),
                      u("div", Od, [
                        O(w) ? (a(), r("span", Ld, [
                          v(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(O(w)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(w) ? (a(), r("span", zd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(o(i).requirementTypeHint(w)), 1)
                        ])) : w.invalid ? (a(), r("span", Ad, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" " + c(w.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(w) && !o(i).canAutoFitRequirement(w) ? (a(), r("span", Ed, [
                          v(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = L(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(w) ? (a(), r("span", Md, [
                          v(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          L(" configured by " + c(o(i).requirementConfiguredBy(w)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(ve)(w)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${w.name || o(ve)(w)}`
                      }, [
                        u("div", Td, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(ve)(w)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(ve)(w)].choice_reason), 1),
                        u("div", Rd, [
                          v(o(ue), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (Y) => o(i).acceptSuggestions([o(ve)(w)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              L("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (Y) => o(i).rejectSuggestions([o(ve)(w)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              L("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (Y) => o(i).editSuggestions([o(ve)(w)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              L("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Pd)) : m("", !0),
                      w.resolution_error ? (a(), r("div", Dd, [
                        u("span", Vd, c(w.resolution_error.kind || w.resolution_error.code), 1),
                        L(" " + c(w.resolution_error.message) + " ", 1),
                        w.resolution_error.details ? (a(), r("pre", Bd, c(JSON.stringify(w.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      w.description ? (a(), r("div", Fd, c(w.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", rd, [
                  v(o(I), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[39] || (d[39] = u("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [un, o(i).activeSection.value === "requirements"]
              ]),
              he(u("section", Ud, [
                u("div", Hd, [
                  v(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = L(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", jd, [
                  v(o(I), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: ee(() => [
                      v(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = L(" Skip scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"]),
                  v(o(ue), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = L(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Nd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = L(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = L(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Kd, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", qd, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Wd, [
                  v(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Gd, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  L(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Zd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  L(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: ee(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = L(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(Z, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Yd, [
                    v(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    L(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: ee(() => [
                        v(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = L(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", Xd, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Jd, [
                    v(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = L(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(Z, null, pe(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Qd, [
                      u("span", {
                        class: ne(["km-dot", B(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", ec, [
                        L(c(p.module), 1),
                        p.version ? (a(), r(Z, { key: 0 }, [
                          L("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", tc, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", nc, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(Z, null, pe(p.findings.filter((w) => w.severity !== "info"), (w) => (a(), r("div", {
                      key: w.id,
                      class: ne(["km-finding", `km-sev-${S(w)}`])
                    }, [
                      v(o(I), {
                        icon: o(oo)[w.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", oc, [
                        u("div", ic, [
                          u("span", sc, c(w.title), 1)
                        ]),
                        w.detail ? (a(), r("div", ac, c(w.detail), 1)) : m("", !0),
                        w.location ? (a(), r("div", lc, c(w.location), 1)) : m("", !0),
                        w.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ne(["km-ack", { done: o(i).acknowledged.value.has(w.id) }]),
                          onClick: (Y) => o(i).acknowledge(w)
                        }, [
                          v(o(I), {
                            icon: o(i).acknowledged.value.has(w.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          L(" " + c(o(i).acknowledged.value.has(w.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, rc)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((w) => w.severity !== "info") ? m("", !0) : (a(), r("p", uc, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", dc, [
                    he(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [is, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", cc, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", pc, [
                    (a(!0), r(Z, null, pe(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ne(["km-finding", `km-sev-${S(p)}`])
                    }, [
                      v(o(I), {
                        icon: o(oo)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", fc, [
                        u("div", mc, [
                          u("span", bc, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", hc, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", vc, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "scan"]
              ]),
              he(u("section", gc, [
                u("div", yc, [
                  v(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = L(" Review & install", -1))
                ]),
                u("div", kc, [
                  u("div", wc, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", Sc, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", Cc, [
                    v(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", Ic, [
                    v(o(I), {
                      icon: o(i).scan.value.status === "clean" ? "tabler:shield-check" : o(i).scan.value.status === "critical" ? "tabler:shield-x" : o(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(o(i).scan.value.status === "scanning" ? "…" : o(i).scan.value.status === "skipped" || o(i).scan.value.status === "idle" ? "—" : o(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", _c, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  v(Zo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", $c, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", xc, [
                    (a(!0), r(Z, null, pe(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(I), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      u("span", Oc, c(p.id), 1),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Lc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", zc, [
                    v(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = L(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", Ac, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", Ec, [
                    u("div", Mc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", Pc, c(o(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", Tc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", Rc, c(o(i).versionMode.value === "pin" ? o(i).version.value || "latest" : "≥ " + (o(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                o(i).result.value ? (a(), r("div", Dc, [
                  u("div", Vc, c(o(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  o(i).result.value.dry_run ? (a(), r(Z, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Bc, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", Fc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(Z, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Uc, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Hc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(Z, null, pe(o(i).resultExecution.value, (p, w) => (a(), r("div", {
                    key: `${p.step}-${w}`,
                    class: ne(["km-ledger-row", A(p.status)])
                  }, [
                    u("span", jc, c(w + 1), 1),
                    u("span", Nc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Kc, c(p.status), 1),
                    p.message ? (a(), r("span", qc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", Wc, [
                  o(i).resultCode.value ? (a(), r("span", Gc, c(o(i).resultCode.value), 1)) : m("", !0),
                  L(c(o(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), ep = { class: "mod-icon" }, tp = { class: "mod-name kx-cut" }, np = { class: "mod-tags" }, op = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, ip = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, sp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-warn"
}, ap = { class: "hub-tag kx-tag-sm" }, lp = { class: "mod-org kx-cut" }, rp = ["title"], up = { class: "mod-desc kx-cut" }, Jo = /* @__PURE__ */ et({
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
      style: jt({ "--accent": o(Nn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", ep, [
        v(o(I), {
          icon: o(mn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      he((a(), r("span", tp, [
        L(c(o(fn)(n.value)), 1)
      ])), [
        [o(ze)]
      ]),
      u("span", np, [
        o(Kn)(n.value) ? (a(), r("span", op, "app")) : m("", !0),
        o(Dn)(n.value) ? (a(), r("span", ip, [
          v(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = L("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", sp, "deprecated")) : m("", !0),
        u("span", ap, c(n.value.latest_version || "—"), 1)
      ]),
      he((a(), r("span", lp, [
        L(c(o(Co)(n.value)), 1)
      ])), [
        [o(ze)]
      ]),
      u("span", {
        class: "mod-downloads",
        title: `${o(bn)(n.value.total_downloads)} downloads`
      }, [
        v(o(I), {
          icon: "tabler:download",
          class: "km-i-xs",
          "aria-hidden": "true"
        }),
        L(c(o(bn)(n.value.total_downloads)), 1)
      ], 8, rp),
      he((a(), r("span", up, [
        L(c(n.value.description), 1)
      ])), [
        [o(ze)]
      ])
    ], 4));
  }
}), dp = { class: "d-hero" }, cp = { class: "d-hero-icon" }, pp = { class: "km-min0" }, fp = { class: "d-hero-head" }, mp = { class: "d-hero-name kx-cut" }, bp = { class: "hub-tag kx-tag-sm" }, hp = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, vp = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-installed"
}, gp = {
  key: 2,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, yp = {
  key: 3,
  class: "hub-tag kx-tag-sm badge-warn"
}, kp = { class: "d-hero-org kx-cut" }, wp = { class: "d-hero-body" }, Sp = {
  key: 0,
  class: "d-hero-desc"
}, Cp = { class: "d-hero-actions" }, Ip = ["href"], _p = ["href"], $p = { class: "d-grid" }, xp = { class: "d-side" }, Op = { class: "d-block" }, Lp = { class: "d-row" }, zp = { class: "d-row-v kx-cut" }, Ap = {
  key: 0,
  class: "d-row"
}, Ep = { class: "d-row-v kx-cut" }, Mp = {
  key: 1,
  class: "d-row"
}, Pp = ["title"], Tp = {
  key: 2,
  class: "d-row"
}, Rp = { class: "d-row-v kx-cut" }, Dp = {
  key: 3,
  class: "d-row"
}, Vp = { class: "d-row-v kx-cut" }, Bp = {
  key: 4,
  class: "d-row"
}, Fp = { class: "d-row-v kx-cut" }, Up = {
  key: 5,
  class: "d-row"
}, Hp = { class: "d-row-v kx-cut" }, jp = {
  key: 6,
  class: "d-row"
}, Np = { class: "d-row-v kx-cut" }, Kp = {
  key: 0,
  class: "d-block"
}, qp = { class: "d-row" }, Wp = { class: "d-row-v kx-cut" }, Gp = {
  key: 0,
  class: "d-words d-used-by"
}, Zp = {
  key: 1,
  class: "d-block"
}, Yp = { class: "d-words" }, Xp = {
  key: 2,
  class: "d-block"
}, Jp = { class: "km-dep-list" }, Qp = { class: "km-trunc" }, ef = { class: "km-dim" }, tf = {
  key: 3,
  class: "d-block"
}, nf = { class: "d-words" }, of = { class: "d-main" }, sf = { class: "d-tabs" }, af = ["disabled"], lf = {
  key: 0,
  class: "km-dim"
}, rf = { class: "d-tab-body" }, uf = {
  key: 0,
  class: "km-loading"
}, df = {
  key: 0,
  class: "d-empty"
}, cf = {
  key: 1,
  class: "rm"
}, pf = {
  key: 2,
  class: "km-stack-lg"
}, ff = { key: 0 }, mf = { class: "d-block-title d-accent" }, bf = { class: "km-dim" }, hf = { class: "km-2col" }, vf = { class: "d-field-i" }, gf = { class: "km-grow km-min0" }, yf = { class: "d-cfg-name" }, kf = {
  key: 0,
  class: "d-cfg-desc"
}, wf = { key: 1 }, Sf = { class: "d-block-title" }, Cf = { class: "km-2col" }, If = { class: "d-field-i d-field-i-req" }, _f = { class: "km-grow km-min0" }, $f = { class: "d-cfg-name" }, xf = {
  key: 0,
  class: "d-cfg-desc"
}, Of = { class: "d-field-i d-field-i-req" }, Lf = { class: "km-grow km-min0" }, zf = { class: "d-cfg-name" }, Af = {
  key: 0,
  class: "d-cfg-desc"
}, Ef = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Mf = { class: "d-block-title" }, Pf = { key: 0 }, Tf = { class: "d-sub" }, Rf = { class: "d-words" }, Df = {
  key: 1,
  class: "km-muted"
}, Vf = {
  key: 1,
  class: "km-muted"
}, Bf = {
  key: 2,
  class: "km-stack"
}, Ff = { class: "km-group-head" }, Uf = { class: "km-dim" }, Hf = { class: "km-2col" }, jf = { class: "d-entry-name" }, Nf = { class: "d-entry-id" }, Kf = {
  key: 0,
  class: "km-muted"
}, qf = {
  key: 1,
  class: "d-vers"
}, Wf = { class: "d-ver-tag" }, Gf = {
  key: 0,
  class: "km-dim"
}, Zf = {
  key: 1,
  class: "km-dim km-inline"
}, Yf = {
  key: 2,
  class: "km-dim"
}, Xf = /* @__PURE__ */ et({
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
      detailInstall: C,
      closeDetail: O,
      versionMeta: _,
      detailTab: g,
      detailReadme: k,
      detailLoading: S,
      detailVersions: B,
      envVars: q,
      requirements: A,
      selectedInstalledDep: D,
      installedUsedBy: P,
      entryIcon: d,
      entryName: V,
      entryDesc: p,
      detailGroups: w,
      installsLocked: Y
    } = t.page, se = N(() => t.page.selected.value);
    return (le, z) => {
      const U = Re("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: jt({ "--accent": o(n) ? o(Nn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: z[0] || (z[0] = //@ts-ignore
          (...x) => o(O) && o(O)(...x))
        }, [
          v(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          z[4] || (z[4] = L(" Back to modules ", -1))
        ]),
        u("header", dp, [
          u("div", cp, [
            v(o(I), {
              icon: o(n) ? o(mn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", pp, [
            u("div", fp, [
              he((a(), r("h2", mp, [
                L(c(se.value.label), 1)
              ])), [
                [o(ze)]
              ]),
              u("span", bp, c(se.value.version || "—"), 1),
              o(Kn)(o(n)) ? (a(), r("span", hp, "app")) : m("", !0),
              se.value.installed ? (a(), r("span", vp, "installed")) : m("", !0),
              o(s) ? (a(), r("span", gp, [
                v(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                z[5] || (z[5] = L("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", yp, "deprecated")) : m("", !0)
            ]),
            he((a(), r("div", kp, [
              L(c(se.value.component), 1)
            ])), [
              [o(ze)]
            ])
          ]),
          u("div", wp, [
            se.value.description ? (a(), r("p", Sp, c(se.value.description), 1)) : m("", !0),
            u("div", Cp, [
              se.value.installed ? (a(), r(Z, { key: 0 }, [
                o(i) ? (a(), ie(o(ue), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(Y),
                  title: o(Y) ? "Modules are still installing" : void 0,
                  onClick: o(h)
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    z[6] || (z[6] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), ie(o(ue), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    z[7] || (z[7] = L(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), ie(o(ue), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(y)
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    z[8] || (z[8] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), ie(o(ue), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(b)
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    z[9] || (z[9] = L(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), ie(o(ue), {
                key: 1,
                size: "small",
                disabled: o(Y),
                title: o(Y) ? "Modules are still installing" : void 0,
                onClick: o(C)
              }, {
                default: ee(() => [
                  v(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  z[10] || (z[10] = L(" Install ", -1))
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
                z[11] || (z[11] = u("span", { class: "d-link-label" }, "Repository", -1))
              ], 8, Ip)) : m("", !0),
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
                z[12] || (z[12] = u("span", { class: "d-link-label" }, "Homepage", -1))
              ], 8, _p)) : m("", !0)
            ])
          ])
        ]),
        u("div", $p, [
          u("aside", xp, [
            u("section", Op, [
              u("div", Lp, [
                v(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[13] || (z[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                he((a(), r("span", zp, [
                  L(c(o(bn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(ze)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", Ap, [
                v(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[14] || (z[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                he((a(), r("span", Ep, [
                  L(c(o(n).favorites_count), 1)
                ])), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", Mp, [
                v(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[15] || (z[15] = u("span", { class: "d-row-k" }, "License", -1)),
                he((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  L(c(o(ci)(o(n).license)), 1)
                ], 8, Pp)), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", Tp, [
                v(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[16] || (z[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                he((a(), r("span", Rp, [
                  L(c(o(n).type), 1)
                ])), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", Dp, [
                v(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[18] || (z[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                he((a(), r("span", Vp, [...z[17] || (z[17] = [
                  L("Private", -1)
                ])])), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", Bp, [
                v(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[19] || (z[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                he((a(), r("span", Fp, [
                  L(c(o(ko)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(_)?.entry_count ? (a(), r("div", Up, [
                v(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[20] || (z[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                he((a(), r("span", Hp, [
                  L(c(o(_).entry_count), 1)
                ])), [
                  [o(ze)]
                ])
              ])) : m("", !0),
              o(_)?.size_bytes ? (a(), r("div", jp, [
                v(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[21] || (z[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                he((a(), r("span", Np, [
                  L(c(o(Jt)(o(_).size_bytes)), 1)
                ])), [
                  [o(ze)]
                ])
              ])) : m("", !0)
            ]),
            o(D) ? (a(), r("section", Kp, [
              z[23] || (z[23] = u("div", { class: "d-block-title" }, "In this workspace", -1)),
              u("div", qp, [
                v(o(I), {
                  icon: "tabler:id",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                z[22] || (z[22] = u("span", { class: "d-row-k" }, "Id", -1)),
                he((a(), r("span", Wp, [
                  L(c(o(D).id), 1)
                ])), [
                  [o(ze)]
                ])
              ]),
              o(P)(o(D)) ? (a(), r("p", Gp, c(o(P)(o(D)).replace(/^used/, "Used")), 1)) : m("", !0)
            ])) : m("", !0),
            (o(n)?.keywords || []).length ? (a(), r("section", Zp, [
              z[24] || (z[24] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Yp, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o(_)?.dependencies || []).length ? (a(), r("section", Xp, [
              z[25] || (z[25] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Jp, [
                (a(!0), r(Z, null, pe(o(_).dependencies, (x, X) => (a(), r("div", {
                  key: X,
                  class: "km-dep"
                }, [
                  u("span", Qp, c(x.org) + "/" + c(x.name), 1),
                  u("span", ef, c(x.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o(_)?.lua_modules || []).length ? (a(), r("section", tf, [
              z[26] || (z[26] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", nf, c(o(_).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", of, [
            u("div", sf, [
              u("button", {
                class: ne(["d-tab", { active: o(g) === "readme" }]),
                disabled: !o(k) && !o(S),
                onClick: z[1] || (z[1] = (x) => g.value = "readme")
              }, "Readme", 10, af),
              u("button", {
                class: ne(["d-tab", { active: o(g) === "overview" }]),
                onClick: z[2] || (z[2] = (x) => g.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: ne(["d-tab", { active: o(g) === "versions" }]),
                onClick: z[3] || (z[3] = (x) => g.value = "versions")
              }, [
                z[27] || (z[27] = L("Versions ", -1)),
                o(B).length ? (a(), r("span", lf, c(o(B).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", rf, [
              o(S) ? (a(), r("div", uf, [
                v(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                z[28] || (z[28] = L(" Loading… ", -1))
              ])) : o(g) === "readme" ? (a(), r(Z, { key: 1 }, [
                o(k) ? (a(), r("article", cf, [
                  v(U, { source: o(k) }, null, 8, ["source"])
                ])) : (a(), r("div", df, [
                  v(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  z[29] || (z[29] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(g) === "overview" ? (a(), r("div", pf, [
                o(q).length ? (a(), r("section", ff, [
                  u("div", mf, [
                    v(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    z[30] || (z[30] = L(" Environment ", -1)),
                    u("span", bf, c(o(q).length), 1)
                  ]),
                  z[31] || (z[31] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", hf, [
                    (a(!0), r(Z, null, pe(o(q), (x) => (a(), r("div", {
                      key: x.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", vf, [
                        v(o(I), {
                          icon: o(d)(x, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", gf, [
                        u("span", yf, c(o(V)(x)), 1),
                        o(p)(x) ? (a(), r("span", kf, c(o(p)(x)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(A).length || (o(_)?.requirements || []).length ? (a(), r("section", wf, [
                  u("div", Sf, [
                    v(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    z[32] || (z[32] = L(" Requires", -1))
                  ]),
                  z[33] || (z[33] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", Cf, [
                    o(A).length ? (a(!0), r(Z, { key: 0 }, pe(o(A), (x) => (a(), r("div", {
                      key: x.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", If, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", _f, [
                        u("span", $f, c(o(V)(x)), 1),
                        o(p)(x) ? (a(), r("span", xf, c(o(p)(x)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(Z, { key: 1 }, pe(o(_).requirements, (x, X) => (a(), r("div", {
                      key: X,
                      class: "d-field d-field-req"
                    }, [
                      u("span", Of, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", Lf, [
                        u("span", zf, c(x.name), 1),
                        x.description ? (a(), r("span", Af, c(x.description), 1)) : m("", !0),
                        x.default ? (a(), r("span", Ef, "default: " + c(x.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", Mf, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    z[34] || (z[34] = L(" Provides", -1))
                  ]),
                  se.value.installed ? o(w).length ? (a(), r("div", Bf, [
                    (a(!0), r(Z, null, pe(o(w), (x) => (a(), r("div", {
                      key: x.key
                    }, [
                      u("div", Ff, [
                        v(o(I), {
                          icon: x.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        L(" " + c(x.label) + " ", 1),
                        u("span", Uf, c(x.items.length), 1)
                      ]),
                      u("div", Hf, [
                        (a(!0), r(Z, null, pe(x.items, (X) => (a(), r("div", {
                          key: X.id,
                          class: "d-entry"
                        }, [
                          u("div", jf, c(X.meta && X.meta.title || o(V)(X)), 1),
                          u("div", Nf, c(X.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", Vf, "No registry entries.")) : (a(), r("div", Pf, [
                    (o(_)?.entry_kinds || []).length ? (a(), r(Z, { key: 0 }, [
                      u("p", Tf, "Publishes " + c(o(_).entry_count || o(_).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", Rf, c(o(_).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", Df, [...z[35] || (z[35] = [
                      L("See the ", -1),
                      u("strong", null, "Readme", -1),
                      L(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(Z, { key: 3 }, [
                o(B).length ? (a(), r("div", qf, [
                  (a(!0), r(Z, null, pe(o(B), (x) => (a(), r("div", {
                    key: x.version,
                    class: "d-ver-row"
                  }, [
                    u("span", Wf, c(x.version), 1),
                    x.create_time ? (a(), r("span", Gf, c(o(ko)(x.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    z[36] || (z[36] = u("span", { class: "km-grow" }, null, -1)),
                    x.download_count ? (a(), r("span", Zf, [
                      v(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      L(" " + c(o(bn)(x.download_count)), 1)
                    ])) : m("", !0),
                    x.size_bytes ? (a(), r("span", Yf, c(o(Jt)(x.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Kf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Jf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Qf = { class: "km-first-boot-title" }, em = {
  key: 0,
  class: "km-first-boot-msg"
}, tm = { class: "km-first-boot-list" }, nm = { class: "km-first-boot-name kx-cut" }, om = { class: "km-first-boot-state" }, im = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, sm = {
  key: 1,
  class: "km-first-boot-msg"
}, am = {
  key: 2,
  class: "km-first-boot-msg"
}, lm = {
  key: 3,
  class: "km-first-boot-msg"
}, rm = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, um = { class: "km-first-boot-title" }, dm = { class: "km-first-boot-list" }, cm = { class: "km-first-boot-name kx-cut" }, pm = { class: "km-first-boot-state" }, fm = {
  key: 0,
  class: "km-first-boot-msg"
}, mm = {
  key: 1,
  class: "km-first-boot-msg"
}, Qo = 3e3, bm = /* @__PURE__ */ et({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = Io(qn), s = T(null);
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
    }, C = N(() => {
      const g = t.run;
      return !g || g.status === "none" ? null : g.status === "running" ? g.active ? "running" : "interrupted" : (t.runRows || []).some((k) => k.status === "failed") ? "failed" : null;
    }), O = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function _() {
      try {
        const g = await n.firstBootStatus();
        if (l) return;
        s.value = g;
        const k = g.retryable === !1 && g.modules.length === 0;
        g.configured && g.status !== "completed" && !k ? (f = !0, b = g.status === "failed" ? Math.min(3e4, b * 2) : Qo, i = setTimeout(_, b)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout(_, b), b = Math.min(3e4, b * 2);
      }
    }
    return In(_), Hn(() => {
      l = !0, i && clearTimeout(i);
    }), (g, k) => (a(), r(Z, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Jf, [
        u("p", Qf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", em, c(s.value.message), 1)) : m("", !0),
        u("ul", tm, [
          (a(!0), r(Z, null, pe(s.value.modules, (S) => (a(), r("li", {
            key: S.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[S.status],
              class: ne(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            he((a(), r("span", nm, [
              L(c(S.component), 1)
            ])), [
              [o(ze)]
            ]),
            u("span", om, c(y[S.status]), 1),
            S.status === "failed" ? (a(), ie(Ao, {
              key: 0,
              code: S.code,
              detail: S.message
            }, null, 8, ["code", "detail"])) : S.message ? he((a(), r("span", im, [
              L(c(S.message), 1)
            ])), [
              [o(ze)]
            ]) : m("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", sm, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", am, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", lm, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
      ])) : m("", !0),
      C.value ? (a(), r("section", rm, [
        u("p", um, c(O[C.value]), 1),
        u("ul", dm, [
          (a(!0), r(Z, null, pe(e.runRows, (S) => (a(), r("li", {
            key: S.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[S.status],
              class: ne(["km-i", S.status === "installing" && C.value === "running" && "spin", `km-first-boot-${S.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            he((a(), r("span", cm, [
              L(c(S.component), 1)
            ])), [
              [o(ze)]
            ]),
            u("span", pm, c(S.needsSettings ? "Needs settings" : y[S.status]), 1),
            S.status === "failed" ? (a(), ie(Ao, {
              key: 0,
              code: S.code,
              detail: S.detail,
              missing: S.missing
            }, null, 8, ["code", "detail", "missing"])) : m("", !0)
          ]))), 128))
        ]),
        C.value === "running" ? (a(), r("p", fm, "Install and Update wait until these modules finish.")) : C.value === "interrupted" ? (a(), r("p", mm, "Open setup and resume the install to finish the rest.")) : m("", !0)
      ])) : m("", !0)
    ], 64));
  }
}), hm = { class: "km-hub-auth-panel" }, vm = { class: "km-hub-auth-row" }, gm = {
  key: 0,
  class: "km-hub-auth-meta"
}, ym = {
  key: 1,
  class: "km-hub-auth-meta"
}, km = {
  key: 2,
  class: "km-hub-auth-orgs"
}, wm = { class: "km-hub-auth-org-name" }, Sm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Cm = { class: "km-hub-auth-hint" }, Im = ["href"], _m = { class: "km-hub-auth-actions" }, $m = /* @__PURE__ */ et({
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
      hubExpiry: C,
      saveHubToken: O,
      clearHubToken: _
    } = t.page;
    return (g, k) => (a(), r("div", hm, [
      k[5] || (k[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: ne(["km-hub-auth-active", o(y) && "is-expired"])
      }, [
        u("div", vm, [
          v(o(I), {
            icon: o(y) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: ne(["km-i-sm", o(y) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            L(c(o(y) ? "Token expired" : "Token active"), 1),
            o(b) ? (a(), r(Z, { key: 0 }, [
              k[2] || (k[2] = L(" — ", -1)),
              u("strong", null, c(o(b)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", gm, c(o(s).registry), 1)) : m("", !0),
        o(C) ? (a(), r("div", ym, "Expires " + c(o(C)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", km, [
          k[3] || (k[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(Z, null, pe(o(f), (S) => (a(), r("div", {
            key: S.id || S.name,
            class: "km-hub-auth-org"
          }, [
            v(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", wm, c(S.display_name || S.name), 1),
            S.role ? (a(), r("span", Sm, c(S.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", Cm, [
        L(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(Z, { key: 0 }, [
          L("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, Im)
      ]),
      he(u("input", {
        "onUpdate:modelValue": k[0] || (k[0] = (S) => At(i) ? i.value = S : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: k[1] || (k[1] = ss(
          //@ts-ignore
          (...S) => o(O) && o(O)(...S),
          ["enter"]
        ))
      }, null, 544), [
        [ui, o(i)]
      ]),
      u("div", _m, [
        v(o(ue), {
          size: "small",
          disabled: o(l),
          onClick: o(O)
        }, {
          default: ee(() => [
            v(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: ne(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            L(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), ie(o(ue), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o(_)
        }, {
          default: ee(() => [
            v(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            k[4] || (k[4] = L(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), xm = { class: "km" }, Om = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, Lm = {
  key: 2,
  class: "km-denied"
}, zm = { class: "km-denied-box" }, Am = {
  key: 3,
  class: "km-scroll"
}, Em = {
  key: 1,
  class: "km-list"
}, Mm = { class: "km-controls km-sec-bar-toolbar" }, Pm = { class: "km-actions" }, Tm = { class: "km-actions-note" }, Rm = { key: 0 }, Dm = {
  key: 1,
  class: "km-msg km-msg-err"
}, Vm = {
  key: 2,
  class: "km-msg km-msg-warn"
}, Bm = {
  key: 3,
  class: "km-msg km-msg-err"
}, Fm = {
  key: 4,
  class: "km-loading km-center",
  role: "status"
}, Um = { key: 0 }, Hm = { class: "hub-section-head" }, jm = { class: "mod-grid" }, Nm = { class: "mod-list" }, Km = { class: "hub-section-head" }, qm = { class: "hub-section-title" }, Wm = { class: "hub-section-sub" }, Gm = { class: "mod-grid" }, Zm = { class: "mod-list" }, Ym = {
  key: 0,
  class: "km-installed"
}, Xm = ["aria-expanded"], Jm = { class: "km-sub kx-cut" }, Qm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, eb = {
  key: 0,
  class: "km-msg km-msg-info inst-progress",
  role: "status",
  "aria-live": "polite"
}, tb = {
  key: 0,
  class: "km-elapsed"
}, nb = {
  key: 1,
  class: "km-msg km-msg-err km-mb"
}, ob = {
  key: 2,
  class: "inst-toolbar"
}, ib = {
  key: 3,
  class: "inst-grid"
}, sb = { class: "inst-list" }, ab = ["onClick"], lb = { class: "inst-icon" }, rb = { class: "inst-main" }, ub = { class: "inst-head" }, db = { class: "inst-name kx-cut" }, cb = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, pb = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, fb = ["title"], mb = { class: "inst-text kx-cut" }, bb = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, hb = { class: "hub-tag kx-tag-sm inst-ver" }, vb = { class: "inst-migs" }, gb = { class: "inst-actions" }, yb = ["disabled", "aria-label", "onClick"], kb = ["disabled", "aria-label", "onClick"], wb = ["title", "aria-label"], Sb = ["aria-label", "onClick"], Cb = ["title", "aria-label"], Ib = { class: "km-modal-body" }, _b = { class: "km-uninstall-target" }, $b = { class: "km-mono" }, xb = { class: "km-dim" }, Ob = {
  key: 0,
  class: "km-msg km-msg-err"
}, Lb = {
  key: 0,
  class: "km-code"
}, zb = {
  key: 1,
  class: "km-mt"
}, Ab = {
  key: 1,
  class: "km-msg km-msg-info"
}, Eb = {
  key: 2,
  class: "km-running"
}, Mb = {
  key: 3,
  class: "km-uninstall-preview"
}, Pb = {
  key: 0,
  class: "km-msg"
}, Tb = {
  key: 1,
  class: "km-preview-block"
}, Rb = { class: "km-mono" }, Db = { class: "km-dim" }, Vb = {
  key: 2,
  class: "km-preview-block"
}, Bb = { class: "km-mono" }, Fb = { class: "km-dim" }, Ub = {
  key: 3,
  class: "km-preview-block"
}, Hb = { class: "km-mono" }, jb = { class: "km-dim" }, Nb = {
  key: 4,
  class: "km-ledger"
}, Kb = { class: "km-ledger-step" }, qb = { class: "km-grow" }, Wb = { class: "km-chip" }, Gb = {
  key: 0,
  class: "km-ledger-msg"
}, Zb = {
  key: 5,
  class: "km-running"
}, Yb = { class: "km-grow km-running-label" }, Xb = { class: "km-dim" }, Jb = 168, Qb = /* @__PURE__ */ et({
  __name: "modules",
  setup(e) {
    const t = Cr(), {
      LABEL: n,
      UNINSTALL_MIGRATION_OPTIONS: s,
      initialLoading: i,
      accessDenied: l,
      statusBanner: f,
      hubConnected: b,
      hubError: h,
      hubTokenExpired: y,
      hubTokenActionLabel: C,
      showTokenPanel: O,
      selected: _,
      openDetail: g,
      installed: k,
      installedFilter: S,
      installedKindFilter: B,
      installedTotal: q,
      updateScanLoading: A,
      scanProgress: D,
      updateStage: P,
      updateElapsedSec: d,
      updateProgressLabel: V,
      updateAllRunning: p,
      updateAllError: w,
      availableUpdates: Y,
      installedLoading: se,
      installedError: le,
      installedOpen: z,
      catalog: U,
      catalogLoading: x,
      catalogError: X,
      browseFilter: fe,
      sortBy: ge,
      availableItems: Ce,
      featured: _e,
      sortedItems: Me,
      visibleInstalled: ke,
      catalogItemFor: Xe,
      installedAccent: lt,
      installedIcon: R,
      installedIsRoot: K,
      installedIsPrivate: J,
      installedRole: ae,
      installedSummary: te,
      installedCanUpdate: ce,
      installedUpdateDisabledReason: we,
      installedCanUninstall: re,
      installedUninstallDisabledReason: Pe,
      installedMigrationSummary: Je,
      updateInfoForDep: Te,
      updateStatusLabel: rt,
      updateStatusIcon: _t,
      updateStatusBusy: Ve,
      scanInstalledUpdates: $t,
      updateInstalledDependency: kt,
      updateAllAvailable: wt,
      refreshAll: Pt,
      installTarget: $,
      closeInstallDialog: M,
      onInstallChanged: F,
      openUpdateDialog: Q,
      uninstallDialogOpen: oe,
      uninstallDep: me,
      uninstallPolicy: be,
      uninstallRunning: Ae,
      uninstallPreviewLoading: Ue,
      uninstallPreview: Oe,
      uninstallExecution: ut,
      uninstallCode: dt,
      uninstallError: He,
      uninstallRequiredBy: Ie,
      uninstallBlockedReason: tt,
      uninstallActionBlockedReason: ct,
      uninstallPhase: Le,
      uninstallElapsedSec: Ge,
      installRun: nt,
      installsLocked: Tt,
      openUninstallDialog: Nt,
      previewUninstall: Kt,
      executionStepLabel: tn,
      runUninstall: nn
    } = t, Rt = N(() => p.value || Y.value.length > 0);
    function xt(Ze) {
      const j = Te(Ze);
      return !!(j && j.status !== "current");
    }
    const Dt = T(null), Ee = T(null), Qe = N(() => [
      { label: "Refresh", action: () => {
        Pt();
      }, disabled: se.value || x.value },
      ...Rt.value ? [{ label: "Scan updates again", action: () => {
        $t();
      }, disabled: A.value || p.value || se.value }] : [],
      { label: C.value, action: ot }
    ]);
    function St() {
      const Ze = Dt.value?.getBoundingClientRect();
      Ze && (Ee.value = { x: Ze.right - Jb, y: Ze.bottom + 4 });
    }
    function ot() {
      O.value = !0;
    }
    return (Ze, j) => (a(), r("div", xm, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: ne(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", Om, [
        v(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        j[10] || (j[10] = L(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", Lm, [
        u("div", zm, [
          v(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          j[11] || (j[11] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          j[12] || (j[12] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", Am, [
        o(_) ? (a(), ie(Xf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", Em, [
          v(bm, {
            run: o(nt).run.value,
            "run-rows": o(nt).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", Mm, [
              v(jo, {
                modelValue: o(fe),
                "onUpdate:modelValue": j[0] || (j[0] = (E) => At(fe) ? fe.value = E : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(Mn), {
                modelValue: o(ge),
                "onUpdate:modelValue": j[1] || (j[1] = (E) => At(ge) ? ge.value = E : null),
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
              u("div", Pm, [
                u("span", Tm, c(o(Y).length ? `${o(Y).length} update${o(Y).length === 1 ? "" : "s"} available` : `${o(q)} installed`), 1),
                Rt.value ? (a(), ie(o(ue), {
                  key: 0,
                  size: "small",
                  disabled: o(Tt) || o(p) || o(A),
                  onClick: o(wt)
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: o(p) ? "tabler:loader-2" : "tabler:download",
                      class: ne(["km-i", o(p) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    j[13] || (j[13] = L(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), ie(o(ue), {
                  key: 1,
                  size: "small",
                  disabled: o(A) || o(se) || o(q) === 0,
                  onClick: o($t)
                }, {
                  default: ee(() => [
                    v(o(I), {
                      icon: o(A) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ne(["km-i", o(A) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    L(" " + c(o(A) && o(D) ? `Scanning ${o(D).done} / ${o(D).total}…` : "Scan updates"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: Dt,
                  class: "km-more"
                }, [
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!Ee.value,
                    onClick: St
                  }, {
                    icon: ee(({ class: E }) => [
                      v(o(I), {
                        icon: "tabler:dots",
                        class: ne(E),
                        "aria-hidden": "true"
                      }, null, 8, ["class"])
                    ]),
                    _: 1
                  }, 8, ["aria-expanded"])
                ], 512)
              ])
            ]),
            o(w) ? (a(), r("div", {
              key: 0,
              class: ne(["km-msg", o(w).kind === "warn" ? "km-msg-warn" : "km-msg-err"]),
              role: "alert"
            }, [
              v(o(I), {
                icon: o(w).kind === "warn" ? "tabler:alert-triangle" : "tabler:alert-circle",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              u("span", null, [
                L(c(o(w).message) + " ", 1),
                o(w).code ? (a(), r("code", Rm, "(" + c(o(w).code) + ")", 1)) : m("", !0)
              ])
            ], 2)) : m("", !0),
            o(h) ? (a(), r("div", Dm, c(o(h)), 1)) : m("", !0),
            !o(b) && o(y) ? (a(), r("div", Vm, [
              j[15] || (j[15] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(ue), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: ot
              }, {
                default: ee(() => [...j[14] || (j[14] = [
                  L("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(X) ? (a(), r("div", Bm, c(o(X)), 1)) : m("", !0),
            o(x) || o(se) ? (a(), r("div", Fm, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              j[16] || (j[16] = L(" Loading the catalog… ", -1))
            ])) : o(Ce).length > 0 ? (a(), r(Z, { key: 5 }, [
              o(_e).length ? (a(), r("div", Um, [
                u("div", Hm, [
                  v(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  j[17] || (j[17] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  j[18] || (j[18] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", jm, [
                  u("div", Nm, [
                    (a(!0), r(Z, null, pe(o(_e), (E) => (a(), ie(Jo, {
                      key: o(Bn)(E),
                      class: "feat-card",
                      module: E,
                      onOpen: (Be) => o(g)(E)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              u("div", null, [
                u("div", Km, [
                  v(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", qm, c(o(_e).length ? "All modules" : "Available"), 1),
                  u("span", Wm, c(o(Ce).length) + " available", 1)
                ]),
                u("div", Gm, [
                  u("div", Zm, [
                    (a(!0), r(Z, null, pe(o(Me), (E) => (a(), ie(Jo, {
                      key: o(Bn)(E),
                      class: "mod-card",
                      module: E,
                      onOpen: (Be) => o(g)(E)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])
            ], 64)) : !o(X) && o(U).length === 0 ? (a(), ie(zn, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: ot
            }, null, 8, ["title", "hint", "cta"])) : !o(X) && o(fe) ? (a(), ie(zn, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(X) ? m("", !0) : (a(), ie(zn, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(k).length > 0 || o(le) ? (a(), r("section", Ym, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": o(z),
              onClick: j[2] || (j[2] = (E) => z.value = !o(z))
            }, [
              v(o(I), {
                icon: o(z) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              j[19] || (j[19] = u("span", { class: "km-h2" }, "Installed", -1)),
              he((a(), r("span", Jm, [
                L(c(o(ke).length), 1),
                o(ke).length !== o(q) ? (a(), r(Z, { key: 0 }, [
                  L(" of " + c(o(q)), 1)
                ], 64)) : m("", !0),
                L(" module" + c(o(ke).length === 1 ? "" : "s"), 1)
              ])), [
                [o(ze)]
              ]),
              o(Y).length ? (a(), r("span", Qm, c(o(Y).length) + " update" + c(o(Y).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Xm),
            o(z) ? (a(), r(Z, { key: 0 }, [
              (o(A) || o(p)) && o(V) ? (a(), r("div", eb, [
                v(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                u("span", null, c(o(V)), 1),
                o(d) > 0 ? (a(), r("span", tb, c(o(d)) + "s", 1)) : m("", !0)
              ])) : m("", !0),
              o(le) ? (a(), r("div", nb, c(o(le)), 1)) : m("", !0),
              o(k).length > 0 ? (a(), r("div", ob, [
                v(jo, {
                  modelValue: o(S),
                  "onUpdate:modelValue": j[3] || (j[3] = (E) => At(S) ? S.value = E : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(Mn), {
                  modelValue: o(B),
                  "onUpdate:modelValue": j[4] || (j[4] = (E) => At(B) ? B.value = E : null),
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
              o(ke).length > 0 ? (a(), r("div", ib, [
                u("div", sb, [
                  (a(!0), r(Z, null, pe(o(ke), (E) => (a(), r("button", {
                    key: E.id,
                    class: ne(["inst-row", xt(E) && "has-update"]),
                    style: jt({ "--accent": o(lt)(E) }),
                    onClick: (Be) => o(g)(E)
                  }, [
                    u("span", lb, [
                      v(o(I), {
                        icon: o(R)(E),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", rb, [
                      u("span", ub, [
                        he((a(), r("span", db, [
                          L(c(E.component), 1)
                        ])), [
                          [o(ze)]
                        ]),
                        o(Kn)(o(Xe)(E.component)) ? (a(), r("span", cb, "app")) : m("", !0),
                        u("span", {
                          class: ne(["hub-tag kx-tag-sm", o(K)(E) && "inst-common badge-installed"])
                        }, c(o(ae)(E)), 3),
                        o(J)(E) ? (a(), r("span", pb, [
                          v(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          j[20] || (j[20] = L("private", -1))
                        ])) : m("", !0),
                        E.source ? (a(), r("span", {
                          key: 2,
                          class: ne(["hub-tag kx-tag-sm", E.source === "hub" && "inst-common"])
                        }, c(E.source), 3)) : m("", !0),
                        xt(E) ? (a(), r("span", {
                          key: 3,
                          class: ne(["hub-tag kx-tag-sm inst-update", o(Te)(E)?.status]),
                          title: o(Te)(E)?.message || ""
                        }, [
                          v(o(I), {
                            icon: o(_t)(E),
                            class: ne(o(Ve)(E) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          L(c(o(rt)(E)), 1)
                        ], 10, fb)) : m("", !0)
                      ]),
                      he((a(), r("span", mb, [
                        L(c(o(te)(E)), 1)
                      ])), [
                        [o(ze)]
                      ]),
                      o(Te)(E)?.message ? he((a(), r("span", bb, [
                        L(c(o(Te)(E)?.message), 1)
                      ])), [
                        [o(ze)]
                      ]) : m("", !0)
                    ]),
                    u("span", hb, c(o(gt)(E)), 1),
                    u("span", vb, c(o(Je)(E)), 1),
                    u("div", gb, [
                      o(Te)(E)?.status === "available" || o(Ve)(E) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Tt) || o(Ve)(E) || o(p),
                        "aria-label": `Update ${E.component}`,
                        onClick: Ut((Be) => o(kt)(E), ["stop"])
                      }, [
                        v(o(I), {
                          icon: o(_t)(E),
                          class: ne(["km-i", o(Ve)(E) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, yb)) : o(ce)(E) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(Tt) || o(p),
                        "aria-label": `Open update planner for ${E.component}`,
                        onClick: Ut((Be) => o(Q)(E), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, kb)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(we)(E),
                        "aria-label": `Cannot update ${E.component}: ${o(we)(E)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, wb)),
                      o(re)(E) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${E.component}`,
                        onClick: Ut((Be) => o(Nt)(E), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Sb)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(Pe)(E),
                        "aria-label": `Cannot uninstall ${E.component}: ${o(Pe)(E)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, Cb))
                    ]),
                    v(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, ab))), 128))
                ])
              ])) : o(k).length > 0 ? (a(), ie(zn, {
                key: 4,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      Ee.value ? (a(), ie(Zl, {
        key: 4,
        x: Ee.value.x,
        y: Ee.value.y,
        items: Qe.value,
        onClose: j[5] || (j[5] = (E) => Ee.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      v(Li, {
        open: o(O),
        "onUpdate:open": j[6] || (j[6] = (E) => At(O) ? O.value = E : null),
        anchor: Dt.value,
        align: "right",
        width: 300
      }, {
        default: ee(() => [
          v($m, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o($) ? (a(), ie(Qc, {
        key: 5,
        open: !0,
        mode: o($).mode,
        component: o($).component,
        version: o($).version,
        "current-id": o($).currentId,
        "catalog-item": o($).catalogItem,
        "installed-dep": o($).installedDep,
        onClose: o(M),
        onChanged: o(F)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      v(o(gi), {
        visible: o(oe),
        "onUpdate:visible": j[9] || (j[9] = (E) => At(oe) ? oe.value = E : null),
        modal: "",
        closable: !o(Ae),
        "dismissable-mask": !o(Ae),
        "close-on-escape": !o(Ae),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...j[21] || (j[21] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          v(o(ue), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(Ae),
            onClick: j[8] || (j[8] = (E) => oe.value = !1)
          }, {
            default: ee(() => [...j[34] || (j[34] = [
              L("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(Ae) || o(Ue),
            onClick: o(Kt)
          }, {
            default: ee(() => [
              v(o(I), {
                icon: o(Ue) ? "tabler:loader-2" : "tabler:eye",
                class: ne(["km-i", o(Ue) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              j[35] || (j[35] = L(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(ue), {
            size: "small",
            severity: "danger",
            disabled: !!o(ct),
            title: o(ct) || void 0,
            onClick: o(nn)
          }, {
            default: ee(() => [
              v(o(I), {
                icon: o(Ae) ? "tabler:loader-2" : "tabler:trash",
                class: ne(["km-i", o(Ae) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              j[36] || (j[36] = L(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", Ib, [
            u("p", _b, [
              j[22] || (j[22] = L(" Uninstall ", -1)),
              u("code", $b, c(o(me)?.component), 1),
              u("span", xb, "(" + c(o(me)?.id) + ")", 1)
            ]),
            u("div", null, [
              j[23] || (j[23] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(Mn), {
                modelValue: o(be),
                "onUpdate:modelValue": j[7] || (j[7] = (E) => At(be) ? be.value = E : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              j[24] || (j[24] = u("p", { class: "km-req-desc" }, [
                L("Default "),
                u("code", { class: "km-mono" }, "block"),
                L(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                L(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(He) ? (a(), r("div", Ob, [
              o(dt) ? (a(), r("span", Lb, c(o(dt)), 1)) : m("", !0),
              L(c(o(He)) + " ", 1),
              o(Ie).length ? (a(), r("div", zb, "required by: " + c(o(Ie).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(tt) ? (a(), r("div", Ab, [
              j[25] || (j[25] = u("strong", null, "Uninstall blocked:", -1)),
              L(" " + c(o(tt)), 1)
            ])) : m("", !0),
            o(Ue) ? (a(), r("div", Eb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              j[26] || (j[26] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Oe) ? (a(), r("div", Mb, [
              o(Oe).warnings?.length ? (a(), r("div", Pb, [
                (a(!0), r(Z, null, pe(o(Oe).warnings, (E) => (a(), r("div", { key: E }, c(E), 1))), 128))
              ])) : m("", !0),
              o(Oe).removed?.length ? (a(), r("div", Tb, [
                j[28] || (j[28] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(Z, null, pe(o(Oe).removed, (E) => (a(), r("div", {
                  key: E.name || E.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", Rb, c(E.name || E.component), 1),
                  j[27] || (j[27] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Db, c(E.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Oe).kept?.length ? (a(), r("div", Vb, [
                j[30] || (j[30] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(Z, null, pe(o(Oe).kept, (E) => (a(), r("div", {
                  key: E.name || E.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Bb, c(E.name || E.component), 1),
                  j[29] || (j[29] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Fb, c(E.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Oe).kept_under_uncertainty?.length ? (a(), r("div", Ub, [
                j[32] || (j[32] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(Z, null, pe(o(Oe).kept_under_uncertainty, (E) => (a(), r("div", {
                  key: E.name || E.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Hb, c(E.name || E.component), 1),
                  j[31] || (j[31] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", jb, c(E.reason || E.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(ut).length ? (a(), r("div", Nb, [
              j[33] || (j[33] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(Z, null, pe(o(ut), (E, Be) => (a(), r("div", {
                key: `${E.step}-${Be}`,
                class: ne(["km-ledger-row", E.status === "failed" || E.status === "rollback_failed" ? "km-ledger-bad" : E.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Kb, c(Be + 1), 1),
                u("span", qb, c(o(tn)(E)), 1),
                u("span", Wb, c(E.status), 1),
                E.message ? (a(), r("span", Gb, c(E.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(Ae) ? (a(), r("div", Zb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Yb, c(o(Le)), 1),
              u("span", Xb, c(o(Ge)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), ah = {
  rootComponent: Qb,
  plugins: [es]
};
export {
  ah as mountConfig
};
//# sourceMappingURL=lazy-mount-VjXZa6u1.js.map
