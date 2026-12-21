import { s as Ot, B as ht, a as ti, b as Xt, c as en, f as ut, R as yo, L as ni, d as Ee, v as Yt, e as Mi, U as Ti, I as xo, g as Pi, r as oi, h as Ri, i as ii, j as si, C as Di, k as Vi, S as ai, _ as Bi, x as Qt, m as Fi, z as li, n as Rn, o as ln, T as rn, F as Hi, M as Oo, p as Ui, q as ji, Y as Ni, t as Ki, u as qi, D as Wi, O as Gi, $ as Zi, J as Yi, w as Zt, y as Xi, P as Ji } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as Y, createElementVNode as u, renderSlot as ce, createTextVNode as x, toDisplayString as c, resolveComponent as Le, resolveDirective as ko, withDirectives as me, createBlock as le, resolveDynamicComponent as fn, withCtx as te, createCommentVNode as m, normalizeClass as ne, computed as j, createVNode as v, Transition as ri, Fragment as X, renderList as de, normalizeProps as Qi, createSlots as ui, withModifiers as Ft, defineComponent as Ge, unref as o, ref as R, watch as Te, nextTick as Ht, onMounted as In, onBeforeUnmount as jn, normalizeStyle as Ut, onUnmounted as wo, useId as es, vModelText as di, vShow as un, vModelCheckbox as ts, withKeys as ns, isRef as $t } from "vue";
import { Icon as I } from "@iconify/vue";
import { s as os, m as Dn, r as dt, a as So, b as mn, c as Vn, K as Ke, e as Me, d as io, f as is, i as Lo, u as ss, g as zo, h as as, j as Ao, k as Eo, l as pn, n as ls, o as rs, p as us, q as ds, t as ci, v as Co, w as cs, x as bn, y as Nn, z as An, A as be, B as ps, C as fs, D as ms, E as bs, F as hs, G as Kn, H as Bn, I as Io, J as Jt, _ as Mo } from "./InstallFailure.vue_vue_type_script_setup_true_lang-B3DAfR4Z.js";
import { api as qn, loadByTagName as pi, host as fi, on as vs } from "@wippy-fe/proxy";
var Wn = {
  name: "SpinnerIcon",
  extends: Ot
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
    if (typeof e == "string") return so(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? so(e, t) : void 0;
  }
}
function ws(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ss(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Cs(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
Wn.render = Cs;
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
      "p-badge-circle": Xt(n.value) && String(n.value).length === 1,
      "p-badge-dot": ti(n.value) && !s.$slots.default,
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
  style: $s,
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
function To(e, t, n) {
  return (t = Os(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Os(e) {
  var t = Ls(e, "string");
  return hn(t) == "symbol" ? t : t + "";
}
function Ls(e, t) {
  if (hn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (hn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var mi = {
  name: "Badge",
  extends: xs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ut(To(To({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, zs = ["data-p"];
function As(e, t, n, s, i, l) {
  return a(), r("span", Y({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ce(e.$slots, "default", {}, function() {
    return [x(c(e.value), 1)];
  })], 16, zs);
}
mi.render = As;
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
function vn(e) {
  "@babel/helpers - typeof";
  return vn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, vn(e);
}
function rt(e, t, n) {
  return (t = Ms(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ms(e) {
  var t = Ts(e, "string");
  return vn(t) == "symbol" ? t : t + "";
}
function Ts(e, t) {
  if (vn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (vn(s) != "object") return s;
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
  style: Rs,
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
function Ue(e, t, n) {
  return (t = Vs(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Vs(e) {
  var t = Bs(e, "string");
  return gn(t) == "symbol" ? t : t + "";
}
function Bs(e, t) {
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
      return ti(this.fluid) ? !!this.$pcFluid : this.fluid;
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
    SpinnerIcon: Wn,
    Badge: mi
  },
  directives: {
    ripple: yo
  }
}, Fs = ["data-p"], Hs = ["data-p"];
function Us(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon"), b = Le("Badge"), h = ko("ripple");
  return e.asChild ? ce(e.$slots, "default", {
    key: 1,
    class: ne(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : me((a(), le(fn(e.as), Y({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: te(function() {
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
          }, e.ptm("icon")), null, 16, Fs)) : m("", !0)];
        }), e.label ? (a(), r("span", Y({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Hs)) : m("", !0), e.badge ? (a(), le(b, {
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
ue.render = Us;
var _o = {
  name: "TimesIcon",
  extends: Ot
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
    if (typeof e == "string") return ao(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ao(e, t) : void 0;
  }
}
function qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ws(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Gs(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
_o.render = Gs;
var bi = {
  name: "WindowMaximizeIcon",
  extends: Ot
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
    if (typeof e == "string") return lo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? lo(e, t) : void 0;
  }
}
function Js(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Qs(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function ea(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
bi.render = ea;
var hi = {
  name: "WindowMinimizeIcon",
  extends: Ot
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
    if (typeof e == "string") return ro(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ro(e, t) : void 0;
  }
}
function ia(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function sa(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function aa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
hi.render = aa;
var la = ht.extend({
  name: "focustrap-directive"
}), ra = Mi.extend({
  style: la
});
function yn(e) {
  "@babel/helpers - typeof";
  return yn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, yn(e);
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
      ua(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Po(Object(n)).forEach(function(s) {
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
  return yn(t) == "symbol" ? t : t + "";
}
function ca(e, t) {
  if (yn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (yn(s) != "object") return s;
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
            var k = function(O) {
              var $ = xo(O) ? xo(O, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? O : Yt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Yt(O);
              return Xt($) ? $ : O.nextSibling && k(O.nextSibling);
            };
            Ee(k(h.nextSibling));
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
        value: Ro(Ro({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var s = n.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, h = s.autoFocus, k = h === void 0 ? !1 : h, S = Yt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !S && (S = Yt(t, this.getComputedSelector(b))), Ee(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Yt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Ee(l);
    },
    onLastHiddenElementFocus: function(t) {
      var n, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? ni(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Ee(l);
    },
    createHiddenFocusableElements: function(t, n) {
      var s = this, i = n.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, h = b === void 0 ? "" : b, k = i.lastFocusableSelector, S = k === void 0 ? "" : k, O = function(C) {
        return Ti("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: C?.bind(s)
        });
      }, $ = O(this.onFirstHiddenElementFocus), g = O(this.onLastHiddenElementFocus);
      $.$_pfocustrap_lasthiddenfocusableelement = g, $.$_pfocustrap_focusableselector = h, $.setAttribute("data-pc-section", "firstfocusableelement"), g.$_pfocustrap_firsthiddenfocusableelement = $, g.$_pfocustrap_focusableselector = S, g.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend($), t.append(g);
    }
  }
});
function Do() {
  Ri({
    variableName: oi("scrollbar.width").name
  });
}
function Vo() {
  Pi({
    variableName: oi("scrollbar.width").name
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
  style: ha,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, vi = {
  name: "Dialog",
  extends: va,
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
      this.modal && !this.isUnstyled && Fi(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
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
      }, n = this.$slots.footer && t(this.footerContainer);
      n || (n = this.$slots.header && t(this.headerContainer), n || (n = this.$slots.default && t(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Ee(n, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Do() : Vo());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Do();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Vo();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Bi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && ai(document.body, {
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
          var s = si(t.container), i = Di(t.container), l = n.pageX - t.lastPageX, f = n.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), h = b.left + l, k = b.top + f, S = Vi(), O = getComputedStyle(t.container), $ = parseFloat(O.marginLeft), g = parseFloat(O.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (h >= t.minX && h + s < S.width && (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px"), k >= t.minY && k + i < S.height && (t.lastPageY = n.pageY, t.container.style.top = k - g + "px")) : (t.lastPageX = n.pageX, t.container.style.left = h - $ + "px", t.lastPageY = n.pageY, t.container.style.top = k - g + "px");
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
    ripple: yo,
    focustrap: pa
  },
  components: {
    Button: ue,
    Portal: ii,
    WindowMinimizeIcon: hi,
    WindowMaximizeIcon: bi,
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
function Bo(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), n.push.apply(n, s);
  }
  return n;
}
function Fo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bo(Object(n), !0).forEach(function(s) {
      ga(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bo(Object(n)).forEach(function(s) {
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
  return kn(t) == "symbol" ? t : t + "";
}
function ka(e, t) {
  if (kn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (kn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wa = ["data-p"], Sa = ["aria-labelledby", "aria-modal", "data-p"], Ca = ["id"], Ia = ["data-p"];
function _a(e, t, n, s, i, l) {
  var f = Le("Button"), b = Le("Portal"), h = ko("focustrap");
  return a(), le(b, {
    appendTo: e.appendTo
  }, {
    default: te(function() {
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
      }, e.ptm("mask")), [v(ri, Y({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: te(function() {
          return [e.visible ? me((a(), r("div", Y({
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
            }, e.ptm("title")), c(e.header), 17, Ca)) : m("", !0)];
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
              icon: te(function(k) {
                return [ce(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), le(fn(l.maximizeIconComponent), Y({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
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
              icon: te(function(k) {
                return [ce(e.$slots, "closeicon", {}, function() {
                  return [(a(), le(fn(e.closeIcon ? "span" : "TimesIcon"), Y({
                    class: [e.closeIcon, k.class]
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
          }, Fo(Fo({}, e.contentProps), e.ptm("content"))), [ce(e.$slots, "default")], 16, Ia), e.footer || e.$slots.footer ? (a(), r("div", Y({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ce(e.$slots, "footer", {}, function() {
            return [x(c(e.footer), 1)];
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
vi.render = _a;
var gi = {
  name: "BlankIcon",
  extends: Ot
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
    if (typeof e == "string") return uo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? uo(e, t) : void 0;
  }
}
function La(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function za(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Aa(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
gi.render = Aa;
var yi = {
  name: "CheckIcon",
  extends: Ot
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
    if (typeof e == "string") return co(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? co(e, t) : void 0;
  }
}
function Pa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ra(e) {
  if (Array.isArray(e)) return co(e);
}
function co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Da(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
yi.render = Da;
var ki = {
  name: "ChevronDownIcon",
  extends: Ot
};
function Va(e) {
  return Ua(e) || Ha(e) || Fa(e) || Ba();
}
function Ba() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fa(e, t) {
  if (e) {
    if (typeof e == "string") return po(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? po(e, t) : void 0;
  }
}
function Ha(e) {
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
function ja(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
ki.render = ja;
var wi = {
  name: "SearchIcon",
  extends: Ot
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
    if (typeof e == "string") return fo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? fo(e, t) : void 0;
  }
}
function Wa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ga(e) {
  if (Array.isArray(e)) return fo(e);
}
function fo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function Za(e, t, n, s, i, l) {
  return a(), r("svg", Y({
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
wi.render = Za;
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
  extends: en,
  style: Ja,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Si = {
  name: "IconField",
  extends: Qa,
  inheritAttrs: !1
};
function el(e, t, n, s, i, l) {
  return a(), r("div", Y({
    class: e.cx("root")
  }, e.ptmi("root")), [ce(e.$slots, "default")], 16);
}
Si.render = el;
var tl = {
  root: "p-inputicon"
}, nl = ht.extend({
  name: "inputicon",
  classes: tl
}), ol = {
  name: "BaseInputIcon",
  extends: en,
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
}, Ci = {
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
  return a(), r("span", Y({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ce(e.$slots, "default")], 16);
}
Ci.render = il;
var Ii = {
  name: "BaseInput",
  extends: os,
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
  extends: Ii,
  style: ll,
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
function ul(e, t, n) {
  return (t = dl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function dl(e) {
  var t = cl(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function cl(e, t) {
  if (wn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _i = {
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
      return Y(this.ptmi("root", {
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
  }, l.attrs), null, 16, pl);
}
_i.render = fl;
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
`, Ho = ht.extend({
  name: "virtualscroller",
  css: bl,
  style: ml
}), hl = {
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
  style: Ho,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Ho.loadCSS({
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
function dn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Uo(Object(n), !0).forEach(function(s) {
      $i(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Uo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function $i(e, t, n) {
  return (t = vl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function vl(e) {
  var t = gl(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function gl(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var s = n.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var xi = {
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
        var b = this.first, h = this.element, k = h.scrollTop, S = k === void 0 ? 0 : k, O = h.scrollLeft, $ = O === void 0 ? 0 : O, g = this.calculateNumItems(), w = g.numToleratedItems, C = this.getContentPosition(), N = this.itemSize, q = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, oe = arguments.length > 1 ? arguments[1] : void 0;
          return y <= oe ? 0 : y;
        }, A = function(y, oe, T) {
          return y * oe + T;
        }, P = function() {
          var y = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, oe = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: y,
            top: oe,
            behavior: s
          });
        }, z = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, B = !1;
        i ? (z = {
          rows: q(t[0], w[0]),
          cols: q(t[1], w[1])
        }, P(A(z.cols, N[1], C.left), A(z.rows, N[0], C.top)), B = this.lastScrollPos.top !== S || this.lastScrollPos.left !== $, d = z.rows !== b.rows || z.cols !== b.cols) : (z = q(t, w), l ? P(A(z, N, C.left), S) : P($, A(z, N, C.top)), B = this.lastScrollPos !== (l ? $ : S), d = z !== b), this.isRangeChanged = d, B && (this.first = z);
      }
    },
    scrollInView: function(t, n) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(N) {
          return N > -1;
        }) : t > -1;
        if (b) {
          var h = this.getRenderedRange(), k = h.first, S = h.viewport, O = function() {
            var q = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, A = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: q,
              top: A,
              behavior: i
            });
          }, $ = n === "to-start", g = n === "to-end";
          if ($) {
            if (l)
              S.first.rows - k.rows > t[0] ? O(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - k.cols > t[1] && O((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - k > t) {
              var w = (S.first - 1) * this.itemSize;
              f ? O(w, 0) : O(0, w);
            }
          } else if (g) {
            if (l)
              S.last.rows - k.rows <= t[0] + 1 ? O(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - k.cols <= t[1] + 1 && O((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - k <= t + 1) {
              var C = (S.first + 1) * this.itemSize;
              f ? O(C, 0) : O(0, C);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function(O, $) {
        return Math.floor(O / ($ || O));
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
          var k = l ? h : b;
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
      var t = this.isBoth(), n = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function($, g) {
        return Math.ceil($ / (g || $));
      }, h = function($) {
        return Math.ceil($ / 2);
      }, k = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(n ? l : f, s), S = this.d_numToleratedItems || (t ? [h(k.rows), h(k.cols)] : h(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, O, $) {
        var g = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + O + (S < $ ? 2 : 3) * $, g);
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
        var n = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(k, S) {
          return t.element.style[k] = S;
        };
        n || s ? (b("height", f), b("width", l)) : b("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(h, k, S) {
          var O = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = dn(dn({}, t.spacerStyle), $i({}, "".concat(h), (k || []).length * S + O + "px"));
        };
        s ? (f("height", n, this.itemSize[0], l.y), f("width", this.columns || n[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || n, this.itemSize, l.x) : f("height", n, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, O) {
          return S * O;
        }, b = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = dn(dn({}, n.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat(O, "px, 0)")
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
      var n = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(re, W) {
        return re ? re > W ? re - W : re : 0;
      }, h = function(re, W) {
        return Math.floor(re / (W || re));
      }, k = function(re, W, K, U, ae, E) {
        return re <= ae ? ae : E ? K - U - ae : W + ae - 1;
      }, S = function(re, W, K, U, ae, E, V, G) {
        if (re <= E) return 0;
        var J = Math.max(0, V ? re < W ? K : re - E : re > W ? K : re - 2 * E), ie = n.getLast(J, G);
        return J > ie ? ie - ae : J;
      }, O = function(re, W, K, U, ae, E) {
        var V = W + U + 2 * ae;
        return re >= ae && (V += ae + 1), n.getLast(V, E);
      }, $ = b(s.scrollTop, f.top), g = b(s.scrollLeft, f.left), w = i ? {
        rows: 0,
        cols: 0
      } : 0, C = this.last, N = !1, q = this.lastScrollPos;
      if (i) {
        var A = this.lastScrollPos.top <= $, P = this.lastScrollPos.left <= g;
        if (!this.appendOnly || this.appendOnly && (A || P)) {
          var z = {
            rows: h($, this.itemSize[0]),
            cols: h(g, this.itemSize[1])
          }, d = {
            rows: k(z.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: k(z.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P)
          };
          w = {
            rows: S(z.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], A),
            cols: S(z.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P, !0)
          }, C = {
            rows: O(z.rows, w.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: O(z.cols, w.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, N = w.rows !== this.first.rows || C.rows !== this.last.rows || w.cols !== this.first.cols || C.cols !== this.last.cols || this.isRangeChanged, q = {
            top: $,
            left: g
          };
        }
      } else {
        var B = l ? g : $, p = this.lastScrollPos <= B;
        if (!this.appendOnly || this.appendOnly && p) {
          var y = h(B, this.itemSize), oe = k(y, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          w = S(y, oe, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), C = O(y, w, this.last, this.numItemsInViewport, this.d_numToleratedItems), N = w !== this.first || C !== this.last || this.isRangeChanged, q = B;
        }
      }
      return {
        first: w,
        last: C,
        isRangeChanged: N,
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
          var h, k, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((h = this.items) === null || h === void 0 ? void 0 : h.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, O = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          O && this.$emit("lazy-load", S), this.lazyLoadState = S;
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
          var n = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [ln(t.element), rn(t.element)], f = l[0], b = l[1], h = f !== t.defaultWidth, k = b !== t.defaultHeight, S = n ? h || k : i ? h : s ? k : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = ln(t.content), t.defaultContentHeight = rn(t.content), t.init());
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
      this.content = t || this.content || li(this.element, '[data-pc-section="content"]');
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
}, yl = ["tabindex"];
function kl(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon");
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
    }, e.ptm("content")), [(a(!0), r(X, null, de(l.loadedItems, function(b, h) {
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
  }, de(i.loaderArr, function(b, h) {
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
  })], 16)) : m("", !0)], 16, yl));
}
xi.render = kl;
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
  extends: Ii,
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
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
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
    if (typeof e == "string") return mo(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? mo(e, t) : void 0;
  }
}
function Ol(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ll(e) {
  if (Array.isArray(e)) return mo(e);
}
function mo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, s = Array(t); n < t; n++) s[n] = e[n];
  return s;
}
function jo(e, t) {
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
    t % 2 ? jo(Object(n), !0).forEach(function(s) {
      Bt(e, s, n[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jo(Object(n)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(n, s));
    });
  }
  return e;
}
function Bt(e, t, n) {
  return (t = zl(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function zl(e) {
  var t = Al(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Al(e, t) {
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
      if (Zi())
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
          !s && Yi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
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
      Ee(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? ni(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      Gi.emit("overlay-click", {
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
      Qt.set("overlay", t, this.$primevue.config.zIndex.overlay), ai(t, {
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
      Qt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? qi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = si(this.$el) + "px", Wi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Ki(this.$refs.container, function() {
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
          Ee(t.$refs.focusInput);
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
      return ji(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
        var s = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, i = li(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = Hi.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), h = b.filter(function(k) {
              return s.includes(k);
            });
            h.length > 0 && l.push(No(No({}, f), {}, Bt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", _l(h))));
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
      return ut(Bt({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ut(Bt(Bt({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ut(Bt({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ut(Bt({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: yo
  },
  components: {
    InputText: _i,
    VirtualScroller: xi,
    Portal: ii,
    InputIcon: Ci,
    IconField: Si,
    TimesIcon: _o,
    ChevronDownIcon: ki,
    SpinnerIcon: Wn,
    SearchIcon: wi,
    CheckIcon: yi,
    BlankIcon: gi
  }
}, El = ["id", "data-p"], Ml = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Tl = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Pl = ["data-p"], Rl = ["id"], Dl = ["id"], Vl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Bl(e, t, n, s, i, l) {
  var f = Le("SpinnerIcon"), b = Le("InputText"), h = Le("SearchIcon"), k = Le("InputIcon"), S = Le("IconField"), O = Le("CheckIcon"), $ = Le("BlankIcon"), g = Le("VirtualScroller"), w = Le("Portal"), C = ko("ripple");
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
  }, e.ptm("label")), null, 16, Ml)) : (a(), r("span", Y({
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
    var N;
    return [x(c(l.label === "p-emptylabel" ? " " : (N = l.label) !== null && N !== void 0 ? N : "empty"), 1)];
  })], 16, Tl)), l.isClearIconVisible ? ce(e.$slots, "clearicon", {
    key: 2,
    class: ne(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), le(fn(e.clearIcon ? "i" : "TimesIcon"), Y({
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
    return [(a(), le(fn(e.dropdownIcon ? "span" : "ChevronDownIcon"), Y({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(w, {
    appendTo: e.appendTo
  }, {
    default: te(function() {
      return [v(ri, Y({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: te(function() {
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
            default: te(function() {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: te(function() {
                  return [ce(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", Y({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), le(h, Qi(Y({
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
          }, e.ptm("listContainer")), [v(g, Y({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), ui({
            content: te(function(N) {
              var q = N.styleClass, A = N.contentRef, P = N.items, z = N.getItemOptions, d = N.contentStyle, B = N.itemSize;
              return [u("ul", Y({
                ref: function(y) {
                  return l.listRef(y, A);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), q],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(X, null, de(P, function(p, y) {
                return a(), r(X, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(y, z))
                }, [l.isOptionGroup(p) ? (a(), r("li", Y({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(y, z),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ce(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(y, z)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Dl)) : me((a(), r("li", Y({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(y, z),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(y, z)
                  }),
                  style: {
                    height: B ? B + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(y, z)),
                  onMousedown: function(T) {
                    return l.onOptionSelect(T, p);
                  },
                  onMousemove: function(T) {
                    return l.onOptionMouseMove(T, l.getOptionIndex(y, z));
                  },
                  onClick: t[8] || (t[8] = Ft(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(y, z),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, z, y, "option")), [e.checkmark ? (a(), r(X, {
                  key: 0
                }, [l.isSelected(p) ? (a(), le(O, Y({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), le($, Y({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ce(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(y, z)
                }, function() {
                  return [u("span", Y({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Vl)), [[C]])], 64);
              }), 128)), i.filterValue && (!P || P && P.length === 0) ? (a(), r("li", Y({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "emptyfilter", {}, function() {
                return [x(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", Y({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ce(e.$slots, "empty", {}, function() {
                return [x(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Rl)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: te(function(N) {
              var q = N.options;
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
          }), null, 16)], 16, Pl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, El);
}
Mn.render = Bl;
const Fl = ["role"], Hl = { class: "kx-empty-title" }, Ul = {
  key: 0,
  class: "kx-empty-sub"
}, En = /* @__PURE__ */ Ge({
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
      u("div", Hl, c(e.title), 1),
      e.hint || t.$slots.hint ? (a(), r("p", Ul, [
        ce(t.$slots, "hint", {}, () => [
          x(c(e.hint), 1)
        ])
      ])) : m("", !0),
      e.cta ? (a(), le(o(ue), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (s) => t.$emit("cta"))
      }, ui({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: te(({ class: s }) => [
            v(o(I), {
              icon: e.ctaIcon,
              class: ne(s),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : m("", !0)
    ], 8, Fl));
  }
}), jl = ["disabled", "onClick"], Nl = /* @__PURE__ */ Ge({
  __name: "KxContextMenu",
  props: {
    x: {},
    y: {},
    items: {}
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const n = e, s = t, i = R(null), l = R(null), f = R({ left: "0px", top: "0px", visibility: "hidden" });
    let b = null;
    function h() {
      const g = i.value?.getBoundingClientRect(), w = l.value?.getBoundingClientRect();
      if (!g || !w) return;
      const C = Math.max(0, Math.min(n.x - g.left, g.width - w.width)), N = Math.max(0, Math.min(n.y - g.top, g.height - w.height));
      f.value = { left: `${C}px`, top: `${N}px`, visibility: "visible" };
    }
    function k() {
      return Array.from(l.value?.querySelectorAll("button:not(:disabled)") ?? []);
    }
    function S(g) {
      const w = k();
      if (!w.length) return;
      const C = w.indexOf(document.activeElement), N = g === "first" ? 0 : g === "last" ? w.length - 1 : (C + g + w.length) % w.length;
      w[N]?.focus();
    }
    function O(g) {
      g.key === "ArrowDown" ? (g.preventDefault(), S(1)) : g.key === "ArrowUp" ? (g.preventDefault(), S(-1)) : g.key === "Home" ? (g.preventDefault(), S("first")) : g.key === "End" ? (g.preventDefault(), S("last")) : g.key === "Escape" ? (g.preventDefault(), g.stopPropagation(), s("close")) : g.key === "Tab" && (g.preventDefault(), S(g.shiftKey ? -1 : 1));
    }
    function $(g) {
      g.action(), s("close");
    }
    return Te(() => [n.x, n.y], () => {
      Ht(h);
    }), In(() => {
      b = document.activeElement instanceof HTMLElement ? document.activeElement : null, Ht(() => {
        h(), S("first");
      }), window.addEventListener("resize", h);
    }), jn(() => {
      window.removeEventListener("resize", h), b?.focus?.();
    }), (g, w) => (a(), r("div", {
      ref_key: "layer",
      ref: i,
      class: "kx-ctx-overlay",
      onClick: w[2] || (w[2] = (C) => s("close")),
      onContextmenu: w[3] || (w[3] = Ft((C) => s("close"), ["prevent"]))
    }, [
      u("div", {
        ref_key: "panel",
        ref: l,
        class: "kx-ctx",
        role: "menu",
        style: Ut(f.value),
        onClick: w[0] || (w[0] = Ft(() => {
        }, ["stop"])),
        onContextmenu: w[1] || (w[1] = Ft(() => {
        }, ["prevent", "stop"])),
        onKeydown: O
      }, [
        (a(!0), r(X, null, de(e.items, (C, N) => (a(), r("button", {
          key: N,
          type: "button",
          role: "menuitem",
          class: ne(["kx-ctx-item", { danger: C.danger }]),
          disabled: C.disabled,
          onClick: (q) => $(C)
        }, c(C.label), 11, jl))), 128))
      ], 36)
    ], 544));
  }
}), Kl = { class: "kx-search" }, ql = ["aria-label", "value", "placeholder"], Ko = /* @__PURE__ */ Ge({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (s, i) => (a(), r("div", Kl, [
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
      }, null, 40, ql),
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
function Wl(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Qn(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Wl(e))
    e.hasAttribute(cn) || e.setAttribute(cn, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(cn)) {
    const s = e.getAttribute(cn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(cn);
  }
}
const Ie = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Qn(e, n.text)), n.observer.observe(e)), Qn(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Qn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, Gl = 2e3;
function qo(e) {
  const t = e.margin ?? 8, n = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, h = Math.max(t, Math.min(b, s - t - f)), k = Math.max(0, i - e.anchor.bottom - n - t), S = Math.max(0, e.anchor.top - n - t), O = k < e.requestedMaxHeight && S > k ? "above" : "below", $ = O === "above" ? S : k, g = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), $)), w = Math.min(Math.max(0, e.panelHeight ?? g), g), C = O === "above" ? e.anchor.top - n - w : e.anchor.bottom + n, N = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(h - N.left),
    width: Math.round(f),
    maxHeight: g,
    side: O,
    top: Math.round(C - N.top)
  };
}
const Oi = /* @__PURE__ */ Ge({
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
    const n = e, s = t, i = R(null), l = R({ position: "fixed", visibility: "hidden" });
    function f() {
      const C = n.anchor, N = i.value;
      if (!C || !N) return;
      const q = C.getBoundingClientRect(), A = n.width === "anchor" ? Math.max(n.minWidth, q.width) : Math.max(n.minWidth, n.width), P = {
        anchor: q,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: A,
        requestedMaxHeight: n.maxHeight,
        align: n.align,
        gap: n.gap
      }, z = qo(P);
      Object.assign(N.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${z.width}px`,
        maxHeight: `${z.maxHeight}px`,
        visibility: "hidden"
      });
      const d = N.getBoundingClientRect(), B = qo({
        ...P,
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
    let b = null, h = !1;
    function k() {
      h || !n.open || (h = !0, requestAnimationFrame(() => {
        h = !1, n.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(k), i.value && b.observe(i.value), n.anchor && b.observe(n.anchor));
    }
    function O() {
      b?.disconnect(), b = null, h = !1;
    }
    Te(() => n.open, async (C) => {
      O(), C && (l.value = { position: "fixed", visibility: "hidden" }, await Ht(), f(), S());
    }, { immediate: !0 });
    function $(C) {
      if (!n.open) return;
      const N = C.composedPath();
      i.value && N.includes(i.value) || n.anchor && N.includes(n.anchor) || s("update:open", !1);
    }
    function g(C) {
      !n.open || C.key !== "Escape" || (C.preventDefault(), C.stopImmediatePropagation(), s("update:open", !1));
    }
    function w() {
      n.open && f();
    }
    return document.addEventListener("click", $), document.addEventListener("keydown", g, !0), window.addEventListener("resize", w), window.addEventListener("scroll", w, !0), jn(() => {
      O(), document.removeEventListener("click", $), document.removeEventListener("keydown", g, !0), window.removeEventListener("resize", w), window.removeEventListener("scroll", w, !0);
    }), (C, N) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ut(l.value)
    }, [
      ce(C.$slots, "default")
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
const bo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Yl(e) {
  const t = e.meta?.type || "";
  return t && bo[t] ? t : e.kind;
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
function ho() {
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
function Wo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const n = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return n > 0 && i.push(`${n} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function tr({ hub: e, installed: t, catalog: n, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const h = R(null), k = R(null), S = R(""), O = R([]), $ = R(!1), g = R("readme"), w = R([]), C = j(() => O.value.filter((K) => K.kind === "env.variable")), N = j(() => O.value.filter((K) => K.kind === "ns.requirement")), q = j(() => {
    const K = {};
    for (const U of O.value) {
      if (U.kind === "env.variable" || U.kind === "ns.requirement") continue;
      const ae = Yl(U);
      (K[ae] ||= []).push(U);
    }
    return Object.entries(K).map(([U, ae]) => ({
      key: U,
      label: bo[U]?.label || U,
      icon: bo[U]?.icon || "tabler:point",
      items: ae
    })).sort((U, ae) => ae.items.length - U.items.length);
  }), A = j(() => w.value.find((K) => K.version === h.value?.version) || w.value[0]), P = j(() => h.value ? s(h.value.component) : void 0), z = j(() => !!(P.value && i(P.value))), d = j(() => P.value && !i(P.value) ? l(P.value) : ""), B = j(() => !!(P.value && f(P.value))), p = j(() => Dn(k.value) || !!(P.value && b(P.value)));
  async function y(K) {
    try {
      const U = t.value.find((V) => V.component === K);
      return U?.entries ? U.entries : ((await e.listDependencies({ component: K, includeMigrations: !1 })).dependencies || []).find((V) => V.component === K)?.entries || [];
    } catch (U) {
      return ct("modules:entries", U), [];
    }
  }
  async function oe(K, U) {
    if (U && U.full_name) return U;
    const ae = n.value.find((E) => Vn(E, K));
    if (ae) return ae;
    try {
      const E = K.split("/").pop() || K, G = ((await e.browseModules({ query: E, pageSize: 50 })).items || []).find((J) => Vn(J, K));
      if (G) return G;
    } catch {
    }
    return { full_name: K, component: K, latest_version: "", type: "library" };
  }
  async function T(K) {
    const U = "component" in K && typeof K.component == "string" && !("full_name" in K) ? K.component : So(K), ae = s(U), E = "full_name" in K ? K : void 0;
    h.value = {
      component: U,
      label: E ? mn(E) : U,
      description: E?.description || "",
      version: ae ? dt(ae) : String(E?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = E || null, S.value = "", O.value = [], w.value = [], g.value = "readme", $.value = !0;
    try {
      const [V, G, J, ie] = await Promise.all([
        oe(U, E),
        e.getReadme(U).then((Q) => Q.content || "").catch(() => ""),
        ae ? y(U) : Promise.resolve([]),
        e.listVersions(U).then((Q) => Q.items || []).catch(() => [])
      ]);
      k.value = V, S.value = G, O.value = J, w.value = ie, h.value && (h.value = {
        ...h.value,
        label: mn(V),
        description: V.description || h.value.description,
        version: ae ? dt(ae) : String(V.latest_version || h.value.version)
      }), G || (g.value = "overview");
    } finally {
      $.value = !1;
    }
  }
  function re() {
    h.value = null;
  }
  async function W() {
    if (!h.value) return;
    const K = h.value.component, U = s(K);
    h.value = {
      ...h.value,
      installed: !!U,
      installedId: U?.id,
      version: U ? dt(U) : h.value.version
    }, O.value = U ? await y(K) : [];
  }
  return {
    selected: h,
    selectedModule: k,
    detailReadme: S,
    detailEntries: O,
    detailLoading: $,
    detailTab: g,
    detailVersions: w,
    envVars: C,
    requirements: N,
    detailGroups: q,
    versionMeta: A,
    selectedInstalledDep: P,
    selectedCanUpdate: z,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: B,
    selectedIsPrivate: p,
    loadEntriesFor: y,
    findModule: oe,
    openDetail: T,
    closeDetail: re,
    refreshSelectedDetail: W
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
  const n = R(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Te(e, (h) => {
    l(), h ? (s = Date.now(), n.value = 0, i = setInterval(() => {
      n.value = Date.now() - s;
    }, 200)) : n.value = 0;
  }), wo(l);
  const f = j(() => t.find((h) => n.value < h.until)?.label || t[t.length - 1].label), b = j(() => Math.floor(n.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function Go(e) {
  return e.code === "DEPENDENCY_REQUIRED" && e.required_by?.length ? `Still required by: ${e.required_by.join(", ")}. Uninstall those root modules first.` : e.code === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : e.message;
}
function ir({ hub: e, selected: t, selectedInstalledDep: n, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: h, notifyModulesChanged: k }) {
  const S = R(!1), O = R(null), $ = R("block"), g = R(!1), w = R(!1), C = R(null), N = R(null), q = R([]), A = R(null), P = R(null), z = R([]), { phase: d, elapsedSec: B } = or(g, nr), p = j(() => {
    const K = n.value;
    return !t.value?.installed || !K || s(K) ? "" : i(K);
  }), y = j(() => O.value ? g.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : N.value ? Go(N.value) : P.value && !C.value ? P.value : C.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), oe = j(() => O.value ? g.value ? "Uninstall is running." : w.value ? "Waiting for uninstall preview to finish." : z.value.length > 0 ? `Still required by: ${z.value.join(", ")}. Uninstall those root modules first.` : N.value ? Go(N.value) : "" : "No module selected.");
  async function T(K) {
    l(K) && (O.value = K, $.value = "block", A.value = null, P.value = null, z.value = [], C.value = null, N.value = null, q.value = [], S.value = !0, re());
  }
  async function re() {
    const K = O.value;
    if (K) {
      w.value = !0, A.value = null, P.value = null, z.value = [], C.value = null, N.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: K.id, component: K.component, dry_run: !0, migration_policy: $.value });
        C.value = U.preview || U.payload?.preview || null, N.value = U.applicable === !1 ? U.blocked ?? null : null, !C.value && !N.value && (P.value = "Uninstall preview returned no preview data.");
      } catch (U) {
        if (U instanceof Ke && U.code === "NOT_FOUND") {
          S.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        ct("modules:uninstall-preview", U), U instanceof Ke && (A.value = U.code), P.value = Me(U, "uninstall preview failed");
      } finally {
        w.value = !1;
      }
    }
  }
  async function W() {
    const K = O.value;
    if (!(!K || oe.value)) {
      g.value = !0, A.value = null, P.value = null, q.value = [];
      try {
        const U = await e.uninstall({ id: K.id, component: K.component, migration_policy: $.value });
        q.value = io(U), h("ok", `Module uninstalled: ${K.id}`), k(), await f(), await b();
      } catch (U) {
        if (ct("modules:uninstall", U), U instanceof Ke && (A.value = U.code, z.value = is(U.details), q.value = io(U.details), U.code === "NOT_FOUND")) {
          S.value = !1, O.value = null, h("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        P.value = Me(U, "uninstall failed");
      } finally {
        g.value = !1;
      }
    }
  }
  return Te($, () => {
    S.value && O.value && !g.value && re();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: O,
    uninstallPolicy: $,
    uninstallRunning: g,
    uninstallPreviewLoading: w,
    uninstallPreview: C,
    uninstallExecution: q,
    uninstallCode: A,
    uninstallError: P,
    uninstallRequiredBy: z,
    uninstallPhase: d,
    uninstallElapsedSec: B,
    selectedUninstallBlockedReason: p,
    uninstallBlockedReason: y,
    uninstallActionBlockedReason: oe,
    openUninstallDialog: T,
    previewUninstall: re,
    runUninstall: W
  };
}
function xt(e) {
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
    const n = xt(t);
    if (n) return n;
  }
  return e.applicable === !0 ? null : "Install plan cannot be applied";
}
async function Fn(e, t, n = !1) {
  const s = "plans" in t ? sr(t) : xt(t);
  if (s) throw new Ke("PLAN_NOT_APPLICABLE", s);
  const i = t.install_payload;
  if (!i) throw new Ke("INSTALL_PAYLOAD_MISSING", "Install plan returned no install payload");
  const l = await e.install(n ? { ...i, dry_run: !0 } : i);
  if (l.success !== !0)
    throw new Ke("INSTALL_INCOMPLETE", "Keeper does not confirm a successful install.", void 0, l);
  return l;
}
function Hn(e) {
  return e ? Array.isArray(e) ? e : Object.entries(e).map(([t, n]) => ({
    name: t,
    value: n
  })) : [];
}
const vo = "kickside/kickside", et = "keeper/keeper", $o = "0.5.116", ar = `>=${$o}`, Li = { includeEntries: !1, includeMigrations: !1 };
function zi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Tn(e) {
  const t = zi(e);
  if (!t) return !1;
  const [n, s, i] = t.split(".").map(Number);
  return n > 0 || s > 5 || s === 5 && i >= 116;
}
function Ai(e) {
  return e.modules?.find((t) => t.name === et && t.installed !== !1);
}
async function go(e) {
  const t = await e.listDependencies(Li), n = Ai(t);
  if (Tn(n?.version)) return null;
  const s = t.dependencies.find((i) => i.component === et && i.installed !== !1 && i.is_root !== !1);
  if (!n?.version || !s?.id || n.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${$o} or newer before updating KickSide.`);
  return { active: n.version, root: s, state: t };
}
function Zo(e) {
  return JSON.stringify(e, (t, n) => !n || typeof n != "object" || Array.isArray(n) ? n : Object.fromEntries(Object.entries(n).sort(([s], [i]) => s.localeCompare(i))));
}
function lr(e, t) {
  const n = Hn(e), s = Hn(t);
  if (n.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of n) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Zo(f[0].value) !== Zo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const Ei = `Update Keeper to ${$o} or newer first, then retry the KickSide update.`;
async function rr(e, t, n) {
  const s = t.root, i = Tn(n) ? `>=${zi(n)}` : ar, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: et, version: i, parameters: Hn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && xt(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const h = l.install_payload?.dependencies, k = h?.[0], S = f?.graph?.find(($) => $.module === et)?.version, O = new Map(t.state.modules?.map(($) => [$.name, $.version]));
  if (!l.applicable || l.plans?.length !== 1 || h?.length !== 1 || k?.component !== et || k.id !== s.id || k.version !== i || !lr(s.parameters, k.parameters) || !Tn(S) || f?.graph?.some(($) => $.module !== et && O.get($.module) !== $.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Ei}`);
  await Fn(e, l);
  for (let $ = 0; $ < 12; $++) {
    try {
      const g = await e.listDependencies(Li), w = Ai(g), C = await e.securityProjectionStatus();
      if (w?.version && Tn(w.version) && C.current) return w.version;
    } catch {
    }
    $ < 11 && await new Promise((g) => setTimeout(g, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function ur({ hub: e, installed: t, installedError: n, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: h }) {
  const k = R({}), S = R(!1), O = R(!1), $ = R(null);
  let g = !1;
  const w = j(() => t.value.filter((E) => {
    const V = z(E);
    return s(E) && i(E) && V && ["available", "failed", "blocked", "skipped"].includes(V.status) && A(V.latestVersion, dt(E));
  }));
  function C(E) {
    return (String(E || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function N(E, V) {
    const G = C(E), J = C(V), ie = Math.max(G.length, J.length);
    for (let Q = 0; Q < ie; Q++) {
      const he = G[Q] || 0, ye = J[Q] || 0;
      if (he !== ye) return he > ye ? 1 : -1;
    }
    return String(E || "").localeCompare(String(V || ""));
  }
  function q(E = []) {
    const V = E.find((G) => G.is_latest) || E[0];
    return String(V?.version || "");
  }
  function A(E, V) {
    return !!(E && V && E !== V && N(E, V) > 0);
  }
  function P(E) {
    const V = String(E || "").trim().replace(/^[>=<~^]+v?/, "");
    return V ? `>=${V}` : ">=v0.0.0";
  }
  function z(E) {
    return E?.component && k.value[E.component] || null;
  }
  function d(E, V) {
    const G = k.value[E];
    k.value = {
      ...k.value,
      [E]: {
        component: E,
        currentVersion: V.currentVersion ?? G?.currentVersion ?? "",
        latestVersion: V.latestVersion ?? G?.latestVersion ?? "",
        status: V.status ?? G?.status ?? "current",
        message: V.message
      }
    };
  }
  function B(E) {
    const V = z(E);
    return V ? V.status === "available" ? `${V.currentVersion || "?"} → ${V.latestVersion || "?"}` : V.status === "queued" ? "queued" : V.status === "skipped" ? "skipped" : V.status === "planning" ? "planning" : V.status === "updating" ? "updating" : V.status === "updated" ? "updated" : V.status === "blocked" ? "blocked" : V.status === "failed" ? "failed" : "" : "";
  }
  function p(E) {
    const V = z(E)?.status;
    return V === "planning" || V === "updating" ? "tabler:loader-2" : V === "updated" ? "tabler:check" : V === "queued" ? "tabler:clock" : V === "skipped" ? "tabler:player-skip-forward" : V === "blocked" ? "tabler:lock" : V === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function y(E) {
    const V = z(E)?.status;
    return V === "planning" || V === "updating";
  }
  async function oe() {
    if (!e || S.value) return;
    S.value = !0, n.value = null;
    const E = {};
    let V = 0, G = 0;
    try {
      for (const J of t.value) {
        if (!s(J) || !i(J)) continue;
        const ie = dt(J);
        try {
          const Q = await e.listVersions(J.component), he = q(Q.items), ye = A(he, ie) ? "available" : "current";
          ye === "available" && V++, E[J.component] = { component: J.component, currentVersion: ie, latestVersion: he, status: ye }, k.value = { ...E };
        } catch (Q) {
          G++, E[J.component] = {
            component: J.component,
            currentVersion: ie,
            latestVersion: "",
            status: "failed",
            message: Me(Q, "version scan failed")
          }, k.value = { ...E };
        }
      }
      l("ok", `Found ${V} update${V === 1 ? "" : "s"}${G ? `, ${G} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function T(E, V) {
    const G = E.component;
    d(G, { status: "planning", message: void 0 });
    try {
      const J = await e.planInstall({ id: E.dependencyId, component: G, version: V, migration_policy: "up" }), ie = xt(J);
      return ie ? (d(G, { status: "blocked", message: ie }), null) : J;
    } catch (J) {
      const ie = Me(J, "update plan failed");
      return d(G, { status: "failed", message: ie }), null;
    }
  }
  async function re(E) {
    const V = k.value[et]?.latestVersion;
    d(et, { currentVersion: E.active, status: "planning" });
    try {
      const G = await rr(e, E, V);
      d(et, { status: "updated", currentVersion: G, latestVersion: G });
    } catch (G) {
      throw d(et, { status: "failed", message: Me(G, "Keeper update failed") }), G;
    }
  }
  async function W(E) {
    if (!e || !E.component || O.value || g) return !1;
    g = !0;
    let V = !1;
    try {
      let G = z(E);
      if (!G) {
        const he = dt(E), ye = await e.listVersions(E.component), Pe = q(ye.items);
        G = {
          component: E.component,
          currentVersion: he,
          latestVersion: Pe,
          status: A(Pe, he) ? "available" : "current"
        }, d(E.component, G);
      }
      if (!G.latestVersion || !A(G.latestVersion, dt(E))) return !0;
      const J = P(G.latestVersion), ie = E.component === vo ? await go(e) : null;
      let Q = await T(E, J);
      if (!Q) return !1;
      if (ie && (await re(ie), V = !0, Q = await T(E, J), !Q)) {
        const he = z(E)?.message || "KickSide update paused";
        return d(E.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(E.component, { status: "updating" }), await Fn(e, Q), d(E.component, {
        status: "updated",
        currentVersion: G.latestVersion,
        latestVersion: G.latestVersion
      }), V || f(), !0;
    } catch (G) {
      const J = Me(G, "update failed");
      return d(E.component, { status: "failed", message: V ? `Keeper was updated. ${J}` : J }), !1;
    } finally {
      try {
        V && (f(), await K());
      } finally {
        g = !1;
      }
    }
  }
  async function K() {
    try {
      await b(), await h();
    } catch (E) {
      l("error", `Module status could not be refreshed: ${Me(E, "refresh failed")}`);
    }
  }
  async function U(E, V) {
    for (const ie of E) d(ie.component, { status: "planning" });
    const G = await e.planBatchInstall({
      dependencies: E.map((ie) => ({
        id: ie.dependencyId,
        component: ie.component,
        version: P(z(ie).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), J = /* @__PURE__ */ new Map();
    for (const ie of G.plans) {
      const Q = xt(ie);
      Q && J.set(ie.dependency?.component || "Unknown module", Q);
    }
    if (!G.applicable || J.size) {
      for (const Q of E) d(Q.component, {
        status: J.has(Q.component) ? "blocked" : "skipped",
        message: J.get(Q.component) || "Batch not applied because its plan is blocked"
      });
      const ie = J.size ? [...J].map(([Q, he]) => `${Q}: ${he}`).join(". ") : V ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return $.value = {
        message: V ? `Keeper was updated. ${ie}` : ie,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", $.value.message), null;
    }
    if (!G.install_payload?.dependencies?.length)
      throw new Ke("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return G;
  }
  async function ae() {
    if (O.value || g || w.value.length === 0) return;
    O.value = !0, $.value = null;
    let E = [...w.value], V = !1, G = !1, J = "plan";
    try {
      const ie = E.some((ye) => ye.component === vo) ? await go(e) : null;
      let Q = await U(E, !1);
      if (!Q || ie && (J = "install", await re(ie), V = !0, E = E.filter((ye) => ye.component !== et), J = "plan", Q = await U(E, !0), !Q))
        return;
      const he = E.length + (V ? 1 : 0);
      for (const ye of E) d(ye.component, { status: "updating" });
      J = "install", await Fn(e, Q), G = !0;
      for (const ye of E) d(ye.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (ie) {
      const Q = Me(ie, "update failed"), he = V ? `Keeper was updated. ${Q}` : Q;
      for (const ye of E) d(ye.component, { status: "failed", message: he });
      $.value = {
        message: `Could not ${J} updates. ${he}`,
        code: ie instanceof Ke ? ie.code : void 0
      }, l("error", he);
    } finally {
      try {
        (V || G) && f(), await K();
      } finally {
        O.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: S,
    updateAllRunning: O,
    updateAllError: $,
    availableUpdates: w,
    updateInfoForDep: z,
    updateStatusLabel: B,
    updateStatusIcon: p,
    updateStatusBusy: y,
    scanInstalledUpdates: oe,
    updateInstalledDependency: W,
    updateAllAvailable: ae
  };
}
function dr({ hub: e, loadCatalog: t }) {
  const n = R(!1), s = R(!1), i = R(!1), l = R(!1), f = R(null), b = R(""), h = R(!1), k = R(!1), S = R(null), O = j(() => f.value?.orgs || []), $ = j(() => f.value?.username || f.value?.user_id || ""), g = j(() => !!f.value?.authenticated), w = j(() => !!(f.value?.authenticated && f.value?.expired)), C = j(() => g.value ? "Hub token" : "Set Hub token"), N = j(() => {
    const B = f.value?.expires_at;
    if (!B) return "";
    const p = new Date(B);
    return isNaN(p.getTime()) ? "" : p.toLocaleDateString();
  });
  function q(B) {
    f.value = B?.authenticated ? B : null;
    const p = Lo(B);
    i.value = p, l.value = p;
  }
  async function A() {
    try {
      const { data: B } = await qn.get("/api/v1/user/me");
      n.value = !!(B?.success && B?.security?.is_admin);
    } catch (B) {
      ct("modules:auth", B), n.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function P() {
    try {
      const B = await e.authStatus();
      q(B);
    } catch (B) {
      ct("modules:hub-auth", B);
    }
  }
  async function z() {
    const B = b.value.trim();
    if (!B) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, k.value = !0;
    try {
      const p = await e.authenticate(B);
      q(p), Lo(p) ? (b.value = "", h.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (p) {
      S.value = Me(p, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function d() {
    S.value = null;
    try {
      await e.logout();
    } catch (B) {
      S.value = Me(B, "failed to clear Hub token");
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
    hubConnecting: k,
    hubError: S,
    hubOrgs: O,
    hubIdentity: $,
    hubTokenStored: g,
    hubTokenExpired: w,
    hubTokenActionLabel: C,
    hubExpiry: N,
    applyHubAuthStatus: q,
    loadAuth: A,
    loadHubAuth: P,
    saveHubToken: z,
    clearHubToken: d
  };
}
const cr = ["kickside", "kickside-plugin"], Yo = "kickside", pr = "https://portal.wippy.ai/account/tokens", fr = "Wippy Hub cannot be reached right now, so the catalog is unavailable. Installed modules keep working.", mr = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function br() {
  const e = Co(qn), t = R(!0), n = R(null), s = dr({ hub: e, loadCatalog: we }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: S,
    hubConnecting: O,
    hubError: $,
    hubOrgs: g,
    hubIdentity: w,
    hubTokenStored: C,
    hubTokenExpired: N,
    hubTokenActionLabel: q,
    hubExpiry: A,
    loadAuth: P,
    loadHubAuth: z,
    saveHubToken: d,
    clearHubToken: B
  } = s, p = R([]), y = ss(e, j(() => new Set(p.value.map((H) => H.component.toLowerCase()))), Zl), oe = y.running;
  Te(oe, (H, ve) => {
    ve && !H && ge();
  });
  const T = R(""), re = R("all"), W = R(!1), K = R(null), U = R(!0), ae = R([]), E = R(!1), V = R(null), G = R(""), J = R("downloads"), ie = tr({
    hub: e,
    installed: p,
    catalog: ae,
    installedDepFor: sn,
    installedCanUpdate: lt,
    installedUpdateDisabledReason: Be,
    installedCanUninstall: _t,
    installedIsPrivate: xn
  }), {
    selected: Q,
    selectedModule: he,
    detailReadme: ye,
    detailEntries: Pe,
    detailLoading: tt,
    detailTab: Lt,
    detailVersions: vt,
    envVars: ze,
    requirements: zt,
    detailGroups: gt,
    versionMeta: nt,
    selectedInstalledDep: yt,
    selectedCanUpdate: kt,
    selectedUpdateDisabledReason: je,
    selectedCanUninstall: At,
    selectedIsPrivate: wt,
    openDetail: Ae,
    closeDetail: St,
    refreshSelectedDetail: pt
  } = ie, ft = ir({
    hub: e,
    selected: Q,
    selectedInstalledDep: yt,
    installedIsRoot: bt,
    installedUninstallDisabledReason: Ln,
    installedCanUninstall: _t,
    refreshAll: ge,
    refreshSelectedDetail: pt,
    showToast: zn,
    notifyModulesChanged: ho
  }), {
    uninstallDialogOpen: Et,
    uninstallDep: _,
    uninstallPolicy: M,
    uninstallRunning: F,
    uninstallPreviewLoading: ee,
    uninstallPreview: se,
    uninstallExecution: pe,
    uninstallCode: fe,
    uninstallError: _e,
    uninstallRequiredBy: Re,
    uninstallPhase: Se,
    uninstallElapsedSec: ot,
    selectedUninstallBlockedReason: it,
    uninstallBlockedReason: De,
    uninstallActionBlockedReason: ke,
    openUninstallDialog: Ze,
    previewUninstall: st,
    runUninstall: Ce
  } = ft, Ne = ur({
    hub: e,
    installed: p,
    installedError: K,
    installedCanUpdate: lt,
    installedIsRoot: bt,
    showToast: zn,
    notifyModulesChanged: ho,
    refreshAll: ge,
    refreshSelectedDetail: pt
  }), {
    updateScanLoading: Ye,
    updateAllRunning: Mt,
    updateAllError: jt,
    availableUpdates: Nt,
    updateInfoForDep: tn,
    updateStatusLabel: nn,
    updateStatusIcon: Tt,
    updateStatusBusy: Ct,
    scanInstalledUpdates: Pt,
    updateInstalledDependency: $e,
    updateAllAvailable: qe
  } = Ne, mt = j(() => {
    const H = /* @__PURE__ */ new Set();
    for (const ve of p.value)
      if (ve.installed !== !1)
        for (const Gt of zo(ve)) H.add(Gt);
    return H;
  }), Xe = j(() => as(ae.value, G.value)), Ve = j(() => Xe.value.filter((H) => !Zn(H))), D = j(() => Ve.value.filter((H) => !Ao(H))), L = j(() => Eo(Ve.value.filter(Ao), J.value)), Oe = R(!1);
  Te(G, (H) => {
    Oe.value = !!H.trim();
  });
  const Kt = j(() => G.value.trim() || D.value.length < 7 ? [] : [...D.value].sort((H, ve) => (ve.total_downloads || 0) - (H.total_downloads || 0)).slice(0, 6)), qt = j(() => new Set(Kt.value.map(pn))), Rt = j(() => Eo(D.value.filter((H) => !qt.value.has(pn(H))), J.value)), Je = j(() => p.value.filter((H) => H.installed !== !1).length), Dt = j(() => {
    const H = T.value.trim().toLowerCase(), ve = re.value, Gt = p.value.filter((He) => He.installed === !1 || ve === "root" && !bt(He) || ve === "transitive" && bt(He) || ve === "local" && He.source !== "local" ? !1 : H ? [
      He.component,
      He.id,
      He.name,
      He.namespace,
      He.version,
      He.source,
      On(He),
      on(He),
      Wo(He),
      dt(He)
    ].filter(Boolean).join(" ").toLowerCase().includes(H) : !0);
    return ls(Gt, Qe);
  }), It = j(() => p.value.filter((H) => H.installed !== !1 && !!Qe(H.component)).length), Gn = j(() => Dt.value.filter((H) => !!Qe(H.component)).length), Wt = j(() => l.value && !i.value), Vt = R(null), _n = j(() => Vt.value !== null);
  function Qe(H) {
    return ae.value.find((ve) => Vn(ve, H));
  }
  function at(H) {
    return Nn({ full_name: H.component });
  }
  function $n(H) {
    const ve = Qe(H.component);
    return ve ? bn(ve) : "tabler:package";
  }
  function xn(H) {
    return Dn(Qe(H.component)) || Dn(H);
  }
  function bt(H) {
    return rs(H || {});
  }
  function On(H) {
    return us(H);
  }
  function on(H) {
    return ds(H);
  }
  function Ln(H) {
    if (bt(H)) return "";
    const ve = on(H);
    return ve ? `Installed as a dependency; ${ve}` : "Installed as a dependency of another module";
  }
  function lt(H) {
    return !!(H?.component && H.source !== "local");
  }
  function Be(H) {
    return H.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function _t(H) {
    return !!(H && bt(H));
  }
  function Zn(H) {
    return zo(H).some((ve) => mt.value.has(ve));
  }
  function sn(H) {
    return p.value.find((ve) => Vn(ve, H));
  }
  function zn(H, ve) {
    const Gt = fi?.toast;
    typeof Gt == "function" ? Gt({ severity: H === "ok" ? "success" : "error", summary: ve }) : (n.value = { kind: H, message: ve }, setTimeout(() => {
      n.value?.message === ve && (n.value = null);
    }, 5e3));
  }
  function Yn() {
    Q.value && xe({
      full_name: Q.value.component,
      latest_version: Q.value.version,
      description: Q.value.description
    });
  }
  function Xn() {
    const H = Q.value && sn(Q.value.component);
    H && lt(H) && We(H);
  }
  function Jn() {
    const H = Q.value && sn(Q.value.component);
    H && _t(H) && Ze(H);
  }
  async function Z() {
    W.value = !0, K.value = null;
    try {
      p.value = er(await e.listDependencies());
    } catch (H) {
      p.value = [], ct("modules:listDependencies", H), K.value = Me(H, "dependency graph unavailable");
    }
    W.value = !1;
  }
  async function we() {
    E.value = !0, V.value = null;
    try {
      ae.value = (await e.fetchAllByKeyword(cr, 100, !0)).filter(cs);
    } catch (H) {
      H instanceof Ke && (H.code === "UNAUTHORIZED" || H.code === "FORBIDDEN") ? b.value = !1 : H instanceof Ke && H.status === 503 ? V.value = fr : (ct("modules:catalog", H), V.value = Me(H, `failed to load ${Yo} catalog`));
    } finally {
      E.value = !1;
    }
  }
  async function ge() {
    await Promise.all([Z(), we()]);
  }
  function xe(H) {
    const ve = So(H);
    Vt.value = {
      mode: "install",
      component: ve,
      version: H.latest_version ? String(H.latest_version) : "",
      currentId: null,
      catalogItem: Qe(ve) || H,
      installedDep: null
    };
  }
  function We(H) {
    lt(H) && (Vt.value = {
      mode: "update",
      component: H.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: H.dependencyId || null,
      catalogItem: Qe(H.component) || null,
      installedDep: H
    });
  }
  function Fe() {
    Vt.value = null;
  }
  async function an() {
    await ge(), await pt(), Fe();
  }
  return In(() => {
    pi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Xi(async () => {
    try {
      if (await P(), !i.value) return;
      await z(), await Promise.all([ge(), y.refresh()]);
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Yo,
    HUB_PORTAL: pr,
    UNINSTALL_MIGRATION_OPTIONS: mr,
    initialLoading: t,
    accessDenied: Wt,
    statusBanner: n,
    hubConnected: f,
    hubStatus: h,
    hubToken: k,
    showTokenPanel: S,
    hubConnecting: O,
    hubError: $,
    hubOrgs: g,
    hubIdentity: w,
    hubTokenStored: C,
    hubTokenExpired: N,
    hubTokenActionLabel: q,
    hubExpiry: A,
    selected: Q,
    selectedModule: he,
    detailReadme: ye,
    detailEntries: Pe,
    detailLoading: tt,
    detailTab: Lt,
    detailVersions: vt,
    envVars: ze,
    requirements: zt,
    detailGroups: gt,
    versionMeta: nt,
    selectedCanUpdate: kt,
    selectedUpdateDisabledReason: je,
    selectedCanUninstall: At,
    selectedIsPrivate: wt,
    selectedUninstallBlockedReason: it,
    entryName: Xl,
    entryDesc: Jl,
    entryIcon: Ql,
    installed: p,
    installedFilter: T,
    installedKindFilter: re,
    installedTotal: Je,
    updateScanLoading: Ye,
    updateAllRunning: Mt,
    updateAllError: jt,
    availableUpdates: Nt,
    installedLoading: W,
    installedError: K,
    installedOpen: U,
    catalog: ae,
    catalogLoading: E,
    catalogError: V,
    catalogInstalledTotal: It,
    visibleCatalogInstalled: Gn,
    browseFilter: G,
    sortBy: J,
    availableItems: D,
    libraryItems: L,
    librariesOpen: Oe,
    featured: Kt,
    sortedItems: Rt,
    visibleInstalled: Dt,
    catalogItemFor: Qe,
    installedAccent: at,
    installedIcon: $n,
    installedIsPrivate: xn,
    installedIsRoot: bt,
    installedRole: On,
    installedUsedBy: on,
    installedCanUpdate: lt,
    installedUpdateDisabledReason: Be,
    installedCanUninstall: _t,
    installedMigrationSummary: Wo,
    updateInfoForDep: tn,
    updateStatusLabel: nn,
    updateStatusIcon: Tt,
    updateStatusBusy: Ct,
    scanInstalledUpdates: Pt,
    updateInstalledDependency: $e,
    updateAllAvailable: qe,
    installDialogOpen: _n,
    installTarget: Vt,
    closeInstallDialog: Fe,
    onInstallChanged: an,
    uninstallDialogOpen: Et,
    uninstallDep: _,
    uninstallPolicy: M,
    uninstallRunning: F,
    uninstallPreviewLoading: ee,
    uninstallPreview: se,
    uninstallExecution: pe,
    uninstallCode: fe,
    uninstallError: _e,
    uninstallRequiredBy: Re,
    uninstallBlockedReason: De,
    uninstallActionBlockedReason: ke,
    uninstallPhase: Se,
    uninstallElapsedSec: ot,
    previewUninstall: st,
    executionStepLabel: ci,
    openDetail: Ae,
    closeDetail: St,
    detailInstall: Yn,
    detailUpdate: Xn,
    detailUninstall: Jn,
    refreshAll: ge,
    saveHubToken: d,
    clearHubToken: B,
    openUpdateDialog: We,
    openUninstallDialog: Ze,
    installedUninstallDisabledReason: Ln,
    runUninstall: Ce,
    installRun: y,
    installsLocked: oe
  };
}
const hr = ["aria-label", "aria-busy"], vr = /* @__PURE__ */ Ge({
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
      await Ht();
      const b = i.value;
      b && (n.visible && !b.open ? b.showModal() : !n.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), n.busy || s("close");
    }
    return Te(() => n.visible, l), In(l), jn(() => {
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
        v(o(ue), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: h[0] || (h[0] = (k) => s("close"))
        }, {
          default: te(() => [...h[2] || (h[2] = [
            x("×", -1)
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
}, Rr = ["disabled"], Dr = 8, Xo = /* @__PURE__ */ Ge({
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
    const n = e, s = t, i = R(null), l = R(null), f = R(!1), b = R(""), h = R(0), k = es(), S = j(() => n.remote || n.items.length > Dr), O = j(() => n.items.some((A) => A.group)), $ = j(() => {
      const A = b.value.trim().toLowerCase(), P = /* @__PURE__ */ new Map();
      for (const d of n.items) {
        if (!n.remote && A && ![d.title, d.subtitle, d.id, d.group].some((y) => y?.toLowerCase().includes(A))) continue;
        const B = d.group || "Other", p = P.get(B);
        p ? p.push(d) : P.set(B, [d]);
      }
      let z = 0;
      return [...P.entries()].sort((d, B) => d[0].localeCompare(B[0])).map(([d, B]) => ({ group: d, items: B.map((p) => ({ item: p, index: z++ })) }));
    }), g = j(() => $.value.flatMap((A) => A.items)), w = j(() => n.items.find((A) => A.id === n.modelValue)), C = j(() => g.value[h.value] ? `${k}-${h.value}` : void 0);
    Te(b, () => {
      h.value = 0;
    }), Te([f, b], ([A, P]) => {
      A && n.remote && s("search", P);
    }), Te(() => n.disabled, (A) => {
      A && (f.value = !1);
    }), Te(f, async (A) => {
      if (!A) {
        i.value?.focus();
        return;
      }
      b.value = "", h.value = Math.max(0, g.value.findIndex(({ item: P }) => P.id === n.modelValue)), await Ht(), l.value?.focus();
    });
    function N(A) {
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
        d && N(d.item);
        return;
      }
      const P = g.value.length - 1;
      h.value = A.key === "Home" ? 0 : A.key === "End" ? P : Math.max(0, Math.min(P, h.value + (A.key === "ArrowDown" ? 1 : -1))), await Ht(), i.value?.getRootNode()?.querySelector(`[id="${C.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (A, P) => (a(), r(X, null, [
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
        onClick: P[0] || (P[0] = (z) => f.value = !f.value),
        onKeydown: q
      }, [
        u("span", yr, [
          w.value ? (a(), r("span", kr, [
            w.value.icon ? (a(), le(o(I), {
              key: 0,
              icon: w.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            u("span", wr, c(w.value.title), 1)
          ])) : (a(), r("span", Sr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", Cr, [
          v(o(I), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, gr),
      v(Oi, {
        open: f.value,
        "onUpdate:open": P[3] || (P[3] = (z) => f.value = z),
        anchor: i.value
      }, {
        default: te(() => [
          u("div", Ir, [
            S.value ? (a(), r("div", _r, [
              me(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": P[1] || (P[1] = (z) => b.value = z),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": o(k),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": C.value,
                onKeydown: q
              }, null, 40, $r), [
                [di, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: o(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(X, null, de($.value, (z) => (a(), r(X, {
                key: z.group
              }, [
                O.value ? (a(), r("li", Or, c(z.group), 1)) : m("", !0),
                (a(!0), r(X, null, de(z.items, ({ item: d, index: B }) => (a(), r("li", {
                  id: `${o(k)}-${B}`,
                  key: d.id,
                  class: ne(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": B === h.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => N(d),
                  onMousemove: (p) => h.value = B
                }, [
                  d.icon ? (a(), le(o(I), {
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
              onClick: P[2] || (P[2] = (z) => s("more"))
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
function Un(e, t) {
  const n = Vr(e);
  if (n === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, h = 60 * b, k = 24 * h, S = 30 * k, O = 365 * k, $ = s - n;
  if (f && $ < 0) {
    const C = -$;
    return C < b ? "in <1m" : C < h ? `in ${Math.floor(C / b)}m` : C < k ? `in ${Math.floor(C / h)}h` : `in ${Math.floor(C / k)}d`;
  }
  const g = Math.max(0, $);
  if (g < b) return "just now";
  const w = i ? " ago" : "";
  return g < h ? `${Math.floor(g / b)}m${w}` : g < k ? `${Math.floor(g / h)}h${w}` : l === "year" ? g < S ? `${Math.floor(g / k)}d${w}` : g < O ? `${Math.floor(g / S)}mo${w}` : `${Math.floor(g / O)}y${w}` : `${Math.floor(g / k)}d${w}`;
}
function Pn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function Br(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Jo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((n) => n.severity === "info") ? "clean" : e;
}
const eo = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Fr(e) {
  return e.severity === "warning";
}
function Hr(e) {
  return e.severity === "info";
}
const Ur = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Qo(e) {
  return Ur.includes(e) ? e : "clean";
}
function jr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Nr(e) {
  const t = e && typeof e == "object" ? e : {}, n = [], s = [];
  let i;
  for (const h of t.modules || []) {
    const k = String(h.module || ""), S = h.version ? String(h.version) : void 0, O = h.outcome_code === "TIMEOUT";
    O && (i ??= h.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const $ = (O ? [] : h.findings || []).map((g, w) => ({
      id: `${k}#${w}`,
      module: k,
      version: S,
      severity: jr(g.severity),
      title: String(g.title || "Issue"),
      detail: g.detail ? String(g.detail) : void 0,
      location: g.location ? String(g.location) : void 0
    }));
    for (const g of $) s.push(g);
    n.push({
      module: k,
      version: S,
      status: Jo(Qo(h.status), $),
      outcomeCode: h.outcome_code,
      summary: h.summary ? String(h.summary) : void 0,
      findings: $
    });
  }
  const l = typeof t.total == "number" ? t.total : n.length, f = typeof t.scanned == "number" ? t.scanned : n.length, b = t.overall_status ? Jo(Qo(t.overall_status), s) : Br(s);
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
  const b = R([]), h = R({}), k = R({}), S = j(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const M of b.value) {
      const F = String(M.module || "");
      _.has(F) || _.set(F, []), _.get(F).push(M);
    }
    return Array.from(_.entries()).map(([M, F]) => ({ module: M, items: F, direct: !F.every((ee) => An(ee, e.component)) })).sort((M, F) => M.direct === F.direct ? M.module.localeCompare(F.module) : M.direct ? -1 : 1);
  }), O = j(() => b.value.filter((_) => !An(_, e.component))), $ = j(() => b.value.filter((_) => !ie(_))), g = j(() => b.value.length - O.value.length), w = j(() => b.value.filter((_) => _.missing === !0).map(be).filter(Boolean)), C = j(() => b.value.filter((_) => !y(_.value)).length), N = j(() => vt().length), q = R(!1), A = R(null);
  let P = null;
  const z = R(0), d = R({}), B = j(() => Object.keys(d.value).length);
  let p = 0;
  function y(_) {
    return _ == null || typeof _ == "string" && !_.trim();
  }
  function oe(_) {
    return _ == null ? "" : typeof _ == "object" ? JSON.stringify(_) : String(_);
  }
  function T(_) {
    if (_.expected_type) return _.expected_type;
    const M = [_.value, _.default, ...(_.suggestions || []).map((F) => F.value)];
    for (const F of M) {
      if (typeof F == "boolean" || typeof F == "number") return typeof F;
      if (Array.isArray(F)) return "array";
      if (F && typeof F == "object") return "object";
    }
    return "string";
  }
  function re(_, M) {
    if (typeof M != "string") return M;
    const F = M.trim(), ee = T(_);
    if (ee === "boolean") return /^(true|false)$/.test(F) ? F === "true" : M;
    if (ee === "number" || ee === "integer") return F && Number.isFinite(Number(F)) ? Number(F) : M;
    if (ee === "array" || ee === "object")
      try {
        return JSON.parse(F);
      } catch {
        return M;
      }
    return M;
  }
  function W(_, M) {
    const F = T(_);
    return F === "array" ? Array.isArray(M) : F === "object" ? M !== null && typeof M == "object" && !Array.isArray(M) : F === "integer" ? typeof M == "number" && Number.isInteger(M) : typeof M === F && (F !== "number" || Number.isFinite(M));
  }
  function K(_) {
    const M = k.value[be(_)];
    return M !== void 0 && !y(M) && !W(_, re(_, M));
  }
  function U(_, M) {
    const F = be(_);
    if (!F || ie(_)) return;
    const ee = oe(M ?? ""), se = re(_, M ?? ""), pe = y(se) || !W(_, se) ? void 0 : { value: typeof se == "string" ? se.trim() : se, transitive: An(_, e.component) };
    if (k.value[F] === ee && JSON.stringify(h.value[F]) === JSON.stringify(pe)) return;
    k.value = { ...k.value, [F]: ee };
    const fe = { ...h.value };
    pe ? fe[F] = pe : delete fe[F], h.value = fe, i();
  }
  function ae(_) {
    return K(_);
  }
  function E(_) {
    const M = T(_);
    return M === "boolean" ? "expects true or false" : `expects ${M === "integer" || M === "object" || M === "array" ? "an" : "a"} ${M}`;
  }
  const V = j(() => b.value.filter(K).map(be).filter(Boolean));
  function G(_) {
    const M = k.value[be(_)];
    return M !== void 0 ? M : oe(_.value);
  }
  function J(_) {
    return _.missing === !0;
  }
  function ie(_) {
    return An(_, e.component) && _.missing !== !0 && _.value_source !== "provided" && _.value_source !== "provided_bare" && !(be(_) in h.value) && !(be(_) in k.value);
  }
  function Q() {
    const _ = [], M = [];
    for (const [F, ee] of Object.entries(h.value))
      (ee.transitive ? M : _).push({ name: F, value: ee.value });
    return { parameters: _, requirement_bindings: M };
  }
  function he(_) {
    const M = /* @__PURE__ */ new Set(), F = [];
    for (const ee of _.suggestions || []) {
      const se = oe(ee.value).trim();
      if (!se || M.has(se)) continue;
      M.add(se);
      const pe = String(ee.label || se).trim(), fe = [ee.kind, ee.source, ee.description].filter(Boolean).map(String).join(" | ");
      F.push({ label: pe && pe !== se ? `${pe} (${se})` : se, value: se, title: fe });
    }
    return F;
  }
  function ye(_) {
    for (const M of t.value?.recommended_parameters || [])
      if (M.name === _ && oe(M.value).trim() !== "") return oe(M.value);
    return "";
  }
  function Pe(_) {
    const M = new Set((_.suggestions || []).filter((F) => F.source === Kr).map((F) => oe(F.value).trim()).filter(Boolean));
    return M.size === 1 ? [...M][0] : "";
  }
  function tt(_) {
    const M = be(_);
    if (!M || ie(_) || !y(G(_))) return "";
    const F = Pe(_);
    if (F) return F;
    const ee = ye(M).trim();
    if (ee) return ee;
    const se = oe(_.default).trim();
    if (se) return se;
    const pe = he(_).map((_e) => _e.value).filter(Boolean);
    if (pe.length === 1) return pe[0];
    const fe = Lt(_);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function Lt(_) {
    return String(_.expected_kind || "").trim() !== "security.scope" ? [] : (_.suggestions || []).map((M) => {
      const F = oe(M.value).trim(), ee = String(M.label || "").toLowerCase(), se = String(M.description || "").toLowerCase();
      let pe = 0;
      return F || (pe -= 1e3), (ee.includes("system") || se.includes("system") || se.includes("internal")) && (pe -= 50), (ee.includes("admin") || se.includes("full access") || se.includes("assign sparingly")) && (pe -= 50), (se.includes("signed-in") || se.includes("authenticated")) && (pe += 30), (ee === "user" || ee === "member") && (pe += 20), { value: F, score: pe };
    }).filter((M) => M.value).sort((M, F) => F.score - M.score || M.value.localeCompare(F.value));
  }
  function vt() {
    const _ = [];
    for (const M of $.value) {
      if (!J(M)) continue;
      const F = be(M), ee = tt(M);
      F && ee && _.push({ name: F, value: ee });
    }
    return _;
  }
  function ze(_) {
    return tt(_) !== "";
  }
  function zt(_) {
    const M = be(_), F = tt(_);
    if (!M || !F) {
      s.value = "requirements", z.value++;
      return;
    }
    U(_, F);
  }
  function gt() {
    const _ = vt();
    if (!_.length) {
      s.value = "requirements", z.value++;
      return;
    }
    for (const M of _) {
      const F = b.value.find((ee) => be(ee) === M.name);
      F && U(F, String(M.value));
    }
  }
  function nt() {
    return $.value.filter((_) => y(G(_)) && (_.missing || _.value_source === "conflict" || _.expected_type || he(_).length)).map((_) => ({ name: _.full_id || be(_) }));
  }
  const yt = j(() => nt().length);
  function kt(_, M) {
    return y(M) || !W(_, M) ? !1 : !_.expected_kind || !!_.suggestions?.some((F) => F.value === M);
  }
  function je(_) {
    const M = { ...d.value };
    for (const F of _) {
      const ee = M[F];
      ee?.value !== void 0 && (delete M[F], U(ee, ee.value));
    }
    return M;
  }
  async function At(_) {
    if (!f.value || q.value) return;
    const M = je(_), F = p;
    if (await l(), F !== p || !f.value) return;
    const ee = {};
    for (const se of $.value) {
      const pe = be(se), fe = M[pe];
      fe && y(G(se)) && se.expected_type === fe.expected_type && se.expected_kind === fe.expected_kind && kt(se, fe.value) && (ee[pe] = fe);
    }
    d.value = ee;
  }
  function wt(_) {
    const M = { ...d.value };
    for (const F of _) delete M[F];
    d.value = M;
  }
  function Ae(_) {
    !f.value || q.value || je(_);
  }
  async function St(_) {
    const M = nt();
    if (!f.value || !M.length || q.value) return;
    ft();
    const F = p, ee = new AbortController();
    P = ee, q.value = !0, A.value = null, d.value = {}, await new Promise((se) => {
      let pe = !1, fe = !1;
      const _e = (it) => {
        if (pe) return;
        if (pe = !0, clearTimeout(Re), ee.signal.aborted || F !== p || P !== ee) {
          se();
          return;
        }
        P = null;
        const De = it && typeof it == "object" ? it : {};
        if (De.success === !0) {
          const ke = new Set(M.map((Ce) => Ce.name)), Ze = {}, st = new Map((De.requirements || []).map((Ce) => [Ce.full_id, Ce]));
          b.value = b.value.map((Ce) => ({
            ...Ce,
            resolution_error: st.get(Ce.full_id)?.resolution_error
          }));
          for (const Ce of De.parameters || []) {
            const Ne = b.value.find((Ye) => (Ye.full_id || be(Ye)) === Ce.name || be(Ye) === Ce.name);
            if (!Ne || !ke.has(Ne.full_id || be(Ne)) || !kt(Ne, Ce.value) || typeof Ce.reason != "string" || !Ce.reason.trim()) {
              A.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            Ze[be(Ne)] = { ...Ne, value: Ce.value, choice_reason: Ce.reason };
          }
          d.value = Ze, Object.keys(Ze).length ? A.value = { tone: "success", message: "Review AI suggestions before applying." } : A.value || (A.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          A.value = {
            tone: "warning",
            code: De.code,
            kind: De.kind,
            details: De.details,
            message: De.error || "AI could not resolve these settings. Choose a value manually."
          };
        q.value = !1, se();
      }, Re = setTimeout(() => {
        _e({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), ee.abort();
      }, 2e4);
      ee.signal.addEventListener("abort", () => {
        pe || (pe = !0, clearTimeout(Re), se());
      }, { once: !0 });
      const Se = n.value, ot = {
        component: Se?.component || e.component,
        ...Se?.version ? { version: Se.version } : {},
        ...Se?.id ? { current_id: Se.id } : {},
        parameters: Se?.parameters || [],
        requirement_bindings: Se?.requirement_bindings || [],
        requirements: M,
        signal: ee.signal,
        accept: () => {
          pe || (fe = !0);
        },
        respond: _e
      };
      _?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: ot, bubbles: !0, composed: !0 })), fe || _e({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function pt(_) {
    t.value = _, b.value = (_.requirements || []).filter((F) => F.name !== "required_setup" && F.short_name !== "required_setup");
    const M = new Set(b.value.map(be));
    h.value = Object.fromEntries(Object.entries(h.value).filter(([F]) => M.has(F))), k.value = Object.fromEntries(Object.entries(k.value).filter(([F]) => {
      const ee = b.value.find((se) => be(se) === F);
      return ee !== void 0 && K(ee);
    }));
  }
  function ft() {
    P?.abort(), P = null, q.value = !1, p++, d.value = {}, A.value = null;
  }
  function Et() {
    ft(), b.value = [], h.value = {}, k.value = {}, q.value = !1, A.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: B,
    acceptSuggestions: At,
    rejectSuggestions: wt,
    editSuggestions: Ae,
    displayValue: oe,
    requirements: b,
    requirementGroups: S,
    rootRequirements: O,
    editableRequirements: $,
    transitiveRequirementCount: g,
    missingRequirements: w,
    boundRequirementCount: C,
    autoFitCount: N,
    aiResolving: q,
    aiResolutionNotice: A,
    typeInvalidRequirements: V,
    highlightTick: z,
    aiResolvableCount: yt,
    setParameter: U,
    requirementTypeInvalid: ae,
    requirementTypeHint: E,
    requirementValue: G,
    requirementMissing: J,
    requirementReadOnly: ie,
    requirementOptions: he,
    intent: Q,
    applyPlan: pt,
    recommendedValueFor: ye,
    autoFitValue: tt,
    canAutoFitRequirement: ze,
    autoFitRequirement: zt,
    autoFitRequirements: gt,
    resolveRequirementsWithAI: St,
    abortAI: ft,
    resetRequirements: Et
  };
}
function to(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Wr({ props: e, hub: t, plan: n, planCurrent: s }) {
  const i = R(Pn()), l = R(/* @__PURE__ */ new Set()), f = R(!1);
  let b = 0, h = null;
  const k = j(() => i.value.findings.filter(Fr)), S = j(() => i.value.findings.filter(Hr)), O = j(() => k.value.filter((A) => !l.value.has(A.id)));
  function $(A) {
    const P = new Set(l.value);
    P.add(A.id), l.value = P;
  }
  function g() {
    const A = new Set(l.value);
    for (const P of k.value) A.add(P.id);
    l.value = A;
  }
  function w(A) {
    const P = A ? to(A) : null;
    P !== h && (b++, h = P, i.value = { ...Pn(), total: A?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function C() {
    const A = n.value?.install_payload;
    if (!t || !e.component || !s.value || !A) return;
    const P = n.value?.graph || [], z = to(P), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: P.length };
    try {
      const B = await t.scan({ component: A.component, version: A.version });
      if (d !== b) return;
      const p = Nr(B);
      if (to(p.modules) !== z)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (B) {
      if (d === b) {
        let p = "error", y = Me(B, "The reviewer did not return a result.");
        B instanceof Ke && (B.code === "TIMEOUT" || B.status === 504 ? (p = "timed_out", B.code !== "TIMEOUT" && (y = "The reviewer did not respond before the deadline.")) : (B.code === "UNAVAILABLE" || B.code === "UNKNOWN" || B.code === "NETWORK" || B.status === 404 || B.status === 503) && (p = "unavailable")), i.value = { ...Pn(), status: p, total: P.length, error: y };
      }
    }
  }
  function N() {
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
  function q() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: k, notes: S, unacknowledgedSoft: O, acknowledge: $, acknowledgeAllSoft: g, resetScanForPlan: w, runScanNow: C, skipScan: N, cancelScan: q };
}
const Gr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, no = [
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
  const n = Co(qn), s = R("overview"), i = R(""), l = R("pin"), f = R([]), b = R(!1), h = j(() => [
    { label: "latest", value: "" },
    ...f.value.map((Z) => String(Z.version || "")).filter(Boolean).map((Z) => ({ label: Z, value: Z }))
  ]), k = j(() => f.value.find((Z) => Z.version === i.value) || f.value[0]);
  function S() {
    const Z = i.value.trim().replace(/^>=?/, "");
    if (Z)
      return l.value === "track" ? `>=${Z}` : Z;
  }
  const O = j(() => e.installedDep ? dt(e.installedDep) : ""), $ = R(""), g = R(!1), w = R(null), C = R(null), N = R(!1), q = R(!1), A = R(null), P = R(null), z = R(null), d = j(() => (w.value?.graph || []).filter((Z) => Z.direct || Z.module === e.component)), B = j(() => (w.value?.graph || []).filter((Z) => !Z.direct && Z.module !== e.component)), p = j(() => ps(w.value?.graph || [])), y = j(() => {
    const Z = [], we = (ge, xe) => {
      for (const We of ge)
        Z.push({ ...We, level: xe }), we(We.children, xe + 1);
    };
    return we(p.value, 0), Z;
  }), oe = j(() => w.value?.module_count || w.value?.graph?.length || 0), T = j(() => (w.value?.graph || []).reduce((Z, we) => Z + (we.size_bytes || 0), 0));
  function re(Z) {
    return bs(Z, { currentVersion: O.value, targetModule: e.component });
  }
  const W = qr({ props: e, plan: w, plannedRequest: C, activeSection: s, invalidatePlan: _t, refreshPlan: lt, planCurrent: q }), {
    pendingSuggestions: K,
    pendingCount: U,
    acceptSuggestions: ae,
    rejectSuggestions: E,
    editSuggestions: V,
    displayValue: G,
    requirements: J,
    requirementGroups: ie,
    rootRequirements: Q,
    transitiveRequirementCount: he,
    editableRequirements: ye,
    missingRequirements: Pe,
    boundRequirementCount: tt,
    autoFitCount: Lt,
    aiResolvableCount: vt,
    aiResolving: ze,
    aiResolutionNotice: zt,
    resolveRequirementsWithAI: gt,
    highlightTick: nt,
    setParameter: yt,
    requirementValue: kt,
    requirementMissing: je,
    requirementReadOnly: At,
    requirementOptions: wt,
    typeInvalidRequirements: Ae,
    requirementTypeInvalid: St,
    requirementTypeHint: pt,
    canAutoFitRequirement: ft,
    autoFitRequirement: Et,
    autoFitRequirements: _,
    intent: M,
    applyPlan: F,
    resetRequirements: ee,
    abortAI: se
  } = W, pe = R("up"), fe = R([]), _e = j(() => fe.value.length > 0), Re = j({
    get: () => _e.value ? "up" : pe.value,
    set: (Z) => {
      pe.value = Z;
    }
  }), Se = j(() => _e.value ? [no[0]] : no), ot = j(() => w.value?.migrations || []), it = j(() => w.value?.dependency?.id || w.value?.install_payload?.id || ""), De = Wr({ props: e, hub: n, plan: w, planCurrent: q }), {
    scan: ke,
    acknowledged: Ze,
    criticalConfirmed: st,
    softFindings: Ce,
    notes: Ne,
    unacknowledgedSoft: Ye,
    acknowledge: Mt,
    acknowledgeAllSoft: jt,
    resetScanForPlan: Nt,
    runScanNow: tn,
    skipScan: nn,
    cancelScan: Tt
  } = De, Ct = j(() => ke.value.findings.length - Ne.value.length), Pt = j(() => {
    const Z = N.value || ze.value ? { tone: "loading" } : U.value ? { tone: "warn", badge: String(U.value) } : Pe.value.length || Ae.value.length ? { tone: "danger", badge: String(Pe.value.length + Ae.value.length) } : J.value.length ? { tone: "ok" } : { tone: "none" }, we = {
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
      modules: N.value ? { tone: "loading" } : A.value ? { tone: "danger" } : w.value ? { tone: "none", badge: String(oe.value) } : { tone: "none" },
      requirements: Z,
      scan: { tone: we, badge: Ct.value ? String(Ct.value) : void 0 },
      review: ot.value.length ? { tone: "none", badge: String(ot.value.length) } : { tone: "none" }
    };
  }), $e = R(!1), qe = R(!1), mt = R(null), Xe = R(null), Ve = R(null), D = R(null), L = j(() => io(mt.value || D.value)), Oe = R(""), Kt = R(0);
  let qt = null, Rt = null, Je = 0, Dt = 0, It = 0;
  function Gn() {
    Oe.value = "", Kt.value = 0;
    const Z = Date.now();
    qt = setInterval(() => {
      Kt.value = Math.floor((Date.now() - Z) / 1e3);
    }, 250);
    try {
      const we = vs("keeper.hub", (ge) => {
        const xe = Gr[Zr(ge)];
        xe && (Oe.value = xe);
      });
      Rt = typeof we == "function" ? we : null;
    } catch {
      Rt = null;
    }
  }
  function Wt() {
    if (qt && (clearInterval(qt), qt = null), Rt) {
      try {
        Rt();
      } catch {
      }
      Rt = null;
    }
  }
  function Vt() {
    const { parameters: Z, requirement_bindings: we } = M(), xe = [...(e.mode === "update" ? Hn(e.installedDep?.parameters) : []).filter((We) => !Z.some((Fe) => Fe.name === We.name || !We.name.includes(":") && Fe.name.split(":").pop() === We.name)), ...Z];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: Re.value,
      parameters: xe.length ? xe : void 0,
      requirement_bindings: we.length ? we : void 0
    };
  }
  function _n(Z, we) {
    const ge = fi?.toast;
    typeof ge == "function" && ge({ severity: Z === "ok" ? "success" : "error", summary: we });
  }
  async function Qe(Z) {
    const we = w.value;
    if (!n || !e.component || !we || !q.value || xt(we) || U.value || ze.value) return;
    const ge = ++It, xe = () => ge === It && e.open;
    Z ? qe.value = !0 : $e.value = !0, mt.value = null, Ve.value = null, Xe.value = null, D.value = null, Z || Gn();
    let We = !1;
    try {
      if (!Z && e.mode === "update" && e.component === vo) {
        if (await go(n)) throw new Error(Ei);
        if (!xe()) return;
      }
      const Fe = await Fn(n, we, Z);
      if (!xe() || (Z || await hs(n, fe.value, {
        isCurrent: xe,
        onPhase: (an) => {
          Oe.value = an;
        }
      }), !xe())) return;
      if (mt.value = Fe, !Z) {
        const an = e.mode === "update" ? "updated" : "installed";
        _n("ok", `Module ${an}: ${Fe.dependency?.id || e.component}`), ho(), We = !0;
      }
    } catch (Fe) {
      if (!xe()) return;
      ct("install:run", Fe), Fe instanceof Ke && (Ve.value = Fe.code, D.value = Fe.details), Xe.value = Me(Fe, Z ? "preview failed" : "install failed"), _n("error", Xe.value);
    } finally {
      ge === It && (Z ? qe.value = !1 : ($e.value = !1, Wt()));
    }
    We && t("changed");
  }
  const at = j(() => !w.value || A.value ? "modules" : U.value || ze.value || Pe.value.length || Ae.value.length || !q.value || xt(w.value) ? "requirements" : ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !st.value || Ye.value.length ? "scan" : null), $n = j(() => $e.value || qe.value || N.value || !w.value || !!A.value || !q.value || U.value > 0 || ze.value || ke.value.status === "scanning" || s.value === "scan" && ke.value.status === "idle"), xn = j(() => {
    if (U.value) return `Review ${U.value} AI suggestion${U.value === 1 ? "" : "s"}`;
    if (ze.value) return "Resolving settings…";
    if (!q.value) return "Validating settings…";
    const Z = Pe.value.length;
    return Z ? `${Z} required setting${Z === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), bt = j(() => $e.value || qe.value || N.value || !w.value || !!A.value || !q.value || U.value > 0 || ze.value), On = j(() => $e.value ? e.mode === "update" ? "Updating…" : "Installing…" : ke.value.status === "scanning" ? "Waiting for security scan…" : at.value === "scan" && ke.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ke.value.status === "timed_out" && (!at.value || at.value === "scan") ? at.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : at.value === "scan" && s.value === "scan" && (ke.value.status === "warnings" || ke.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function on() {
    if ($n.value) return;
    const Z = at.value;
    if (Z === "requirements") {
      s.value = "requirements", nt.value++;
      return;
    }
    if (Z === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ke.value.status === "idle" || ke.value.status === "scanning" || ke.value.status === "critical" && !st.value || (jt(), at.value)) return;
    }
    if (Z === "modules") {
      s.value = "modules";
      return;
    }
    Qe(!1);
  }
  function Ln() {
    if (!w.value || !q.value || xt(w.value) || U.value || ze.value || Ae.value.length) {
      s.value = "requirements", nt.value++;
      return;
    }
    s.value = "review", Qe(!0);
  }
  async function lt() {
    if (!n || !e.component) return;
    Be && (clearTimeout(Be), Be = null);
    const Z = ++Je;
    q.value = !1, N.value = !0, A.value = null, P.value = null, z.value = null;
    const we = Vt();
    try {
      const ge = await n.planInstall(we);
      if (Z !== Je || !e.open) return;
      const xe = ms(ge.requirements || []);
      if (fe.value = xe, Z !== Je) return;
      C.value = we, F(ge), q.value = Ae.value.length === 0, Nt(ge.graph || []);
    } catch (ge) {
      if (Z !== Je || !e.open) return;
      ct("install:plan", ge), w.value = null, C.value = null, ke.value = Pn(), A.value = Me(ge, "failed to plan install"), ge instanceof Ke && (P.value = ge.code, z.value = ge.details);
    } finally {
      Z === Je && (N.value = !1);
    }
  }
  let Be = null;
  function _t() {
    Je++, q.value = !1, se(), Zn();
  }
  function Zn() {
    Be && clearTimeout(Be), Be = setTimeout(() => {
      lt();
    }, 350);
  }
  async function sn() {
    if (f.value = [], !(!n || !e.component)) {
      b.value = !0;
      try {
        const Z = await n.listVersions(e.component);
        f.value = Z.items || [];
      } catch (Z) {
        ct("install:versions", Z);
      } finally {
        b.value = !1;
      }
    }
  }
  async function zn() {
    if ($.value = "", !(!n || !e.component)) {
      g.value = !0;
      try {
        const Z = await n.getReadme(e.component);
        $.value = Z.content || "";
      } catch {
      } finally {
        g.value = !1;
      }
    }
  }
  function Yn() {
    Je++, s.value = "overview", w.value = null, C.value = null, q.value = !1, N.value = !1, fe.value = [], $e.value = !1, qe.value = !1, A.value = null, P.value = null, z.value = null, Re.value = "up", mt.value = null, Xe.value = null, Ve.value = null, D.value = null, ee(), Nt(), $.value = "", f.value = [];
  }
  async function Xn() {
    const Z = ++Dt;
    Yn(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([sn(), zn()]), !(!e.open || Z !== Dt) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await lt());
  }
  Te(() => e.open, (Z) => {
    if (Z) {
      Xn();
      return;
    }
    se(), Wt(), It++, $e.value = !1, qe.value = !1, Dt++, Je++, Tt(), Be && (clearTimeout(Be), Be = null);
  }, { immediate: !0 }), Te([i, l], () => {
    e.open && n && _t();
  }, { flush: "sync" }), Te(Re, () => {
    e.open && n && (w.value || N.value) && _t();
  }, { flush: "sync" }), wo(() => {
    It++, se(), Wt(), Dt++, Je++, Tt(), Be && clearTimeout(Be);
  });
  function Jn() {
    se(), It++, $e.value = !1, qe.value = !1, Wt(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: Pt,
    blockingSection: at,
    // version
    version: i,
    versionMode: l,
    versionOptions: h,
    versionsLoading: b,
    versionMeta: k,
    currentVersion: O,
    // overview
    readme: $,
    readmeLoading: g,
    // plan
    plan: w,
    planCurrent: q,
    planLoading: N,
    planError: A,
    planCode: P,
    planErrorDetails: z,
    directModules: d,
    transitiveModules: B,
    planTree: p,
    planRows: y,
    moduleCount: oe,
    totalSize: T,
    badgesForNode: re,
    // requirements
    requirements: J,
    requirementGroups: ie,
    rootRequirements: Q,
    editableRequirements: ye,
    transitiveRequirementCount: he,
    missingRequirements: Pe,
    boundRequirementCount: tt,
    autoFitCount: Lt,
    aiResolvableCount: vt,
    aiResolving: ze,
    aiResolutionNotice: zt,
    resolveRequirementsWithAI: gt,
    pendingSuggestions: K,
    pendingCount: U,
    acceptSuggestions: ae,
    rejectSuggestions: E,
    editSuggestions: V,
    displayValue: G,
    highlightTick: nt,
    setParameter: yt,
    requirementValue: kt,
    requirementMissing: je,
    requirementReadOnly: At,
    requirementOptions: wt,
    requirementConfiguredBy: fs,
    typeInvalidRequirements: Ae,
    requirementTypeInvalid: St,
    requirementTypeHint: pt,
    canAutoFitRequirement: ft,
    autoFitRequirement: Et,
    autoFitRequirements: _,
    // review / options
    requiredSetup: _e,
    migrationPolicy: Re,
    migrationOptions: Se,
    migrations: ot,
    destinationId: it,
    INSTALL_MIGRATION_OPTIONS: no,
    // scan
    scan: ke,
    acknowledged: Ze,
    criticalConfirmed: st,
    softFindings: Ce,
    notes: Ne,
    scanIssueCount: Ct,
    unacknowledgedSoft: Ye,
    acknowledge: Mt,
    acknowledgeAllSoft: jt,
    runScanNow: tn,
    skipScan: nn,
    // execution
    running: $e,
    dryRunning: qe,
    result: mt,
    resultError: Xe,
    resultCode: Ve,
    resultErrorDetails: D,
    resultExecution: L,
    executionStepLabel: ci,
    progressPhase: Oe,
    elapsedSec: Kt,
    requirementStatusMessage: xn,
    primaryDisabled: $n,
    previewDisabled: bt,
    primaryLabel: On,
    primaryAction: on,
    preview: Ln,
    refreshPlan: lt,
    close: Jn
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
}, Fu = { class: "km-sec" }, Hu = {
  key: 1,
  class: "km-msg km-msg-err"
}, Uu = {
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
}, Hd = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, Ud = {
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
}, Hc = {
  key: 0,
  class: "km-running km-2p-progress"
}, Uc = { class: "km-grow km-running-label" }, jc = { class: "km-dim" }, Nc = {
  key: 0,
  class: "km-foot-note"
}, Kc = /* @__PURE__ */ Ge({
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
    ], f = j(() => n.catalogItem || { full_name: n.component, component: n.component }), b = j(() => Nn(f.value)), h = j(() => n.mode === "update" ? "Update module" : "Install module");
    function k(z) {
      const d = i.requirementOptions(z), B = i.requirementValue(z);
      return B && !d.some((p) => p.value === B) ? [{ label: `${B} (current)`, value: B }, ...d] : d;
    }
    function S(z) {
      return `km-req-options-${be(z).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function O(z) {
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
    const $ = R(null), g = R(!1);
    let w;
    wo(() => clearTimeout(w)), Te(() => i.highlightTick.value, async (z, d, B) => {
      let p = !0;
      if (B(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await Ht(), !p)) return;
      $.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), g.value = !0, clearTimeout(w), w = setTimeout(() => {
        g.value = !1;
      }, 1200);
    });
    function C(z) {
      return eo[z.severity].tone;
    }
    function N(z) {
      return z === "critical" || z === "error" ? "km-dot-danger" : z === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function q(z) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${z}`;
    }
    function A(z) {
      return z === "failed" || z === "rollback_failed" ? "km-ledger-bad" : z === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const P = j(() => i.progressPhase.value || (n.mode === "update" ? "Updating…" : "Installing…"));
    return In(() => {
      pi("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (z, d) => {
      const B = Le("wc-render-markdown");
      return a(), le(vr, {
        visible: e.open,
        busy: o(i).running.value || o(i).dryRunning.value,
        label: h.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ut({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => o(i).close())
      }, {
        header: te(() => [
          u("span", Xr, [
            v(o(I), {
              icon: o(bn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Jr, [
            u("span", Qr, c(h.value), 1),
            u("span", eu, [
              x(c(o(mn)(f.value)) + " ", 1),
              u("span", tu, c(n.component), 1)
            ])
          ])
        ]),
        footer: te(() => [
          o(i).running.value ? (a(), r("div", Hc, [
            v(o(I), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", Uc, c(P.value), 1),
            u("span", jc, c(o(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(X, { key: 1 }, [
            o(i).blockingSection.value === "requirements" ? (a(), r("span", Nc, [
              v(o(I), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              x(" " + c(o(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            o(i).blockingSection.value === "requirements" ? (a(), le(o(ue), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => o(i).autoFitRequirements())
            }, {
              default: te(() => [
                v(o(I), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = x(" Auto-fit ", -1))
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
              default: te(() => [...d[83] || (d[83] = [
                x("Cancel", -1)
              ])]),
              _: 1
            }),
            o(i).scan.value.status === "scanning" ? (a(), le(o(ue), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => o(i).skipScan())
            }, {
              default: te(() => [
                v(o(I), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = x(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            v(o(ue), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: o(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => o(i).preview())
            }, {
              default: te(() => [
                v(o(I), {
                  icon: o(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ne(["km-i", o(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = x(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            v(o(ue), {
              size: "small",
              disabled: o(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => o(i).primaryAction())
            }, {
              default: te(() => [
                v(o(I), {
                  icon: n.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                x(" " + c(o(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: te(() => [
          u("div", nu, [
            u("nav", ou, [
              (a(), r(X, null, de(l, (p) => u("button", {
                key: p.key,
                class: ne(["km-2p-navitem", { active: o(i).activeSection.value === p.key }]),
                onClick: (y) => o(i).activeSection.value = p.key
              }, [
                v(o(I), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", su, c(p.label), 1),
                u("span", au, [
                  o(i).sectionStatus.value[p.key].tone === "loading" ? (a(), le(o(I), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : o(i).sectionStatus.value[p.key].tone === "ok" ? (a(), le(o(I), {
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
                    v(o(I), {
                      icon: o(bn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", fu, [
                    u("div", mu, [
                      u("span", bu, c(o(mn)(f.value)), 1),
                      o(Kn)(f.value) ? (a(), r("span", hu, "app")) : m("", !0),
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
                    v(Xo, {
                      modelValue: o(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => o(i).version.value = p),
                      items: o(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", Iu, [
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
                        d[24] || (d[24] = x()),
                        u("span", {
                          class: "km-seg-label",
                          title: o(i).version.value || "latest"
                        }, "Pin " + c(o(i).version.value || "latest"), 9, $u)
                      ], 10, _u),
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
                        d[25] || (d[25] = x(" Track updates ", -1))
                      ], 10, xu)
                    ])
                  ]),
                  u("p", Ou, c(o(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${o(i).version.value ? "≥ " + o(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", Lu, [
                  u("div", zu, [
                    v(o(I), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(o(Bn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", Au, [
                    v(o(I), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", Eu, [
                    v(o(I), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(o(Io)(f.value.license)), 9, Mu)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", Tu, [
                    v(o(I), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.entry_count ? (a(), r("div", Pu, [
                    v(o(I), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(o(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  o(i).versionMeta.value?.size_bytes ? (a(), r("div", Ru, [
                    v(o(I), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(o(Jt)(o(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Du, [
                    v(o(I), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(o(Un)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                o(i).readmeLoading.value ? (a(), r("div", Vu, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = x(" Loading README…", -1))
                ])) : o(i).readme.value ? (a(), r("article", Bu, [
                  v(B, {
                    source: o(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "overview"]
              ]),
              me(u("section", Fu, [
                o(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(X, null, de(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : o(i).planError.value ? (a(), r("div", Hu, [
                  o(i).planCode.value ? (a(), r("span", Uu, c(o(i).planCode.value), 1)) : m("", !0),
                  x(c(o(i).planError.value), 1)
                ])) : o(i).plan.value ? (a(), r(X, { key: 2 }, [
                  u("div", ju, [
                    v(o(I), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    x(" Installs " + c(o(i).moduleCount.value) + " module" + c(o(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    o(i).totalSize.value ? (a(), r("span", Nu, "· " + c(o(Jt)(o(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", Ku, [
                    (a(!0), r(X, null, de(o(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ne(["km-mrow", { "km-mrow-direct": p.direct || p.module === n.component, "km-mrow-transitive": !(p.direct || p.module === n.component) }]),
                      style: Ut({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? o(Jt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), le(o(I), {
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
                      (a(!0), r(X, null, de(o(i).badgesForNode(p), (y) => (a(), r("span", {
                        key: y.label,
                        class: ne(q(y.tone))
                      }, c(y.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Ju, c(o(Jt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, qu))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [un, o(i).activeSection.value === "modules"]
              ]),
              me(u("section", Qu, [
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
                  u("div", td, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = x(" Configuration ", -1)),
                    u("span", nd, "(" + c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", od, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    o(i).aiResolvableCount.value ? (a(), le(o(ue), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).aiResolving.value || !o(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => o(i).resolveRequirementsWithAI($.value))
                    }, {
                      default: te(() => [
                        v(o(I), {
                          icon: o(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ne(["km-i", o(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        x(" " + c(o(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    o(i).missingRequirements.value.length ? (a(), le(o(ue), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: o(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => o(i).autoFitRequirements())
                    }, {
                      default: te(() => [
                        v(o(I), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = x(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  o(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ne(["km-msg", o(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    o(i).aiResolutionNotice.value.code ? (a(), r("span", id, c(o(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    o(i).aiResolutionNotice.value.kind ? (a(), r("span", sd, c(o(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    x(" " + c(o(i).aiResolutionNotice.value.message) + " ", 1),
                    o(i).aiResolutionNotice.value.details ? (a(), r("pre", ad, c(JSON.stringify(o(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  o(i).pendingCount.value ? (a(), r("div", ld, [
                    u("span", rd, "Review " + c(o(i).pendingCount.value) + " AI suggestion" + c(o(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    v(o(ue), {
                      size: "small",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => o(i).acceptSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[43] || (d[43] = [
                        x("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => o(i).rejectSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[44] || (d[44] = [
                        x("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => o(i).editSuggestions(Object.keys(o(i).pendingSuggestions.value)))
                    }, {
                      default: te(() => [...d[45] || (d[45] = [
                        x("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(X, null, de(o(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", ud, [
                      v(o(I), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", dd, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", cd, "dependency"))
                    ]),
                    (a(!0), r(X, null, de(p.items, (y) => (a(), r("div", {
                      key: o(be)(y),
                      class: ne(["km-req", { "is-missing": o(i).requirementMissing(y), "is-invalid": o(i).requirementTypeInvalid(y), "is-flash": g.value && (o(i).requirementMissing(y) || o(i).requirementTypeInvalid(y)) }])
                    }, [
                      u("div", pd, [
                        u("span", fd, c(y.name || o(be)(y)), 1),
                        y.required || y.missing ? (a(), r("span", md, "required")) : m("", !0),
                        y.expected_kind ? (a(), r("span", bd, c(y.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        o(i).requirementMissing(y) && o(i).canAutoFitRequirement(y) ? (a(), le(o(ue), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (oe) => o(i).autoFitRequirement(y)
                        }, {
                          default: te(() => [
                            v(o(I), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = x(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      o(i).requirementReadOnly(y) ? (a(), r("div", yd, c(o(i).requirementValue(y) || o(i).displayValue(y.default) || "not set"), 1)) : (a(), r(X, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": y.name || o(be)(y),
                          disabled: o(i).running.value || o(i).dryRunning.value,
                          value: o(i).requirementValue(y),
                          list: k(y).length ? S(y) : void 0,
                          placeholder: o(i).displayValue(y.default) || (y.expected_kind ? `Enter ${y.expected_kind} id` : "Enter registry id or value"),
                          onInput: (oe) => o(i).setParameter(y, oe.target.value)
                        }, null, 40, hd),
                        k(y).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(y)
                        }, [
                          (a(!0), r(X, null, de(k(y), (oe) => (a(), r("option", {
                            key: oe.value,
                            value: oe.value,
                            title: oe.title
                          }, c(oe.label), 9, gd))), 128))
                        ], 8, vd)) : m("", !0)
                      ], 64)),
                      u("div", kd, [
                        O(y) ? (a(), r("span", wd, [
                          v(o(I), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x(" " + c(O(y)), 1)
                        ])) : m("", !0),
                        o(i).requirementTypeInvalid(y) ? (a(), r("span", Sd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x(" " + c(o(i).requirementTypeHint(y)), 1)
                        ])) : y.invalid ? (a(), r("span", Cd, [
                          v(o(I), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x(" " + c(y.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        o(i).requirementMissing(y) && !o(i).canAutoFitRequirement(y) ? (a(), r("span", Id, [
                          v(o(I), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = x(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        o(i).requirementReadOnly(y) ? (a(), r("span", _d, [
                          v(o(I), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x(" configured by " + c(o(i).requirementConfiguredBy(y)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      o(i).pendingSuggestions.value[o(be)(y)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${y.name || o(be)(y)}`
                      }, [
                        u("div", xd, "Suggested value: " + c(o(i).displayValue(o(i).pendingSuggestions.value[o(be)(y)].value)), 1),
                        u("p", null, c(o(i).pendingSuggestions.value[o(be)(y)].choice_reason), 1),
                        u("div", Od, [
                          v(o(ue), {
                            size: "small",
                            disabled: !o(i).planCurrent.value,
                            onClick: (oe) => o(i).acceptSuggestions([o(be)(y)])
                          }, {
                            default: te(() => [...d[49] || (d[49] = [
                              x("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          v(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (oe) => o(i).rejectSuggestions([o(be)(y)])
                          }, {
                            default: te(() => [...d[50] || (d[50] = [
                              x("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          v(o(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (oe) => o(i).editSuggestions([o(be)(y)])
                          }, {
                            default: te(() => [...d[51] || (d[51] = [
                              x("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, $d)) : m("", !0),
                      y.resolution_error ? (a(), r("div", Ld, [
                        u("span", zd, c(y.resolution_error.kind || y.resolution_error.code), 1),
                        x(" " + c(y.resolution_error.message) + " ", 1),
                        y.resolution_error.details ? (a(), r("pre", Ad, c(JSON.stringify(y.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      y.description ? (a(), r("div", Ed, c(y.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", ed, [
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
              me(u("section", Md, [
                u("div", Td, [
                  v(o(I), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = x(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                o(i).scan.value.status === "idle" ? (a(), r("div", Pd, [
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
                    onClick: d[9] || (d[9] = (p) => o(i).skipScan())
                  }, {
                    default: te(() => [
                      v(o(I), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = x(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  v(o(ue), {
                    size: "small",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => o(i).runScanNow())
                  }, {
                    default: te(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = x(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "skipped" ? (a(), r("div", Rd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = x(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => o(i).runScanNow())
                  }, {
                    default: te(() => [
                      v(o(I), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = x(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "scanning" ? (a(), r("div", Dd, [
                  v(o(I), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Vd, "Waiting for the reviewer to check " + c(o(i).scan.value.total) + " module" + c(o(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : o(i).scan.value.status === "clean" ? (a(), r("div", Bd, [
                  v(o(I), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  u("p", null, "Reviewed " + c(o(i).scan.value.scanned) + " module" + c(o(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : o(i).scan.value.status === "error" ? (a(), r("div", Fd, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  x(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => o(i).runScanNow())
                  }, {
                    default: te(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = x(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : o(i).scan.value.status === "unavailable" ? (a(), r("div", Hd, [
                  v(o(I), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  x(" " + c(o(i).scan.value.error) + " ", 1),
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !o(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => o(i).runScanNow())
                  }, {
                    default: te(() => [
                      v(o(I), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = x(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(X, { key: 6 }, [
                  o(i).scan.value.status === "timed_out" || o(i).scan.value.timeoutReason ? (a(), r("div", Ud, [
                    v(o(I), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    x(" " + c(o(i).scan.value.timeoutReason || o(i).scan.value.error) + " ", 1),
                    v(o(ue), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !o(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => o(i).runScanNow())
                    }, {
                      default: te(() => [
                        v(o(I), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = x(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : o(i).scan.value.summary ? (a(), r("p", jd, c(o(i).scan.value.summary), 1)) : m("", !0),
                  o(i).scan.value.status === "critical" ? (a(), r("div", Nd, [
                    v(o(I), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = x(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(X, null, de(o(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Kd, [
                      u("span", {
                        class: ne(["km-dot", N(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", qd, [
                        x(c(p.module), 1),
                        p.version ? (a(), r(X, { key: 0 }, [
                          x("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Wd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Gd, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(X, null, de(p.findings.filter((y) => y.severity !== "info"), (y) => (a(), r("div", {
                      key: y.id,
                      class: ne(["km-finding", `km-sev-${C(y)}`])
                    }, [
                      v(o(I), {
                        icon: o(eo)[y.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Zd, [
                        u("div", Yd, [
                          u("span", Xd, c(y.title), 1)
                        ]),
                        y.detail ? (a(), r("div", Jd, c(y.detail), 1)) : m("", !0),
                        y.location ? (a(), r("div", Qd, c(y.location), 1)) : m("", !0),
                        y.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ne(["km-ack", { done: o(i).acknowledged.value.has(y.id) }]),
                          onClick: (oe) => o(i).acknowledge(y)
                        }, [
                          v(o(I), {
                            icon: o(i).acknowledged.value.has(y.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          x(" " + c(o(i).acknowledged.value.has(y.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, ec)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((y) => y.severity !== "info") ? m("", !0) : (a(), r("p", tc, "No issues in this module."))
                  ]))), 128)),
                  o(i).scan.value.status === "critical" ? (a(), r("label", nc, [
                    me(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => o(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [ts, o(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                o(i).notes.value.length && ["clean", "warnings", "critical"].includes(o(i).scan.value.status) ? (a(), r("details", oc, [
                  u("summary", null, "Notes (" + c(o(i).notes.value.length) + ")", 1),
                  u("div", ic, [
                    (a(!0), r(X, null, de(o(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ne(["km-finding", `km-sev-${C(p)}`])
                    }, [
                      v(o(I), {
                        icon: o(eo)[p.severity].icon,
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
                [un, o(i).activeSection.value === "scan"]
              ]),
              me(u("section", dc, [
                u("div", cc, [
                  v(o(I), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = x(" Review & install", -1))
                ]),
                u("div", pc, [
                  u("div", fc, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", mc, [
                    v(o(I), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).boundRequirementCount.value) + "/" + c(o(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", bc, [
                    v(o(I), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(o(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", hc, [
                    v(o(I), {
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
                  v(Xo, {
                    modelValue: o(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => o(i).migrationPolicy.value = p),
                    items: o(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  o(i).requiredSetup.value ? (a(), r("p", gc, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  o(i).migrations.value.length ? (a(), r("div", yc, [
                    (a(!0), r(X, null, de(o(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      v(o(I), {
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
                    v(o(I), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = x(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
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
                  o(i).result.value.dry_run ? (a(), r(X, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    o(i).resultExecution.value.length ? (a(), r("div", Ac, c(o(i).resultExecution.value.length) + " planned step" + c(o(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", Ec, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(X, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    o(i).result.value.apply?.message ? (a(), r("div", Mc, c(o(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                o(i).resultExecution.value.length ? (a(), r("div", Tc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(X, null, de(o(i).resultExecution.value, (p, y) => (a(), r("div", {
                    key: `${p.step}-${y}`,
                    class: ne(["km-ledger-row", A(p.status)])
                  }, [
                    u("span", Pc, c(y + 1), 1),
                    u("span", Rc, c(o(i).executionStepLabel(p)), 1),
                    u("span", Dc, c(p.status), 1),
                    p.message ? (a(), r("span", Vc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                o(i).resultError.value ? (a(), r("div", Bc, [
                  o(i).resultCode.value ? (a(), r("span", Fc, c(o(i).resultCode.value), 1)) : m("", !0),
                  x(c(o(i).resultError.value), 1)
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
}, oo = /* @__PURE__ */ Ge({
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
      style: Ut({ "--accent": o(Nn)(n.value) }),
      onClick: i[0] || (i[0] = (l) => s.$emit("open"))
    }, [
      u("span", qc, [
        v(o(I), {
          icon: o(bn)(n.value),
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      me((a(), r("span", Wc, [
        x(c(o(mn)(n.value)), 1)
      ])), [
        [o(Ie)]
      ]),
      u("span", Gc, [
        o(Kn)(n.value) ? (a(), r("span", Zc, "app")) : m("", !0),
        o(Dn)(n.value) ? (a(), r("span", Yc, [
          v(o(I), {
            icon: "tabler:lock",
            "aria-hidden": "true"
          }),
          i[1] || (i[1] = x("private", -1))
        ])) : m("", !0),
        n.value.deprecated ? (a(), r("span", Xc, "deprecated")) : m("", !0),
        u("span", Jc, c(n.value.latest_version || "—"), 1)
      ]),
      me((a(), r("span", Qc, [
        x(c(o(So)(n.value)), 1)
      ])), [
        [o(Ie)]
      ]),
      me((a(), r("span", ep, [
        x(c(n.value.description), 1)
      ])), [
        [o(Ie)]
      ]),
      u("span", tp, [
        u("span", np, [
          v(o(I), {
            icon: "tabler:download",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          x(" " + c(o(Bn)(n.value.total_downloads)), 1)
        ]),
        n.value.favorites_count ? (a(), r("span", op, [
          v(o(I), {
            icon: "tabler:star",
            class: "km-i-xs",
            "aria-hidden": "true"
          }),
          x(" " + c(n.value.favorites_count), 1)
        ])) : m("", !0),
        n.value.license ? (a(), r("span", {
          key: 1,
          class: "foot-stat km-dim",
          title: n.value.license
        }, c(o(Io)(n.value.license)), 9, ip)) : m("", !0),
        n.value.update_time ? (a(), r("span", sp, c(o(Un)(n.value.update_time, { maxUnit: "year" })), 1)) : m("", !0)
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
}, Fp = { class: "d-row-v kx-cut" }, Hp = {
  key: 0,
  class: "d-block"
}, Up = { class: "d-words" }, jp = {
  key: 1,
  class: "d-block"
}, Np = { class: "km-dep-list" }, Kp = { class: "km-trunc" }, qp = { class: "km-dim" }, Wp = {
  key: 2,
  class: "d-block"
}, Gp = { class: "d-words" }, Zp = { class: "d-main" }, Yp = { class: "d-tabs" }, Xp = ["disabled"], Jp = {
  key: 0,
  class: "km-dim"
}, Qp = { class: "d-tab-body" }, ef = {
  key: 0,
  class: "km-loading"
}, tf = {
  key: 0,
  class: "d-empty"
}, nf = {
  key: 1,
  class: "rm"
}, of = {
  key: 2,
  class: "km-stack-lg"
}, sf = { key: 0 }, af = { class: "d-block-title d-accent" }, lf = { class: "km-dim" }, rf = { class: "km-2col" }, uf = { class: "d-field-i" }, df = { class: "km-grow km-min0" }, cf = { class: "d-cfg-name" }, pf = {
  key: 0,
  class: "d-cfg-desc"
}, ff = { key: 1 }, mf = { class: "d-block-title" }, bf = { class: "km-2col" }, hf = { class: "d-field-i d-field-i-req" }, vf = { class: "km-grow km-min0" }, gf = { class: "d-cfg-name" }, yf = {
  key: 0,
  class: "d-cfg-desc"
}, kf = { class: "d-field-i d-field-i-req" }, wf = { class: "km-grow km-min0" }, Sf = { class: "d-cfg-name" }, Cf = {
  key: 0,
  class: "d-cfg-desc"
}, If = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, _f = { class: "d-block-title" }, $f = { key: 0 }, xf = { class: "d-sub" }, Of = { class: "d-words" }, Lf = {
  key: 1,
  class: "km-muted"
}, zf = {
  key: 1,
  class: "km-muted"
}, Af = {
  key: 2,
  class: "km-stack"
}, Ef = { class: "km-group-head" }, Mf = { class: "km-dim" }, Tf = { class: "km-2col" }, Pf = { class: "d-entry-name" }, Rf = { class: "d-entry-id" }, Df = {
  key: 0,
  class: "km-muted"
}, Vf = {
  key: 1,
  class: "d-vers"
}, Bf = { class: "d-ver-tag" }, Ff = {
  key: 0,
  class: "km-dim"
}, Hf = {
  key: 1,
  class: "km-dim km-inline"
}, Uf = {
  key: 2,
  class: "km-dim"
}, jf = /* @__PURE__ */ Ge({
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
      detailUninstall: k,
      detailInstall: S,
      closeDetail: O,
      versionMeta: $,
      detailTab: g,
      detailReadme: w,
      detailLoading: C,
      detailVersions: N,
      envVars: q,
      requirements: A,
      entryIcon: P,
      entryName: z,
      entryDesc: d,
      detailGroups: B,
      installsLocked: p
    } = t.page, y = j(() => t.page.selected.value);
    return (oe, T) => {
      const re = Le("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Ut({ "--accent": o(n) ? o(Nn)(o(n)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: T[0] || (T[0] = //@ts-ignore
          (...W) => o(O) && o(O)(...W))
        }, [
          v(o(I), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          T[4] || (T[4] = x(" Back to modules ", -1))
        ]),
        u("header", ap, [
          u("div", lp, [
            v(o(I), {
              icon: o(n) ? o(bn)(o(n)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", rp, [
            u("div", up, [
              me((a(), r("h2", dp, [
                x(c(y.value.label), 1)
              ])), [
                [o(Ie)]
              ]),
              u("span", cp, c(y.value.version || "—"), 1),
              o(Kn)(o(n)) ? (a(), r("span", pp, "app")) : m("", !0),
              y.value.installed ? (a(), r("span", fp, "installed")) : m("", !0),
              o(s) ? (a(), r("span", mp, [
                v(o(I), {
                  icon: "tabler:lock",
                  "aria-hidden": "true"
                }),
                T[5] || (T[5] = x("private", -1))
              ])) : m("", !0),
              o(n)?.deprecated ? (a(), r("span", bp, "deprecated")) : m("", !0)
            ]),
            me((a(), r("div", hp, [
              x(c(y.value.component), 1)
            ])), [
              [o(Ie)]
            ])
          ]),
          u("div", vp, [
            y.value.description ? (a(), r("p", gp, c(y.value.description), 1)) : m("", !0),
            u("div", yp, [
              y.value.installed ? (a(), r(X, { key: 0 }, [
                o(i) ? (a(), le(o(ue), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: o(p),
                  title: o(p) ? "Modules are still installing" : void 0,
                  onClick: o(h)
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[6] || (T[6] = x(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "title", "onClick"])) : (a(), le(o(ue), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: o(l) || void 0
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[7] || (T[7] = x(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                o(f) ? (a(), le(o(ue), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: o(k)
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[8] || (T[8] = x(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : o(b) ? (a(), le(o(ue), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: o(b)
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    T[9] || (T[9] = x(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), le(o(ue), {
                key: 1,
                size: "small",
                disabled: o(p),
                title: o(p) ? "Modules are still installing" : void 0,
                onClick: o(S)
              }, {
                default: te(() => [
                  v(o(I), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  T[10] || (T[10] = x(" Install ", -1))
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
                v(o(I), {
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
                v(o(I), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[13] || (T[13] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                me((a(), r("span", $p, [
                  x(c(o(Bn)(o(n)?.total_downloads)), 1)
                ])), [
                  [o(Ie)]
                ])
              ]),
              o(n)?.favorites_count ? (a(), r("div", xp, [
                v(o(I), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[14] || (T[14] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                me((a(), r("span", Op, [
                  x(c(o(n).favorites_count), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.license ? (a(), r("div", Lp, [
                v(o(I), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[15] || (T[15] = u("span", { class: "d-row-k" }, "License", -1)),
                me((a(), r("span", {
                  class: "d-row-v kx-cut",
                  title: o(n).license
                }, [
                  x(c(o(Io)(o(n).license)), 1)
                ], 8, zp)), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.type ? (a(), r("div", Ap, [
                v(o(I), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[16] || (T[16] = u("span", { class: "d-row-k" }, "Type", -1)),
                me((a(), r("span", Ep, [
                  x(c(o(n).type), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(s) ? (a(), r("div", Mp, [
                v(o(I), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[18] || (T[18] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                me((a(), r("span", Tp, [...T[17] || (T[17] = [
                  x("Private", -1)
                ])])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o(n)?.update_time ? (a(), r("div", Pp, [
                v(o(I), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[19] || (T[19] = u("span", { class: "d-row-k" }, "Updated", -1)),
                me((a(), r("span", Rp, [
                  x(c(o(Un)(o(n).update_time, { maxUnit: "year" })), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o($)?.entry_count ? (a(), r("div", Dp, [
                v(o(I), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[20] || (T[20] = u("span", { class: "d-row-k" }, "Entries", -1)),
                me((a(), r("span", Vp, [
                  x(c(o($).entry_count), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0),
              o($)?.size_bytes ? (a(), r("div", Bp, [
                v(o(I), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                T[21] || (T[21] = u("span", { class: "d-row-k" }, "Size", -1)),
                me((a(), r("span", Fp, [
                  x(c(o(Jt)(o($).size_bytes)), 1)
                ])), [
                  [o(Ie)]
                ])
              ])) : m("", !0)
            ]),
            (o(n)?.keywords || []).length ? (a(), r("section", Hp, [
              T[22] || (T[22] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              u("p", Up, c(o(n).keywords.join(", ")), 1)
            ])) : m("", !0),
            (o($)?.dependencies || []).length ? (a(), r("section", jp, [
              T[23] || (T[23] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", Np, [
                (a(!0), r(X, null, de(o($).dependencies, (W, K) => (a(), r("div", {
                  key: K,
                  class: "km-dep"
                }, [
                  u("span", Kp, c(W.org) + "/" + c(W.name), 1),
                  u("span", qp, c(W.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (o($)?.lua_modules || []).length ? (a(), r("section", Wp, [
              T[24] || (T[24] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              u("p", Gp, c(o($).lua_modules.join(", ")), 1)
            ])) : m("", !0)
          ]),
          u("main", Zp, [
            u("div", Yp, [
              u("button", {
                class: ne(["d-tab", { active: o(g) === "readme" }]),
                disabled: !o(w) && !o(C),
                onClick: T[1] || (T[1] = (W) => g.value = "readme")
              }, "Readme", 10, Xp),
              u("button", {
                class: ne(["d-tab", { active: o(g) === "overview" }]),
                onClick: T[2] || (T[2] = (W) => g.value = "overview")
              }, "Overview", 2),
              u("button", {
                class: ne(["d-tab", { active: o(g) === "versions" }]),
                onClick: T[3] || (T[3] = (W) => g.value = "versions")
              }, [
                T[25] || (T[25] = x("Versions ", -1)),
                o(N).length ? (a(), r("span", Jp, c(o(N).length), 1)) : m("", !0)
              ], 2)
            ]),
            u("div", Qp, [
              o(C) ? (a(), r("div", ef, [
                v(o(I), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                T[26] || (T[26] = x(" Loading… ", -1))
              ])) : o(g) === "readme" ? (a(), r(X, { key: 1 }, [
                o(w) ? (a(), r("article", nf, [
                  v(re, { source: o(w) }, null, 8, ["source"])
                ])) : (a(), r("div", tf, [
                  v(o(I), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  T[27] || (T[27] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : o(g) === "overview" ? (a(), r("div", of, [
                o(q).length ? (a(), r("section", sf, [
                  u("div", af, [
                    v(o(I), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    T[28] || (T[28] = x(" Environment ", -1)),
                    u("span", lf, c(o(q).length), 1)
                  ]),
                  T[29] || (T[29] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", rf, [
                    (a(!0), r(X, null, de(o(q), (W) => (a(), r("div", {
                      key: W.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", uf, [
                        v(o(I), {
                          icon: o(P)(W, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", df, [
                        u("span", cf, c(o(z)(W)), 1),
                        o(d)(W) ? (a(), r("span", pf, c(o(d)(W)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                o(A).length || (o($)?.requirements || []).length ? (a(), r("section", ff, [
                  u("div", mf, [
                    v(o(I), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    T[30] || (T[30] = x(" Requires", -1))
                  ]),
                  T[31] || (T[31] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", bf, [
                    o(A).length ? (a(!0), r(X, { key: 0 }, de(o(A), (W) => (a(), r("div", {
                      key: W.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", hf, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", vf, [
                        u("span", gf, c(o(z)(W)), 1),
                        o(d)(W) ? (a(), r("span", yf, c(o(d)(W)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(X, { key: 1 }, de(o($).requirements, (W, K) => (a(), r("div", {
                      key: K,
                      class: "d-field d-field-req"
                    }, [
                      u("span", kf, [
                        v(o(I), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", wf, [
                        u("span", Sf, c(W.name), 1),
                        W.description ? (a(), r("span", Cf, c(W.description), 1)) : m("", !0),
                        W.default ? (a(), r("span", If, "default: " + c(W.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", _f, [
                    v(o(I), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    T[32] || (T[32] = x(" Provides", -1))
                  ]),
                  y.value.installed ? o(B).length ? (a(), r("div", Af, [
                    (a(!0), r(X, null, de(o(B), (W) => (a(), r("div", {
                      key: W.key
                    }, [
                      u("div", Ef, [
                        v(o(I), {
                          icon: W.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        x(" " + c(W.label) + " ", 1),
                        u("span", Mf, c(W.items.length), 1)
                      ]),
                      u("div", Tf, [
                        (a(!0), r(X, null, de(W.items, (K) => (a(), r("div", {
                          key: K.id,
                          class: "d-entry"
                        }, [
                          u("div", Pf, c(K.meta && K.meta.title || o(z)(K)), 1),
                          u("div", Rf, c(K.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", zf, "No registry entries.")) : (a(), r("div", $f, [
                    (o($)?.entry_kinds || []).length ? (a(), r(X, { key: 0 }, [
                      u("p", xf, "Publishes " + c(o($).entry_count || o($).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      u("p", Of, c(o($).entry_kinds.join(", ")), 1)
                    ], 64)) : (a(), r("p", Lf, [...T[33] || (T[33] = [
                      x("See the ", -1),
                      u("strong", null, "Readme", -1),
                      x(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(X, { key: 3 }, [
                o(N).length ? (a(), r("div", Vf, [
                  (a(!0), r(X, null, de(o(N), (W) => (a(), r("div", {
                    key: W.version,
                    class: "d-ver-row"
                  }, [
                    u("span", Bf, c(W.version), 1),
                    W.create_time ? (a(), r("span", Ff, c(o(Un)(W.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    T[34] || (T[34] = u("span", { class: "km-grow" }, null, -1)),
                    W.download_count ? (a(), r("span", Hf, [
                      v(o(I), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      x(" " + c(o(Bn)(W.download_count)), 1)
                    ])) : m("", !0),
                    W.size_bytes ? (a(), r("span", Uf, c(o(Jt)(W.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", Df, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), Nf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, Kf = { class: "km-first-boot-title" }, qf = {
  key: 0,
  class: "km-first-boot-msg"
}, Wf = { class: "km-first-boot-list" }, Gf = { class: "km-first-boot-name kx-cut" }, Zf = { class: "km-first-boot-state" }, Yf = {
  key: 1,
  class: "km-first-boot-detail kx-cut"
}, Xf = {
  key: 1,
  class: "km-first-boot-msg"
}, Jf = {
  key: 2,
  class: "km-first-boot-msg"
}, Qf = {
  key: 3,
  class: "km-first-boot-msg"
}, em = {
  key: 1,
  class: "km-first-boot km-install-run",
  "aria-live": "polite"
}, tm = { class: "km-first-boot-title" }, nm = { class: "km-first-boot-list" }, om = { class: "km-first-boot-name kx-cut" }, im = { class: "km-first-boot-state" }, sm = {
  key: 0,
  class: "km-first-boot-msg"
}, am = {
  key: 1,
  class: "km-first-boot-msg"
}, ei = 3e3, lm = /* @__PURE__ */ Ge({
  __name: "FirstBootStatus",
  props: {
    run: {},
    runRows: {}
  },
  setup(e) {
    const t = e, n = Co(qn), s = R(null);
    let i, l = !1, f = !1, b = ei;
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
    }, S = j(() => {
      const g = t.run;
      return !g || g.status === "none" ? null : g.status === "running" ? g.active ? "running" : "interrupted" : (t.runRows || []).some((w) => w.status === "failed") ? "failed" : null;
    }), O = {
      running: "Installing modules",
      interrupted: "The module install stopped before it finished",
      failed: "Some modules could not be installed"
    };
    async function $() {
      try {
        const g = await n.firstBootStatus();
        if (l) return;
        s.value = g;
        const w = g.retryable === !1 && g.modules.length === 0;
        g.configured && g.status !== "completed" && !w ? (f = !0, b = g.status === "failed" ? Math.min(3e4, b * 2) : ei, i = setTimeout($, b)) : f && (f = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (l) return;
        i = setTimeout($, b), b = Math.min(3e4, b * 2);
      }
    }
    return In($), jn(() => {
      l = !0, i && clearTimeout(i);
    }), (g, w) => (a(), r(X, null, [
      s.value?.configured && s.value.status !== "completed" ? (a(), r("section", Nf, [
        u("p", Kf, c(s.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
        s.value.message ? (a(), r("p", qf, c(s.value.message), 1)) : m("", !0),
        u("ul", Wf, [
          (a(!0), r(X, null, de(s.value.modules, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: ne(["km-i", C.status === "installing" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", Gf, [
              x(c(C.component), 1)
            ])), [
              [o(Ie)]
            ]),
            u("span", Zf, c(k[C.status]), 1),
            C.status === "failed" ? (a(), le(Mo, {
              key: 0,
              code: C.code,
              detail: C.message
            }, null, 8, ["code", "detail"])) : C.message ? me((a(), r("span", Yf, [
              x(c(C.message), 1)
            ])), [
              [o(Ie)]
            ]) : m("", !0)
          ]))), 128))
        ]),
        s.value.retryable === !1 && s.value.modules.length === 0 ? (a(), r("p", Xf, "Correct the module list in the workspace configuration.")) : s.value.status === "failed" && s.value.retryable === !0 ? (a(), r("p", Jf, "Pending modules retry automatically. Review the failed modules separately.")) : s.value.status === "failed" ? (a(), r("p", Qf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
      ])) : m("", !0),
      S.value ? (a(), r("section", em, [
        u("p", tm, c(O[S.value]), 1),
        u("ul", nm, [
          (a(!0), r(X, null, de(e.runRows, (C) => (a(), r("li", {
            key: C.component,
            class: "km-first-boot-item"
          }, [
            v(o(I), {
              icon: h[C.status],
              class: ne(["km-i", C.status === "installing" && S.value === "running" && "spin", `km-first-boot-${C.status}`]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            me((a(), r("span", om, [
              x(c(C.component), 1)
            ])), [
              [o(Ie)]
            ]),
            u("span", im, c(C.needsSettings ? "Needs settings" : k[C.status]), 1),
            C.status === "failed" ? (a(), le(Mo, {
              key: 0,
              code: C.code,
              detail: C.detail,
              missing: C.missing
            }, null, 8, ["code", "detail", "missing"])) : m("", !0)
          ]))), 128))
        ]),
        S.value === "running" ? (a(), r("p", sm, "Install and Update wait until these modules finish.")) : S.value === "interrupted" ? (a(), r("p", am, "Open setup and resume the install to finish the rest.")) : m("", !0)
      ])) : m("", !0)
    ], 64));
  }
}), rm = { class: "km-hub-auth-panel" }, um = { class: "km-hub-auth-row" }, dm = {
  key: 0,
  class: "km-hub-auth-meta"
}, cm = {
  key: 1,
  class: "km-hub-auth-meta"
}, pm = {
  key: 2,
  class: "km-hub-auth-orgs"
}, fm = { class: "km-hub-auth-org-name" }, mm = {
  key: 0,
  class: "km-hub-auth-org-role"
}, bm = { class: "km-hub-auth-hint" }, hm = ["href"], vm = { class: "km-hub-auth-actions" }, gm = /* @__PURE__ */ Ge({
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
      hubTokenExpired: k,
      hubExpiry: S,
      saveHubToken: O,
      clearHubToken: $
    } = t.page;
    return (g, w) => (a(), r("div", rm, [
      w[5] || (w[5] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
      o(h) ? (a(), r("div", {
        key: 0,
        class: ne(["km-hub-auth-active", o(k) && "is-expired"])
      }, [
        u("div", um, [
          v(o(I), {
            icon: o(k) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
            class: ne(["km-i-sm", o(k) ? "km-hub-warn" : "km-hub-ok"]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", null, [
            x(c(o(k) ? "Token expired" : "Token active"), 1),
            o(b) ? (a(), r(X, { key: 0 }, [
              w[2] || (w[2] = x(" — ", -1)),
              u("strong", null, c(o(b)), 1)
            ], 64)) : m("", !0)
          ])
        ]),
        o(s)?.registry ? (a(), r("div", dm, c(o(s).registry), 1)) : m("", !0),
        o(S) ? (a(), r("div", cm, "Expires " + c(o(S)), 1)) : m("", !0),
        o(f).length ? (a(), r("div", pm, [
          w[3] || (w[3] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
          (a(!0), r(X, null, de(o(f), (C) => (a(), r("div", {
            key: C.id || C.name,
            class: "km-hub-auth-org"
          }, [
            v(o(I), {
              icon: "tabler:building",
              class: "km-i-sm",
              "aria-hidden": "true"
            }),
            u("span", fm, c(C.display_name || C.name), 1),
            C.role ? (a(), r("span", mm, c(C.role), 1)) : m("", !0)
          ]))), 128))
        ])) : m("", !0)
      ], 2)) : m("", !0),
      u("p", bm, [
        x(c(o(h) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
        o(h) ? (a(), r(X, { key: 0 }, [
          x("create a new one")
        ], 64)) : m("", !0),
        u("a", {
          href: o(n),
          target: "_blank",
          rel: "noopener"
        }, c(o(h) ? "↗" : "Create one →"), 9, hm)
      ]),
      me(u("input", {
        "onUpdate:modelValue": w[0] || (w[0] = (C) => $t(i) ? i.value = C : null),
        type: "password",
        class: "km-input km-hub-auth-input",
        placeholder: "wpy_…",
        autocomplete: "off",
        onKeyup: w[1] || (w[1] = ns(
          //@ts-ignore
          (...C) => o(O) && o(O)(...C),
          ["enter"]
        ))
      }, null, 544), [
        [di, o(i)]
      ]),
      u("div", vm, [
        v(o(ue), {
          size: "small",
          disabled: o(l),
          onClick: o(O)
        }, {
          default: te(() => [
            v(o(I), {
              icon: o(l) ? "tabler:loader-2" : "tabler:device-floppy",
              class: ne(["km-i", o(l) && "spin"]),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            x(" " + c(o(l) ? "Saving…" : o(h) ? "Replace token" : "Save token"), 1)
          ]),
          _: 1
        }, 8, ["disabled", "onClick"]),
        o(h) ? (a(), le(o(ue), {
          key: 0,
          size: "small",
          severity: "secondary",
          outlined: "",
          onClick: o($)
        }, {
          default: te(() => [
            v(o(I), {
              icon: "tabler:trash",
              class: "km-i",
              "aria-hidden": "true"
            }),
            w[4] || (w[4] = x(" Clear ", -1))
          ]),
          _: 1
        }, 8, ["onClick"])) : m("", !0)
      ])
    ]));
  }
}), ym = { class: "km" }, km = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, wm = {
  key: 2,
  class: "km-denied"
}, Sm = { class: "km-denied-box" }, Cm = {
  key: 3,
  class: "km-scroll"
}, Im = {
  key: 1,
  class: "km-list"
}, _m = { class: "km-controls km-sec-bar-toolbar" }, $m = { class: "km-actions" }, xm = { class: "km-actions-note" }, Om = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Lm = { key: 0 }, zm = {
  key: 1,
  class: "km-msg km-msg-err"
}, Am = {
  key: 2,
  class: "km-msg km-msg-warn"
}, Em = {
  key: 3,
  class: "km-msg km-msg-err"
}, Mm = {
  key: 4,
  class: "km-loading km-center"
}, Tm = { key: 0 }, Pm = { class: "hub-section-head" }, Rm = { class: "mod-grid" }, Dm = { class: "mod-list" }, Vm = { key: 1 }, Bm = { class: "hub-section-head" }, Fm = { class: "hub-section-title" }, Hm = { class: "hub-section-sub" }, Um = { class: "mod-grid" }, jm = { class: "mod-list" }, Nm = {
  key: 2,
  class: "km-libraries"
}, Km = ["aria-expanded"], qm = { class: "km-sub" }, Wm = { class: "km-sub kx-cut" }, Gm = {
  key: 0,
  class: "mod-grid"
}, Zm = { class: "mod-list" }, Ym = {
  key: 0,
  class: "km-installed"
}, Xm = ["aria-expanded"], Jm = { class: "km-sub kx-cut" }, Qm = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-warn"
}, eb = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, tb = {
  key: 1,
  class: "inst-toolbar"
}, nb = {
  key: 2,
  class: "inst-grid"
}, ob = { class: "inst-list" }, ib = ["onClick"], sb = { class: "inst-icon" }, ab = { class: "inst-main" }, lb = { class: "inst-head" }, rb = { class: "inst-name kx-cut" }, ub = {
  key: 0,
  class: "hub-tag kx-tag-sm badge-app"
}, db = {
  key: 1,
  class: "hub-tag kx-tag-sm badge-private",
  title: "Private Hub module"
}, cb = ["title"], pb = { class: "inst-id kx-cut" }, fb = {
  key: 0,
  class: "inst-update-msg kx-clamp-2"
}, mb = { class: "hub-tag kx-tag-sm inst-ver" }, bb = { class: "inst-migs" }, hb = { class: "inst-actions" }, vb = ["disabled", "aria-label", "onClick"], gb = ["disabled", "aria-label", "onClick"], yb = ["title", "aria-label"], kb = ["aria-label", "onClick"], wb = ["title", "aria-label"], Sb = { class: "km-modal-body" }, Cb = { class: "km-uninstall-target" }, Ib = { class: "km-mono" }, _b = { class: "km-dim" }, $b = {
  key: 0,
  class: "km-msg km-msg-err"
}, xb = {
  key: 0,
  class: "km-code"
}, Ob = {
  key: 1,
  class: "km-mt"
}, Lb = {
  key: 1,
  class: "km-msg km-msg-info"
}, zb = {
  key: 2,
  class: "km-running"
}, Ab = {
  key: 3,
  class: "km-uninstall-preview"
}, Eb = {
  key: 0,
  class: "km-msg"
}, Mb = {
  key: 1,
  class: "km-preview-block"
}, Tb = { class: "km-mono" }, Pb = { class: "km-dim" }, Rb = {
  key: 2,
  class: "km-preview-block"
}, Db = { class: "km-mono" }, Vb = { class: "km-dim" }, Bb = {
  key: 3,
  class: "km-preview-block"
}, Fb = { class: "km-mono" }, Hb = { class: "km-dim" }, Ub = {
  key: 4,
  class: "km-ledger"
}, jb = { class: "km-ledger-step" }, Nb = { class: "km-grow" }, Kb = { class: "km-chip" }, qb = {
  key: 0,
  class: "km-ledger-msg"
}, Wb = {
  key: 5,
  class: "km-running"
}, Gb = { class: "km-grow km-running-label" }, Zb = { class: "km-dim" }, Yb = 168, Xb = /* @__PURE__ */ Ge({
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
      hubTokenExpired: k,
      hubTokenActionLabel: S,
      showTokenPanel: O,
      selected: $,
      openDetail: g,
      installed: w,
      installedFilter: C,
      installedKindFilter: N,
      installedTotal: q,
      updateScanLoading: A,
      updateAllRunning: P,
      updateAllError: z,
      availableUpdates: d,
      installedLoading: B,
      installedError: p,
      installedOpen: y,
      catalog: oe,
      catalogLoading: T,
      catalogError: re,
      catalogInstalledTotal: W,
      visibleCatalogInstalled: K,
      browseFilter: U,
      sortBy: ae,
      availableItems: E,
      libraryItems: V,
      librariesOpen: G,
      featured: J,
      sortedItems: ie,
      visibleInstalled: Q,
      catalogItemFor: he,
      installedAccent: ye,
      installedIcon: Pe,
      installedIsRoot: tt,
      installedIsPrivate: Lt,
      installedRole: vt,
      installedUsedBy: ze,
      installedCanUpdate: zt,
      installedUpdateDisabledReason: gt,
      installedCanUninstall: nt,
      installedUninstallDisabledReason: yt,
      installedMigrationSummary: kt,
      updateInfoForDep: je,
      updateStatusLabel: At,
      updateStatusIcon: wt,
      updateStatusBusy: Ae,
      scanInstalledUpdates: St,
      updateInstalledDependency: pt,
      updateAllAvailable: ft,
      refreshAll: Et,
      installTarget: _,
      closeInstallDialog: M,
      onInstallChanged: F,
      openUpdateDialog: ee,
      uninstallDialogOpen: se,
      uninstallDep: pe,
      uninstallPolicy: fe,
      uninstallRunning: _e,
      uninstallPreviewLoading: Re,
      uninstallPreview: Se,
      uninstallExecution: ot,
      uninstallCode: it,
      uninstallError: De,
      uninstallRequiredBy: ke,
      uninstallBlockedReason: Ze,
      uninstallActionBlockedReason: st,
      uninstallPhase: Ce,
      uninstallElapsedSec: Ne,
      installRun: Ye,
      installsLocked: Mt,
      openUninstallDialog: jt,
      previewUninstall: Nt,
      executionStepLabel: tn,
      runUninstall: nn
    } = t, Tt = j(() => P.value || d.value.length > 0);
    function Ct(Ve) {
      const D = je(Ve);
      return !!(D && D.status !== "current");
    }
    const Pt = R(null), $e = R(null), qe = j(() => [
      { label: "Refresh", action: () => {
        Et();
      }, disabled: B.value || T.value },
      ...Tt.value ? [{ label: "Scan updates again", action: () => {
        St();
      }, disabled: A.value || P.value || B.value }] : [],
      { label: S.value, action: Xe }
    ]);
    function mt() {
      const Ve = Pt.value?.getBoundingClientRect();
      Ve && ($e.value = { x: Ve.right - Yb, y: Ve.bottom + 4 });
    }
    function Xe() {
      O.value = !0;
    }
    return (Ve, D) => (a(), r("div", ym, [
      o(f) ? (a(), r("div", {
        key: 0,
        class: ne(["km-banner", o(f).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(o(f).message), 3)) : m("", !0),
      o(i) ? (a(), r("div", km, [
        v(o(I), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        D[11] || (D[11] = x(" Loading modules… ", -1))
      ])) : o(l) ? (a(), r("div", wm, [
        u("div", Sm, [
          v(o(I), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          D[12] || (D[12] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          D[13] || (D[13] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", Cm, [
        o($) ? (a(), le(jf, {
          key: 0,
          page: o(t)
        }, null, 8, ["page"])) : (a(), r("div", Im, [
          v(lm, {
            run: o(Ye).run.value,
            "run-rows": o(Ye).rows.value
          }, null, 8, ["run", "run-rows"]),
          u("section", null, [
            u("div", _m, [
              v(Ko, {
                modelValue: o(U),
                "onUpdate:modelValue": D[0] || (D[0] = (L) => $t(U) ? U.value = L : null),
                class: "km-filter",
                placeholder: "Filter…"
              }, null, 8, ["modelValue"]),
              v(o(Mn), {
                modelValue: o(ae),
                "onUpdate:modelValue": D[1] || (D[1] = (L) => $t(ae) ? ae.value = L : null),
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
              u("div", $m, [
                u("span", xm, c(o(d).length ? `${o(d).length} update${o(d).length === 1 ? "" : "s"} available` : `${o(q)} installed`), 1),
                Tt.value ? (a(), le(o(ue), {
                  key: 0,
                  size: "small",
                  disabled: o(Mt) || o(P) || o(A),
                  onClick: o(ft)
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: o(P) ? "tabler:loader-2" : "tabler:download",
                      class: ne(["km-i", o(P) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    D[14] || (D[14] = x(" Update all ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])) : (a(), le(o(ue), {
                  key: 1,
                  size: "small",
                  disabled: o(A) || o(B) || o(q) === 0,
                  onClick: o(St)
                }, {
                  default: te(() => [
                    v(o(I), {
                      icon: o(A) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ne(["km-i", o(A) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    D[15] || (D[15] = x(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
                u("span", {
                  ref_key: "moreEl",
                  ref: Pt,
                  class: "km-more"
                }, [
                  v(o(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    "aria-label": "More module actions",
                    title: "More module actions",
                    "aria-haspopup": "menu",
                    "aria-expanded": !!$e.value,
                    onClick: mt
                  }, {
                    icon: te(({ class: L }) => [
                      v(o(I), {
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
            o(z) ? (a(), r("div", Om, [
              x(c(o(z).message) + " ", 1),
              o(z).code ? (a(), r("code", Lm, "(" + c(o(z).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            o(h) ? (a(), r("div", zm, c(o(h)), 1)) : m("", !0),
            !o(b) && o(k) ? (a(), r("div", Am, [
              D[17] || (D[17] = u("span", null, "Your Wippy Hub token is expired.", -1)),
              v(o(ue), {
                size: "small",
                severity: "secondary",
                outlined: "",
                onClick: Xe
              }, {
                default: te(() => [...D[16] || (D[16] = [
                  x("Replace token", -1)
                ])]),
                _: 1
              })
            ])) : m("", !0),
            o(re) ? (a(), r("div", Em, c(o(re)), 1)) : m("", !0),
            o(T) || o(B) ? (a(), r("div", Mm, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              D[18] || (D[18] = x(" Loading modules… ", -1))
            ])) : o(E).length > 0 || o(V).length > 0 ? (a(), r(X, { key: 5 }, [
              o(J).length ? (a(), r("div", Tm, [
                u("div", Pm, [
                  v(o(I), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  D[19] || (D[19] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  D[20] || (D[20] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Rm, [
                  u("div", Dm, [
                    (a(!0), r(X, null, de(o(J), (L) => (a(), le(oo, {
                      key: o(pn)(L),
                      class: "feat-card",
                      module: L,
                      onOpen: (Oe) => o(g)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(E).length ? (a(), r("div", Vm, [
                u("div", Bm, [
                  v(o(I), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", Fm, c(o(J).length ? "All modules" : "Available"), 1),
                  u("span", Hm, c(o(E).length) + " available", 1)
                ]),
                u("div", Um, [
                  u("div", jm, [
                    (a(!0), r(X, null, de(o(ie), (L) => (a(), le(oo, {
                      key: o(pn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: (Oe) => o(g)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])
              ])) : m("", !0),
              o(V).length ? (a(), r("div", Nm, [
                u("button", {
                  type: "button",
                  class: "km-fold-head km-libraries-head",
                  "aria-expanded": o(G),
                  onClick: D[2] || (D[2] = (L) => G.value = !o(G))
                }, [
                  v(o(I), {
                    icon: o(G) ? "tabler:chevron-down" : "tabler:chevron-right",
                    class: "km-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  D[22] || (D[22] = u("span", { class: "km-h2" }, "Libraries", -1)),
                  u("span", qm, c(o(V).length), 1),
                  me((a(), r("span", Wm, [...D[21] || (D[21] = [
                    x("Building blocks other modules use.", -1)
                  ])])), [
                    [o(Ie)]
                  ])
                ], 8, Km),
                o(G) ? (a(), r("div", Gm, [
                  u("div", Zm, [
                    (a(!0), r(X, null, de(o(V), (L) => (a(), le(oo, {
                      key: o(pn)(L),
                      class: "mod-card",
                      module: L,
                      onOpen: (Oe) => o(g)(L)
                    }, null, 8, ["module", "onOpen"]))), 128))
                  ])
                ])) : m("", !0)
              ])) : m("", !0)
            ], 64)) : !o(re) && o(oe).length === 0 ? (a(), le(En, {
              key: 6,
              class: "km-empty",
              icon: "tabler:package-off",
              title: `No modules tagged ${o(n)} are published yet`,
              hint: o(b) ? void 0 : "Private modules show once a Hub token is set.",
              cta: o(b) ? void 0 : "Set Hub token",
              onCta: Xe
            }, null, 8, ["title", "hint", "cta"])) : !o(re) && o(U) ? (a(), le(En, {
              key: 7,
              class: "km-empty",
              icon: "tabler:filter-off",
              title: "No available modules match this filter"
            })) : o(re) ? m("", !0) : (a(), le(En, {
              key: 8,
              class: "km-empty",
              icon: "tabler:circle-check",
              title: "Every available module is installed",
              hint: "Manage them under Installed below."
            }))
          ]),
          o(w).length > 0 || o(p) ? (a(), r("section", Ym, [
            u("button", {
              class: "km-fold-head km-collapse-head",
              "aria-expanded": o(y),
              onClick: D[3] || (D[3] = (L) => y.value = !o(y))
            }, [
              v(o(I), {
                icon: o(y) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              D[23] || (D[23] = u("span", { class: "km-h2" }, "Installed", -1)),
              me((a(), r("span", Jm, [
                x(c(o(Q).length), 1),
                o(Q).length !== o(q) ? (a(), r(X, { key: 0 }, [
                  x(" of " + c(o(q)), 1)
                ], 64)) : m("", !0),
                x(" module" + c(o(Q).length === 1 ? "" : "s"), 1),
                o(W) > 0 && o(W) !== o(q) ? (a(), r(X, { key: 1 }, [
                  x(", " + c(o(K)) + " of " + c(o(W)) + " from the Hub catalog", 1)
                ], 64)) : m("", !0)
              ])), [
                [o(Ie)]
              ]),
              o(d).length ? (a(), r("span", Qm, c(o(d).length) + " update" + c(o(d).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, Xm),
            o(y) ? (a(), r(X, { key: 0 }, [
              o(p) ? (a(), r("div", eb, c(o(p)), 1)) : m("", !0),
              o(w).length > 0 ? (a(), r("div", tb, [
                v(Ko, {
                  modelValue: o(C),
                  "onUpdate:modelValue": D[4] || (D[4] = (L) => $t(C) ? C.value = L : null),
                  class: "km-filter",
                  placeholder: "Search installed"
                }, null, 8, ["modelValue"]),
                v(o(Mn), {
                  modelValue: o(N),
                  "onUpdate:modelValue": D[5] || (D[5] = (L) => $t(N) ? N.value = L : null),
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
              o(Q).length > 0 ? (a(), r("div", nb, [
                u("div", ob, [
                  (a(!0), r(X, null, de(o(Q), (L) => (a(), r("button", {
                    key: L.id,
                    class: ne(["inst-row", Ct(L) && "has-update"]),
                    style: Ut({ "--accent": o(ye)(L) }),
                    onClick: (Oe) => o(g)(L)
                  }, [
                    u("span", sb, [
                      v(o(I), {
                        icon: o(Pe)(L),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", ab, [
                      u("span", lb, [
                        me((a(), r("span", rb, [
                          x(c(L.component), 1)
                        ])), [
                          [o(Ie)]
                        ]),
                        o(Kn)(o(he)(L.component)) ? (a(), r("span", ub, "app")) : m("", !0),
                        u("span", {
                          class: ne(["hub-tag kx-tag-sm", o(tt)(L) && "inst-common badge-installed"])
                        }, c(o(vt)(L)), 3),
                        o(Lt)(L) ? (a(), r("span", db, [
                          v(o(I), {
                            icon: "tabler:lock",
                            "aria-hidden": "true"
                          }),
                          D[24] || (D[24] = x("private", -1))
                        ])) : m("", !0),
                        L.source ? (a(), r("span", {
                          key: 2,
                          class: ne(["hub-tag kx-tag-sm", L.source === "hub" && "inst-common"])
                        }, c(L.source), 3)) : m("", !0),
                        Ct(L) ? (a(), r("span", {
                          key: 3,
                          class: ne(["hub-tag kx-tag-sm inst-update", o(je)(L)?.status]),
                          title: o(je)(L)?.message || ""
                        }, [
                          v(o(I), {
                            icon: o(wt)(L),
                            class: ne(o(Ae)(L) && "spin"),
                            "aria-hidden": "true"
                          }, null, 8, ["icon", "class"]),
                          x(c(o(At)(L)), 1)
                        ], 10, cb)) : m("", !0)
                      ]),
                      me((a(), r("span", pb, [
                        x(c(L.id), 1),
                        o(ze)(L) ? (a(), r(X, { key: 0 }, [
                          x(" · " + c(o(ze)(L)), 1)
                        ], 64)) : m("", !0)
                      ])), [
                        [o(Ie)]
                      ]),
                      o(je)(L)?.message ? me((a(), r("span", fb, [
                        x(c(o(je)(L)?.message), 1)
                      ])), [
                        [o(Ie)]
                      ]) : m("", !0)
                    ]),
                    u("span", mb, c(o(dt)(L)), 1),
                    u("span", bb, c(o(kt)(L)), 1),
                    u("div", hb, [
                      o(je)(L)?.status === "available" || o(Ae)(L) ? (a(), r("button", {
                        key: 0,
                        class: "km-icon-btn",
                        disabled: o(Mt) || o(Ae)(L) || o(P),
                        "aria-label": `Update ${L.component}`,
                        onClick: Ft((Oe) => o(pt)(L), ["stop"])
                      }, [
                        v(o(I), {
                          icon: o(wt)(L),
                          class: ne(["km-i", o(Ae)(L) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"])
                      ], 8, vb)) : o(zt)(L) ? (a(), r("button", {
                        key: 1,
                        class: "km-icon-btn",
                        disabled: o(Mt) || o(P),
                        "aria-label": `Open update planner for ${L.component}`,
                        onClick: Ft((Oe) => o(ee)(L), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-dot",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, gb)) : (a(), r("button", {
                        key: 2,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(gt)(L),
                        "aria-label": `Cannot update ${L.component}: ${o(gt)(L)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:refresh-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, yb)),
                      o(nt)(L) ? (a(), r("button", {
                        key: 3,
                        class: "km-icon-btn km-danger",
                        "aria-label": `Uninstall ${L.component}`,
                        onClick: Ft((Oe) => o(jt)(L), ["stop"])
                      }, [
                        v(o(I), {
                          icon: "tabler:trash",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, kb)) : (a(), r("button", {
                        key: 4,
                        class: "km-icon-btn",
                        disabled: "",
                        title: o(yt)(L),
                        "aria-label": `Cannot uninstall ${L.component}: ${o(yt)(L)}`
                      }, [
                        v(o(I), {
                          icon: "tabler:trash-off",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ], 8, wb))
                    ]),
                    v(o(I), {
                      icon: "tabler:chevron-right",
                      class: "km-i km-chev",
                      "aria-hidden": "true"
                    })
                  ], 14, ib))), 128))
                ])
              ])) : o(w).length > 0 ? (a(), le(En, {
                key: 3,
                class: "km-empty",
                icon: "tabler:filter-off",
                title: "No installed modules match this filter"
              })) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      $e.value ? (a(), le(Nl, {
        key: 4,
        x: $e.value.x,
        y: $e.value.y,
        items: qe.value,
        onClose: D[6] || (D[6] = (L) => $e.value = null)
      }, null, 8, ["x", "y", "items"])) : m("", !0),
      v(Oi, {
        open: o(O),
        "onUpdate:open": D[7] || (D[7] = (L) => $t(O) ? O.value = L : null),
        anchor: Pt.value,
        align: "right",
        width: 300
      }, {
        default: te(() => [
          v(gm, { page: o(t) }, null, 8, ["page"])
        ]),
        _: 1
      }, 8, ["open", "anchor"]),
      o(_) ? (a(), le(Kc, {
        key: 5,
        open: !0,
        mode: o(_).mode,
        component: o(_).component,
        version: o(_).version,
        "current-id": o(_).currentId,
        "catalog-item": o(_).catalogItem,
        "installed-dep": o(_).installedDep,
        onClose: o(M),
        onChanged: o(F)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      v(o(vi), {
        visible: o(se),
        "onUpdate:visible": D[10] || (D[10] = (L) => $t(se) ? se.value = L : null),
        modal: "",
        closable: !o(_e),
        "dismissable-mask": !o(_e),
        "close-on-escape": !o(_e),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: te(() => [...D[25] || (D[25] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: te(() => [
          v(o(ue), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: o(_e),
            onClick: D[9] || (D[9] = (L) => se.value = !1)
          }, {
            default: te(() => [...D[38] || (D[38] = [
              x("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          v(o(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: o(_e) || o(Re),
            onClick: o(Nt)
          }, {
            default: te(() => [
              v(o(I), {
                icon: o(Re) ? "tabler:loader-2" : "tabler:eye",
                class: ne(["km-i", o(Re) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              D[39] || (D[39] = x(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          v(o(ue), {
            size: "small",
            severity: "danger",
            disabled: !!o(st),
            title: o(st) || void 0,
            onClick: o(nn)
          }, {
            default: te(() => [
              v(o(I), {
                icon: o(_e) ? "tabler:loader-2" : "tabler:trash",
                class: ne(["km-i", o(_e) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              D[40] || (D[40] = x(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: te(() => [
          u("div", Sb, [
            u("p", Cb, [
              D[26] || (D[26] = x(" Uninstall ", -1)),
              u("code", Ib, c(o(pe)?.component), 1),
              u("span", _b, "(" + c(o(pe)?.id) + ")", 1)
            ]),
            u("div", null, [
              D[27] || (D[27] = u("label", { class: "km-label" }, "Migration policy", -1)),
              v(o(Mn), {
                modelValue: o(fe),
                "onUpdate:modelValue": D[8] || (D[8] = (L) => $t(fe) ? fe.value = L : null),
                class: "km-sort km-w-full",
                options: o(s),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              D[28] || (D[28] = u("p", { class: "km-req-desc" }, [
                x("Default "),
                u("code", { class: "km-mono" }, "block"),
                x(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                x(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            o(De) ? (a(), r("div", $b, [
              o(it) ? (a(), r("span", xb, c(o(it)), 1)) : m("", !0),
              x(c(o(De)) + " ", 1),
              o(ke).length ? (a(), r("div", Ob, "required by: " + c(o(ke).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            o(Ze) ? (a(), r("div", Lb, [
              D[29] || (D[29] = u("strong", null, "Uninstall blocked:", -1)),
              x(" " + c(o(Ze)), 1)
            ])) : m("", !0),
            o(Re) ? (a(), r("div", zb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              D[30] || (D[30] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : o(Se) ? (a(), r("div", Ab, [
              o(Se).warnings?.length ? (a(), r("div", Eb, [
                (a(!0), r(X, null, de(o(Se).warnings, (L) => (a(), r("div", { key: L }, c(L), 1))), 128))
              ])) : m("", !0),
              o(Se).removed?.length ? (a(), r("div", Mb, [
                D[32] || (D[32] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(X, null, de(o(Se).removed, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", Tb, c(L.name || L.component), 1),
                  D[31] || (D[31] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Pb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept?.length ? (a(), r("div", Rb, [
                D[34] || (D[34] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(X, null, de(o(Se).kept, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Db, c(L.name || L.component), 1),
                  D[33] || (D[33] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Vb, c(L.version), 1)
                ]))), 128))
              ])) : m("", !0),
              o(Se).kept_under_uncertainty?.length ? (a(), r("div", Bb, [
                D[36] || (D[36] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(X, null, de(o(Se).kept_under_uncertainty, (L) => (a(), r("div", {
                  key: L.name || L.component,
                  class: "km-preview-row"
                }, [
                  v(o(I), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Fb, c(L.name || L.component), 1),
                  D[35] || (D[35] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Hb, c(L.reason || L.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            o(ot).length ? (a(), r("div", Ub, [
              D[37] || (D[37] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(X, null, de(o(ot), (L, Oe) => (a(), r("div", {
                key: `${L.step}-${Oe}`,
                class: ne(["km-ledger-row", L.status === "failed" || L.status === "rollback_failed" ? "km-ledger-bad" : L.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", jb, c(Oe + 1), 1),
                u("span", Nb, c(o(tn)(L)), 1),
                u("span", Kb, c(L.status), 1),
                L.message ? (a(), r("span", qb, c(L.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            o(_e) ? (a(), r("div", Wb, [
              v(o(I), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Gb, c(o(Ce)), 1),
              u("span", Zb, c(o(Ne)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), ih = {
  rootComponent: Xb,
  plugins: [Ji]
};
export {
  ih as mountConfig
};
//# sourceMappingURL=lazy-mount-D3hv2puv.js.map
