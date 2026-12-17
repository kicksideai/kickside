import { s as Tt, B as xt, a as qo, b as Xt, c as nn, f as dt, R as bo, L as Wo, d as Te, v as Yt, e as Si, U as Ci, I as So, g as Ii, r as Go, h as _i, i as Zo, j as Yo, C as $i, k as xi, S as Xo, _ as Oi, x as Jt, m as Li, z as Jo, n as Rn, o as rn, T as un, F as zi, M as Co, p as Ai, q as Mi, Y as Ti, t as Ei, u as Pi, D as Ri, O as Di, $ as Vi, J as Bi, w as Zt, y as Fi, P as Ui } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as u, mergeProps as W, createElementVNode as r, renderSlot as de, createTextVNode as O, toDisplayString as c, resolveComponent as Me, resolveDirective as ho, withDirectives as $e, createBlock as be, resolveDynamicComponent as hn, withCtx as ee, createCommentVNode as b, normalizeClass as ie, computed as N, createVNode as m, Transition as Qo, Fragment as Z, renderList as le, normalizeProps as Hi, createSlots as ji, withModifiers as An, defineComponent as Ut, ref as F, watch as Xe, nextTick as vn, onBeforeUnmount as vo, normalizeStyle as Ft, onUnmounted as go, onMounted as Nn, unref as n, useId as Ni, vModelText as Mn, vShow as dn, vModelCheckbox as Ki, isRef as At, withKeys as qi } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Wi, m as gn, r as ct, a as Dn, b as en, c as Vn, K as Mt, d as Io, e as Ee, f as eo, p as Bn, g as Qt, i as Fn, h as _o, j as $o, k as Gi, l as Un, n as Zi, o as Yi, q as Xi, t as Ji, u as Qi, v as ei, w as tn, x as yn, y as yo, z as es, A as zn, B as me, C as ts, D as ns, E as os, F as is, G as ss, H as mn, I as kn, J as Hn, L as bn } from "./requiredSetup-C_TW_Maw.js";
import { api as Kn, loadByTagName as ti, host as ni, on as as } from "@wippy-fe/proxy";
const cn = "data-kx-cut-title";
function ls(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Yn(e, t) {
  const o = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (o && ls(e))
    e.hasAttribute(cn) || e.setAttribute(cn, e.getAttribute("title") ?? ""), e.setAttribute("title", o);
  else if (e.hasAttribute(cn)) {
    const s = e.getAttribute(cn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(cn);
  }
}
const pn = {
  mounted(e, t) {
    const o = { observer: null, text: t.value };
    e.__kxCut = o, typeof ResizeObserver < "u" && (o.observer = new ResizeObserver(() => Yn(e, o.text)), o.observer.observe(e)), Yn(e, o.text);
  },
  updated(e, t) {
    const o = e.__kxCut;
    o && (o.text = t.value), Yn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
var qn = {
  name: "SpinnerIcon",
  extends: Tt
};
function rs(e) {
  return ps(e) || cs(e) || ds(e) || us();
}
function us() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ds(e, t) {
  if (e) {
    if (typeof e == "string") return to(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? to(e, t) : void 0;
  }
}
function cs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ps(e) {
  if (Array.isArray(e)) return to(e);
}
function to(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function fs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), rs(t[0] || (t[0] = [r("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qn.render = fs;
var ms = `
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
`, bs = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Xt(o.value) && String(o.value).length === 1,
      "p-badge-dot": qo(o.value) && !s.$slots.default,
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
}, hs = xt.extend({
  name: "badge",
  style: ms,
  classes: bs
}), vs = {
  name: "BaseBadge",
  extends: nn,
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
  style: hs,
  provide: function() {
    return {
      $pcBadge: this,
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
function xo(e, t, o) {
  return (t = gs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function gs(e) {
  var t = ys(e, "string");
  return wn(t) == "symbol" ? t : t + "";
}
function ys(e, t) {
  if (wn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (wn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var oi = {
  name: "Badge",
  extends: vs,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return dt(xo(xo({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ks = ["data-p"];
function ws(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [de(e.$slots, "default", {}, function() {
    return [O(c(e.value), 1)];
  })], 16, ks);
}
oi.render = ws;
var Ss = `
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
function ut(e, t, o) {
  return (t = Cs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Cs(e) {
  var t = Is(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function Is(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var _s = {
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
}, $s = xt.extend({
  name: "button",
  style: Ss,
  classes: _s
}), xs = {
  name: "BaseButton",
  extends: nn,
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
  style: $s,
  provide: function() {
    return {
      $pcButton: this,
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
function Pe(e, t, o) {
  return (t = Os(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Os(e) {
  var t = Ls(e, "string");
  return Cn(t) == "symbol" ? t : t + "";
}
function Ls(e, t) {
  if (Cn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Cn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ue = {
  name: "Button",
  extends: xs,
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
      return W(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return qo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return dt(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return dt(Pe(Pe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return dt(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: qn,
    Badge: oi
  },
  directives: {
    ripple: bo
  }
}, zs = ["data-p"], As = ["data-p"];
function Ms(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon"), h = Me("Badge"), v = ho("ripple");
  return e.asChild ? de(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : $e((a(), be(hn(e.as), W({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [de(e.$slots, "default", {}, function() {
        return [e.loading ? de(e.$slots, "loadingicon", W({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), u("span", W({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), be(f, W({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : de(e.$slots, "icon", W({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), u("span", W({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, zs)) : b("", !0)];
        }), e.label ? (a(), u("span", W({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, As)) : b("", !0), e.badge ? (a(), be(h, {
          key: 3,
          value: e.badge,
          class: ie(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : b("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
ue.render = Ms;
var ko = {
  name: "TimesIcon",
  extends: Tt
};
function Ts(e) {
  return Ds(e) || Rs(e) || Ps(e) || Es();
}
function Es() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ps(e, t) {
  if (e) {
    if (typeof e == "string") return no(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? no(e, t) : void 0;
  }
}
function Rs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ds(e) {
  if (Array.isArray(e)) return no(e);
}
function no(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Vs(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ts(t[0] || (t[0] = [r("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ko.render = Vs;
var ii = {
  name: "WindowMaximizeIcon",
  extends: Tt
};
function Bs(e) {
  return js(e) || Hs(e) || Us(e) || Fs();
}
function Fs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Us(e, t) {
  if (e) {
    if (typeof e == "string") return oo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? oo(e, t) : void 0;
  }
}
function Hs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function js(e) {
  if (Array.isArray(e)) return oo(e);
}
function oo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ns(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Bs(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ii.render = Ns;
var si = {
  name: "WindowMinimizeIcon",
  extends: Tt
};
function Ks(e) {
  return Zs(e) || Gs(e) || Ws(e) || qs();
}
function qs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ws(e, t) {
  if (e) {
    if (typeof e == "string") return io(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? io(e, t) : void 0;
  }
}
function Gs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Zs(e) {
  if (Array.isArray(e)) return io(e);
}
function io(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ys(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ks(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
si.render = Ys;
var Xs = xt.extend({
  name: "focustrap-directive"
}), Js = Si.extend({
  style: Xs
});
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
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
      Qs(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Oo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Qs(e, t, o) {
  return (t = ea(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ea(e) {
  var t = ta(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function ta(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var na = Js.extend("focustrap", {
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
      var s = this, i = o.value || {}, l = i.onFocusIn, f = i.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(h) {
        h.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var k = function($) {
              var S = So($) ? So($, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? $ : Yt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Yt($);
              return Xt(S) ? S : $.nextSibling && k($.nextSibling);
            };
            Te(k(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(h) {
        return l && l(h);
      }, t.$_pfocustrap_focusoutlistener = function(h) {
        return f && f(h);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Lo(Lo({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, h = f === void 0 ? "" : f, v = s.autoFocus, k = v === void 0 ? !1 : v, C = Yt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      k && !C && (C = Yt(t, this.getComputedSelector(h))), Te(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Yt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Te(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Wo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Te(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, h = i.firstFocusableSelector, v = h === void 0 ? "" : h, k = i.lastFocusableSelector, C = k === void 0 ? "" : k, $ = function(j) {
        return Ci("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: j?.bind(s)
        });
      }, S = $(this.onFirstHiddenElementFocus), A = $(this.onLastHiddenElementFocus);
      S.$_pfocustrap_lasthiddenfocusableelement = A, S.$_pfocustrap_focusableselector = v, S.setAttribute("data-pc-section", "firstfocusableelement"), A.$_pfocustrap_firsthiddenfocusableelement = S, A.$_pfocustrap_focusableselector = C, A.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(S), t.append(A);
    }
  }
});
function zo() {
  _i({
    variableName: Go("scrollbar.width").name
  });
}
function Ao() {
  Ii({
    variableName: Go("scrollbar.width").name
  });
}
var oa = `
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
`, ia = {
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
}, sa = {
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
}, aa = xt.extend({
  name: "dialog",
  style: oa,
  classes: sa,
  inlineStyles: ia
}), la = {
  name: "BaseDialog",
  extends: nn,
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
  style: aa,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ai = {
  name: "Dialog",
  extends: la,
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
      this.modal && !this.isUnstyled && Li(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Te(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      }, o = this.$slots.footer && t(this.footerContainer);
      o || (o = this.$slots.header && t(this.headerContainer), o || (o = this.$slots.default && t(this.content), o || (this.maximizable ? (this.focusableMax = !0, o = this.maximizableButton) : (this.focusableClose = !0, o = this.closeButton)))), o && Te(o, {
        focusVisible: !0
      });
    },
    maximize: function(t) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? zo() : Ao());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && zo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ao();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Oi(this.styleElement, "nonce", (t = this.$primevue) === null || t === void 0 || (t = t.config) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce), document.head.appendChild(this.styleElement);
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Xo(document.body, {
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
          var s = Yo(t.container), i = $i(t.container), l = o.pageX - t.lastPageX, f = o.pageY - t.lastPageY, h = t.container.getBoundingClientRect(), v = h.left + l, k = h.top + f, C = xi(), $ = getComputedStyle(t.container), S = parseFloat($.marginLeft), A = parseFloat($.marginTop);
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
    ripple: bo,
    focustrap: na
  },
  components: {
    Button: ue,
    Portal: Zo,
    WindowMinimizeIcon: si,
    WindowMaximizeIcon: ii,
    TimesIcon: ko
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
function Mo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function To(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Mo(Object(o), !0).forEach(function(s) {
      ra(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ra(e, t, o) {
  return (t = ua(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ua(e) {
  var t = da(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function da(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ca = ["data-p"], pa = ["aria-labelledby", "aria-modal", "data-p"], fa = ["id"], ma = ["data-p"];
function ba(e, t, o, s, i, l) {
  var f = Me("Button"), h = Me("Portal"), v = ho("focustrap");
  return a(), be(h, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [i.containerVisible ? (a(), u("div", W({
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
      }, e.ptm("mask")), [m(Qo, W({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? $e((a(), u("div", W({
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
          }) : (a(), u(Z, {
            key: 1
          }, [e.showHeader ? (a(), u("div", W({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [de(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), u("span", W({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, fa)) : b("", !0)];
          }), r("div", W({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? de(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(C) {
              return l.maximize(C);
            }
          }, function() {
            return [m(f, W({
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
              icon: ee(function(k) {
                return [de(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), be(hn(l.maximizeIconComponent), W({
                    class: [k.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : b("", !0), e.closable ? de(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [m(f, W({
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
              icon: ee(function(k) {
                return [de(e.$slots, "closeicon", {}, function() {
                  return [(a(), be(hn(e.closeIcon ? "span" : "TimesIcon"), W({
                    class: [e.closeIcon, k.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : b("", !0)], 16)], 16)) : b("", !0), r("div", W({
            ref: l.contentRef,
            class: [e.cx("content"), e.contentClass],
            style: e.contentStyle,
            "data-p": l.dataP
          }, To(To({}, e.contentProps), e.ptm("content"))), [de(e.$slots, "default")], 16, ma), e.footer || e.$slots.footer ? (a(), u("div", W({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [de(e.$slots, "footer", {}, function() {
            return [O(c(e.footer), 1)];
          })], 16)) : b("", !0)], 64))], 16, pa)), [[v, {
            disabled: !e.modal
          }]]) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ca)) : b("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ai.render = ba;
var li = {
  name: "BlankIcon",
  extends: Tt
};
function ha(e) {
  return ka(e) || ya(e) || ga(e) || va();
}
function va() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ga(e, t) {
  if (e) {
    if (typeof e == "string") return so(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? so(e, t) : void 0;
  }
}
function ya(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ka(e) {
  if (Array.isArray(e)) return so(e);
}
function so(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function wa(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ha(t[0] || (t[0] = [r("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
li.render = wa;
var ri = {
  name: "CheckIcon",
  extends: Tt
};
function Sa(e) {
  return $a(e) || _a(e) || Ia(e) || Ca();
}
function Ca() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ia(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ao(e, t) : void 0;
  }
}
function _a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function $a(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function xa(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Sa(t[0] || (t[0] = [r("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = xa;
var ui = {
  name: "ChevronDownIcon",
  extends: Tt
};
function Oa(e) {
  return Ma(e) || Aa(e) || za(e) || La();
}
function La() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function za(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? lo(e, t) : void 0;
  }
}
function Aa(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ma(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ta(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Oa(t[0] || (t[0] = [r("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = Ta;
var di = {
  name: "SearchIcon",
  extends: Tt
};
function Ea(e) {
  return Va(e) || Da(e) || Ra(e) || Pa();
}
function Pa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ra(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ro(e, t) : void 0;
  }
}
function Da(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Va(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ba(e, t, o, s, i, l) {
  return a(), u("svg", W({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ea(t[0] || (t[0] = [r("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
di.render = Ba;
var Fa = `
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
`, Ua = {
  root: "p-iconfield"
}, Ha = xt.extend({
  name: "iconfield",
  style: Fa,
  classes: Ua
}), ja = {
  name: "BaseIconField",
  extends: nn,
  style: Ha,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, ci = {
  name: "IconField",
  extends: ja,
  inheritAttrs: !1
};
function Na(e, t, o, s, i, l) {
  return a(), u("div", W({
    class: e.cx("root")
  }, e.ptmi("root")), [de(e.$slots, "default")], 16);
}
ci.render = Na;
var Ka = {
  root: "p-inputicon"
}, qa = xt.extend({
  name: "inputicon",
  classes: Ka
}), Wa = {
  name: "BaseInputIcon",
  extends: nn,
  style: qa,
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
  extends: Wa,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Ga(e, t, o, s, i, l) {
  return a(), u("span", W({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [de(e.$slots, "default")], 16);
}
pi.render = Ga;
var fi = {
  name: "BaseInput",
  extends: Wi,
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
}, Za = `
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
`, Ya = {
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
}, Xa = xt.extend({
  name: "inputtext",
  style: Za,
  classes: Ya
}), Ja = {
  name: "BaseInputText",
  extends: fi,
  style: Xa,
  provide: function() {
    return {
      $pcInputText: this,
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
function Qa(e, t, o) {
  return (t = el(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function el(e) {
  var t = tl(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function tl(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var mi = {
  name: "InputText",
  extends: Ja,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return W(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return dt(Qa({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, nl = ["value", "name", "disabled", "aria-invalid", "data-p"];
function ol(e, t, o, s, i, l) {
  return a(), u("input", W({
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
  }, l.attrs), null, 16, nl);
}
mi.render = ol;
var il = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, sl = `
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
`, Eo = xt.extend({
  name: "virtualscroller",
  css: sl,
  style: il
}), al = {
  name: "BaseVirtualScroller",
  extends: nn,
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
  style: Eo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Eo.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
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
function Po(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function fn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Po(Object(o), !0).forEach(function(s) {
      bi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Po(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function bi(e, t, o) {
  return (t = ll(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ll(e) {
  var t = rl(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function rl(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var hi = {
  name: "VirtualScroller",
  extends: al,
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
      Rn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = rn(this.element), this.defaultHeight = un(this.element), this.defaultContentWidth = rn(this.content), this.defaultContentHeight = un(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
      var o = this, s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", i = this.isBoth(), l = this.isHorizontal(), f = i ? t.every(function(p) {
        return p > -1;
      }) : t > -1;
      if (f) {
        var h = this.first, v = this.element, k = v.scrollTop, C = k === void 0 ? 0 : k, $ = v.scrollLeft, S = $ === void 0 ? 0 : $, A = this.calculateNumItems(), M = A.numToleratedItems, j = this.getContentPosition(), z = this.itemSize, V = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 ? arguments[1] : void 0;
          return g <= x ? 0 : g;
        }, D = function(g, x, pe) {
          return g * x + pe;
        }, P = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, x = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: x,
            behavior: s
          });
        }, E = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, X = !1;
        i ? (E = {
          rows: V(t[0], M[0]),
          cols: V(t[1], M[1])
        }, P(D(E.cols, z[1], j.left), D(E.rows, z[0], j.top)), X = this.lastScrollPos.top !== C || this.lastScrollPos.left !== S, d = E.rows !== h.rows || E.cols !== h.cols) : (E = V(t, M), l ? P(D(E, z, j.left), C) : P(S, D(E, z, j.top)), X = this.lastScrollPos !== (l ? S : C), d = E !== h), this.isRangeChanged = d, X && (this.first = E);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), f = this.isHorizontal(), h = l ? t.every(function(z) {
          return z > -1;
        }) : t > -1;
        if (h) {
          var v = this.getRenderedRange(), k = v.first, C = v.viewport, $ = function() {
            var V = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, D = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: V,
              top: D,
              behavior: i
            });
          }, S = o === "to-start", A = o === "to-end";
          if (S) {
            if (l)
              C.first.rows - k.rows > t[0] ? $(C.first.cols * this.itemSize[1], (C.first.rows - 1) * this.itemSize[0]) : C.first.cols - k.cols > t[1] && $((C.first.cols - 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.first - k > t) {
              var M = (C.first - 1) * this.itemSize;
              f ? $(M, 0) : $(0, M);
            }
          } else if (A) {
            if (l)
              C.last.rows - k.rows <= t[0] + 1 ? $(C.first.cols * this.itemSize[1], (C.first.rows + 1) * this.itemSize[0]) : C.last.cols - k.cols <= t[1] + 1 && $((C.first.cols + 1) * this.itemSize[1], C.first.rows * this.itemSize[0]);
            else if (C.last - k <= t + 1) {
              var j = (C.first + 1) * this.itemSize;
              f ? $(j, 0) : $(0, j);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function($, S) {
        return Math.floor($ / (S || $));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, h = f.scrollTop, v = f.scrollLeft;
        if (i)
          o = {
            rows: t(h, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: o.rows + this.numItemsInViewport.rows,
            cols: o.cols + this.numItemsInViewport.cols
          };
        else {
          var k = l ? v : h;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, h = function(S, A) {
        return Math.ceil(S / (A || S));
      }, v = function(S) {
        return Math.ceil(S / 2);
      }, k = t ? {
        rows: h(f, s[0]),
        cols: h(l, s[1])
      } : h(o ? l : f, s), C = this.d_numToleratedItems || (t ? [v(k.rows), v(k.cols)] : v(k));
      return {
        numItemsInViewport: k,
        numToleratedItems: C
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, h = function(C, $, S) {
        var A = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(C + $ + (C < S ? 2 : 3) * S, A);
      }, v = o ? {
        rows: h(s.rows, l.rows, f[0]),
        cols: h(s.cols, l.cols, f[1], !0)
      } : h(s, l, f);
      this.last = v, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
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
          var l = [rn(t.element), un(t.element)], f = l[0], h = l[1];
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), h = function(k, C) {
          return t.element.style[k] = C;
        };
        o || s ? (h("height", f), h("width", l)) : h("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(v, k, C) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = fn(fn({}, t.spacerStyle), bi({}, "".concat(v), (k || []).length * C + $ + "px"));
        };
        s ? (f("height", o, this.itemSize[0], l.y), f("width", this.columns || o[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || o, this.itemSize, l.x) : f("height", o, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(C, $) {
          return C * $;
        }, h = function() {
          var C = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = fn(fn({}, o.contentStyle), {
            transform: "translate3d(".concat(C, "px, ").concat($, "px, 0)")
          });
        };
        if (s)
          h(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var v = f(l, this.itemSize);
          i ? h(v, 0) : h(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), h = function(H, te) {
        return H ? H > te ? H - te : H : 0;
      }, v = function(H, te) {
        return Math.floor(H / (te || H));
      }, k = function(H, te, q, G, ae, T) {
        return H <= ae ? ae : T ? q - G - ae : te + ae - 1;
      }, C = function(H, te, q, G, ae, T, U, Y) {
        if (H <= T) return 0;
        var ne = Math.max(0, U ? H < te ? q : H - T : H > te ? q : H - 2 * T), J = o.getLast(ne, Y);
        return ne > J ? J - ae : ne;
      }, $ = function(H, te, q, G, ae, T) {
        var U = te + G + 2 * ae;
        return H >= ae && (U += ae + 1), o.getLast(U, T);
      }, S = h(s.scrollTop, f.top), A = h(s.scrollLeft, f.left), M = i ? {
        rows: 0,
        cols: 0
      } : 0, j = this.last, z = !1, V = this.lastScrollPos;
      if (i) {
        var D = this.lastScrollPos.top <= S, P = this.lastScrollPos.left <= A;
        if (!this.appendOnly || this.appendOnly && (D || P)) {
          var E = {
            rows: v(S, this.itemSize[0]),
            cols: v(A, this.itemSize[1])
          }, d = {
            rows: k(E.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], D),
            cols: k(E.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P)
          };
          M = {
            rows: C(E.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], D),
            cols: C(E.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], P, !0)
          }, j = {
            rows: $(E.rows, M.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(E.cols, M.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, z = M.rows !== this.first.rows || j.rows !== this.last.rows || M.cols !== this.first.cols || j.cols !== this.last.cols || this.isRangeChanged, V = {
            top: S,
            left: A
          };
        }
      } else {
        var X = l ? A : S, p = this.lastScrollPos <= X;
        if (!this.appendOnly || this.appendOnly && p) {
          var g = v(X, this.itemSize), x = k(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          M = C(g, x, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), j = $(g, M, this.last, this.numItemsInViewport, this.d_numToleratedItems), z = M !== this.first || j !== this.last || this.isRangeChanged, V = X;
        }
      }
      return {
        first: M,
        last: j,
        isRangeChanged: z,
        scrollPos: V
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, l = o.isRangeChanged, f = o.scrollPos;
      if (l) {
        var h = {
          first: s,
          last: i
        };
        if (this.setContentPosition(h), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", h), this.lazy && this.isPageChanged(s)) {
          var v, k, C = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((k = this.items) === null || k === void 0 ? void 0 : k.length) || 0)
          }, $ = this.lazyLoadState.first !== C.first || this.lazyLoadState.last !== C.last;
          $ && this.$emit("lazy-load", C), this.lazyLoadState = C;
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
        if (Rn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [rn(t.element), un(t.element)], f = l[0], h = l[1], v = f !== t.defaultWidth, k = h !== t.defaultHeight, C = o ? v || k : i ? v : s ? k : !1;
          C && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = h, t.defaultContentWidth = rn(t.content), t.defaultContentHeight = un(t.content), t.init());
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
      return fn({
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
      this.content = t || this.content || Jo(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: qn
  }
}, ul = ["tabindex"];
function dl(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon");
  return e.disabled ? (a(), u(Z, {
    key: 1
  }, [de(e.$slots, "default"), de(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: l.loadedColumns
  })], 64)) : (a(), u("div", W({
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
    return [r("div", W({
      ref: l.contentRef,
      class: l.contentClass,
      style: i.contentStyle
    }, e.ptm("content")), [(a(!0), u(Z, null, le(l.loadedItems, function(h, v) {
      return de(e.$slots, "item", {
        key: v,
        item: h,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), u("div", W({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : b("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), u("div", W({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), u(Z, {
    key: 0
  }, le(i.loaderArr, function(h, v) {
    return de(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : b("", !0), de(e.$slots, "loadingicon", {}, function() {
    return [m(f, W({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : b("", !0)], 16, ul));
}
hi.render = dl;
var cl = `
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
`, pl = {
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
    var o = t.instance, s = t.props, i = t.state, l = t.option, f = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": o.isSelected(l) && s.highlightOnSelect,
      "p-focus": i.focusedOptionIndex === f,
      "p-disabled": o.isOptionDisabled(l)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, fl = xt.extend({
  name: "select",
  style: cl,
  classes: pl
}), ml = {
  name: "BaseSelect",
  extends: fi,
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
  style: fl,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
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
function bl(e) {
  return yl(e) || gl(e) || vl(e) || hl();
}
function hl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vl(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? uo(e, t) : void 0;
  }
}
function gl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function yl(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ro(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Do(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ro(Object(o), !0).forEach(function(s) {
      Bt(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ro(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Bt(e, t, o) {
  return (t = kl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function kl(e) {
  var t = wl(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function wl(e, t) {
  if (On(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Tn = {
  name: "Select",
  extends: ml,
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
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && Te(this.$refs.focusInput);
    },
    hide: function(t) {
      var o = this, s = function() {
        o.$emit("before-hide"), o.overlayVisible = !1, o.clicked = !1, o.focusedOptionIndex = -1, o.searchValue = "", o.resetFilterOnHide && (o.filterValue = null), t && Te(o.$refs.focusInput);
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
      if (Vi())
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
          !s && Bi(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            o.$refs.filterInput && Te(o.$refs.filterInput.$el);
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
      Te(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Wo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Te(o);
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
      Di.emit("overlay-click", {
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
      o || (this.overlayVisible && this.hasFocusableElements() ? (Te(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      o && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var o = this;
      Jt.set("overlay", t, this.$primevue.config.zIndex.overlay), Xo(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        o.autoFilterFocus && o.filter && Te(o.$refs.filterInput.$el), o.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var o = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        o.$refs.filterInput && Te(o.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      Jt.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Pi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Yo(this.$el) + "px", Ri(this.overlay, this.$el));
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
        t.overlayVisible && !Ti() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var o = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        o && Rn(o) && (this.labelClickListener = function() {
          Te(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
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
      return Mi(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Ai(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Co(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? Co(this.visibleOptions.slice(0, t), function(i) {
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
      return Xt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionExactMatched(f);
      }), i === -1 && (i = this.visibleOptions.findIndex(function(f) {
        return s.isOptionStartsWith(f);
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
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = Jo(t.list, 'li[id="'.concat(s, '"]'));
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
        var s = zi.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var h = t.getOptionGroupChildren(f), v = h.filter(function(k) {
              return s.includes(k);
            });
            v.length > 0 && l.push(Do(Do({}, f), {}, Bt({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", bl(v))));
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
    ripple: bo
  },
  components: {
    InputText: mi,
    VirtualScroller: hi,
    Portal: Zo,
    InputIcon: pi,
    IconField: ci,
    TimesIcon: ko,
    ChevronDownIcon: ui,
    SpinnerIcon: qn,
    SearchIcon: di,
    CheckIcon: ri,
    BlankIcon: li
  }
}, Sl = ["id", "data-p"], Cl = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Il = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], _l = ["data-p"], $l = ["id"], xl = ["id"], Ol = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function Ll(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon"), h = Me("InputText"), v = Me("SearchIcon"), k = Me("InputIcon"), C = Me("IconField"), $ = Me("CheckIcon"), S = Me("BlankIcon"), A = Me("VirtualScroller"), M = Me("Portal"), j = ho("ripple");
  return a(), u("div", W({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return l.onContainerClick && l.onContainerClick.apply(l, arguments);
    }),
    "data-p": l.containerDataP
  }, e.ptmi("root")), [e.editable ? (a(), u("input", W({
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
  }, e.ptm("label")), null, 16, Cl)) : (a(), u("span", W({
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
    var z;
    return [O(c(l.label === "p-emptylabel" ? " " : (z = l.label) !== null && z !== void 0 ? z : "empty"), 1)];
  })], 16, Il)), l.isClearIconVisible ? de(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), be(hn(e.clearIcon ? "i" : "TimesIcon"), W({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : b("", !0), r("div", W({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? de(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), u("span", W({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), be(f, W({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : de(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), be(hn(e.dropdownIcon ? "span" : "ChevronDownIcon"), W({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), m(M, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [m(Qo, W({
        name: "p-anchored-overlay",
        onEnter: l.onOverlayEnter,
        onAfterEnter: l.onOverlayAfterEnter,
        onLeave: l.onOverlayLeave,
        onAfterLeave: l.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: ee(function() {
          return [i.overlayVisible ? (a(), u("div", W({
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
          }, e.ptm("overlay")), [r("span", W({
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
          }), e.filter ? (a(), u("div", W({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [m(C, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [m(h, {
                ref: "filterInput",
                type: "text",
                value: i.filterValue,
                onVnodeMounted: l.onFilterUpdated,
                onVnodeUpdated: l.onFilterUpdated,
                class: ie(e.cx("pcFilter")),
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), m(k, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [de(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), u("span", W({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), be(v, Hi(W({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), r("span", W({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), c(l.filterResultMessageText), 17)], 16)) : b("", !0), r("div", W({
            class: e.cx("listContainer"),
            style: {
              "max-height": l.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [m(A, W({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), ji({
            content: ee(function(z) {
              var V = z.styleClass, D = z.contentRef, P = z.items, E = z.getItemOptions, d = z.contentStyle, X = z.itemSize;
              return [r("ul", W({
                ref: function(g) {
                  return l.listRef(g, D);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), V],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), u(Z, null, le(P, function(p, g) {
                return a(), u(Z, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(g, E))
                }, [l.isOptionGroup(p) ? (a(), u("li", W({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(g, E),
                  style: {
                    height: X ? X + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [de(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(g, E)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, xl)) : $e((a(), u("li", W({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(g, E),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(g, E)
                  }),
                  style: {
                    height: X ? X + "px" : void 0
                  },
                  role: "option",
                  "aria-label": l.getOptionLabel(p),
                  "aria-selected": l.isSelected(p),
                  "aria-disabled": l.isOptionDisabled(p),
                  "aria-setsize": l.ariaSetSize,
                  "aria-posinset": l.getAriaPosInset(l.getOptionIndex(g, E)),
                  onMousedown: function(pe) {
                    return l.onOptionSelect(pe, p);
                  },
                  onMousemove: function(pe) {
                    return l.onOptionMouseMove(pe, l.getOptionIndex(g, E));
                  },
                  onClick: t[8] || (t[8] = An(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(g, E),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, E, g, "option")), [e.checkmark ? (a(), u(Z, {
                  key: 0
                }, [l.isSelected(p) ? (a(), be($, W({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), be(S, W({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : b("", !0), de(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(g, E)
                }, function() {
                  return [r("span", W({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Ol)), [[j]])], 64);
              }), 128)), i.filterValue && (!P || P && P.length === 0) ? (a(), u("li", W({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "emptyfilter", {}, function() {
                return [O(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), u("li", W({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [de(e.$slots, "empty", {}, function() {
                return [O(c(l.emptyMessageText), 1)];
              })], 16)) : b("", !0)], 16, $l)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(z) {
              var V = z.options;
              return [de(e.$slots, "loader", {
                options: V
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), de(e.$slots, "footer", {
            value: e.d_value,
            options: l.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (a(), u("span", W({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.emptyMessageText), 17)) : b("", !0), r("span", W({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), c(l.selectedMessageText), 17), r("span", W({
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
          }), null, 16)], 16, _l)) : b("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, Sl);
}
Tn.render = Ll;
const zl = 2e3;
function Vo(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), h = e.align === "right" ? e.anchor.right - f : e.anchor.left, v = Math.max(t, Math.min(h, s - t - f)), k = Math.max(0, i - e.anchor.bottom - o - t), C = Math.max(0, e.anchor.top - o - t), $ = k < e.requestedMaxHeight && C > k ? "above" : "below", S = $ === "above" ? C : k, A = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), S)), M = Math.min(Math.max(0, e.panelHeight ?? A), A), j = $ === "above" ? e.anchor.top - o - M : e.anchor.bottom + o, z = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - z.left),
    width: Math.round(f),
    maxHeight: A,
    side: $,
    top: Math.round(j - z.top)
  };
}
const vi = /* @__PURE__ */ Ut({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: zl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = F(null), l = F({ position: "fixed", visibility: "hidden" });
    function f() {
      const j = o.anchor, z = i.value;
      if (!j || !z) return;
      const V = j.getBoundingClientRect(), D = o.width === "anchor" ? Math.max(o.minWidth, V.width) : Math.max(o.minWidth, o.width), P = {
        anchor: V,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: D,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, E = Vo(P);
      Object.assign(z.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${E.width}px`,
        maxHeight: `${E.maxHeight}px`,
        visibility: "hidden"
      });
      const d = z.getBoundingClientRect(), X = Vo({
        ...P,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${X.left}px`,
        top: `${X.top}px`,
        width: `${X.width}px`,
        maxHeight: `${X.maxHeight}px`,
        "--anchored-panel-available-height": `${X.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      l.value = p;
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
    function $() {
      h?.disconnect(), h = null, v = !1;
    }
    Xe(() => o.open, async (j) => {
      $(), j && (l.value = { position: "fixed", visibility: "hidden" }, await vn(), f(), C());
    }, { immediate: !0 });
    function S(j) {
      if (!o.open) return;
      const z = j.composedPath();
      i.value && z.includes(i.value) || o.anchor && z.includes(o.anchor) || s("update:open", !1);
    }
    function A(j) {
      !o.open || j.key !== "Escape" || (j.preventDefault(), j.stopImmediatePropagation(), s("update:open", !1));
    }
    function M() {
      o.open && f();
    }
    return document.addEventListener("click", S), document.addEventListener("keydown", A, !0), window.addEventListener("resize", M), window.addEventListener("scroll", M, !0), vo(() => {
      $(), document.removeEventListener("click", S), document.removeEventListener("keydown", A, !0), window.removeEventListener("resize", M), window.removeEventListener("scroll", M, !0);
    }), (j, z) => e.open ? (a(), u("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ft(l.value)
    }, [
      de(j.$slots, "default")
    ], 4)) : b("", !0);
  }
});
function Al(e) {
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
function jn(e, t) {
  const o = Al(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, h = 6e4, v = 60 * h, k = 24 * v, C = 30 * k, $ = 365 * k, S = s - o;
  if (f && S < 0) {
    const j = -S;
    return j < h ? "in <1m" : j < v ? `in ${Math.floor(j / h)}m` : j < k ? `in ${Math.floor(j / v)}h` : `in ${Math.floor(j / k)}d`;
  }
  const A = Math.max(0, S);
  if (A < h) return "just now";
  const M = i ? " ago" : "";
  return A < v ? `${Math.floor(A / h)}m${M}` : A < k ? `${Math.floor(A / v)}h${M}` : l === "year" ? A < C ? `${Math.floor(A / k)}d${M}` : A < $ ? `${Math.floor(A / C)}mo${M}` : `${Math.floor(A / $)}y${M}` : `${Math.floor(A / k)}d${M}`;
}
const co = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Ml(e) {
  const t = e.meta?.type || "";
  return t && co[t] ? t : e.kind;
}
function Tl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function El(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Pl(e, t) {
  return String(e.meta?.icon || t);
}
function pt(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function po() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Rl(e) {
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
      const l = o.used_by || [], f = o.used_by_count || l.length || 0;
      if (o.is_root !== !0 && o.transitive === !0 && f === 0) continue;
      const h = s.split("/");
      t.set(s, {
        id: s,
        namespace: h.length > 1 ? h[0] : "",
        name: h[h.length - 1] || s,
        component: s,
        version: o.version || "",
        is_root: o.is_root ?? !o.transitive,
        used_by: l,
        used_by_count: f,
        source: o.source || "local"
      });
    }
  }
  return Array.from(t.values()).filter((o) => o.installed !== !1);
}
function Bo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Dl({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: h }) {
  const v = F(null), k = F(null), C = F(""), $ = F([]), S = F(!1), A = F("readme"), M = F([]), j = N(() => $.value.filter((q) => q.kind === "env.variable")), z = N(() => $.value.filter((q) => q.kind === "ns.requirement")), V = N(() => {
    const q = {};
    for (const G of $.value) {
      if (G.kind === "env.variable" || G.kind === "ns.requirement") continue;
      const ae = Ml(G);
      (q[ae] ||= []).push(G);
    }
    return Object.entries(q).map(([G, ae]) => ({
      key: G,
      label: co[G]?.label || G,
      icon: co[G]?.icon || "tabler:point",
      items: ae
    })).sort((G, ae) => ae.items.length - G.items.length);
  }), D = N(() => M.value.find((q) => q.version === v.value?.version) || M.value[0]), P = N(() => v.value ? s(v.value.component) : void 0), E = N(() => !!(P.value && i(P.value))), d = N(() => P.value && !i(P.value) ? l(P.value) : ""), X = N(() => !!(P.value && f(P.value))), p = N(() => gn(k.value) || !!(P.value && h(P.value)));
  async function g(q) {
    try {
      const G = t.value.find((U) => U.component === q);
      return G?.entries ? G.entries : ((await e.listDependencies({ component: q, includeMigrations: !1 })).dependencies || []).find((U) => U.component === q)?.entries || [];
    } catch (G) {
      return pt("modules:entries", G), [];
    }
  }
  async function x(q, G) {
    if (G && G.full_name) return G;
    const ae = o.value.find((T) => Vn(T, q));
    if (ae) return ae;
    try {
      const T = q.split("/").pop() || q, Y = ((await e.browseModules({ query: T, pageSize: 50 })).items || []).find((ne) => Vn(ne, q));
      if (Y) return Y;
    } catch {
    }
    return { full_name: q, component: q, latest_version: "", type: "library" };
  }
  async function pe(q) {
    const G = "component" in q && typeof q.component == "string" && !("full_name" in q) ? q.component : Dn(q), ae = s(G), T = "full_name" in q ? q : void 0;
    v.value = {
      component: G,
      label: T ? en(T) : G,
      description: T?.description || "",
      version: ae ? ct(ae) : String(T?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, k.value = T || null, C.value = "", $.value = [], M.value = [], A.value = "readme", S.value = !0;
    try {
      const [U, Y, ne, J] = await Promise.all([
        x(G, T),
        e.getReadme(G).then((se) => se.content || "").catch(() => ""),
        ae ? g(G) : Promise.resolve([]),
        e.listVersions(G).then((se) => se.items || []).catch(() => [])
      ]);
      k.value = U, C.value = Y, $.value = ne, M.value = J, v.value && (v.value = {
        ...v.value,
        label: en(U),
        description: U.description || v.value.description,
        version: ae ? ct(ae) : String(U.latest_version || v.value.version)
      }), Y || (A.value = "overview");
    } finally {
      S.value = !1;
    }
  }
  function H() {
    v.value = null;
  }
  async function te() {
    if (!v.value) return;
    const q = v.value.component, G = s(q);
    v.value = {
      ...v.value,
      installed: !!G,
      installedId: G?.id,
      version: G ? ct(G) : v.value.version
    }, $.value = G ? await g(q) : [];
  }
  return {
    selected: v,
    selectedModule: k,
    detailReadme: C,
    detailEntries: $,
    detailLoading: S,
    detailTab: A,
    detailVersions: M,
    envVars: j,
    requirements: z,
    detailGroups: V,
    versionMeta: D,
    selectedInstalledDep: P,
    selectedCanUpdate: E,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: X,
    selectedIsPrivate: p,
    loadEntriesFor: g,
    findModule: x,
    openDetail: pe,
    closeDetail: H,
    refreshSelectedDetail: te
  };
}
const Vl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Bl(e, t) {
  const o = F(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  Xe(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), go(l);
  const f = N(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), h = N(() => Math.floor(o.value / 1e3));
  return { phase: f, elapsedSec: h };
}
function Fl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: h, showToast: v, notifyModulesChanged: k }) {
  const C = F(!1), $ = F(null), S = F("block"), A = F(!1), M = F(!1), j = F(null), z = F([]), V = F(null), D = F(null), P = F([]), { phase: E, elapsedSec: d } = Bl(A, Vl), X = N(() => {
    const te = o.value;
    return !t.value?.installed || !te || s(te) ? "" : i(te);
  }), p = N(() => $.value ? A.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : V.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : D.value && !j.value ? D.value : j.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = N(() => $.value ? A.value ? "Uninstall is running." : M.value ? "Waiting for uninstall preview to finish." : P.value.length > 0 ? `Still required by: ${P.value.join(", ")}. Uninstall those root modules first.` : V.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function x(te) {
    l(te) && ($.value = te, S.value = "block", V.value = null, D.value = null, P.value = [], j.value = null, z.value = [], C.value = !0, pe());
  }
  async function pe() {
    const te = $.value;
    if (te) {
      M.value = !0, V.value = null, D.value = null, P.value = [], j.value = null, z.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: S.value });
        j.value = q.preview || q.payload?.preview || null, j.value || (D.value = "Uninstall preview returned no preview data.");
      } catch (q) {
        if (pt("modules:uninstall-preview", q), q instanceof Mt && (V.value = q.code, P.value = Io(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        D.value = Ee(q, "uninstall preview failed");
      } finally {
        M.value = !1;
      }
    }
  }
  async function H() {
    const te = $.value;
    if (!(!te || g.value)) {
      A.value = !0, V.value = null, D.value = null, z.value = [];
      try {
        const q = await e.uninstall({ id: te.id, component: te.component, migration_policy: S.value });
        z.value = eo(q), v("ok", `Module uninstalled: ${te.id}`), k(), await f(), await h();
      } catch (q) {
        if (pt("modules:uninstall", q), q instanceof Mt && (V.value = q.code, P.value = Io(q.details), z.value = eo(q.details), q.code === "NOT_FOUND")) {
          C.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await h();
          return;
        }
        D.value = Ee(q, "uninstall failed");
      } finally {
        A.value = !1;
      }
    }
  }
  return Xe(S, () => {
    C.value && $.value && !A.value && pe();
  }), {
    uninstallDialogOpen: C,
    uninstallDep: $,
    uninstallPolicy: S,
    uninstallRunning: A,
    uninstallPreviewLoading: M,
    uninstallPreview: j,
    uninstallExecution: z,
    uninstallCode: V,
    uninstallError: D,
    uninstallRequiredBy: P,
    uninstallPhase: E,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: X,
    uninstallBlockedReason: p,
    uninstallActionBlockedReason: g,
    openUninstallDialog: x,
    previewUninstall: pe,
    runUninstall: H
  };
}
const fo = "kickside/kickside", st = "keeper/keeper", wo = "0.5.116", Ul = `>=${wo}`, gi = { includeEntries: !1, includeMigrations: !1 };
function yi(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function En(e) {
  const t = yi(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function ki(e) {
  return e.modules?.find((t) => t.name === st && t.installed !== !1);
}
async function mo(e) {
  const t = await e.listDependencies(gi), o = ki(t);
  if (En(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === st && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${wo} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function Fo(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Hl(e, t) {
  const o = Bn(e), s = Bn(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const f = s.filter((h) => h.name === l.name || !l.name.includes(":") && h.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || Fo(f[0].value) !== Fo(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const wi = `Update Keeper to ${wo} or newer first, then retry the KickSide update.`;
async function jl(e, t, o) {
  const s = t.root, i = En(o) ? `>=${yi(o)}` : Ul, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: st, version: i, parameters: Bn(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], h = f && Qt(f);
  if (h) throw new Error(`Keeper: ${h}`);
  const v = l.install_payload?.dependencies, k = v?.[0], C = f?.graph?.find((S) => S.module === st)?.version, $ = new Map(t.state.modules?.map((S) => [S.name, S.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || k?.component !== st || k.id !== s.id || k.version !== i || !Hl(s.parameters, k.parameters) || !En(C) || f?.graph?.some((S) => S.module !== st && $.get(S.module) !== S.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${wi}`);
  await Fn(e, l);
  for (let S = 0; S < 12; S++) {
    try {
      const A = await e.listDependencies(gi), M = ki(A), j = await e.securityProjectionStatus();
      if (M?.version && En(M.version) && j.current) return M.version;
    } catch {
    }
    S < 11 && await new Promise((A) => setTimeout(A, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Nl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: h, refreshSelectedDetail: v }) {
  const k = F({}), C = F(!1), $ = F(!1), S = F(null);
  let A = !1;
  const M = N(() => t.value.filter((T) => {
    const U = E(T);
    return s(T) && i(T) && U && ["available", "failed", "blocked", "skipped"].includes(U.status) && D(U.latestVersion, ct(T));
  }));
  function j(T) {
    return (String(T || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function z(T, U) {
    const Y = j(T), ne = j(U), J = Math.max(Y.length, ne.length);
    for (let se = 0; se < J; se++) {
      const he = Y[se] || 0, ve = ne[se] || 0;
      if (he !== ve) return he > ve ? 1 : -1;
    }
    return String(T || "").localeCompare(String(U || ""));
  }
  function V(T = []) {
    const U = T.find((Y) => Y.is_latest) || T[0];
    return String(U?.version || "");
  }
  function D(T, U) {
    return !!(T && U && T !== U && z(T, U) > 0);
  }
  function P(T) {
    const U = String(T || "").trim().replace(/^[>=<~^]+v?/, "");
    return U ? `>=${U}` : ">=v0.0.0";
  }
  function E(T) {
    return T?.component && k.value[T.component] || null;
  }
  function d(T, U) {
    const Y = k.value[T];
    k.value = {
      ...k.value,
      [T]: {
        component: T,
        currentVersion: U.currentVersion ?? Y?.currentVersion ?? "",
        latestVersion: U.latestVersion ?? Y?.latestVersion ?? "",
        status: U.status ?? Y?.status ?? "current",
        message: U.message
      }
    };
  }
  function X(T) {
    const U = E(T);
    return U ? U.status === "available" ? `${U.currentVersion || "?"} → ${U.latestVersion || "?"}` : U.status === "queued" ? "queued" : U.status === "skipped" ? "skipped" : U.status === "planning" ? "planning" : U.status === "updating" ? "updating" : U.status === "updated" ? "updated" : U.status === "blocked" ? "blocked" : U.status === "failed" ? "failed" : "" : "";
  }
  function p(T) {
    const U = E(T)?.status;
    return U === "planning" || U === "updating" ? "tabler:loader-2" : U === "updated" ? "tabler:check" : U === "queued" ? "tabler:clock" : U === "skipped" ? "tabler:player-skip-forward" : U === "blocked" ? "tabler:lock" : U === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(T) {
    const U = E(T)?.status;
    return U === "planning" || U === "updating";
  }
  async function x() {
    if (!e || C.value) return;
    C.value = !0, o.value = null;
    const T = {};
    let U = 0, Y = 0;
    try {
      for (const ne of t.value) {
        if (!s(ne) || !i(ne)) continue;
        const J = ct(ne);
        try {
          const se = await e.listVersions(ne.component), he = V(se.items), ve = D(he, J) ? "available" : "current";
          ve === "available" && U++, T[ne.component] = { component: ne.component, currentVersion: J, latestVersion: he, status: ve }, k.value = { ...T };
        } catch (se) {
          Y++, T[ne.component] = {
            component: ne.component,
            currentVersion: J,
            latestVersion: "",
            status: "failed",
            message: Ee(se, "version scan failed")
          }, k.value = { ...T };
        }
      }
      l("ok", `Found ${U} update${U === 1 ? "" : "s"}${Y ? `, ${Y} failed` : ""}`);
    } finally {
      C.value = !1;
    }
  }
  async function pe(T, U) {
    const Y = T.component;
    d(Y, { status: "planning", message: void 0 });
    try {
      const ne = await e.planInstall({ id: T.dependencyId, component: Y, version: U, migration_policy: "up" }), J = Qt(ne);
      return J ? (d(Y, { status: "blocked", message: J }), null) : ne;
    } catch (ne) {
      const J = Ee(ne, "update plan failed");
      return d(Y, { status: "failed", message: J }), null;
    }
  }
  async function H(T) {
    const U = k.value[st]?.latestVersion;
    d(st, { currentVersion: T.active, status: "planning" });
    try {
      const Y = await jl(e, T, U);
      d(st, { status: "updated", currentVersion: Y, latestVersion: Y });
    } catch (Y) {
      throw d(st, { status: "failed", message: Ee(Y, "Keeper update failed") }), Y;
    }
  }
  async function te(T) {
    if (!e || !T.component || $.value || A) return !1;
    A = !0;
    let U = !1;
    try {
      let Y = E(T);
      if (!Y) {
        const he = ct(T), ve = await e.listVersions(T.component), Re = V(ve.items);
        Y = {
          component: T.component,
          currentVersion: he,
          latestVersion: Re,
          status: D(Re, he) ? "available" : "current"
        }, d(T.component, Y);
      }
      if (!Y.latestVersion || !D(Y.latestVersion, ct(T))) return !0;
      const ne = P(Y.latestVersion), J = T.component === fo ? await mo(e) : null;
      let se = await pe(T, ne);
      if (!se) return !1;
      if (J && (await H(J), U = !0, se = await pe(T, ne), !se)) {
        const he = E(T)?.message || "KickSide update paused";
        return d(T.component, { message: `Keeper was updated. ${he}` }), !1;
      }
      return d(T.component, { status: "updating" }), await Fn(e, se), d(T.component, {
        status: "updated",
        currentVersion: Y.latestVersion,
        latestVersion: Y.latestVersion
      }), U || f(), !0;
    } catch (Y) {
      const ne = Ee(Y, "update failed");
      return d(T.component, { status: "failed", message: U ? `Keeper was updated. ${ne}` : ne }), !1;
    } finally {
      try {
        U && (f(), await q());
      } finally {
        A = !1;
      }
    }
  }
  async function q() {
    try {
      await h(), await v();
    } catch (T) {
      l("error", `Module status could not be refreshed: ${Ee(T, "refresh failed")}`);
    }
  }
  async function G(T, U) {
    for (const J of T) d(J.component, { status: "planning" });
    const Y = await e.planBatchInstall({
      dependencies: T.map((J) => ({
        id: J.dependencyId,
        component: J.component,
        version: P(E(J).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ne = /* @__PURE__ */ new Map();
    for (const J of Y.plans) {
      const se = Qt(J);
      se && ne.set(J.dependency?.component || "Unknown module", se);
    }
    if (!Y.applicable || ne.size) {
      for (const se of T) d(se.component, {
        status: ne.has(se.component) ? "blocked" : "skipped",
        message: ne.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const J = ne.size ? [...ne].map(([se, he]) => `${se}: ${he}`).join(". ") : U ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return S.value = {
        message: U ? `Keeper was updated. ${J}` : J,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", S.value.message), null;
    }
    if (!Y.install_payload?.dependencies?.length)
      throw new Mt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Y;
  }
  async function ae() {
    if ($.value || A || M.value.length === 0) return;
    $.value = !0, S.value = null;
    let T = [...M.value], U = !1, Y = !1, ne = "plan";
    try {
      const J = T.some((ve) => ve.component === fo) ? await mo(e) : null;
      let se = await G(T, !1);
      if (!se || J && (ne = "install", await H(J), U = !0, T = T.filter((ve) => ve.component !== st), ne = "plan", se = await G(T, !0), !se))
        return;
      const he = T.length + (U ? 1 : 0);
      for (const ve of T) d(ve.component, { status: "updating" });
      ne = "install", await Fn(e, se), Y = !0;
      for (const ve of T) d(ve.component, { status: "updated" });
      l("ok", `Updated ${he} module${he === 1 ? "" : "s"}`);
    } catch (J) {
      const se = Ee(J, "update failed"), he = U ? `Keeper was updated. ${se}` : se;
      for (const ve of T) d(ve.component, { status: "failed", message: he });
      S.value = {
        message: `Could not ${ne} updates. ${he}`,
        code: J instanceof Mt ? J.code : void 0
      }, l("error", he);
    } finally {
      try {
        (U || Y) && f(), await q();
      } finally {
        $.value = !1;
      }
    }
  }
  return {
    updateScan: k,
    updateScanLoading: C,
    updateAllRunning: $,
    updateAllError: S,
    availableUpdates: M,
    updateInfoForDep: E,
    updateStatusLabel: X,
    updateStatusIcon: p,
    updateStatusBusy: g,
    scanInstalledUpdates: x,
    updateInstalledDependency: te,
    updateAllAvailable: ae
  };
}
function Kl({ hub: e, loadCatalog: t }) {
  const o = F(!1), s = F(!1), i = F(!1), l = F(!1), f = F(null), h = F(""), v = F(!1), k = F(!1), C = F(null), $ = N(() => f.value?.orgs || []), S = N(() => f.value?.username || f.value?.user_id || ""), A = N(() => !!f.value?.authenticated), M = N(() => !!(f.value?.authenticated && f.value?.expired)), j = N(() => i.value ? "tabler:key" : M.value ? "tabler:alert-triangle" : "tabler:key-off"), z = N(() => i.value ? "Hub token set" : M.value ? "Hub token expired" : "Set Hub token"), V = N(() => {
    const p = f.value?.expires_at;
    if (!p) return "";
    const g = new Date(p);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function D(p) {
    f.value = p?.authenticated ? p : null;
    const g = _o(p);
    i.value = g, l.value = g;
  }
  async function P() {
    try {
      const { data: p } = await Kn.get("/api/v1/user/me");
      o.value = !!(p?.success && p?.security?.is_admin);
    } catch (p) {
      pt("modules:auth", p), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function E() {
    try {
      const p = await e.authStatus();
      D(p);
    } catch (p) {
      pt("modules:hub-auth", p);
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
      D(g), _o(g) ? (h.value = "", v.value = !1, await t()) : C.value = "That token is invalid or expired.";
    } catch (g) {
      C.value = Ee(g, "failed to save Hub token");
    } finally {
      k.value = !1;
    }
  }
  async function X() {
    C.value = null;
    try {
      await e.logout();
    } catch (p) {
      C.value = Ee(p, "failed to clear Hub token");
      return;
    }
    D(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: h,
    showTokenPanel: v,
    hubConnecting: k,
    hubError: C,
    hubOrgs: $,
    hubIdentity: S,
    hubTokenStored: A,
    hubTokenExpired: M,
    hubTokenIcon: j,
    hubTokenButtonLabel: z,
    hubExpiry: V,
    applyHubAuthStatus: D,
    loadAuth: P,
    loadHubAuth: E,
    saveHubToken: d,
    clearHubToken: X
  };
}
const ql = ["kickside", "kickside-plugin"], Uo = "kickside", Wl = "https://portal.wippy.ai/account/tokens", Gl = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function Zl() {
  const e = yo(Kn), t = F(!0), o = F(null), s = Kl({ hub: e, loadCatalog: Ln }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: h,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: $,
    hubError: S,
    hubOrgs: A,
    hubIdentity: M,
    hubTokenStored: j,
    hubTokenExpired: z,
    hubTokenIcon: V,
    hubTokenButtonLabel: D,
    hubExpiry: P,
    loadAuth: E,
    loadHubAuth: d,
    saveHubToken: X,
    clearHubToken: p
  } = s, g = F([]), x = F(""), pe = F("all"), H = F(!1), te = F(null), q = F(!0), G = F([]), ae = F(!1), T = F(null), U = F(""), Y = F("downloads"), ne = Dl({
    hub: e,
    installed: g,
    catalog: G,
    installedDepFor: $t,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: zt,
    installedIsPrivate: Ot
  }), {
    selected: J,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Re,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Et,
    requirements: De,
    detailGroups: jt,
    versionMeta: ft,
    selectedInstalledDep: We,
    selectedCanUpdate: mt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    openDetail: at,
    closeDetail: xe,
    refreshSelectedDetail: Ve
  } = ne, bt = Fl({
    hub: e,
    selected: J,
    selectedInstalledDep: We,
    installedIsRoot: Ne,
    installedUninstallDisabledReason: qt,
    installedCanUninstall: zt,
    refreshAll: Vt,
    refreshSelectedDetail: Ve,
    showToast: _,
    notifyModulesChanged: po
  }), {
    uninstallDialogOpen: Be,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: L,
    uninstallPreviewLoading: B,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Le,
    uninstallPhase: et,
    uninstallElapsedSec: Oe,
    selectedUninstallBlockedReason: ht,
    uninstallBlockedReason: vt,
    uninstallActionBlockedReason: Fe,
    openUninstallDialog: ge,
    previewUninstall: gt,
    runUninstall: yt
  } = bt, ke = Nl({
    hub: e,
    installed: g,
    installedError: te,
    installedCanUpdate: _t,
    installedIsRoot: Ne,
    showToast: _,
    notifyModulesChanged: po,
    refreshAll: Vt,
    refreshSelectedDetail: Ve
  }), {
    updateScanLoading: Ue,
    updateAllRunning: tt,
    updateAllError: on,
    availableUpdates: Rt,
    updateInfoForDep: Nt,
    updateStatusLabel: nt,
    updateStatusIcon: sn,
    updateStatusBusy: Dt,
    scanInstalledUpdates: lt,
    updateInstalledDependency: an,
    updateAllAvailable: He
  } = ke, Ze = N(() => {
    const R = /* @__PURE__ */ new Set();
    for (const re of g.value)
      if (re.installed !== !1)
        for (const Ie of $o(re)) R.add(Ie);
    return R;
  }), kt = N(() => Gi(G.value, U.value)), Ce = N(() => kt.value.filter((R) => !Gt(R))), wt = N(() => U.value.trim() || Ce.value.length < 7 ? [] : [...Ce.value].sort((R, re) => (re.total_downloads || 0) - (R.total_downloads || 0)).slice(0, 6)), St = N(() => new Set(wt.value.map(Un))), ln = N(() => Zi(Ce.value.filter((R) => !St.value.has(Un(R))), Y.value)), ot = N(() => g.value.filter((R) => R.installed !== !1).length), Ct = N(() => {
    const R = x.value.trim().toLowerCase(), re = pe.value, Ie = g.value.filter((_e) => _e.installed === !1 || re === "root" && !Ne(_e) || re === "transitive" && Ne(_e) || re === "local" && _e.source !== "local" ? !1 : R ? [
      _e.component,
      _e.id,
      _e.name,
      _e.namespace,
      _e.version,
      _e.source,
      Ke(_e),
      Lt(_e),
      Bo(_e),
      ct(_e)
    ].filter(Boolean).join(" ").toLowerCase().includes(R) : !0);
    return Yi(Ie, je);
  }), rt = N(() => g.value.filter((R) => R.installed !== !1 && !!je(R.component)).length), ze = N(() => Ct.value.filter((R) => !!je(R.component)).length), Ae = N(() => l.value && !i.value), Se = F(null), it = N(() => Se.value !== null);
  function je(R) {
    return G.value.find((re) => Vn(re, R));
  }
  function It(R) {
    return yn({ full_name: R.component });
  }
  function Kt(R) {
    const re = je(R.component);
    return re ? tn(re) : "tabler:package";
  }
  function Ot(R) {
    return gn(je(R.component)) || gn(R);
  }
  function Ne(R) {
    return Xi(R || {});
  }
  function Ke(R) {
    return Ji(R);
  }
  function Lt(R) {
    return Qi(R);
  }
  function qt(R) {
    if (Ne(R)) return "";
    const re = Lt(R);
    return re ? `Installed as a dependency; ${re}` : "Installed as a dependency of another module";
  }
  function _t(R) {
    return !!(R?.component && R.source !== "local");
  }
  function Wt(R) {
    return R.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function zt(R) {
    return !!(R && Ne(R));
  }
  function Gt(R) {
    return $o(R).some((re) => Ze.value.has(re));
  }
  function $t(R) {
    return g.value.find((re) => Vn(re, R));
  }
  function _(R, re) {
    const Ie = ni?.toast;
    typeof Ie == "function" ? Ie({ severity: R === "ok" ? "success" : "error", summary: re }) : (o.value = { kind: R, message: re }, setTimeout(() => {
      o.value?.message === re && (o.value = null);
    }, 5e3));
  }
  function y() {
    J.value && Zn({
      full_name: J.value.component,
      latest_version: J.value.version,
      description: J.value.description
    });
  }
  function Ye() {
    const R = J.value && $t(J.value.component);
    R && _t(R) && K(R);
  }
  function Wn() {
    const R = J.value && $t(J.value.component);
    R && zt(R) && ge(R);
  }
  async function Gn() {
    H.value = !0, te.value = null;
    try {
      g.value = Rl(await e.listDependencies());
    } catch (R) {
      g.value = [], pt("modules:listDependencies", R), te.value = Ee(R, "dependency graph unavailable");
    }
    H.value = !1;
  }
  async function Ln() {
    ae.value = !0, T.value = null;
    try {
      G.value = (await e.fetchAllByKeyword(ql, 100, !0)).filter(es);
    } catch (R) {
      pt("modules:catalog", R), R instanceof Mt && (R.code === "UNAUTHORIZED" || R.code === "FORBIDDEN") ? h.value = !1 : T.value = Ee(R, `failed to load ${Uo} catalog`);
    } finally {
      ae.value = !1;
    }
  }
  async function Vt() {
    await Promise.all([Gn(), Ln()]);
  }
  function Zn(R) {
    const re = Dn(R);
    Se.value = {
      mode: "install",
      component: re,
      version: R.latest_version ? String(R.latest_version) : "",
      currentId: null,
      catalogItem: je(re) || R,
      installedDep: null
    };
  }
  function K(R) {
    _t(R) && (Se.value = {
      mode: "update",
      component: R.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: R.dependencyId || null,
      catalogItem: je(R.component) || null,
      installedDep: R
    });
  }
  function ye() {
    Se.value = null;
  }
  async function we() {
    await Vt(), await Ve(), ye();
  }
  return Nn(() => {
    ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Fi(async () => {
    try {
      if (await E(), !i.value) return;
      await d(), await Vt();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Uo,
    HUB_PORTAL: Wl,
    UNINSTALL_MIGRATION_OPTIONS: Gl,
    initialLoading: t,
    accessDenied: Ae,
    statusBanner: o,
    hubConnected: f,
    hubStatus: v,
    hubToken: k,
    showTokenPanel: C,
    hubConnecting: $,
    hubError: S,
    hubOrgs: A,
    hubIdentity: M,
    hubTokenStored: j,
    hubTokenExpired: z,
    hubTokenIcon: V,
    hubTokenButtonLabel: D,
    hubExpiry: P,
    selected: J,
    selectedModule: se,
    detailReadme: he,
    detailEntries: ve,
    detailLoading: Re,
    detailTab: qe,
    detailVersions: Ht,
    envVars: Et,
    requirements: De,
    detailGroups: jt,
    versionMeta: ft,
    selectedCanUpdate: mt,
    selectedUpdateDisabledReason: Je,
    selectedCanUninstall: Qe,
    selectedIsPrivate: Ge,
    selectedUninstallBlockedReason: ht,
    entryName: Tl,
    entryDesc: El,
    entryIcon: Pl,
    installed: g,
    installedFilter: x,
    installedKindFilter: pe,
    installedTotal: ot,
    updateScanLoading: Ue,
    updateAllRunning: tt,
    updateAllError: on,
    availableUpdates: Rt,
    installedLoading: H,
    installedError: te,
    installedOpen: q,
    catalog: G,
    catalogLoading: ae,
    catalogError: T,
    catalogInstalledTotal: rt,
    visibleCatalogInstalled: ze,
    browseFilter: U,
    sortBy: Y,
    availableItems: Ce,
    featured: wt,
    sortedItems: ln,
    visibleInstalled: Ct,
    catalogItemFor: je,
    installedAccent: It,
    installedIcon: Kt,
    installedIsPrivate: Ot,
    installedIsRoot: Ne,
    installedRole: Ke,
    installedUsedBy: Lt,
    installedCanUpdate: _t,
    installedUpdateDisabledReason: Wt,
    installedCanUninstall: zt,
    installedMigrationSummary: Bo,
    updateInfoForDep: Nt,
    updateStatusLabel: nt,
    updateStatusIcon: sn,
    updateStatusBusy: Dt,
    scanInstalledUpdates: lt,
    updateInstalledDependency: an,
    updateAllAvailable: He,
    installDialogOpen: it,
    installTarget: Se,
    closeInstallDialog: ye,
    onInstallChanged: we,
    uninstallDialogOpen: Be,
    uninstallDep: Pt,
    uninstallPolicy: I,
    uninstallRunning: L,
    uninstallPreviewLoading: B,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Le,
    uninstallBlockedReason: vt,
    uninstallActionBlockedReason: Fe,
    uninstallPhase: et,
    uninstallElapsedSec: Oe,
    previewUninstall: gt,
    executionStepLabel: ei,
    openDetail: at,
    closeDetail: xe,
    detailInstall: y,
    detailUpdate: Ye,
    detailUninstall: Wn,
    refreshAll: Vt,
    saveHubToken: X,
    clearHubToken: p,
    openUpdateDialog: K,
    openUninstallDialog: ge,
    installedUninstallDisabledReason: qt,
    runUninstall: yt
  };
}
const Yl = ["aria-label", "aria-busy"], Xl = /* @__PURE__ */ Ut({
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
    const o = e, s = t, i = F(null);
    async function l() {
      await vn();
      const h = i.value;
      h && (o.visible && !h.open ? h.showModal() : !o.visible && h.open && h.close());
    }
    function f(h) {
      h.preventDefault(), o.busy || s("close");
    }
    return Xe(() => o.visible, l), Nn(l), vo(() => {
      i.value?.open && i.value.close();
    }), (h, v) => (a(), u("dialog", {
      ref_key: "dialog",
      ref: i,
      class: "kx-native-dialog",
      "aria-label": e.label,
      "aria-modal": "true",
      "aria-busy": e.busy || void 0,
      onCancel: f,
      onClose: v[1] || (v[1] = () => {
        e.visible && !e.busy && s("close");
      })
    }, [
      r("header", {
        class: ie(e.headerClass)
      }, [
        de(h.$slots, "header"),
        m(n(ue), {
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
      r("div", {
        class: ie(e.contentClass)
      }, [
        de(h.$slots, "default")
      ], 2),
      h.$slots.footer ? (a(), u("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        de(h.$slots, "footer")
      ], 2)) : b("", !0)
    ], 40, Yl));
  }
}), Jl = ["aria-expanded", "aria-controls", "aria-label", "disabled"], Ql = { class: "p-select-label" }, er = {
  key: 0,
  class: "kx-ps-val"
}, tr = { class: "kx-ps-val-label" }, nr = {
  key: 1,
  class: "kx-ps-ph"
}, or = { class: "p-select-dropdown" }, ir = { class: "p-select-overlay kx-ps-panel" }, sr = { class: "p-select-header" }, ar = ["aria-label", "aria-controls", "aria-activedescendant"], lr = ["id", "aria-label"], rr = {
  class: "p-select-option-group",
  role: "presentation"
}, ur = ["id", "aria-selected", "onClick", "onMousemove"], dr = { class: "kx-ps-opt-body" }, cr = { class: "kx-ps-opt-title" }, pr = {
  key: 0,
  class: "kx-ps-opt-sub"
}, fr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, mr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, br = {
  key: 0,
  class: "p-select-empty-message",
  role: "alert"
}, hr = ["disabled"], Ho = /* @__PURE__ */ Ut({
  __name: "PickerSelect",
  props: {
    items: {},
    modelValue: {},
    placeholder: {},
    ariaLabel: {},
    disabled: { type: Boolean },
    remote: { type: Boolean },
    loading: { type: Boolean },
    more: { type: Boolean },
    error: {}
  },
  emits: ["update:modelValue", "search", "more"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = F(null), l = F(null), f = F(!1), h = F(""), v = F(0), k = Ni(), C = N(() => {
      const z = h.value.trim().toLowerCase(), V = /* @__PURE__ */ new Map();
      for (const P of o.items) {
        if (!o.remote && z && ![P.title, P.subtitle, P.id, P.group].some((X) => X?.toLowerCase().includes(z))) continue;
        const E = P.group || "Other", d = V.get(E);
        d ? d.push(P) : V.set(E, [P]);
      }
      let D = 0;
      return [...V.entries()].sort((P, E) => P[0].localeCompare(E[0])).map(([P, E]) => ({ group: P, items: E.map((d) => ({ item: d, index: D++ })) }));
    }), $ = N(() => C.value.flatMap((z) => z.items)), S = N(() => o.items.find((z) => z.id === o.modelValue)), A = N(() => $.value[v.value] ? `${k}-${v.value}` : void 0);
    Xe(h, () => {
      v.value = 0;
    }), Xe([f, h], ([z, V]) => {
      z && o.remote && s("search", V);
    }), Xe(() => o.disabled, (z) => {
      z && (f.value = !1);
    }), Xe(f, async (z) => {
      if (!z) {
        i.value?.focus();
        return;
      }
      h.value = "", v.value = Math.max(0, $.value.findIndex(({ item: V }) => V.id === o.modelValue)), await vn(), l.value?.focus();
    });
    function M(z) {
      o.disabled || o.loading || (s("update:modelValue", z.id), f.value = !1);
    }
    async function j(z) {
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
        const P = $.value[v.value];
        P && M(P.item);
        return;
      }
      const V = $.value.length - 1;
      v.value = z.key === "Home" ? 0 : z.key === "End" ? V : Math.max(0, Math.min(V, v.value + (z.key === "ArrowDown" ? 1 : -1))), await vn(), i.value?.getRootNode()?.querySelector(`[id="${A.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (z, V) => (a(), u(Z, null, [
      r("button", {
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
        onClick: V[0] || (V[0] = (D) => f.value = !f.value),
        onKeydown: j
      }, [
        r("span", Ql, [
          S.value ? (a(), u("span", er, [
            m(n(w), {
              icon: S.value.icon || "tabler:point",
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            r("span", tr, c(S.value.title), 1)
          ])) : (a(), u("span", nr, c(e.placeholder || "Select…"), 1))
        ]),
        r("span", or, [
          m(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, Jl),
      m(vi, {
        open: f.value,
        "onUpdate:open": V[3] || (V[3] = (D) => f.value = D),
        anchor: i.value
      }, {
        default: ee(() => [
          r("div", ir, [
            r("div", sr, [
              $e(r("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": V[1] || (V[1] = (D) => h.value = D),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(k),
                "aria-activedescendant": A.value,
                onKeydown: j
              }, null, 40, ar), [
                [Mn, h.value]
              ])
            ]),
            r("ul", {
              id: n(k),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), u(Z, null, le(C.value, (D) => (a(), u(Z, {
                key: D.group
              }, [
                r("li", rr, c(D.group), 1),
                (a(!0), u(Z, null, le(D.items, ({ item: P, index: E }) => (a(), u("li", {
                  id: `${n(k)}-${E}`,
                  key: P.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": P.id === e.modelValue, "p-focus": E === v.value }]),
                  role: "option",
                  "aria-selected": P.id === e.modelValue,
                  onClick: (d) => M(P),
                  onMousemove: (d) => v.value = E
                }, [
                  m(n(w), {
                    icon: P.icon || "tabler:point",
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"]),
                  r("span", dr, [
                    r("span", cr, c(P.title), 1),
                    P.subtitle ? (a(), u("span", pr, c(P.subtitle), 1)) : b("", !0)
                  ])
                ], 42, ur))), 128))
              ], 64))), 128)),
              e.loading ? (a(), u("li", fr, "Loading…")) : !$.value.length && !e.error ? (a(), u("li", mr, "No matches")) : b("", !0)
            ], 8, lr),
            e.error ? (a(), u("div", br, c(e.error), 1)) : b("", !0),
            e.more ? (a(), u("button", {
              key: 1,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: V[2] || (V[2] = (D) => s("more"))
            }, "Load more", 8, hr)) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Pn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function vr(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function jo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((o) => o.severity === "info") ? "clean" : e;
}
const Xn = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function gr(e) {
  return e.severity === "warning";
}
function yr(e) {
  return e.severity === "info";
}
const kr = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function No(e) {
  return kr.includes(e) ? e : "clean";
}
function wr(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Sr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const k = String(v.module || ""), C = v.version ? String(v.version) : void 0, $ = v.outcome_code === "TIMEOUT";
    $ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const S = ($ ? [] : v.findings || []).map((A, M) => ({
      id: `${k}#${M}`,
      module: k,
      version: C,
      severity: wr(A.severity),
      title: String(A.title || "Issue"),
      detail: A.detail ? String(A.detail) : void 0,
      location: A.location ? String(A.location) : void 0
    }));
    for (const A of S) s.push(A);
    o.push({
      module: k,
      version: C,
      status: jo(No(v.status), S),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: S
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, f = typeof t.scanned == "number" ? t.scanned : o.length, h = t.overall_status ? jo(No(t.overall_status), s) : vr(s);
  return {
    status: i && h !== "critical" ? "timed_out" : h,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: f,
    total: l
  };
}
const Cr = "existing_short";
function Ir({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const h = F([]), v = F({}), k = F({}), C = N(() => {
    const I = /* @__PURE__ */ new Map();
    for (const L of h.value) {
      const B = String(L.module || "");
      I.has(B) || I.set(B, []), I.get(B).push(L);
    }
    return Array.from(I.entries()).map(([L, B]) => ({ module: L, items: B, direct: !B.every((Q) => zn(Q, e.component)) })).sort((L, B) => L.direct === B.direct ? L.module.localeCompare(B.module) : L.direct ? -1 : 1);
  }), $ = N(() => h.value.filter((I) => !zn(I, e.component))), S = N(() => h.value.filter((I) => !J(I))), A = N(() => h.value.length - $.value.length), M = N(() => h.value.filter((I) => I.missing === !0).map(me).filter(Boolean)), j = N(() => h.value.filter((I) => !g(I.value)).length), z = N(() => Et().length), V = F(!1), D = F(null);
  let P = null;
  const E = F(0), d = F({}), X = N(() => Object.keys(d.value).length);
  let p = 0;
  function g(I) {
    return I == null || typeof I == "string" && !I.trim();
  }
  function x(I) {
    return I == null ? "" : typeof I == "object" ? JSON.stringify(I) : String(I);
  }
  function pe(I) {
    if (I.expected_type) return I.expected_type;
    const L = [I.value, I.default, ...(I.suggestions || []).map((B) => B.value)];
    for (const B of L) {
      if (typeof B == "boolean" || typeof B == "number") return typeof B;
      if (Array.isArray(B)) return "array";
      if (B && typeof B == "object") return "object";
    }
    return "string";
  }
  function H(I, L) {
    if (typeof L != "string") return L;
    const B = L.trim(), Q = pe(I);
    if (Q === "boolean") return /^(true|false)$/.test(B) ? B === "true" : L;
    if (Q === "number" || Q === "integer") return B && Number.isFinite(Number(B)) ? Number(B) : L;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(B);
      } catch {
        return L;
      }
    return L;
  }
  function te(I, L) {
    const B = pe(I);
    return B === "array" ? Array.isArray(L) : B === "object" ? L !== null && typeof L == "object" && !Array.isArray(L) : B === "integer" ? typeof L == "number" && Number.isInteger(L) : typeof L === B && (B !== "number" || Number.isFinite(L));
  }
  function q(I) {
    const L = k.value[me(I)];
    return L !== void 0 && !g(L) && !te(I, H(I, L));
  }
  function G(I, L) {
    const B = me(I);
    if (!B || J(I)) return;
    const Q = x(L ?? ""), oe = H(I, L ?? ""), ce = g(oe) || !te(I, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: zn(I, e.component) };
    if (k.value[B] === Q && JSON.stringify(v.value[B]) === JSON.stringify(ce)) return;
    k.value = { ...k.value, [B]: Q };
    const fe = { ...v.value };
    ce ? fe[B] = ce : delete fe[B], v.value = fe, i();
  }
  function ae(I) {
    return q(I);
  }
  function T(I) {
    const L = pe(I);
    return L === "boolean" ? "expects true or false" : `expects ${L === "integer" || L === "object" || L === "array" ? "an" : "a"} ${L}`;
  }
  const U = N(() => h.value.filter(q).map(me).filter(Boolean));
  function Y(I) {
    const L = k.value[me(I)];
    return L !== void 0 ? L : x(I.value);
  }
  function ne(I) {
    return I.missing === !0;
  }
  function J(I) {
    return zn(I, e.component) && I.missing !== !0 && I.value_source !== "provided" && I.value_source !== "provided_bare" && !(me(I) in v.value) && !(me(I) in k.value);
  }
  function se() {
    const I = [], L = [];
    for (const [B, Q] of Object.entries(v.value))
      (Q.transitive ? L : I).push({ name: B, value: Q.value });
    return { parameters: I, requirement_bindings: L };
  }
  function he(I) {
    const L = /* @__PURE__ */ new Set(), B = [];
    for (const Q of I.suggestions || []) {
      const oe = x(Q.value).trim();
      if (!oe || L.has(oe)) continue;
      L.add(oe);
      const ce = String(Q.label || oe).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      B.push({ label: ce && ce !== oe ? `${ce} (${oe})` : oe, value: oe, title: fe });
    }
    return B;
  }
  function ve(I) {
    for (const L of t.value?.recommended_parameters || [])
      if (L.name === I && x(L.value).trim() !== "") return x(L.value);
    return "";
  }
  function Re(I) {
    const L = new Set((I.suggestions || []).filter((B) => B.source === Cr).map((B) => x(B.value).trim()).filter(Boolean));
    return L.size === 1 ? [...L][0] : "";
  }
  function qe(I) {
    const L = me(I);
    if (!L || J(I) || !g(Y(I))) return "";
    const B = Re(I);
    if (B) return B;
    const Q = ve(L).trim();
    if (Q) return Q;
    const oe = x(I.default).trim();
    if (oe) return oe;
    const ce = he(I).map((Le) => Le.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const fe = Ht(I);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function Ht(I) {
    return String(I.expected_kind || "").trim() !== "security.scope" ? [] : (I.suggestions || []).map((L) => {
      const B = x(L.value).trim(), Q = String(L.label || "").toLowerCase(), oe = String(L.description || "").toLowerCase();
      let ce = 0;
      return B || (ce -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (ce -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (ce -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (ce += 30), (Q === "user" || Q === "member") && (ce += 20), { value: B, score: ce };
    }).filter((L) => L.value).sort((L, B) => B.score - L.score || L.value.localeCompare(B.value));
  }
  function Et() {
    const I = [];
    for (const L of S.value) {
      if (!ne(L)) continue;
      const B = me(L), Q = qe(L);
      B && Q && I.push({ name: B, value: Q });
    }
    return I;
  }
  function De(I) {
    return qe(I) !== "";
  }
  function jt(I) {
    const L = me(I), B = qe(I);
    if (!L || !B) {
      s.value = "requirements", E.value++;
      return;
    }
    G(I, B);
  }
  function ft() {
    const I = Et();
    if (!I.length) {
      s.value = "requirements", E.value++;
      return;
    }
    for (const L of I) {
      const B = h.value.find((Q) => me(Q) === L.name);
      B && G(B, String(L.value));
    }
  }
  function We() {
    return S.value.filter((I) => g(Y(I)) && (I.missing || I.value_source === "conflict" || I.expected_type || he(I).length)).map((I) => ({ name: I.full_id || me(I) }));
  }
  const mt = N(() => We().length);
  function Je(I, L) {
    return g(L) || !te(I, L) ? !1 : !I.expected_kind || !!I.suggestions?.some((B) => B.value === L);
  }
  function Qe(I) {
    const L = { ...d.value };
    for (const B of I) {
      const Q = L[B];
      Q?.value !== void 0 && (delete L[B], G(Q, Q.value));
    }
    return L;
  }
  async function Ge(I) {
    if (!f.value || V.value) return;
    const L = Qe(I), B = p;
    if (await l(), B !== p || !f.value) return;
    const Q = {};
    for (const oe of S.value) {
      const ce = me(oe), fe = L[ce];
      fe && g(Y(oe)) && oe.expected_type === fe.expected_type && oe.expected_kind === fe.expected_kind && Je(oe, fe.value) && (Q[ce] = fe);
    }
    d.value = Q;
  }
  function at(I) {
    const L = { ...d.value };
    for (const B of I) delete L[B];
    d.value = L;
  }
  function xe(I) {
    !f.value || V.value || Qe(I);
  }
  async function Ve(I) {
    const L = We();
    if (!f.value || !L.length || V.value) return;
    Be();
    const B = p, Q = new AbortController();
    P = Q, V.value = !0, D.value = null, d.value = {}, await new Promise((oe) => {
      let ce = !1, fe = !1;
      const Le = (vt) => {
        if (ce) return;
        if (ce = !0, clearTimeout(et), Q.signal.aborted || B !== p || P !== Q) {
          oe();
          return;
        }
        P = null;
        const Fe = vt && typeof vt == "object" ? vt : {};
        if (Fe.success === !0) {
          const ge = new Set(L.map((ke) => ke.name)), gt = {}, yt = new Map((Fe.requirements || []).map((ke) => [ke.full_id, ke]));
          h.value = h.value.map((ke) => ({
            ...ke,
            resolution_error: yt.get(ke.full_id)?.resolution_error
          }));
          for (const ke of Fe.parameters || []) {
            const Ue = h.value.find((tt) => (tt.full_id || me(tt)) === ke.name || me(tt) === ke.name);
            if (!Ue || !ge.has(Ue.full_id || me(Ue)) || !Je(Ue, ke.value) || typeof ke.reason != "string" || !ke.reason.trim()) {
              D.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            gt[me(Ue)] = { ...Ue, value: ke.value, choice_reason: ke.reason };
          }
          d.value = gt, Object.keys(gt).length ? D.value = { tone: "success", message: "Review AI suggestions before applying." } : D.value || (D.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          D.value = {
            tone: "warning",
            code: Fe.code,
            kind: Fe.kind,
            details: Fe.details,
            message: Fe.error || "AI could not resolve these settings. Choose a value manually."
          };
        V.value = !1, oe();
      }, et = setTimeout(() => {
        Le({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(et), oe());
      }, { once: !0 });
      const Oe = o.value, ht = {
        component: Oe?.component || e.component,
        ...Oe?.version ? { version: Oe.version } : {},
        ...Oe?.id ? { current_id: Oe.id } : {},
        parameters: Oe?.parameters || [],
        requirement_bindings: Oe?.requirement_bindings || [],
        requirements: L,
        signal: Q.signal,
        accept: () => {
          ce || (fe = !0);
        },
        respond: Le
      };
      I?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: ht, bubbles: !0, composed: !0 })), fe || Le({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function bt(I) {
    t.value = I, h.value = (I.requirements || []).filter((B) => B.name !== "required_setup" && B.short_name !== "required_setup");
    const L = new Set(h.value.map(me));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([B]) => L.has(B))), k.value = Object.fromEntries(Object.entries(k.value).filter(([B]) => {
      const Q = h.value.find((oe) => me(oe) === B);
      return Q !== void 0 && q(Q);
    }));
  }
  function Be() {
    P?.abort(), P = null, V.value = !1, p++, d.value = {}, D.value = null;
  }
  function Pt() {
    Be(), h.value = [], v.value = {}, k.value = {}, V.value = !1, D.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: X,
    acceptSuggestions: Ge,
    rejectSuggestions: at,
    editSuggestions: xe,
    displayValue: x,
    requirements: h,
    requirementGroups: C,
    rootRequirements: $,
    editableRequirements: S,
    transitiveRequirementCount: A,
    missingRequirements: M,
    boundRequirementCount: j,
    autoFitCount: z,
    aiResolving: V,
    aiResolutionNotice: D,
    typeInvalidRequirements: U,
    highlightTick: E,
    aiResolvableCount: mt,
    setParameter: G,
    requirementTypeInvalid: ae,
    requirementTypeHint: T,
    requirementValue: Y,
    requirementMissing: ne,
    requirementReadOnly: J,
    requirementOptions: he,
    intent: se,
    applyPlan: bt,
    recommendedValueFor: ve,
    autoFitValue: qe,
    canAutoFitRequirement: De,
    autoFitRequirement: jt,
    autoFitRequirements: ft,
    resolveRequirementsWithAI: Ve,
    abortAI: Be,
    resetRequirements: Pt
  };
}
function Jn(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function _r({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = F(Pn()), l = F(/* @__PURE__ */ new Set()), f = F(!1);
  let h = 0, v = null;
  const k = N(() => i.value.findings.filter(gr)), C = N(() => i.value.findings.filter(yr)), $ = N(() => k.value.filter((D) => !l.value.has(D.id)));
  function S(D) {
    const P = new Set(l.value);
    P.add(D.id), l.value = P;
  }
  function A() {
    const D = new Set(l.value);
    for (const P of k.value) D.add(P.id);
    l.value = D;
  }
  function M(D) {
    const P = D ? Jn(D) : null;
    P !== v && (h++, v = P, i.value = { ...Pn(), total: D?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function j() {
    const D = o.value?.install_payload;
    if (!t || !e.component || !s.value || !D) return;
    const P = o.value?.graph || [], E = Jn(P), d = ++h;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: P.length };
    try {
      const X = await t.scan({ component: D.component, version: D.version });
      if (d !== h) return;
      const p = Sr(X);
      if (Jn(p.modules) !== E)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (X) {
      if (d === h) {
        let p = "error", g = Ee(X, "The reviewer did not return a result.");
        X instanceof Mt && (X.code === "TIMEOUT" || X.status === 504 ? (p = "timed_out", X.code !== "TIMEOUT" && (g = "The reviewer did not respond before the deadline.")) : (X.code === "UNAVAILABLE" || X.code === "UNKNOWN" || X.code === "NETWORK" || X.status === 404 || X.status === 503) && (p = "unavailable")), i.value = { ...Pn(), status: p, total: P.length, error: g };
      }
    }
  }
  function z() {
    const D = o.value?.graph || [];
    h++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: D.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function V() {
    h++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: k, notes: C, unacknowledgedSoft: $, acknowledge: S, acknowledgeAllSoft: A, resetScanForPlan: M, runScanNow: j, skipScan: z, cancelScan: V };
}
const $r = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, Qn = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function xr(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function Or(e, t) {
  const o = yo(Kn), s = F("overview"), i = F(""), l = F("pin"), f = F([]), h = F(!1), v = N(() => [
    { label: "latest", value: "" },
    ...f.value.map((K) => String(K.version || "")).filter(Boolean).map((K) => ({ label: K, value: K }))
  ]), k = N(() => f.value.find((K) => K.version === i.value) || f.value[0]);
  function C() {
    const K = i.value.trim().replace(/^>=?/, "");
    if (K)
      return l.value === "track" ? `>=${K}` : K;
  }
  const $ = N(() => e.installedDep ? ct(e.installedDep) : ""), S = F(""), A = F(!1), M = F(null), j = F(null), z = F(!1), V = F(!1), D = F(null), P = F(null), E = F(null), d = N(() => (M.value?.graph || []).filter((K) => K.direct || K.module === e.component)), X = N(() => (M.value?.graph || []).filter((K) => !K.direct && K.module !== e.component)), p = N(() => ts(M.value?.graph || [])), g = N(() => {
    const K = [], ye = (we, R) => {
      for (const re of we)
        K.push({ ...re, level: R }), ye(re.children, R + 1);
    };
    return ye(p.value, 0), K;
  }), x = N(() => M.value?.module_count || M.value?.graph?.length || 0), pe = N(() => (M.value?.graph || []).reduce((K, ye) => K + (ye.size_bytes || 0), 0));
  function H(K) {
    return is(K, { currentVersion: $.value, targetModule: e.component });
  }
  const te = Ir({ props: e, plan: M, plannedRequest: j, activeSection: s, invalidatePlan: y, refreshPlan: $t, planCurrent: V }), {
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: U,
    displayValue: Y,
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    transitiveRequirementCount: he,
    editableRequirements: ve,
    missingRequirements: Re,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Et,
    aiResolving: De,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: ft,
    highlightTick: We,
    setParameter: mt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    typeInvalidRequirements: xe,
    requirementTypeInvalid: Ve,
    requirementTypeHint: bt,
    canAutoFitRequirement: Be,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    intent: L,
    applyPlan: B,
    resetRequirements: Q,
    abortAI: oe
  } = te, ce = F("up"), fe = F([]), Le = N(() => fe.value.length > 0), et = N({
    get: () => Le.value ? "up" : ce.value,
    set: (K) => {
      ce.value = K;
    }
  }), Oe = N(() => Le.value ? [Qn[0]] : Qn), ht = N(() => M.value?.migrations || []), vt = N(() => M.value?.dependency?.id || M.value?.install_payload?.id || ""), Fe = _r({ props: e, hub: o, plan: M, planCurrent: V }), {
    scan: ge,
    acknowledged: gt,
    criticalConfirmed: yt,
    softFindings: ke,
    notes: Ue,
    unacknowledgedSoft: tt,
    acknowledge: on,
    acknowledgeAllSoft: Rt,
    resetScanForPlan: Nt,
    runScanNow: nt,
    skipScan: sn,
    cancelScan: Dt
  } = Fe, lt = N(() => ge.value.findings.length - Ue.value.length), an = N(() => {
    const K = z.value || De.value ? { tone: "loading" } : G.value ? { tone: "warn", badge: String(G.value) } : Re.value.length || xe.value.length ? { tone: "danger", badge: String(Re.value.length + xe.value.length) } : ne.value.length ? { tone: "ok" } : { tone: "none" }, ye = {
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
      modules: z.value ? { tone: "loading" } : M.value ? { tone: "none", badge: String(x.value) } : { tone: "none" },
      requirements: K,
      scan: { tone: ye, badge: lt.value ? String(lt.value) : void 0 },
      review: ht.value.length ? { tone: "none", badge: String(ht.value.length) } : { tone: "none" }
    };
  }), He = F(!1), Ze = F(!1), kt = F(null), Ce = F(null), wt = F(null), St = F(null), ln = N(() => eo(kt.value || St.value)), ot = F(""), Ct = F(0);
  let rt = null, ze = null, Ae = 0, Se = 0, it = 0;
  function je() {
    ot.value = "", Ct.value = 0;
    const K = Date.now();
    rt = setInterval(() => {
      Ct.value = Math.floor((Date.now() - K) / 1e3);
    }, 250);
    try {
      const ye = as("keeper.hub", (we) => {
        const R = $r[xr(we)];
        R && (ot.value = R);
      });
      ze = typeof ye == "function" ? ye : null;
    } catch {
      ze = null;
    }
  }
  function It() {
    if (rt && (clearInterval(rt), rt = null), ze) {
      try {
        ze();
      } catch {
      }
      ze = null;
    }
  }
  function Kt() {
    const { parameters: K, requirement_bindings: ye } = L(), R = [...(e.mode === "update" ? Bn(e.installedDep?.parameters) : []).filter((re) => !K.some((Ie) => Ie.name === re.name || !re.name.includes(":") && Ie.name.split(":").pop() === re.name)), ...K];
    return {
      component: e.component,
      version: C(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: et.value,
      parameters: R.length ? R : void 0,
      requirement_bindings: ye.length ? ye : void 0
    };
  }
  function Ot(K, ye) {
    const we = ni?.toast;
    typeof we == "function" && we({ severity: K === "ok" ? "success" : "error", summary: ye });
  }
  async function Ne(K) {
    const ye = M.value;
    if (!o || !e.component || !ye || !V.value || Qt(ye) || G.value || De.value) return;
    const we = ++it, R = () => we === it && e.open;
    K ? Ze.value = !0 : He.value = !0, kt.value = null, wt.value = null, Ce.value = null, St.value = null, K || je();
    let re = !1;
    try {
      if (!K && e.mode === "update" && e.component === fo) {
        if (await mo(o)) throw new Error(wi);
        if (!R()) return;
      }
      const Ie = await Fn(o, ye, K);
      if (!R() || (K || await ss(o, fe.value, {
        isCurrent: R,
        onPhase: (_e) => {
          ot.value = _e;
        }
      }), !R())) return;
      if (kt.value = Ie, !K) {
        const _e = e.mode === "update" ? "updated" : "installed";
        Ot("ok", `Module ${_e}: ${Ie.dependency?.id || e.component}`), po(), re = !0;
      }
    } catch (Ie) {
      if (!R()) return;
      pt("install:run", Ie), Ie instanceof Mt && (wt.value = Ie.code, St.value = Ie.details), Ce.value = Ee(Ie, K ? "preview failed" : "install failed"), Ot("error", Ce.value);
    } finally {
      we === it && (K ? Ze.value = !1 : (He.value = !1, It()));
    }
    re && t("changed");
  }
  const Ke = N(() => !M.value || D.value ? "modules" : G.value || De.value || Re.value.length || xe.value.length || !V.value || Qt(M.value) ? "requirements" : ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !yt.value || tt.value.length ? "scan" : null), Lt = N(() => He.value || Ze.value || z.value || !M.value || !!D.value || !V.value || G.value > 0 || De.value || ge.value.status === "scanning" || s.value === "scan" && ge.value.status === "idle"), qt = N(() => {
    if (G.value) return `Review ${G.value} AI suggestion${G.value === 1 ? "" : "s"}`;
    if (De.value) return "Resolving settings…";
    if (!V.value) return "Validating settings…";
    const K = Re.value.length;
    return K ? `${K} required setting${K === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), _t = N(() => He.value || Ze.value || z.value || !M.value || !!D.value || !V.value || G.value > 0 || De.value), Wt = N(() => He.value ? e.mode === "update" ? "Updating…" : "Installing…" : ge.value.status === "scanning" ? "Waiting for security scan…" : Ke.value === "scan" && ge.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ge.value.status === "timed_out" && (!Ke.value || Ke.value === "scan") ? Ke.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ke.value === "scan" && s.value === "scan" && (ge.value.status === "warnings" || ge.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function zt() {
    if (Lt.value) return;
    const K = Ke.value;
    if (K === "requirements") {
      s.value = "requirements", We.value++;
      return;
    }
    if (K === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ge.value.status === "idle" || ge.value.status === "scanning" || ge.value.status === "critical" && !yt.value || (Rt(), Ke.value)) return;
    }
    if (K === "modules") {
      s.value = "modules";
      return;
    }
    Ne(!1);
  }
  function Gt() {
    if (!M.value || !V.value || Qt(M.value) || G.value || De.value || xe.value.length) {
      s.value = "requirements", We.value++;
      return;
    }
    s.value = "review", Ne(!0);
  }
  async function $t() {
    if (!o || !e.component) return;
    _ && (clearTimeout(_), _ = null);
    const K = ++Ae;
    V.value = !1, z.value = !0, D.value = null, P.value = null, E.value = null;
    const ye = Kt();
    try {
      const we = await o.planInstall(ye);
      if (K !== Ae || !e.open) return;
      const R = os(we.requirements || []);
      if (fe.value = R, K !== Ae) return;
      j.value = ye, B(we), V.value = xe.value.length === 0, Nt(we.graph || []);
    } catch (we) {
      if (K !== Ae || !e.open) return;
      pt("install:plan", we), M.value = null, j.value = null, ge.value = Pn(), D.value = Ee(we, "failed to plan install"), we instanceof Mt && (P.value = we.code, E.value = we.details);
    } finally {
      K === Ae && (z.value = !1);
    }
  }
  let _ = null;
  function y() {
    Ae++, V.value = !1, oe(), Ye();
  }
  function Ye() {
    _ && clearTimeout(_), _ = setTimeout(() => {
      $t();
    }, 350);
  }
  async function Wn() {
    if (f.value = [], !(!o || !e.component)) {
      h.value = !0;
      try {
        const K = await o.listVersions(e.component);
        f.value = K.items || [];
      } catch (K) {
        pt("install:versions", K);
      } finally {
        h.value = !1;
      }
    }
  }
  async function Gn() {
    if (S.value = "", !(!o || !e.component)) {
      A.value = !0;
      try {
        const K = await o.getReadme(e.component);
        S.value = K.content || "";
      } catch {
      } finally {
        A.value = !1;
      }
    }
  }
  function Ln() {
    Ae++, s.value = "overview", M.value = null, j.value = null, V.value = !1, z.value = !1, fe.value = [], He.value = !1, Ze.value = !1, D.value = null, P.value = null, E.value = null, et.value = "up", kt.value = null, Ce.value = null, wt.value = null, St.value = null, Q(), Nt(), S.value = "", f.value = [];
  }
  async function Vt() {
    const K = ++Se;
    Ln(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Wn(), Gn()]), !(!e.open || K !== Se) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await $t());
  }
  Xe(() => e.open, (K) => {
    if (K) {
      Vt();
      return;
    }
    oe(), It(), it++, He.value = !1, Ze.value = !1, Se++, Ae++, Dt(), _ && (clearTimeout(_), _ = null);
  }, { immediate: !0 }), Xe([i, l], () => {
    e.open && o && y();
  }, { flush: "sync" }), Xe(et, () => {
    e.open && o && (M.value || z.value) && y();
  }, { flush: "sync" }), go(() => {
    it++, oe(), It(), Se++, Ae++, Dt(), _ && clearTimeout(_);
  });
  function Zn() {
    oe(), it++, He.value = !1, Ze.value = !1, It(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: an,
    blockingSection: Ke,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: h,
    versionMeta: k,
    currentVersion: $,
    // overview
    readme: S,
    readmeLoading: A,
    // plan
    plan: M,
    planCurrent: V,
    planLoading: z,
    planError: D,
    planCode: P,
    planErrorDetails: E,
    directModules: d,
    transitiveModules: X,
    planTree: p,
    planRows: g,
    moduleCount: x,
    totalSize: pe,
    badgesForNode: H,
    // requirements
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    editableRequirements: ve,
    transitiveRequirementCount: he,
    missingRequirements: Re,
    boundRequirementCount: qe,
    autoFitCount: Ht,
    aiResolvableCount: Et,
    aiResolving: De,
    aiResolutionNotice: jt,
    resolveRequirementsWithAI: ft,
    pendingSuggestions: q,
    pendingCount: G,
    acceptSuggestions: ae,
    rejectSuggestions: T,
    editSuggestions: U,
    displayValue: Y,
    highlightTick: We,
    setParameter: mt,
    requirementValue: Je,
    requirementMissing: Qe,
    requirementReadOnly: Ge,
    requirementOptions: at,
    requirementConfiguredBy: ns,
    typeInvalidRequirements: xe,
    requirementTypeInvalid: Ve,
    requirementTypeHint: bt,
    canAutoFitRequirement: Be,
    autoFitRequirement: Pt,
    autoFitRequirements: I,
    // review / options
    requiredSetup: Le,
    migrationPolicy: et,
    migrationOptions: Oe,
    migrations: ht,
    destinationId: vt,
    INSTALL_MIGRATION_OPTIONS: Qn,
    // scan
    scan: ge,
    acknowledged: gt,
    criticalConfirmed: yt,
    softFindings: ke,
    notes: Ue,
    scanIssueCount: lt,
    unacknowledgedSoft: tt,
    acknowledge: on,
    acknowledgeAllSoft: Rt,
    runScanNow: nt,
    skipScan: sn,
    // execution
    running: He,
    dryRunning: Ze,
    result: kt,
    resultError: Ce,
    resultCode: wt,
    resultErrorDetails: St,
    resultExecution: ln,
    executionStepLabel: ei,
    progressPhase: ot,
    elapsedSec: Ct,
    requirementStatusMessage: qt,
    primaryDisabled: Lt,
    previewDisabled: _t,
    primaryLabel: Wt,
    primaryAction: zt,
    preview: Gt,
    refreshPlan: $t,
    close: Zn
  };
}
const Lr = { class: "km-2p-head-icon" }, zr = { class: "km-2p-head-text" }, Ar = { class: "km-2p-head-title" }, Mr = { class: "km-2p-head-sub" }, Tr = { class: "km-dim km-mono" }, Er = { class: "km-2p" }, Pr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, Rr = ["onClick"], Dr = { class: "km-2p-navlabel" }, Vr = { class: "km-2p-navstatus" }, Br = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Fr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Ur = {
  key: 4,
  class: "km-navbadge"
}, Hr = { class: "km-sec" }, jr = { class: "km-ov-hero" }, Nr = { class: "km-ov-icon" }, Kr = { class: "km-grow km-min0" }, qr = { class: "km-row-wrap" }, Wr = { class: "km-ov-name" }, Gr = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Zr = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, Yr = { class: "km-ov-org km-mono" }, Xr = {
  key: 0,
  class: "km-ov-desc"
}, Jr = {
  key: 1,
  class: "km-hint"
}, Qr = { class: "km-field" }, eu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, tu = ["aria-pressed"], nu = ["aria-pressed"], ou = { class: "km-hint" }, iu = { class: "km-ov-meta" }, su = { class: "km-meta-row" }, au = {
  key: 0,
  class: "km-meta-row"
}, lu = {
  key: 1,
  class: "km-meta-row"
}, ru = ["title"], uu = {
  key: 2,
  class: "km-meta-row"
}, du = {
  key: 3,
  class: "km-meta-row"
}, cu = {
  key: 4,
  class: "km-meta-row"
}, pu = {
  key: 5,
  class: "km-meta-row"
}, fu = {
  key: 2,
  class: "km-loading"
}, mu = {
  key: 3,
  class: "km-ov-readme"
}, bu = { class: "km-sec" }, hu = {
  key: 1,
  class: "km-msg km-msg-err"
}, vu = {
  key: 0,
  class: "km-code"
}, gu = { class: "km-sec-title" }, yu = {
  key: 0,
  class: "km-dim"
}, ku = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, wu = { class: "km-mrow-badge kx-tag-caps" }, Su = { class: "km-mrow-name km-mono" }, Cu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Iu = {
  key: 3,
  class: "km-dim km-mono"
}, _u = {
  key: 4,
  class: "km-dim"
}, $u = { class: "km-sec" }, xu = {
  key: 1,
  class: "km-empty-inline"
}, Ou = { class: "km-sec-title" }, Lu = { class: "km-dim" }, zu = { class: "km-req-toolbar" }, Au = {
  key: 0,
  class: "km-code"
}, Mu = {
  key: 1,
  class: "km-code"
}, Tu = {
  key: 2,
  class: "km-mono"
}, Eu = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Pu = { class: "km-grow" }, Ru = { class: "km-req-group-head" }, Du = { class: "km-mono" }, Vu = {
  key: 0,
  class: "km-dim"
}, Bu = { class: "km-req-meta" }, Fu = { class: "km-mono km-req-name" }, Uu = {
  key: 0,
  class: "km-req-flag"
}, Hu = {
  key: 1,
  class: "km-chip km-mono"
}, ju = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], Nu = ["id"], Ku = ["value", "title"], qu = {
  key: 1,
  class: "km-readonly-field km-mono"
}, Wu = { class: "km-req-foot" }, Gu = {
  key: 0,
  class: "km-req-src"
}, Zu = {
  key: 1,
  class: "km-req-invalid"
}, Yu = {
  key: 2,
  class: "km-req-invalid"
}, Xu = {
  key: 3,
  class: "km-req-info"
}, Ju = {
  key: 4,
  class: "km-req-info"
}, Qu = ["aria-label"], ed = { class: "km-mono" }, td = { class: "km-row-gap" }, nd = {
  key: 3,
  class: "km-msg km-msg-err",
  role: "alert"
}, od = { class: "km-code" }, id = { key: 0 }, sd = {
  key: 4,
  class: "km-req-desc"
}, ad = { class: "km-sec" }, ld = { class: "km-sec-title" }, rd = {
  key: 0,
  class: "km-scan-run"
}, ud = {
  key: 1,
  class: "km-msg km-msg-info"
}, dd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, cd = { class: "km-grow" }, pd = {
  key: 3,
  class: "km-empty-inline"
}, fd = {
  key: 4,
  class: "km-msg km-msg-err",
  role: "status"
}, md = {
  key: 5,
  class: "km-msg km-msg-info",
  role: "status"
}, bd = {
  key: 0,
  class: "km-msg km-msg-info",
  role: "status"
}, hd = {
  key: 1,
  class: "km-scan-overall"
}, vd = {
  key: 2,
  class: "km-msg km-msg-err"
}, gd = { class: "km-scan-mod-head" }, yd = { class: "km-mono km-scan-mod-name" }, kd = { class: "km-chip" }, wd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Sd = { class: "km-grow km-min0" }, Cd = { class: "km-finding-head" }, Id = { class: "km-finding-title" }, _d = {
  key: 0,
  class: "km-finding-detail"
}, $d = {
  key: 1,
  class: "km-finding-loc km-mono"
}, xd = ["onClick"], Od = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Ld = {
  key: 3,
  class: "km-check km-mt"
}, zd = {
  key: 7,
  class: "km-adv km-mt"
}, Ad = { class: "km-adv-body" }, Md = { class: "km-grow km-min0" }, Td = { class: "km-finding-head" }, Ed = { class: "km-finding-title" }, Pd = {
  key: 0,
  class: "km-finding-detail"
}, Rd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Dd = { class: "km-sec" }, Vd = { class: "km-sec-title" }, Bd = { class: "km-review-grid" }, Fd = { class: "km-review-tile" }, Ud = { class: "km-review-tile" }, Hd = { class: "km-review-tile" }, jd = { class: "km-review-tile" }, Nd = { class: "km-field" }, Kd = {
  key: 0,
  class: "km-hint"
}, qd = {
  key: 1,
  class: "km-mig-list"
}, Wd = { class: "km-mono km-trunc" }, Gd = { class: "km-chip" }, Zd = { class: "km-hint" }, Yd = { class: "km-adv" }, Xd = { class: "km-adv-body" }, Jd = { class: "km-meta-row" }, Qd = { class: "km-mono" }, ec = { class: "km-meta-row" }, tc = { class: "km-mono" }, nc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, oc = { class: "km-panel-title" }, ic = {
  key: 0,
  class: "km-dim"
}, sc = {
  key: 1,
  class: "km-dim"
}, ac = {
  key: 0,
  class: "km-dim"
}, lc = {
  key: 1,
  class: "km-ledger"
}, rc = { class: "km-ledger-step" }, uc = { class: "km-grow" }, dc = { class: "km-chip" }, cc = {
  key: 0,
  class: "km-ledger-msg"
}, pc = {
  key: 2,
  class: "km-msg km-msg-err"
}, fc = {
  key: 0,
  class: "km-code"
}, mc = {
  key: 0,
  class: "km-running km-2p-progress"
}, bc = { class: "km-grow km-running-label" }, hc = { class: "km-dim" }, vc = {
  key: 0,
  class: "km-foot-note"
}, gc = /* @__PURE__ */ Ut({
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
    const o = e, i = Or(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = N(() => o.catalogItem || { full_name: o.component, component: o.component }), h = N(() => yn(f.value)), v = N(() => o.mode === "update" ? "Update module" : "Install module");
    function k(E) {
      const d = i.requirementOptions(E), X = i.requirementValue(E);
      return X && !d.some((p) => p.value === X) ? [{ label: `${X} (current)`, value: X }, ...d] : d;
    }
    function C(E) {
      return `km-req-options-${me(E).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    }
    function $(E) {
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
    const S = F(null), A = F(!1);
    let M;
    go(() => clearTimeout(M)), Xe(() => i.highlightTick.value, async (E, d, X) => {
      let p = !0;
      if (X(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await vn(), !p)) return;
      S.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), A.value = !0, clearTimeout(M), M = setTimeout(() => {
        A.value = !1;
      }, 1200);
    });
    function j(E) {
      return Xn[E.severity].tone;
    }
    function z(E) {
      return E === "critical" || E === "error" ? "km-dot-danger" : E === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function V(E) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${E}`;
    }
    function D(E) {
      return E === "failed" || E === "rollback_failed" ? "km-ledger-bad" : E === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const P = N(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return Nn(() => {
      ti("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (E, d) => {
      const X = Me("wc-render-markdown");
      return a(), be(Xl, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ft({ "--accent": h.value }),
        onClose: d[21] || (d[21] = (p) => n(i).close())
      }, {
        header: ee(() => [
          r("span", Lr, [
            m(n(w), {
              icon: n(tn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("span", zr, [
            r("span", Ar, c(v.value), 1),
            r("span", Mr, [
              O(c(n(en)(f.value)) + " ", 1),
              r("span", Tr, c(o.component), 1)
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), u("div", mc, [
            m(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            r("span", bc, c(P.value), 1),
            r("span", hc, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), u(Z, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), u("span", vc, [
              m(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              O(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : b("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), be(n(ue), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[16] || (d[16] = (p) => n(i).autoFitRequirements())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[79] || (d[79] = O(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : b("", !0),
            d[83] || (d[83] = r("span", { class: "km-grow" }, null, -1)),
            m(n(ue), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[17] || (d[17] = (p) => n(i).close())
            }, {
              default: ee(() => [...d[80] || (d[80] = [
                O("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), be(n(ue), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[18] || (d[18] = (p) => n(i).skipScan())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[81] || (d[81] = O(" Skip scan ", -1))
              ]),
              _: 1
            })) : b("", !0),
            m(n(ue), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[19] || (d[19] = (p) => n(i).preview())
            }, {
              default: ee(() => [
                m(n(w), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[82] || (d[82] = O(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            m(n(ue), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[20] || (d[20] = (p) => n(i).primaryAction())
            }, {
              default: ee(() => [
                m(n(w), {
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
          r("div", Er, [
            r("nav", Pr, [
              (a(), u(Z, null, le(l, (p) => r("button", {
                key: p.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (g) => n(i).activeSection.value = p.key
              }, [
                m(n(w), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                r("span", Dr, c(p.label), 1),
                r("span", Vr, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), be(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), be(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), u("span", Br)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), u("span", Fr)) : b("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), u("span", Ur, c(n(i).sectionStatus.value[p.key].badge), 1)) : b("", !0)
                ])
              ], 10, Rr)), 64))
            ]),
            r("div", {
              ref_key: "mainRef",
              ref: S,
              class: "km-2p-main"
            }, [
              $e(r("section", Hr, [
                r("div", jr, [
                  r("span", Nr, [
                    m(n(w), {
                      icon: n(tn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Kr, [
                    r("div", qr, [
                      r("span", Wr, c(n(en)(f.value)), 1),
                      n(mn)(f.value) ? (a(), u("span", Gr, "app")) : b("", !0),
                      f.value.deprecated ? (a(), u("span", Zr, "deprecated")) : b("", !0)
                    ]),
                    r("div", Yr, c(o.component), 1)
                  ])
                ]),
                f.value.description ? (a(), u("p", Xr, c(f.value.description), 1)) : b("", !0),
                o.mode === "update" && !o.currentId ? (a(), u("p", Jr, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : b("", !0),
                r("div", Qr, [
                  d[23] || (d[23] = r("label", { class: "km-label" }, "Version", -1)),
                  m(Ho, {
                    modelValue: n(i).version.value,
                    "onUpdate:modelValue": d[0] || (d[0] = (p) => n(i).version.value = p),
                    items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    placeholder: "latest",
                    "aria-label": "Version"
                  }, null, 8, ["modelValue", "items"]),
                  r("div", eu, [
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                      "aria-pressed": n(i).versionMode.value === "pin",
                      onClick: d[1] || (d[1] = (p) => n(i).versionMode.value = "pin")
                    }, [
                      m(n(w), {
                        icon: "tabler:pin",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      O(" Pin " + c(n(i).version.value || "latest"), 1)
                    ], 10, tu),
                    r("button", {
                      class: ie(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                      "aria-pressed": n(i).versionMode.value === "track",
                      onClick: d[2] || (d[2] = (p) => n(i).versionMode.value = "track")
                    }, [
                      m(n(w), {
                        icon: "tabler:arrow-up-circle",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }),
                      d[22] || (d[22] = O(" Track updates ", -1))
                    ], 10, nu)
                  ]),
                  r("p", ou, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                r("div", iu, [
                  r("div", su, [
                    m(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[24] || (d[24] = r("span", null, "Downloads", -1)),
                    r("b", null, c(n(kn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), u("div", au, [
                    m(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[25] || (d[25] = r("span", null, "Favorites", -1)),
                    r("b", null, c(f.value.favorites_count), 1)
                  ])) : b("", !0),
                  f.value.license ? (a(), u("div", lu, [
                    m(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[26] || (d[26] = r("span", null, "License", -1)),
                    r("b", {
                      title: f.value.license
                    }, c(n(Hn)(f.value.license)), 9, ru)
                  ])) : b("", !0),
                  f.value.type ? (a(), u("div", uu, [
                    m(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = r("span", null, "Type", -1)),
                    r("b", null, c(f.value.type), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), u("div", du, [
                    m(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = r("span", null, "Entries", -1)),
                    r("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : b("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), u("div", cu, [
                    m(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = r("span", null, "Size", -1)),
                    r("b", null, c(n(bn)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : b("", !0),
                  f.value.update_time ? (a(), u("div", pu, [
                    m(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = r("span", null, "Updated", -1)),
                    r("b", null, c(n(jn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : b("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), u("div", fu, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[31] || (d[31] = O(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), u("article", mu, [
                  m(X, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "overview"]
              ]),
              $e(r("section", bu, [
                n(i).planLoading.value ? (a(), u(Z, { key: 0 }, [
                  d[32] || (d[32] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), u(Z, null, le(4, (p) => r("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), u("div", hu, [
                  n(i).planCode.value ? (a(), u("span", vu, c(n(i).planCode.value), 1)) : b("", !0),
                  O(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), u(Z, { key: 2 }, [
                  r("div", gu, [
                    m(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    O(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), u("span", yu, "· " + c(n(bn)(n(i).totalSize.value)), 1)) : b("", !0)
                  ]),
                  d[34] || (d[34] = r("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  (a(!0), u(Z, null, le(n(i).planRows.value, (p) => (a(), u("div", {
                    key: p.path || p.module,
                    class: ie(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                    style: Ft({ "--tree-level": p.level })
                  }, [
                    p.level > 0 ? (a(), be(n(w), {
                      key: 0,
                      icon: "tabler:corner-down-right",
                      class: "km-i-sm km-dim",
                      "aria-hidden": "true"
                    })) : (a(), u("span", ku)),
                    r("span", wu, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                    r("span", Su, c(p.module), 1),
                    p.version ? (a(), u("span", Cu, c(p.version), 1)) : b("", !0),
                    p.constraint ? (a(), u("span", Iu, c(p.constraint), 1)) : b("", !0),
                    d[33] || (d[33] = r("span", { class: "km-grow" }, null, -1)),
                    (a(!0), u(Z, null, le(n(i).badgesForNode(p), (g) => (a(), u("span", {
                      key: g.label,
                      class: ie(V(g.tone))
                    }, c(g.label), 3))), 128)),
                    p.size_bytes ? (a(), u("span", _u, c(n(bn)(p.size_bytes)), 1)) : b("", !0)
                  ], 6))), 128))
                ], 64)) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "modules"]
              ]),
              $e(r("section", $u, [
                n(i).planLoading.value ? (a(), u(Z, { key: 0 }, [
                  d[35] || (d[35] = r("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), u(Z, null, le(3, (p) => r("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), u(Z, { key: 2 }, [
                  r("div", Ou, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[37] || (d[37] = O(" Configuration ", -1)),
                    r("span", Lu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  r("div", zu, [
                    d[39] || (d[39] = r("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), be(n(ue), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[3] || (d[3] = (p) => n(i).resolveRequirementsWithAI(S.value))
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0),
                    n(i).missingRequirements.value.length ? (a(), be(n(ue), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[4] || (d[4] = (p) => n(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[38] || (d[38] = O(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : b("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), u("div", {
                    key: 0,
                    class: ie(["km-msg", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), u("span", Au, c(n(i).aiResolutionNotice.value.code), 1)) : b("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), u("span", Mu, c(n(i).aiResolutionNotice.value.kind), 1)) : b("", !0),
                    O(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), u("pre", Tu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : b("", !0)
                  ], 2)) : b("", !0),
                  n(i).pendingCount.value ? (a(), u("div", Eu, [
                    r("span", Pu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    m(n(ue), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[5] || (d[5] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[40] || (d[40] = [
                        O("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    m(n(ue), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[6] || (d[6] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[41] || (d[41] = [
                        O("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    m(n(ue), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[7] || (d[7] = (p) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[42] || (d[42] = [
                        O("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : b("", !0),
                  (a(!0), u(Z, null, le(n(i).requirementGroups.value, (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    r("div", Ru, [
                      m(n(w), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("span", Du, c(p.module), 1),
                      p.direct ? b("", !0) : (a(), u("span", Vu, "dependency"))
                    ]),
                    (a(!0), u(Z, null, le(p.items, (g) => (a(), u("div", {
                      key: n(me)(g),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": A.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      r("div", Bu, [
                        r("span", Fu, c(g.name || n(me)(g)), 1),
                        g.required || g.missing ? (a(), u("span", Uu, "required")) : b("", !0),
                        g.expected_kind ? (a(), u("span", Hu, c(g.expected_kind), 1)) : b("", !0),
                        d[44] || (d[44] = r("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), be(n(ue), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (x) => n(i).autoFitRequirement(g)
                        }, {
                          default: ee(() => [
                            m(n(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[43] || (d[43] = O(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : b("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), u("div", qu, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), u(Z, { key: 0 }, [
                        r("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(me)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: k(g).length ? C(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: (x) => n(i).setParameter(g, x.target.value)
                        }, null, 40, ju),
                        k(g).length ? (a(), u("datalist", {
                          key: 0,
                          id: C(g)
                        }, [
                          (a(!0), u(Z, null, le(k(g), (x) => (a(), u("option", {
                            key: x.value,
                            value: x.value,
                            title: x.title
                          }, c(x.label), 9, Ku))), 128))
                        ], 8, Nu)) : b("", !0)
                      ], 64)),
                      r("div", Wu, [
                        $(g) ? (a(), u("span", Gu, [
                          m(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c($(g)), 1)
                        ])) : b("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), u("span", Zu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), u("span", Yu, [
                          m(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : b("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), u("span", Xu, [
                          m(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[45] || (d[45] = O(" choose a value to continue ", -1))
                        ])) : b("", !0),
                        n(i).requirementReadOnly(g) ? (a(), u("span", Ju, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : b("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(me)(g)] ? (a(), u("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(me)(g)}`
                      }, [
                        r("div", ed, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(me)(g)].value)), 1),
                        r("p", null, c(n(i).pendingSuggestions.value[n(me)(g)].choice_reason), 1),
                        r("div", td, [
                          m(n(ue), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: (x) => n(i).acceptSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[46] || (d[46] = [
                              O("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          m(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (x) => n(i).rejectSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[47] || (d[47] = [
                              O("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          m(n(ue), {
                            size: "small",
                            severity: "secondary",
                            onClick: (x) => n(i).editSuggestions([n(me)(g)])
                          }, {
                            default: ee(() => [...d[48] || (d[48] = [
                              O("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, Qu)) : b("", !0),
                      g.resolution_error ? (a(), u("div", nd, [
                        r("span", od, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        O(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), u("pre", id, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : b("", !0)
                      ])) : b("", !0),
                      g.description ? (a(), u("div", sd, c(g.description), 1)) : b("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), u("div", xu, [
                  m(n(w), {
                    icon: "tabler:circle-check",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  d[36] || (d[36] = r("p", null, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [dn, n(i).activeSection.value === "requirements"]
              ]),
              $e(r("section", ad, [
                r("div", ld, [
                  m(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[49] || (d[49] = O(" Security scan", -1))
                ]),
                d[64] || (d[64] = r("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), u("div", rd, [
                  m(n(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = r("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  m(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[8] || (d[8] = (p) => n(i).skipScan())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[50] || (d[50] = O(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  m(n(ue), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[9] || (d[9] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[51] || (d[51] = O(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), u("div", ud, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[54] || (d[54] = O(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  m(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = O(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), u("div", dd, [
                  m(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", cd, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), u("div", pd, [
                  m(n(w), {
                    icon: "tabler:shield-check-filled",
                    class: "km-i-lg km-sev-ok-fg",
                    "aria-hidden": "true"
                  }),
                  r("p", null, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), u("div", fd, [
                  d[56] || (d[56] = r("strong", null, "Security scan failed.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  m(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[55] || (d[55] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), u("div", md, [
                  m(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[58] || (d[58] = r("strong", null, "Security scan unavailable.", -1)),
                  O(" " + c(n(i).scan.value.error) + " ", 1),
                  m(n(ue), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[57] || (d[57] = O(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), u(Z, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), u("div", bd, [
                    m(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[60] || (d[60] = r("strong", null, "The security review timed out.", -1)),
                    O(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    m(n(ue), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[13] || (d[13] = (p) => n(i).runScanNow())
                    }, {
                      default: ee(() => [
                        m(n(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[59] || (d[59] = O(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), u("p", hd, c(n(i).scan.value.summary), 1)) : b("", !0),
                  n(i).scan.value.status === "critical" ? (a(), u("div", vd, [
                    m(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[61] || (d[61] = O(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : b("", !0),
                  (a(!0), u(Z, null, le(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), u("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    r("div", gd, [
                      r("span", {
                        class: ie(["km-dot", z(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      r("span", yd, [
                        O(c(p.module), 1),
                        p.version ? (a(), u(Z, { key: 0 }, [
                          O("@" + c(p.version), 1)
                        ], 64)) : b("", !0)
                      ]),
                      d[62] || (d[62] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", kd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), u("p", wd, c(p.summary), 1)) : b("", !0),
                    (a(!0), u(Z, null, le(p.findings.filter((g) => g.severity !== "info"), (g) => (a(), u("div", {
                      key: g.id,
                      class: ie(["km-finding", `km-sev-${j(g)}`])
                    }, [
                      m(n(w), {
                        icon: n(Xn)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", Sd, [
                        r("div", Cd, [
                          r("span", Id, c(g.title), 1)
                        ]),
                        g.detail ? (a(), u("div", _d, c(g.detail), 1)) : b("", !0),
                        g.location ? (a(), u("div", $d, c(g.location), 1)) : b("", !0),
                        g.severity !== "critical" ? (a(), u("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: (x) => n(i).acknowledge(g)
                        }, [
                          m(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          O(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, xd)) : b("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((g) => g.severity !== "info") ? b("", !0) : (a(), u("p", Od, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), u("label", Ld, [
                    $e(r("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[14] || (d[14] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Ki, n(i).criticalConfirmed.value]
                    ]),
                    d[63] || (d[63] = r("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : b("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), u("details", zd, [
                  r("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  r("div", Ad, [
                    (a(!0), u(Z, null, le(n(i).notes.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: ie(["km-finding", `km-sev-${j(p)}`])
                    }, [
                      m(n(w), {
                        icon: n(Xn)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      r("div", Md, [
                        r("div", Td, [
                          r("span", Ed, c(p.title), 1)
                        ]),
                        p.detail ? (a(), u("div", Pd, c(p.detail), 1)) : b("", !0),
                        p.location ? (a(), u("div", Rd, c(p.location), 1)) : b("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "scan"]
              ]),
              $e(r("section", Dd, [
                r("div", Vd, [
                  m(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[65] || (d[65] = O(" Review & install", -1))
                ]),
                r("div", Bd, [
                  r("div", Fd, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).moduleCount.value), 1),
                    d[66] || (d[66] = r("span", null, "modules", -1))
                  ]),
                  r("div", Ud, [
                    m(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[67] || (d[67] = r("span", null, "configured", -1))
                  ]),
                  r("div", Hd, [
                    m(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    r("b", null, c(n(i).migrations.value.length), 1),
                    d[68] || (d[68] = r("span", null, "migrations", -1))
                  ]),
                  r("div", jd, [
                    m(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    r("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[69] || (d[69] = r("span", null, "scan findings", -1))
                  ])
                ]),
                r("div", Nd, [
                  d[72] || (d[72] = r("label", { class: "km-label" }, "Migration policy", -1)),
                  m(Ho, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), u("p", Kd, "This module requires setup. Installation completes after migrations and setup pass verification.")) : b("", !0),
                  n(i).migrations.value.length ? (a(), u("div", qd, [
                    (a(!0), u(Z, null, le(n(i).migrations.value, (p) => (a(), u("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      m(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      r("span", Wd, c(p.id), 1),
                      d[70] || (d[70] = r("span", { class: "km-grow" }, null, -1)),
                      r("span", Gd, c(p.status), 1)
                    ]))), 128))
                  ])) : b("", !0),
                  r("p", Zd, [
                    m(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[71] || (d[71] = O(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                r("details", Yd, [
                  d[75] || (d[75] = r("summary", null, "Advanced", -1)),
                  r("div", Xd, [
                    r("div", Jd, [
                      d[73] || (d[73] = r("span", null, "Installs as", -1)),
                      r("b", Qd, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    r("div", ec, [
                      d[74] || (d[74] = r("span", null, "Version", -1)),
                      r("b", tc, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), u("div", nc, [
                  r("div", oc, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), u(Z, { key: 0 }, [
                    d[76] || (d[76] = r("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), u("div", ic, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), u("div", sc, "No install steps are available for this preview."))
                  ], 64)) : (a(), u(Z, { key: 1 }, [
                    d[77] || (d[77] = r("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), u("div", ac, c(n(i).result.value.apply.message), 1)) : b("", !0)
                  ], 64))
                ])) : b("", !0),
                n(i).resultExecution.value.length ? (a(), u("div", lc, [
                  d[78] || (d[78] = r("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), u(Z, null, le(n(i).resultExecution.value, (p, g) => (a(), u("div", {
                    key: `${p.step}-${g}`,
                    class: ie(["km-ledger-row", D(p.status)])
                  }, [
                    r("span", rc, c(g + 1), 1),
                    r("span", uc, c(n(i).executionStepLabel(p)), 1),
                    r("span", dc, c(p.status), 1),
                    p.message ? (a(), u("span", cc, c(p.message), 1)) : b("", !0)
                  ], 2))), 128))
                ])) : b("", !0),
                n(i).resultError.value ? (a(), u("div", pc, [
                  n(i).resultCode.value ? (a(), u("span", fc, c(n(i).resultCode.value), 1)) : b("", !0),
                  O(c(n(i).resultError.value), 1)
                ])) : b("", !0)
              ], 512), [
                [dn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), yc = { class: "d-hero" }, kc = { class: "d-hero-icon" }, wc = { class: "km-grow km-min0" }, Sc = { class: "km-row-wrap" }, Cc = { class: "d-hero-name" }, Ic = { class: "d-ver" }, _c = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, $c = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, xc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Oc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, Lc = { class: "d-hero-org" }, zc = {
  key: 0,
  class: "d-hero-desc"
}, Ac = { class: "d-hero-actions" }, Mc = ["href"], Tc = ["href"], Ec = { class: "d-grid" }, Pc = { class: "d-side" }, Rc = { class: "d-block" }, Dc = { class: "d-row" }, Vc = { class: "d-row-v" }, Bc = {
  key: 0,
  class: "d-row"
}, Fc = { class: "d-row-v" }, Uc = {
  key: 1,
  class: "d-row"
}, Hc = ["title"], jc = {
  key: 2,
  class: "d-row"
}, Nc = { class: "d-row-v" }, Kc = {
  key: 3,
  class: "d-row"
}, qc = {
  key: 4,
  class: "d-row"
}, Wc = { class: "d-row-v" }, Gc = {
  key: 5,
  class: "d-row"
}, Zc = { class: "d-row-v" }, Yc = {
  key: 6,
  class: "d-row"
}, Xc = { class: "d-row-v" }, Jc = {
  key: 0,
  class: "d-block"
}, Qc = { class: "km-pills" }, ep = {
  key: 1,
  class: "d-block"
}, tp = { class: "km-dep-list" }, np = { class: "km-trunc" }, op = { class: "km-dim" }, ip = {
  key: 2,
  class: "d-block"
}, sp = { class: "km-pills" }, ap = { class: "d-main" }, lp = { class: "d-tabs" }, rp = ["disabled"], up = {
  key: 0,
  class: "km-dim"
}, dp = { class: "d-tab-body" }, cp = {
  key: 0,
  class: "km-loading"
}, pp = {
  key: 0,
  class: "d-empty"
}, fp = {
  key: 1,
  class: "rm"
}, mp = {
  key: 2,
  class: "km-stack-lg"
}, bp = { key: 0 }, hp = { class: "d-block-title d-accent" }, vp = { class: "km-dim" }, gp = { class: "km-2col" }, yp = { class: "d-field-i" }, kp = { class: "km-grow km-min0" }, wp = { class: "d-cfg-name" }, Sp = {
  key: 0,
  class: "d-cfg-desc"
}, Cp = { key: 1 }, Ip = { class: "d-block-title" }, _p = { class: "km-2col" }, $p = { class: "d-field-i d-field-i-req" }, xp = { class: "km-grow km-min0" }, Op = { class: "d-cfg-name" }, Lp = {
  key: 0,
  class: "d-cfg-desc"
}, zp = { class: "d-field-i d-field-i-req" }, Ap = { class: "km-grow km-min0" }, Mp = { class: "d-cfg-name" }, Tp = {
  key: 0,
  class: "d-cfg-desc"
}, Ep = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Pp = { class: "d-block-title" }, Rp = { key: 0 }, Dp = { class: "d-sub" }, Vp = { class: "km-pills" }, Bp = {
  key: 1,
  class: "km-muted"
}, Fp = {
  key: 1,
  class: "km-muted"
}, Up = {
  key: 2,
  class: "km-stack"
}, Hp = { class: "km-group-head" }, jp = { class: "km-dim" }, Np = { class: "km-2col" }, Kp = { class: "d-entry-name" }, qp = { class: "d-entry-id" }, Wp = {
  key: 0,
  class: "km-muted"
}, Gp = {
  key: 1,
  class: "d-vers"
}, Zp = { class: "d-ver-tag" }, Yp = {
  key: 0,
  class: "km-dim"
}, Xp = {
  key: 1,
  class: "km-dim km-inline"
}, Jp = {
  key: 2,
  class: "km-dim"
}, Qp = /* @__PURE__ */ Ut({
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
      selectedCanUninstall: f,
      selectedUninstallBlockedReason: h,
      detailUpdate: v,
      detailUninstall: k,
      detailInstall: C,
      closeDetail: $,
      versionMeta: S,
      detailTab: A,
      detailReadme: M,
      detailLoading: j,
      detailVersions: z,
      envVars: V,
      requirements: D,
      entryIcon: P,
      entryName: E,
      entryDesc: d,
      detailGroups: X
    } = t.page, p = N(() => t.page.selected.value);
    return (g, x) => {
      const pe = Me("wc-render-markdown");
      return a(), u("div", {
        class: "d-page",
        style: Ft({ "--accent": n(o) ? n(yn)(n(o)) : "var(--p-primary-color)" })
      }, [
        r("button", {
          class: "d-back",
          onClick: x[0] || (x[0] = //@ts-ignore
          (...H) => n($) && n($)(...H))
        }, [
          m(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          x[4] || (x[4] = O(" Back to modules ", -1))
        ]),
        r("header", yc, [
          r("div", kc, [
            m(n(w), {
              icon: n(o) ? n(tn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          r("div", wc, [
            r("div", Sc, [
              r("h2", Cc, c(p.value.label), 1),
              r("span", Ic, c(p.value.version || "—"), 1),
              n(mn)(n(o)) ? (a(), u("span", _c, "app")) : b("", !0),
              p.value.installed ? (a(), u("span", $c, "installed")) : b("", !0),
              n(s) ? (a(), u("span", xc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                x[5] || (x[5] = O(" private", -1))
              ])) : b("", !0),
              n(o)?.deprecated ? (a(), u("span", Oc, "deprecated")) : b("", !0)
            ]),
            r("div", Lc, c(p.value.component), 1),
            p.value.description ? (a(), u("p", zc, c(p.value.description), 1)) : b("", !0),
            r("div", Ac, [
              p.value.installed ? (a(), u(Z, { key: 0 }, [
                n(i) ? (a(), be(n(ue), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: n(v)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[6] || (x[6] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), be(n(ue), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(l) || void 0
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[7] || (x[7] = O(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(f) ? (a(), be(n(ue), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(k)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[8] || (x[8] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(h) ? (a(), be(n(ue), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(h)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    x[9] || (x[9] = O(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : b("", !0)
              ], 64)) : (a(), be(n(ue), {
                key: 1,
                size: "small",
                onClick: n(C)
              }, {
                default: ee(() => [
                  m(n(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  x[10] || (x[10] = O(" Install ", -1))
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
                m(n(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                x[11] || (x[11] = O(" Repository", -1))
              ], 8, Mc)) : b("", !0),
              n(o)?.homepage ? (a(), u("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                m(n(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                x[12] || (x[12] = O(" Homepage", -1))
              ], 8, Tc)) : b("", !0)
            ])
          ])
        ]),
        r("div", Ec, [
          r("aside", Pc, [
            r("section", Rc, [
              r("div", Dc, [
                m(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[13] || (x[13] = r("span", { class: "d-row-k" }, "Downloads", -1)),
                r("span", Vc, c(n(kn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), u("div", Bc, [
                m(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[14] || (x[14] = r("span", { class: "d-row-k" }, "Favorites", -1)),
                r("span", Fc, c(n(o).favorites_count), 1)
              ])) : b("", !0),
              n(o)?.license ? (a(), u("div", Uc, [
                m(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[15] || (x[15] = r("span", { class: "d-row-k" }, "License", -1)),
                r("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Hn)(n(o).license)), 9, Hc)
              ])) : b("", !0),
              n(o)?.type ? (a(), u("div", jc, [
                m(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[16] || (x[16] = r("span", { class: "d-row-k" }, "Type", -1)),
                r("span", Nc, c(n(o).type), 1)
              ])) : b("", !0),
              n(s) ? (a(), u("div", Kc, [
                m(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[17] || (x[17] = r("span", { class: "d-row-k" }, "Visibility", -1)),
                x[18] || (x[18] = r("span", { class: "d-row-v" }, "Private", -1))
              ])) : b("", !0),
              n(o)?.update_time ? (a(), u("div", qc, [
                m(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[19] || (x[19] = r("span", { class: "d-row-k" }, "Updated", -1)),
                r("span", Wc, c(n(jn)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : b("", !0),
              n(S)?.entry_count ? (a(), u("div", Gc, [
                m(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[20] || (x[20] = r("span", { class: "d-row-k" }, "Entries", -1)),
                r("span", Zc, c(n(S).entry_count), 1)
              ])) : b("", !0),
              n(S)?.size_bytes ? (a(), u("div", Yc, [
                m(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                x[21] || (x[21] = r("span", { class: "d-row-k" }, "Size", -1)),
                r("span", Xc, c(n(bn)(n(S).size_bytes)), 1)
              ])) : b("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), u("section", Jc, [
              x[22] || (x[22] = r("div", { class: "d-block-title" }, "Keywords", -1)),
              r("div", Qc, [
                (a(!0), u(Z, null, le(n(o).keywords, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.dependencies || []).length ? (a(), u("section", ep, [
              x[23] || (x[23] = r("div", { class: "d-block-title" }, "Dependencies", -1)),
              r("div", tp, [
                (a(!0), u(Z, null, le(n(S).dependencies, (H, te) => (a(), u("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  r("span", np, c(H.org) + "/" + c(H.name), 1),
                  r("span", op, c(H.version_constraint), 1)
                ]))), 128))
              ])
            ])) : b("", !0),
            (n(S)?.lua_modules || []).length ? (a(), u("section", ip, [
              x[24] || (x[24] = r("div", { class: "d-block-title" }, "Lua modules", -1)),
              r("div", sp, [
                (a(!0), u(Z, null, le(n(S).lua_modules, (H) => (a(), u("span", {
                  key: H,
                  class: "provides-pill"
                }, c(H), 1))), 128))
              ])
            ])) : b("", !0)
          ]),
          r("main", ap, [
            r("div", lp, [
              r("button", {
                class: ie(["d-tab", { active: n(A) === "readme" }]),
                disabled: !n(M) && !n(j),
                onClick: x[1] || (x[1] = (H) => A.value = "readme")
              }, "Readme", 10, rp),
              r("button", {
                class: ie(["d-tab", { active: n(A) === "overview" }]),
                onClick: x[2] || (x[2] = (H) => A.value = "overview")
              }, "Overview", 2),
              r("button", {
                class: ie(["d-tab", { active: n(A) === "versions" }]),
                onClick: x[3] || (x[3] = (H) => A.value = "versions")
              }, [
                x[25] || (x[25] = O("Versions ", -1)),
                n(z).length ? (a(), u("span", up, c(n(z).length), 1)) : b("", !0)
              ], 2)
            ]),
            r("div", dp, [
              n(j) ? (a(), u("div", cp, [
                m(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                x[26] || (x[26] = O(" Loading… ", -1))
              ])) : n(A) === "readme" ? (a(), u(Z, { key: 1 }, [
                n(M) ? (a(), u("article", fp, [
                  m(pe, { source: n(M) }, null, 8, ["source"])
                ])) : (a(), u("div", pp, [
                  m(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  x[27] || (x[27] = r("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(A) === "overview" ? (a(), u("div", mp, [
                n(V).length ? (a(), u("section", bp, [
                  r("div", hp, [
                    m(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    x[28] || (x[28] = O(" Environment ", -1)),
                    r("span", vp, c(n(V).length), 1)
                  ]),
                  x[29] || (x[29] = r("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  r("div", gp, [
                    (a(!0), u(Z, null, le(n(V), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-env"
                    }, [
                      r("span", yp, [
                        m(n(w), {
                          icon: n(P)(H, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      r("span", kp, [
                        r("span", wp, c(n(E)(H)), 1),
                        n(d)(H) ? (a(), u("span", Sp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                n(D).length || (n(S)?.requirements || []).length ? (a(), u("section", Cp, [
                  r("div", Ip, [
                    m(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    x[30] || (x[30] = O(" Requires", -1))
                  ]),
                  x[31] || (x[31] = r("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  r("div", _p, [
                    n(D).length ? (a(!0), u(Z, { key: 0 }, le(n(D), (H) => (a(), u("div", {
                      key: H.id,
                      class: "d-field d-field-req"
                    }, [
                      r("span", $p, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", xp, [
                        r("span", Op, c(n(E)(H)), 1),
                        n(d)(H) ? (a(), u("span", Lp, c(n(d)(H)), 1)) : b("", !0)
                      ])
                    ]))), 128)) : (a(!0), u(Z, { key: 1 }, le(n(S).requirements, (H, te) => (a(), u("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      r("span", zp, [
                        m(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      r("span", Ap, [
                        r("span", Mp, c(H.name), 1),
                        H.description ? (a(), u("span", Tp, c(H.description), 1)) : b("", !0),
                        H.default ? (a(), u("span", Ep, "default: " + c(H.default), 1)) : b("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : b("", !0),
                r("section", null, [
                  r("div", Pp, [
                    m(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    x[32] || (x[32] = O(" Provides", -1))
                  ]),
                  p.value.installed ? n(X).length ? (a(), u("div", Up, [
                    (a(!0), u(Z, null, le(n(X), (H) => (a(), u("div", {
                      key: H.key
                    }, [
                      r("div", Hp, [
                        m(n(w), {
                          icon: H.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        O(" " + c(H.label) + " ", 1),
                        r("span", jp, c(H.items.length), 1)
                      ]),
                      r("div", Np, [
                        (a(!0), u(Z, null, le(H.items, (te) => (a(), u("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          r("div", Kp, c(te.meta && te.meta.title || n(E)(te)), 1),
                          r("div", qp, c(te.id), 1)
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), u("p", Fp, "No registry entries.")) : (a(), u("div", Rp, [
                    (n(S)?.entry_kinds || []).length ? (a(), u(Z, { key: 0 }, [
                      r("p", Dp, "Publishes " + c(n(S).entry_count || n(S).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      r("div", Vp, [
                        (a(!0), u(Z, null, le(n(S).entry_kinds, (H) => (a(), u("span", {
                          key: H,
                          class: "provides-pill"
                        }, c(H), 1))), 128))
                      ])
                    ], 64)) : (a(), u("p", Bp, [...x[33] || (x[33] = [
                      O("See the ", -1),
                      r("strong", null, "Readme", -1),
                      O(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), u(Z, { key: 3 }, [
                n(z).length ? (a(), u("div", Gp, [
                  (a(!0), u(Z, null, le(n(z), (H) => (a(), u("div", {
                    key: H.version,
                    class: "d-ver-row"
                  }, [
                    r("span", Zp, c(H.version), 1),
                    H.create_time ? (a(), u("span", Yp, c(n(jn)(H.create_time, { maxUnit: "year" })), 1)) : b("", !0),
                    x[34] || (x[34] = r("span", { class: "km-grow" }, null, -1)),
                    H.download_count ? (a(), u("span", Xp, [
                      m(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      O(" " + c(n(kn)(H.download_count)), 1)
                    ])) : b("", !0),
                    H.size_bytes ? (a(), u("span", Jp, c(n(bn)(H.size_bytes)), 1)) : b("", !0)
                  ]))), 128))
                ])) : (a(), u("p", Wp, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), ef = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, tf = { class: "km-first-boot-title" }, nf = {
  key: 0,
  class: "km-first-boot-msg"
}, of = { class: "km-first-boot-list" }, sf = { class: "km-first-boot-name" }, af = { class: "km-first-boot-state" }, lf = {
  key: 0,
  class: "km-first-boot-msg"
}, rf = {
  key: 1,
  class: "km-first-boot-msg"
}, uf = {
  key: 2,
  class: "km-first-boot-msg"
}, df = {
  key: 3,
  class: "km-first-boot-msg"
}, Ko = 3e3, cf = /* @__PURE__ */ Ut({
  __name: "FirstBootStatus",
  setup(e) {
    const t = yo(Kn), o = F(null);
    let s, i = !1, l = !1, f = Ko;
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
        const $ = C.retryable === !1 && C.modules.length === 0;
        C.configured && C.status !== "completed" && !$ ? (l = !0, f = C.status === "failed" ? Math.min(3e4, f * 2) : Ko, s = setTimeout(k, f)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(k, f), f = Math.min(3e4, f * 2);
      }
    }
    return Nn(k), vo(() => {
      i = !0, s && clearTimeout(s);
    }), (C, $) => o.value?.configured && o.value.status !== "completed" ? (a(), u("section", ef, [
      r("p", tf, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), u("p", nf, c(o.value.message), 1)) : b("", !0),
      r("ul", of, [
        (a(!0), u(Z, null, le(o.value.modules, (S) => (a(), u("li", {
          key: S.component,
          class: "km-first-boot-item"
        }, [
          m(n(w), {
            icon: h[S.status],
            class: ie(["km-i", S.status === "installing" && "spin", `km-first-boot-${S.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          r("span", sf, c(S.component), 1),
          r("span", af, c(v[S.status]), 1),
          S.message ? (a(), u("span", lf, c(S.message), 1)) : b("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), u("p", rf, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), u("p", uf, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), u("p", df, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : b("", !0)
    ])) : b("", !0);
  }
}), pf = { class: "km" }, ff = {
  key: 1,
  class: "km-loading km-center km-initial-loading",
  role: "status",
  "aria-live": "polite"
}, mf = {
  key: 2,
  class: "km-denied"
}, bf = { class: "km-denied-box" }, hf = {
  key: 3,
  class: "km-scroll"
}, vf = {
  key: 1,
  class: "km-list"
}, gf = { class: "km-sec-bar km-sec-bar-toolbar" }, yf = { class: "km-controls" }, kf = {
  key: 0,
  class: "km-btn-count"
}, wf = { class: "km-hub-auth-panel" }, Sf = { class: "km-hub-auth-row" }, Cf = {
  key: 0,
  class: "km-hub-auth-meta"
}, If = {
  key: 1,
  class: "km-hub-auth-meta"
}, _f = {
  key: 2,
  class: "km-hub-auth-orgs"
}, $f = { class: "km-hub-auth-org-name" }, xf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Of = { class: "km-hub-auth-hint" }, Lf = ["href"], zf = { class: "km-hub-auth-actions" }, Af = {
  key: 0,
  class: "km-msg km-msg-err",
  role: "alert"
}, Mf = { key: 0 }, Tf = {
  key: 1,
  class: "km-msg km-msg-err"
}, Ef = {
  key: 2,
  class: "km-msg"
}, Pf = {
  key: 3,
  class: "km-msg km-msg-err"
}, Rf = {
  key: 4,
  class: "km-loading km-center"
}, Df = { key: 0 }, Vf = { class: "hub-section-head" }, Bf = { class: "feat-grid" }, Ff = ["onClick"], Uf = { class: "feat-icon" }, Hf = { class: "feat-body" }, jf = { class: "km-row-wrap" }, Nf = { class: "feat-name" }, Kf = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, qf = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Wf = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, Gf = { class: "feat-org" }, Zf = {
  key: 0,
  class: "feat-desc"
}, Yf = { class: "feat-meta" }, Xf = { class: "meta-pill" }, Jf = { class: "meta-pill" }, Qf = ["title"], em = { class: "hub-section-head" }, tm = { class: "hub-section-title" }, nm = { class: "hub-section-sub" }, om = { class: "mod-grid" }, im = ["onClick"], sm = { class: "mod-icon" }, am = { class: "mod-body" }, lm = { class: "km-row-wrap" }, rm = { class: "mod-name" }, um = { class: "mod-version" }, dm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, cm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, pm = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, fm = { class: "mod-org" }, mm = {
  key: 0,
  class: "mod-desc"
}, bm = { class: "mod-foot" }, hm = { class: "foot-stat" }, vm = {
  key: 0,
  class: "foot-stat"
}, gm = ["title"], ym = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, km = {
  key: 6,
  class: "km-empty"
}, wm = { class: "km-muted" }, Sm = { class: "km-mono" }, Cm = {
  key: 7,
  class: "km-empty"
}, Im = {
  key: 8,
  class: "km-empty"
}, _m = { class: "km-muted" }, $m = { class: "km-mono" }, xm = {
  key: 0,
  class: "km-installed"
}, Om = ["aria-expanded"], Lm = { class: "km-sub" }, zm = {
  key: 0,
  class: "km-update-count"
}, Am = {
  key: 1,
  class: "km-update-count"
}, Mm = {
  key: 0,
  class: "km-msg km-msg-err km-mb"
}, Tm = {
  key: 1,
  class: "inst-toolbar"
}, Em = {
  key: 2,
  class: "inst-list"
}, Pm = ["onClick"], Rm = { class: "inst-icon" }, Dm = { class: "km-grow km-min0" }, Vm = { class: "km-row-tight" }, Bm = { class: "inst-name" }, Fm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, Um = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Hm = {
  key: 2,
  class: "km-chip"
}, jm = ["title"], Nm = { class: "inst-id" }, Km = {
  key: 0,
  class: "km-dim"
}, qm = {
  key: 0,
  class: "inst-update-msg"
}, Wm = { class: "inst-ver" }, Gm = { class: "inst-migs" }, Zm = { class: "inst-actions" }, Ym = ["disabled", "aria-label", "onClick"], Xm = ["disabled", "aria-label", "onClick"], Jm = ["title", "aria-label"], Qm = ["aria-label", "onClick"], eb = ["title", "aria-label"], tb = {
  key: 3,
  class: "km-empty inst-empty"
}, nb = { class: "km-modal-body" }, ob = { class: "km-uninstall-target" }, ib = { class: "km-mono" }, sb = { class: "km-dim" }, ab = {
  key: 0,
  class: "km-msg km-msg-err"
}, lb = {
  key: 0,
  class: "km-code"
}, rb = {
  key: 1,
  class: "km-mt"
}, ub = {
  key: 1,
  class: "km-msg km-msg-info"
}, db = {
  key: 2,
  class: "km-running"
}, cb = {
  key: 3,
  class: "km-uninstall-preview"
}, pb = {
  key: 0,
  class: "km-msg"
}, fb = {
  key: 1,
  class: "km-preview-block"
}, mb = { class: "km-mono" }, bb = { class: "km-dim" }, hb = {
  key: 2,
  class: "km-preview-block"
}, vb = { class: "km-mono" }, gb = { class: "km-dim" }, yb = {
  key: 3,
  class: "km-preview-block"
}, kb = { class: "km-mono" }, wb = { class: "km-dim" }, Sb = {
  key: 4,
  class: "km-ledger"
}, Cb = { class: "km-ledger-step" }, Ib = { class: "km-grow" }, _b = { class: "km-chip" }, $b = {
  key: 0,
  class: "km-ledger-msg"
}, xb = {
  key: 5,
  class: "km-running"
}, Ob = { class: "km-grow km-running-label" }, Lb = { class: "km-dim" }, zb = /* @__PURE__ */ Ut({
  __name: "modules",
  setup(e) {
    const t = Zl(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: f,
      statusBanner: h,
      hubConnected: v,
      hubStatus: k,
      hubToken: C,
      showTokenPanel: $,
      hubConnecting: S,
      hubError: A,
      hubOrgs: M,
      hubIdentity: j,
      hubTokenStored: z,
      hubTokenExpired: V,
      hubTokenIcon: D,
      hubTokenButtonLabel: P,
      hubExpiry: E,
      saveHubToken: d,
      clearHubToken: X,
      selected: p,
      selectedModule: g,
      detailReadme: x,
      detailLoading: pe,
      detailTab: H,
      detailVersions: te,
      envVars: q,
      requirements: G,
      detailGroups: ae,
      versionMeta: T,
      selectedCanUpdate: U,
      selectedUpdateDisabledReason: Y,
      selectedCanUninstall: ne,
      selectedIsPrivate: J,
      selectedUninstallBlockedReason: se,
      entryName: he,
      entryDesc: ve,
      entryIcon: Re,
      openDetail: qe,
      closeDetail: Ht,
      detailInstall: Et,
      detailUpdate: De,
      detailUninstall: jt,
      installed: ft,
      installedFilter: We,
      installedKindFilter: mt,
      installedTotal: Je,
      updateScanLoading: Qe,
      updateAllRunning: Ge,
      updateAllError: at,
      availableUpdates: xe,
      installedLoading: Ve,
      installedError: bt,
      installedOpen: Be,
      catalog: Pt,
      catalogLoading: I,
      catalogError: L,
      catalogInstalledTotal: B,
      visibleCatalogInstalled: Q,
      browseFilter: oe,
      sortBy: ce,
      availableItems: fe,
      featured: Le,
      sortedItems: et,
      visibleInstalled: Oe,
      catalogItemFor: ht,
      installedAccent: vt,
      installedIcon: Fe,
      installedIsRoot: ge,
      installedIsPrivate: gt,
      installedRole: yt,
      installedUsedBy: ke,
      installedCanUpdate: Ue,
      installedUpdateDisabledReason: tt,
      installedCanUninstall: on,
      installedUninstallDisabledReason: Rt,
      installedMigrationSummary: Nt,
      updateInfoForDep: nt,
      updateStatusLabel: sn,
      updateStatusIcon: Dt,
      updateStatusBusy: lt,
      scanInstalledUpdates: an,
      updateInstalledDependency: He,
      updateAllAvailable: Ze,
      refreshAll: kt,
      installTarget: Ce,
      closeInstallDialog: wt,
      onInstallChanged: St,
      openUpdateDialog: ln,
      uninstallDialogOpen: ot,
      uninstallDep: Ct,
      uninstallPolicy: rt,
      uninstallRunning: ze,
      uninstallPreviewLoading: Ae,
      uninstallPreview: Se,
      uninstallExecution: it,
      uninstallCode: je,
      uninstallError: It,
      uninstallRequiredBy: Kt,
      uninstallBlockedReason: Ot,
      uninstallActionBlockedReason: Ne,
      uninstallPhase: Ke,
      uninstallElapsedSec: Lt,
      openUninstallDialog: qt,
      previewUninstall: _t,
      executionStepLabel: Wt,
      runUninstall: zt
    } = t, Gt = F(null);
    return ($t, _) => (a(), u("div", pf, [
      n(h) ? (a(), u("div", {
        key: 0,
        class: ie(["km-banner", n(h).kind === "ok" ? "km-banner-ok" : "km-banner-err"])
      }, c(n(h).message), 3)) : b("", !0),
      n(l) ? (a(), u("div", ff, [
        m(n(w), {
          icon: "tabler:loader-2",
          class: "km-i spin",
          "aria-hidden": "true"
        }),
        _[12] || (_[12] = O(" Loading modules… ", -1))
      ])) : n(f) ? (a(), u("div", mf, [
        r("div", bf, [
          m(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          _[13] || (_[13] = r("p", { class: "km-denied-title" }, "Admins only", -1)),
          _[14] || (_[14] = r("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), u("div", hf, [
        n(p) ? (a(), be(Qp, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), u("div", vf, [
          m(cf),
          r("section", null, [
            r("div", gf, [
              r("div", yf, [
                m(n(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Ve) || n(I),
                  onClick: n(kt)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ve) || n(I) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(Ve) || n(I)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[15] || (_[15] = O(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(ue), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Qe) || n(Ge) || n(Ve) || n(Je) === 0,
                  onClick: n(an)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Qe) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(Qe) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[16] || (_[16] = O(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                m(n(ue), {
                  size: "small",
                  disabled: n(Ge) || n(Qe) || n(xe).length === 0,
                  onClick: n(Ze)
                }, {
                  default: ee(() => [
                    m(n(w), {
                      icon: n(Ge) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ge) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    _[17] || (_[17] = O(" Update all ", -1)),
                    n(xe).length ? (a(), u("span", kf, c(n(xe).length), 1)) : b("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                $e(r("input", {
                  "onUpdate:modelValue": _[0] || (_[0] = (y) => At(oe) ? oe.value = y : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [Mn, n(oe)]
                ]),
                m(n(Tn), {
                  modelValue: n(ce),
                  "onUpdate:modelValue": _[1] || (_[1] = (y) => At(ce) ? ce.value = y : null),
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
                r("div", {
                  ref_key: "anchorEl",
                  ref: Gt,
                  class: "km-hub-auth"
                }, [
                  m(n(ue), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(V) ? "warn" : void 0,
                    outlined: n(v) || n(V),
                    disabled: n(S),
                    onClick: _[2] || (_[2] = (y) => $.value = !n($))
                  }, {
                    default: ee(() => [
                      m(n(w), {
                        icon: n(D),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      O(" " + c(n(P)) + " ", 1),
                      m(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  m(vi, {
                    open: n($),
                    "onUpdate:open": _[5] || (_[5] = (y) => At($) ? $.value = y : null),
                    anchor: Gt.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      r("div", wf, [
                        _[21] || (_[21] = r("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(z) ? (a(), u("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(V) && "is-expired"])
                        }, [
                          r("div", Sf, [
                            m(n(w), {
                              icon: n(V) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(V) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            r("span", null, [
                              O(c(n(V) ? "Token expired" : "Token active"), 1),
                              n(j) ? (a(), u(Z, { key: 0 }, [
                                _[18] || (_[18] = O(" — ", -1)),
                                r("strong", null, c(n(j)), 1)
                              ], 64)) : b("", !0)
                            ])
                          ]),
                          n(k)?.registry ? (a(), u("div", Cf, c(n(k).registry), 1)) : b("", !0),
                          n(E) ? (a(), u("div", If, "Expires " + c(n(E)), 1)) : b("", !0),
                          n(M).length ? (a(), u("div", _f, [
                            _[19] || (_[19] = r("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), u(Z, null, le(n(M), (y) => (a(), u("div", {
                              key: y.id || y.name,
                              class: "km-hub-auth-org"
                            }, [
                              m(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              r("span", $f, c(y.display_name || y.name), 1),
                              y.role ? (a(), u("span", xf, c(y.role), 1)) : b("", !0)
                            ]))), 128))
                          ])) : b("", !0)
                        ], 2)) : b("", !0),
                        r("p", Of, [
                          O(c(n(z) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(z) ? (a(), u(Z, { key: 0 }, [
                            O("create a new one")
                          ], 64)) : b("", !0),
                          r("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(z) ? "↗" : "Create one →"), 9, Lf)
                        ]),
                        $e(r("input", {
                          "onUpdate:modelValue": _[3] || (_[3] = (y) => At(C) ? C.value = y : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: _[4] || (_[4] = qi(
                            //@ts-ignore
                            (...y) => n(d) && n(d)(...y),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [Mn, n(C)]
                        ]),
                        r("div", zf, [
                          m(n(ue), {
                            size: "small",
                            disabled: n(S),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              m(n(w), {
                                icon: n(S) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(S) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              O(" " + c(n(S) ? "Saving…" : n(z) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(z) ? (a(), be(n(ue), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(X)
                          }, {
                            default: ee(() => [
                              m(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              _[20] || (_[20] = O(" Clear ", -1))
                            ]),
                            _: 1
                          }, 8, ["onClick"])) : b("", !0)
                        ])
                      ])
                    ]),
                    _: 1
                  }, 8, ["open", "anchor"])
                ], 512)
              ])
            ]),
            n(at) ? (a(), u("div", Af, [
              O(c(n(at).message) + " ", 1),
              n(at).code ? (a(), u("code", Mf, "(" + c(n(at).code) + ")", 1)) : b("", !0)
            ])) : b("", !0),
            n(A) ? (a(), u("div", Tf, c(n(A)), 1)) : b("", !0),
            !n(v) && n(V) ? (a(), u("div", Ef, "Your Wippy Hub token is expired.")) : b("", !0),
            n(L) ? (a(), u("div", Pf, c(n(L)), 1)) : b("", !0),
            n(I) || n(Ve) ? (a(), u("div", Rf, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin",
                "aria-hidden": "true"
              }),
              _[22] || (_[22] = O(" Loading modules… ", -1))
            ])) : n(fe).length > 0 ? (a(), u(Z, { key: 5 }, [
              n(Le).length ? (a(), u("div", Df, [
                r("div", Vf, [
                  m(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  _[23] || (_[23] = r("span", { class: "hub-section-title" }, "Most popular", -1)),
                  _[24] || (_[24] = r("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                r("div", Bf, [
                  (a(!0), u(Z, null, le(n(Le), (y) => (a(), u("button", {
                    key: "f" + n(Un)(y),
                    class: "feat-card",
                    style: Ft({ "--accent": n(yn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    _[26] || (_[26] = r("span", { class: "feat-strip" }, null, -1)),
                    r("span", Uf, [
                      m(n(w), {
                        icon: n(tn)(y),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", Hf, [
                      r("span", jf, [
                        r("span", Nf, c(n(en)(y)), 1),
                        n(mn)(y) ? (a(), u("span", Kf, "app")) : b("", !0),
                        n(gn)(y) ? (a(), u("span", qf, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[25] || (_[25] = O(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", Wf, "deprecated")) : b("", !0)
                      ]),
                      r("span", Gf, c(n(Dn)(y)), 1),
                      y.description ? $e((a(), u("span", Zf, [
                        O(c(y.description), 1)
                      ])), [
                        [n(pn)]
                      ]) : b("", !0),
                      r("span", Yf, [
                        r("span", Xf, [
                          m(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.latest_version || "?"), 1)
                        ]),
                        r("span", Jf, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(kn)(y.total_downloads)), 1)
                        ]),
                        y.license ? $e((a(), u("span", {
                          key: 0,
                          class: "meta-pill",
                          title: y.license
                        }, [
                          m(n(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(Hn)(y.license)), 1)
                        ], 8, Qf)), [
                          [n(pn)]
                        ]) : b("", !0)
                      ])
                    ])
                  ], 12, Ff))), 128))
                ])
              ])) : b("", !0),
              r("div", {
                class: ie(n(Le).length ? "km-mt-sm" : "")
              }, [
                r("div", em, [
                  m(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  r("span", tm, c(n(Le).length ? "All modules" : "Available"), 1),
                  r("span", nm, c(n(fe).length) + " available", 1)
                ]),
                r("div", om, [
                  (a(!0), u(Z, null, le(n(et), (y) => (a(), u("button", {
                    key: n(Un)(y),
                    class: "mod-card",
                    style: Ft({ "--accent": n(yn)(y) }),
                    onClick: (Ye) => n(qe)(y)
                  }, [
                    r("span", sm, [
                      m(n(w), {
                        icon: n(tn)(y),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    r("span", am, [
                      r("span", lm, [
                        r("span", rm, c(n(en)(y)), 1),
                        r("span", um, c(y.latest_version || "—"), 1),
                        n(mn)(y) ? (a(), u("span", dm, "app")) : b("", !0),
                        n(gn)(y) ? (a(), u("span", cm, [
                          m(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          _[27] || (_[27] = O(" private", -1))
                        ])) : b("", !0),
                        y.deprecated ? (a(), u("span", pm, "deprecated")) : b("", !0)
                      ]),
                      r("span", fm, c(n(Dn)(y)), 1),
                      y.description ? $e((a(), u("span", mm, [
                        O(c(y.description), 1)
                      ])), [
                        [n(pn)]
                      ]) : b("", !0),
                      r("span", bm, [
                        r("span", hm, [
                          m(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(n(kn)(y.total_downloads)), 1)
                        ]),
                        y.favorites_count ? (a(), u("span", vm, [
                          m(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          O(" " + c(y.favorites_count), 1)
                        ])) : b("", !0),
                        y.license ? (a(), u("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: y.license
                        }, c(n(Hn)(y.license)), 9, gm)) : b("", !0),
                        y.update_time ? (a(), u("span", ym, c(n(jn)(y.update_time, { maxUnit: "year" })), 1)) : b("", !0)
                      ])
                    ])
                  ], 12, im))), 128))
                ])
              ], 2)
            ], 64)) : !n(L) && n(Pt).length === 0 ? (a(), u("div", km, [
              m(n(w), {
                icon: "tabler:package-off",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", wm, [
                _[28] || (_[28] = O(" No modules tagged ", -1)),
                r("code", Sm, c(n(o)), 1),
                _[29] || (_[29] = O(" are published yet. ", -1))
              ])
            ])) : !n(L) && n(oe) ? (a(), u("div", Cm, [..._[30] || (_[30] = [
              r("p", { class: "km-muted" }, "No available modules match this filter.", -1)
            ])])) : n(L) ? b("", !0) : (a(), u("div", Im, [
              m(n(w), {
                icon: "tabler:circle-check",
                class: "km-i-xl km-dim km-block",
                "aria-hidden": "true"
              }),
              r("p", _m, [
                _[31] || (_[31] = O(" All ", -1)),
                r("code", $m, c(n(o)), 1),
                _[32] || (_[32] = O(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(ft).length > 0 || n(bt) ? (a(), u("section", xm, [
            r("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Be),
              onClick: _[6] || (_[6] = (y) => Be.value = !n(Be))
            }, [
              m(n(w), {
                icon: n(Be) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              _[33] || (_[33] = r("span", { class: "km-h2" }, "Installed", -1)),
              r("span", Lm, [
                O(c(n(Oe).length), 1),
                n(Oe).length !== n(Je) ? (a(), u(Z, { key: 0 }, [
                  O(" of " + c(n(Je)), 1)
                ], 64)) : b("", !0),
                O(" module" + c(n(Oe).length === 1 ? "" : "s"), 1)
              ]),
              n(B) > 0 && n(B) !== n(Je) ? (a(), u("span", zm, c(n(Q)) + " of " + c(n(B)) + " hub module" + c(n(B) === 1 ? "" : "s"), 1)) : b("", !0),
              n(xe).length ? (a(), u("span", Am, c(n(xe).length) + " update" + c(n(xe).length === 1 ? "" : "s"), 1)) : b("", !0)
            ], 8, Om),
            n(Be) ? (a(), u(Z, { key: 0 }, [
              n(bt) ? (a(), u("div", Mm, c(n(bt)), 1)) : b("", !0),
              n(ft).length > 0 ? (a(), u("div", Tm, [
                $e(r("input", {
                  "onUpdate:modelValue": _[7] || (_[7] = (y) => At(We) ? We.value = y : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [Mn, n(We)]
                ]),
                m(n(Tn), {
                  modelValue: n(mt),
                  "onUpdate:modelValue": _[8] || (_[8] = (y) => At(mt) ? mt.value = y : null),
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
              n(Oe).length > 0 ? (a(), u("div", Em, [
                (a(!0), u(Z, null, le(n(Oe), (y) => (a(), u("button", {
                  key: y.id,
                  class: "inst-row",
                  style: Ft({ "--accent": n(vt)(y) }),
                  onClick: (Ye) => n(qe)(y)
                }, [
                  _[35] || (_[35] = r("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  r("div", Rm, [
                    m(n(w), {
                      icon: n(Fe)(y),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  r("div", Dm, [
                    r("div", Vm, [
                      $e((a(), u("span", Bm, [
                        O(c(y.component), 1)
                      ])), [
                        [n(pn)]
                      ]),
                      n(mn)(n(ht)(y.component)) ? (a(), u("span", Fm, "app")) : b("", !0),
                      r("span", {
                        class: ie(n(ge)(y) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(yt)(y)), 3),
                      n(gt)(y) ? (a(), u("span", Um, [
                        m(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        _[34] || (_[34] = O(" private", -1))
                      ])) : b("", !0),
                      y.source ? (a(), u("span", Hm, c(y.source), 1)) : b("", !0),
                      n(nt)(y) && n(nt)(y)?.status !== "current" ? (a(), u("span", {
                        key: 3,
                        class: ie(["inst-update", n(nt)(y)?.status]),
                        title: n(nt)(y)?.message || ""
                      }, [
                        m(n(w), {
                          icon: n(Dt)(y),
                          class: ie(["km-i-xs", n(lt)(y) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        O(" " + c(n(sn)(y)), 1)
                      ], 10, jm)) : b("", !0)
                    ]),
                    $e((a(), u("div", Nm, [
                      O(c(y.id) + " ", 1),
                      n(ke)(y) ? (a(), u("span", Km, " · " + c(n(ke)(y)), 1)) : b("", !0)
                    ])), [
                      [n(pn)]
                    ]),
                    n(nt)(y)?.message ? (a(), u("div", qm, c(n(nt)(y)?.message), 1)) : b("", !0)
                  ]),
                  r("span", Wm, c(n(ct)(y)), 1),
                  r("span", Gm, c(n(Nt)(y)), 1),
                  r("div", Zm, [
                    n(nt)(y)?.status === "available" || n(lt)(y) ? (a(), u("button", {
                      key: 0,
                      class: "km-icon-btn",
                      disabled: n(lt)(y) || n(Ge),
                      "aria-label": `Update ${y.component}`,
                      onClick: An((Ye) => n(He)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: n(Dt)(y),
                        class: ie(["km-i", n(lt)(y) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, Ym)) : n(Ue)(y) ? (a(), u("button", {
                      key: 1,
                      class: "km-icon-btn",
                      disabled: n(Ge),
                      "aria-label": `Open update planner for ${y.component}`,
                      onClick: An((Ye) => n(ln)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Xm)) : (a(), u("button", {
                      key: 2,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(tt)(y),
                      "aria-label": `Cannot update ${y.component}: ${n(tt)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Jm)),
                    n(on)(y) ? (a(), u("button", {
                      key: 3,
                      class: "km-icon-btn km-danger",
                      "aria-label": `Uninstall ${y.component}`,
                      onClick: An((Ye) => n(qt)(y), ["stop"])
                    }, [
                      m(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, Qm)) : (a(), u("button", {
                      key: 4,
                      class: "km-icon-btn",
                      disabled: "",
                      title: n(Rt)(y),
                      "aria-label": `Cannot uninstall ${y.component}: ${n(Rt)(y)}`
                    }, [
                      m(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, eb))
                  ]),
                  m(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Pm))), 128))
              ])) : n(ft).length > 0 ? (a(), u("div", tb, [
                m(n(w), {
                  icon: "tabler:filter-off",
                  class: "km-i-xl km-dim km-block",
                  "aria-hidden": "true"
                }),
                _[36] || (_[36] = r("p", { class: "km-muted" }, "No installed modules match this filter.", -1))
              ])) : b("", !0)
            ], 64)) : b("", !0)
          ])) : b("", !0)
        ]))
      ])),
      n(Ce) ? (a(), be(gc, {
        key: 4,
        open: !0,
        mode: n(Ce).mode,
        component: n(Ce).component,
        version: n(Ce).version,
        "current-id": n(Ce).currentId,
        "catalog-item": n(Ce).catalogItem,
        "installed-dep": n(Ce).installedDep,
        onClose: n(wt),
        onChanged: n(St)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : b("", !0),
      m(n(ai), {
        visible: n(ot),
        "onUpdate:visible": _[11] || (_[11] = (y) => At(ot) ? ot.value = y : null),
        modal: "",
        closable: !n(ze),
        "dismissable-mask": !n(ze),
        "close-on-escape": !n(ze),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [..._[37] || (_[37] = [
          r("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          m(n(ue), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(ze),
            onClick: _[10] || (_[10] = (y) => ot.value = !1)
          }, {
            default: ee(() => [..._[50] || (_[50] = [
              O("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          m(n(ue), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(ze) || n(Ae),
            onClick: n(_t)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(Ae) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(Ae) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[51] || (_[51] = O(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          m(n(ue), {
            size: "small",
            severity: "danger",
            disabled: !!n(Ne),
            title: n(Ne) || void 0,
            onClick: n(zt)
          }, {
            default: ee(() => [
              m(n(w), {
                icon: n(ze) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(ze) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              _[52] || (_[52] = O(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          r("div", nb, [
            r("p", ob, [
              _[38] || (_[38] = O(" Uninstall ", -1)),
              r("code", ib, c(n(Ct)?.component), 1),
              r("span", sb, "(" + c(n(Ct)?.id) + ")", 1)
            ]),
            r("div", null, [
              _[39] || (_[39] = r("label", { class: "km-label" }, "Migration policy", -1)),
              m(n(Tn), {
                modelValue: n(rt),
                "onUpdate:modelValue": _[9] || (_[9] = (y) => At(rt) ? rt.value = y : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              _[40] || (_[40] = r("p", { class: "km-req-desc" }, [
                O("Default "),
                r("code", { class: "km-mono" }, "block"),
                O(". Choose "),
                r("code", { class: "km-mono" }, "down"),
                O(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(It) ? (a(), u("div", ab, [
              n(je) ? (a(), u("span", lb, c(n(je)), 1)) : b("", !0),
              O(c(n(It)) + " ", 1),
              n(Kt).length ? (a(), u("div", rb, "required by: " + c(n(Kt).join(", ")), 1)) : b("", !0)
            ])) : b("", !0),
            n(Ot) ? (a(), u("div", ub, [
              _[41] || (_[41] = r("strong", null, "Uninstall blocked:", -1)),
              O(" " + c(n(Ot)), 1)
            ])) : b("", !0),
            n(Ae) ? (a(), u("div", db, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              _[42] || (_[42] = r("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Se) ? (a(), u("div", cb, [
              n(Se).warnings?.length ? (a(), u("div", pb, [
                (a(!0), u(Z, null, le(n(Se).warnings, (y) => (a(), u("div", { key: y }, c(y), 1))), 128))
              ])) : b("", !0),
              n(Se).removed?.length ? (a(), u("div", fb, [
                _[44] || (_[44] = r("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), u(Z, null, le(n(Se).removed, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  r("span", mb, c(y.name || y.component), 1),
                  _[43] || (_[43] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", bb, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(Se).kept?.length ? (a(), u("div", hb, [
                _[46] || (_[46] = r("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), u(Z, null, le(n(Se).kept, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", vb, c(y.name || y.component), 1),
                  _[45] || (_[45] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", gb, c(y.version), 1)
                ]))), 128))
              ])) : b("", !0),
              n(Se).kept_under_uncertainty?.length ? (a(), u("div", yb, [
                _[48] || (_[48] = r("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), u(Z, null, le(n(Se).kept_under_uncertainty, (y) => (a(), u("div", {
                  key: y.name || y.component,
                  class: "km-preview-row"
                }, [
                  m(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  r("span", kb, c(y.name || y.component), 1),
                  _[47] || (_[47] = r("span", { class: "km-grow" }, null, -1)),
                  r("span", wb, c(y.reason || y.version), 1)
                ]))), 128))
              ])) : b("", !0)
            ])) : b("", !0),
            n(it).length ? (a(), u("div", Sb, [
              _[49] || (_[49] = r("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), u(Z, null, le(n(it), (y, Ye) => (a(), u("div", {
                key: `${y.step}-${Ye}`,
                class: ie(["km-ledger-row", y.status === "failed" || y.status === "rollback_failed" ? "km-ledger-bad" : y.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                r("span", Cb, c(Ye + 1), 1),
                r("span", Ib, c(n(Wt)(y)), 1),
                r("span", _b, c(y.status), 1),
                y.message ? (a(), u("span", $b, c(y.message), 1)) : b("", !0)
              ], 2))), 128))
            ])) : b("", !0),
            n(ze) ? (a(), u("div", xb, [
              m(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              r("span", Ob, c(n(Ke)), 1),
              r("span", Lb, c(n(Lt)) + "s", 1)
            ])) : b("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Db = {
  rootComponent: zb,
  plugins: [Ui]
};
export {
  Db as mountConfig
};
//# sourceMappingURL=lazy-mount-CSbJVIFW.js.map
