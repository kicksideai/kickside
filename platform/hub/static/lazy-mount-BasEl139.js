import { s as Et, B as Ot, a as Yo, b as Jt, c as an, f as ct, R as ko, L as Xo, d as Te, v as Xt, e as xi, U as $i, I as xo, g as Oi, r as Jo, h as Li, i as Qo, j as ei, C as zi, k as Ai, S as ti, _ as Mi, x as en, m as Ti, z as ni, n as Vn, o as cn, T as pn, F as Ei, M as $o, p as Pi, q as Ri, Y as Di, t as Vi, u as Bi, D as Fi, O as Ui, $ as Hi, J as ji, w as Yt, y as Ni, P as Ki } from "./wc-runtime-D9o8nEJ7.js";
import { openBlock as a, createElementBlock as r, mergeProps as G, createElementVNode as u, renderSlot as ue, createTextVNode as I, toDisplayString as c, resolveComponent as Me, resolveDirective as wo, withDirectives as be, createBlock as me, resolveDynamicComponent as gn, withCtx as ee, createCommentVNode as m, normalizeClass as ie, computed as U, createVNode as h, Transition as oi, Fragment as X, renderList as de, normalizeProps as qi, createSlots as Wi, withModifiers as Tn, defineComponent as Pt, ref as R, watch as We, nextTick as nn, onBeforeUnmount as qn, normalizeStyle as Ht, onUnmounted as So, onMounted as zn, unref as n, useId as Gi, vModelText as En, vShow as fn, vModelCheckbox as Zi, isRef as Mt, withKeys as Yi } from "vue";
import { Icon as w } from "@iconify/vue";
import { s as Xi, m as yn, r as pt, a as Bn, b as on, c as Fn, K as Tt, d as Oo, e as Ee, f as so, p as Un, g as tn, i as Hn, h as Lo, j as zo, k as Ji, l as jn, n as Qi, o as es, q as ts, t as ns, u as os, v as ii, w as sn, x as kn, y as Co, z as is, A as Mn, B as he, C as ss, D as as, E as ls, F as rs, G as us, H as vn, I as wn, J as Nn, L as Qt, _ as ds } from "./SystemTabs.vue_vue_type_script_setup_true_lang-CM_lWZVs.js";
import { api as Wn, loadByTagName as si, host as ai, on as cs } from "@wippy-fe/proxy";
const mn = "data-kx-cut-title";
function ps(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Jn(e, t) {
  const o = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (o && ps(e))
    e.hasAttribute(mn) || e.setAttribute(mn, e.getAttribute("title") ?? ""), e.setAttribute("title", o);
  else if (e.hasAttribute(mn)) {
    const s = e.getAttribute(mn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(mn);
  }
}
const qe = {
  mounted(e, t) {
    const o = { observer: null, text: t.value };
    e.__kxCut = o, typeof ResizeObserver < "u" && (o.observer = new ResizeObserver(() => Jn(e, o.text)), o.observer.observe(e)), Jn(e, o.text);
  },
  updated(e, t) {
    const o = e.__kxCut;
    o && (o.text = t.value), Jn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
var Gn = {
  name: "SpinnerIcon",
  extends: Et
};
function fs(e) {
  return vs(e) || bs(e) || hs(e) || ms();
}
function ms() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hs(e, t) {
  if (e) {
    if (typeof e == "string") return ao(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ao(e, t) : void 0;
  }
}
function bs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function vs(e) {
  if (Array.isArray(e)) return ao(e);
}
function ao(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function gs(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), fs(t[0] || (t[0] = [u("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Gn.render = gs;
var ys = `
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
`, ks = {
  root: function(t) {
    var o = t.props, s = t.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Jt(o.value) && String(o.value).length === 1,
      "p-badge-dot": Yo(o.value) && !s.$slots.default,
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
}, ws = Ot.extend({
  name: "badge",
  style: ys,
  classes: ks
}), Ss = {
  name: "BaseBadge",
  extends: an,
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
  style: ws,
  provide: function() {
    return {
      $pcBadge: this,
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
function Ao(e, t, o) {
  return (t = Cs(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Cs(e) {
  var t = _s(e, "string");
  return Sn(t) == "symbol" ? t : t + "";
}
function _s(e, t) {
  if (Sn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Sn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var li = {
  name: "Badge",
  extends: Ss,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ct(Ao(Ao({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Is = ["data-p"];
function xs(e, t, o, s, i, l) {
  return a(), r("span", G({
    class: e.cx("root"),
    "data-p": l.dataP
  }, e.ptmi("root")), [ue(e.$slots, "default", {}, function() {
    return [I(c(e.value), 1)];
  })], 16, Is);
}
li.render = xs;
var $s = `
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
function Cn(e) {
  "@babel/helpers - typeof";
  return Cn = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, Cn(e);
}
function dt(e, t, o) {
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
var zs = {
  root: function(t) {
    var o = t.instance, s = t.props;
    return ["p-button p-component", dt(dt(dt(dt(dt(dt(dt(dt(dt({
      "p-button-icon-only": o.hasIcon && !s.label && !s.badge,
      "p-button-vertical": (s.iconPos === "top" || s.iconPos === "bottom") && s.label,
      "p-button-loading": s.loading,
      "p-button-link": s.link || s.variant === "link"
    }, "p-button-".concat(s.severity), s.severity), "p-button-raised", s.raised), "p-button-rounded", s.rounded), "p-button-text", s.text || s.variant === "text"), "p-button-outlined", s.outlined || s.variant === "outlined"), "p-button-sm", s.size === "small"), "p-button-lg", s.size === "large"), "p-button-plain", s.plain), "p-button-fluid", o.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(t) {
    var o = t.props;
    return ["p-button-icon", dt({}, "p-button-icon-".concat(o.iconPos), o.label)];
  },
  label: "p-button-label"
}, As = Ot.extend({
  name: "button",
  style: $s,
  classes: zs
}), Ms = {
  name: "BaseButton",
  extends: an,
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
  style: As,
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
function Pe(e, t, o) {
  return (t = Ts(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Ts(e) {
  var t = Es(e, "string");
  return _n(t) == "symbol" ? t : t + "";
}
function Es(e, t) {
  if (_n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (_n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var re = {
  name: "Button",
  extends: Ms,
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
      return Yo(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ct(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ct(Pe(Pe({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ct(Pe(Pe({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Gn,
    Badge: li
  },
  directives: {
    ripple: ko
  }
}, Ps = ["data-p"], Rs = ["data-p"];
function Ds(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon"), b = Me("Badge"), v = wo("ripple");
  return e.asChild ? ue(e.$slots, "default", {
    key: 1,
    class: ie(e.cx("root")),
    a11yAttrs: l.a11yAttrs
  }) : be((a(), me(gn(e.as), G({
    key: 0,
    class: e.cx("root"),
    "data-p": l.dataP
  }, l.attrs), {
    default: ee(function() {
      return [ue(e.$slots, "default", {}, function() {
        return [e.loading ? ue(e.$slots, "loadingicon", G({
          key: 0,
          class: [e.cx("loadingIcon"), e.cx("icon")]
        }, e.ptm("loadingIcon")), function() {
          return [e.loadingIcon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("loadingIcon"), e.cx("icon"), e.loadingIcon]
          }, e.ptm("loadingIcon")), null, 16)) : (a(), me(f, G({
            key: 1,
            class: [e.cx("loadingIcon"), e.cx("icon")],
            spin: ""
          }, e.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : ue(e.$slots, "icon", G({
          key: 1,
          class: [e.cx("icon")]
        }, e.ptm("icon")), function() {
          return [e.icon ? (a(), r("span", G({
            key: 0,
            class: [e.cx("icon"), e.icon, e.iconClass],
            "data-p": l.dataIconP
          }, e.ptm("icon")), null, 16, Ps)) : m("", !0)];
        }), e.label ? (a(), r("span", G({
          key: 2,
          class: e.cx("label")
        }, e.ptm("label"), {
          "data-p": l.dataLabelP
        }), c(e.label), 17, Rs)) : m("", !0), e.badge ? (a(), me(b, {
          key: 3,
          value: e.badge,
          class: ie(e.badgeClass),
          severity: e.badgeSeverity,
          unstyled: e.unstyled,
          pt: e.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : m("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[v]]);
}
re.render = Ds;
var _o = {
  name: "TimesIcon",
  extends: Et
};
function Vs(e) {
  return Hs(e) || Us(e) || Fs(e) || Bs();
}
function Bs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fs(e, t) {
  if (e) {
    if (typeof e == "string") return lo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? lo(e, t) : void 0;
  }
}
function Us(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Hs(e) {
  if (Array.isArray(e)) return lo(e);
}
function lo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function js(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Vs(t[0] || (t[0] = [u("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_o.render = js;
var ri = {
  name: "WindowMaximizeIcon",
  extends: Et
};
function Ns(e) {
  return Gs(e) || Ws(e) || qs(e) || Ks();
}
function Ks() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qs(e, t) {
  if (e) {
    if (typeof e == "string") return ro(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ro(e, t) : void 0;
  }
}
function Ws(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Gs(e) {
  if (Array.isArray(e)) return ro(e);
}
function ro(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Zs(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ns(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ri.render = Zs;
var ui = {
  name: "WindowMinimizeIcon",
  extends: Et
};
function Ys(e) {
  return ea(e) || Qs(e) || Js(e) || Xs();
}
function Xs() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Js(e, t) {
  if (e) {
    if (typeof e == "string") return uo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? uo(e, t) : void 0;
  }
}
function Qs(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ea(e) {
  if (Array.isArray(e)) return uo(e);
}
function uo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function ta(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ys(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ui.render = ta;
var na = Ot.extend({
  name: "focustrap-directive"
}), oa = xi.extend({
  style: na
});
function In(e) {
  "@babel/helpers - typeof";
  return In = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, In(e);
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
      ia(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Mo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function ia(e, t, o) {
  return (t = sa(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function sa(e) {
  var t = aa(e, "string");
  return In(t) == "symbol" ? t : t + "";
}
function aa(e, t) {
  if (In(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (In(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var la = oa.extend("focustrap", {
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
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(b) {
        b.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var y = function($) {
              var C = xo($) ? xo($, s.getComputedSelector(t.$_pfocustrap_focusableselector)) ? $ : Xt(t, s.getComputedSelector(t.$_pfocustrap_focusableselector)) : Xt($);
              return Jt(C) ? C : $.nextSibling && y($.nextSibling);
            };
            Te(y(v.nextSibling));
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
        value: To(To({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, o) {
      var s = o.value || {}, i = s.autoFocusSelector, l = i === void 0 ? "" : i, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, v = s.autoFocus, y = v === void 0 ? !1 : v, S = Xt(t, "[autofocus]".concat(this.getComputedSelector(l)));
      y && !S && (S = Xt(t, this.getComputedSelector(b))), Te(S);
    },
    onFirstHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_lasthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Xt(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_lasthiddenfocusableelement;
      Te(l);
    },
    onLastHiddenElementFocus: function(t) {
      var o, s = t.currentTarget, i = t.relatedTarget, l = i === s.$_pfocustrap_firsthiddenfocusableelement || !((o = this.$el) !== null && o !== void 0 && o.contains(i)) ? Xo(s.parentElement, this.getComputedSelector(s.$_pfocustrap_focusableselector)) : s.$_pfocustrap_firsthiddenfocusableelement;
      Te(l);
    },
    createHiddenFocusableElements: function(t, o) {
      var s = this, i = o.value || {}, l = i.tabIndex, f = l === void 0 ? 0 : l, b = i.firstFocusableSelector, v = b === void 0 ? "" : b, y = i.lastFocusableSelector, S = y === void 0 ? "" : y, $ = function(F) {
        return $i("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: f,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: F?.bind(s)
        });
      }, C = $(this.onFirstHiddenElementFocus), T = $(this.onLastHiddenElementFocus);
      C.$_pfocustrap_lasthiddenfocusableelement = T, C.$_pfocustrap_focusableselector = v, C.setAttribute("data-pc-section", "firstfocusableelement"), T.$_pfocustrap_firsthiddenfocusableelement = C, T.$_pfocustrap_focusableselector = S, T.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(C), t.append(T);
    }
  }
});
function Eo() {
  Li({
    variableName: Jo("scrollbar.width").name
  });
}
function Po() {
  Oi({
    variableName: Jo("scrollbar.width").name
  });
}
var ra = `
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
`, ua = {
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
}, da = {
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
}, ca = Ot.extend({
  name: "dialog",
  style: ra,
  classes: da,
  inlineStyles: ua
}), pa = {
  name: "BaseDialog",
  extends: an,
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
  style: ca,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, di = {
  name: "Dialog",
  extends: pa,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var t = this;
    return {
      dialogRef: U(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && en.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && en.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ti(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Te(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && en.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", t)) : (this.maximized = !0, this.$emit("maximize", t)), this.modal || (this.maximized ? Eo() : Po());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Eo();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Po();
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
      t.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = t.pageX, this.lastPageY = t.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && ti(document.body, {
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
          var s = ei(t.container), i = zi(t.container), l = o.pageX - t.lastPageX, f = o.pageY - t.lastPageY, b = t.container.getBoundingClientRect(), v = b.left + l, y = b.top + f, S = Ai(), $ = getComputedStyle(t.container), C = parseFloat($.marginLeft), T = parseFloat($.marginTop);
          t.container.style.position = "fixed", t.keepInViewport ? (v >= t.minX && v + s < S.width && (t.lastPageX = o.pageX, t.container.style.left = v - C + "px"), y >= t.minY && y + i < S.height && (t.lastPageY = o.pageY, t.container.style.top = y - T + "px")) : (t.lastPageX = o.pageX, t.container.style.left = v - C + "px", t.lastPageY = o.pageY, t.container.style.top = y - T + "px");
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
      return ct({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: ko,
    focustrap: la
  },
  components: {
    Button: re,
    Portal: Qo,
    WindowMinimizeIcon: ui,
    WindowMaximizeIcon: ri,
    TimesIcon: _o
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
      fa(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Ro(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function fa(e, t, o) {
  return (t = ma(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function ma(e) {
  var t = ha(e, "string");
  return xn(t) == "symbol" ? t : t + "";
}
function ha(e, t) {
  if (xn(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (xn(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ba = ["data-p"], va = ["aria-labelledby", "aria-modal", "data-p"], ga = ["id"], ya = ["data-p"];
function ka(e, t, o, s, i, l) {
  var f = Me("Button"), b = Me("Portal"), v = wo("focustrap");
  return a(), me(b, {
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
      }, e.ptm("mask")), [h(oi, G({
        name: "p-dialog",
        onEnter: l.onEnter,
        onAfterEnter: l.onAfterEnter,
        onBeforeLeave: l.onBeforeLeave,
        onLeave: l.onLeave,
        onAfterLeave: l.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: ee(function() {
          return [e.visible ? be((a(), r("div", G({
            key: 0,
            ref: l.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: "dialog",
            "aria-labelledby": l.ariaLabelledById,
            "aria-modal": e.modal,
            "data-p": l.dataP
          }, e.ptmi("root")), [e.$slots.container ? ue(e.$slots, "container", {
            key: 0,
            closeCallback: l.close,
            maximizeCallback: function(S) {
              return l.maximize(S);
            },
            initDragCallback: l.initDrag
          }) : (a(), r(X, {
            key: 1
          }, [e.showHeader ? (a(), r("div", G({
            key: 0,
            ref: l.headerContainerRef,
            class: e.cx("header"),
            onMousedown: t[0] || (t[0] = function() {
              return l.initDrag && l.initDrag.apply(l, arguments);
            })
          }, e.ptm("header")), [ue(e.$slots, "header", {
            class: ie(e.cx("title"))
          }, function() {
            return [e.header ? (a(), r("span", G({
              key: 0,
              id: l.ariaLabelledById,
              class: e.cx("title")
            }, e.ptm("title")), c(e.header), 17, ga)) : m("", !0)];
          }), u("div", G({
            class: e.cx("headerActions")
          }, e.ptm("headerActions")), [e.maximizable ? ue(e.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(S) {
              return l.maximize(S);
            }
          }, function() {
            return [h(f, G({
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
                return [ue(e.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(a(), me(gn(l.maximizeIconComponent), G({
                    class: [y.class, i.maximized ? e.minimizeIcon : e.maximizeIcon]
                  }, e.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : m("", !0), e.closable ? ue(e.$slots, "closebutton", {
            key: 1,
            closeCallback: l.close
          }, function() {
            return [h(f, G({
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
                return [ue(e.$slots, "closeicon", {}, function() {
                  return [(a(), me(gn(e.closeIcon ? "span" : "TimesIcon"), G({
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
          }, Do(Do({}, e.contentProps), e.ptm("content"))), [ue(e.$slots, "default")], 16, ya), e.footer || e.$slots.footer ? (a(), r("div", G({
            key: 1,
            ref: l.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [ue(e.$slots, "footer", {}, function() {
            return [I(c(e.footer), 1)];
          })], 16)) : m("", !0)], 64))], 16, va)), [[v, {
            disabled: !e.modal
          }]]) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ba)) : m("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
di.render = ka;
var ci = {
  name: "BlankIcon",
  extends: Et
};
function wa(e) {
  return Ia(e) || _a(e) || Ca(e) || Sa();
}
function Sa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ca(e, t) {
  if (e) {
    if (typeof e == "string") return co(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? co(e, t) : void 0;
  }
}
function _a(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Ia(e) {
  if (Array.isArray(e)) return co(e);
}
function co(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function xa(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), wa(t[0] || (t[0] = [u("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
ci.render = xa;
var pi = {
  name: "CheckIcon",
  extends: Et
};
function $a(e) {
  return Aa(e) || za(e) || La(e) || Oa();
}
function Oa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function La(e, t) {
  if (e) {
    if (typeof e == "string") return po(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? po(e, t) : void 0;
  }
}
function za(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Aa(e) {
  if (Array.isArray(e)) return po(e);
}
function po(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Ma(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), $a(t[0] || (t[0] = [u("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
pi.render = Ma;
var fi = {
  name: "ChevronDownIcon",
  extends: Et
};
function Ta(e) {
  return Da(e) || Ra(e) || Pa(e) || Ea();
}
function Ea() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pa(e, t) {
  if (e) {
    if (typeof e == "string") return fo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? fo(e, t) : void 0;
  }
}
function Ra(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Da(e) {
  if (Array.isArray(e)) return fo(e);
}
function fo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Va(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ta(t[0] || (t[0] = [u("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
fi.render = Va;
var mi = {
  name: "SearchIcon",
  extends: Et
};
function Ba(e) {
  return ja(e) || Ha(e) || Ua(e) || Fa();
}
function Fa() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ua(e, t) {
  if (e) {
    if (typeof e == "string") return mo(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? mo(e, t) : void 0;
  }
}
function Ha(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function ja(e) {
  if (Array.isArray(e)) return mo(e);
}
function mo(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Na(e, t, o, s, i, l) {
  return a(), r("svg", G({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ba(t[0] || (t[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
mi.render = Na;
var Ka = `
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
`, qa = {
  root: "p-iconfield"
}, Wa = Ot.extend({
  name: "iconfield",
  style: Ka,
  classes: qa
}), Ga = {
  name: "BaseIconField",
  extends: an,
  style: Wa,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, hi = {
  name: "IconField",
  extends: Ga,
  inheritAttrs: !1
};
function Za(e, t, o, s, i, l) {
  return a(), r("div", G({
    class: e.cx("root")
  }, e.ptmi("root")), [ue(e.$slots, "default")], 16);
}
hi.render = Za;
var Ya = {
  root: "p-inputicon"
}, Xa = Ot.extend({
  name: "inputicon",
  classes: Ya
}), Ja = {
  name: "BaseInputIcon",
  extends: an,
  style: Xa,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, bi = {
  name: "InputIcon",
  extends: Ja,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Qa(e, t, o, s, i, l) {
  return a(), r("span", G({
    class: l.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [ue(e.$slots, "default")], 16);
}
bi.render = Qa;
var vi = {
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
}, el = `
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
`, tl = {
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
}, nl = Ot.extend({
  name: "inputtext",
  style: el,
  classes: tl
}), ol = {
  name: "BaseInputText",
  extends: vi,
  style: nl,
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
function il(e, t, o) {
  return (t = sl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function sl(e) {
  var t = al(e, "string");
  return $n(t) == "symbol" ? t : t + "";
}
function al(e, t) {
  if ($n(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if ($n(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var gi = {
  name: "InputText",
  extends: ol,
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
      return ct(il({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, ll = ["value", "name", "disabled", "aria-invalid", "data-p"];
function rl(e, t, o, s, i, l) {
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
  }, l.attrs), null, 16, ll);
}
gi.render = rl;
var ul = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, dl = `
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
`, Vo = Ot.extend({
  name: "virtualscroller",
  css: dl,
  style: ul
}), cl = {
  name: "BaseVirtualScroller",
  extends: an,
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
  style: Vo,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Vo.loadCSS({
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
function Bo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function hn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Bo(Object(o), !0).forEach(function(s) {
      yi(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Bo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function yi(e, t, o) {
  return (t = pl(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function pl(e) {
  var t = fl(e, "string");
  return On(t) == "symbol" ? t : t + "";
}
function fl(e, t) {
  if (On(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (On(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ki = {
  name: "VirtualScroller",
  extends: cl,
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
      Vn(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = cn(this.element), this.defaultHeight = pn(this.element), this.defaultContentWidth = cn(this.content), this.defaultContentHeight = pn(this.content), this.initialized = !0), this.element && this.bindResizeListener();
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
        var b = this.first, v = this.element, y = v.scrollTop, S = y === void 0 ? 0 : y, $ = v.scrollLeft, C = $ === void 0 ? 0 : $, T = this.calculateNumItems(), A = T.numToleratedItems, F = this.getContentPosition(), H = this.itemSize, j = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 ? arguments[1] : void 0;
          return g <= L ? 0 : g;
        }, O = function(g, L, pe) {
          return g * L + pe;
        }, D = function() {
          var g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, L = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.scrollTo({
            left: g,
            top: L,
            behavior: s
          });
        }, E = i ? {
          rows: 0,
          cols: 0
        } : 0, d = !1, K = !1;
        i ? (E = {
          rows: j(t[0], A[0]),
          cols: j(t[1], A[1])
        }, D(O(E.cols, H[1], F.left), O(E.rows, H[0], F.top)), K = this.lastScrollPos.top !== S || this.lastScrollPos.left !== C, d = E.rows !== b.rows || E.cols !== b.cols) : (E = j(t, A), l ? D(O(E, H, F.left), S) : D(C, O(E, H, F.top)), K = this.lastScrollPos !== (l ? C : S), d = E !== b), this.isRangeChanged = d, K && (this.first = E);
      }
    },
    scrollInView: function(t, o) {
      var s = this, i = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (o) {
        var l = this.isBoth(), f = this.isHorizontal(), b = l ? t.every(function(H) {
          return H > -1;
        }) : t > -1;
        if (b) {
          var v = this.getRenderedRange(), y = v.first, S = v.viewport, $ = function() {
            var j = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, O = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return s.scrollTo({
              left: j,
              top: O,
              behavior: i
            });
          }, C = o === "to-start", T = o === "to-end";
          if (C) {
            if (l)
              S.first.rows - y.rows > t[0] ? $(S.first.cols * this.itemSize[1], (S.first.rows - 1) * this.itemSize[0]) : S.first.cols - y.cols > t[1] && $((S.first.cols - 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.first - y > t) {
              var A = (S.first - 1) * this.itemSize;
              f ? $(A, 0) : $(0, A);
            }
          } else if (T) {
            if (l)
              S.last.rows - y.rows <= t[0] + 1 ? $(S.first.cols * this.itemSize[1], (S.first.rows + 1) * this.itemSize[0]) : S.last.cols - y.cols <= t[1] + 1 && $((S.first.cols + 1) * this.itemSize[1], S.first.rows * this.itemSize[0]);
            else if (S.last - y <= t + 1) {
              var F = (S.first + 1) * this.itemSize;
              f ? $(F, 0) : $(0, F);
            }
          }
        }
      } else
        this.scrollToIndex(t, i);
    },
    getRenderedRange: function() {
      var t = function($, C) {
        return Math.floor($ / (C || $));
      }, o = this.first, s = 0;
      if (this.element) {
        var i = this.isBoth(), l = this.isHorizontal(), f = this.element, b = f.scrollTop, v = f.scrollLeft;
        if (i)
          o = {
            rows: t(b, this.itemSize[0]),
            cols: t(v, this.itemSize[1])
          }, s = {
            rows: o.rows + this.numItemsInViewport.rows,
            cols: o.cols + this.numItemsInViewport.cols
          };
        else {
          var y = l ? v : b;
          o = t(y, this.itemSize), s = o + this.numItemsInViewport;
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
      var t = this.isBoth(), o = this.isHorizontal(), s = this.itemSize, i = this.getContentPosition(), l = this.element ? this.element.offsetWidth - i.left : 0, f = this.element ? this.element.offsetHeight - i.top : 0, b = function(C, T) {
        return Math.ceil(C / (T || C));
      }, v = function(C) {
        return Math.ceil(C / 2);
      }, y = t ? {
        rows: b(f, s[0]),
        cols: b(l, s[1])
      } : b(o ? l : f, s), S = this.d_numToleratedItems || (t ? [v(y.rows), v(y.cols)] : v(y));
      return {
        numItemsInViewport: y,
        numToleratedItems: S
      };
    },
    calculateOptions: function() {
      var t = this, o = this.isBoth(), s = this.first, i = this.calculateNumItems(), l = i.numItemsInViewport, f = i.numToleratedItems, b = function(S, $, C) {
        var T = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(S + $ + (S < C ? 2 : 3) * C, T);
      }, v = o ? {
        rows: b(s.rows, l.rows, f[0]),
        cols: b(s.cols, l.cols, f[1], !0)
      } : b(s, l, f);
      this.last = v, this.numItemsInViewport = l, this.d_numToleratedItems = f, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = o ? Array.from({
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
          first: t.step ? o ? {
            rows: 0,
            cols: s.cols
          } : 0 : s,
          last: Math.min(t.step ? t.step : v, ((y = t.items) === null || y === void 0 ? void 0 : y.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var o = t.isBoth(), s = t.isHorizontal(), i = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var l = [cn(t.element), pn(t.element)], f = l[0], b = l[1];
          (o || s) && (t.element.style.width = f < t.defaultWidth ? f + "px" : t.scrollWidth || t.defaultWidth + "px"), (o || i) && (t.element.style.height = b < t.defaultHeight ? b + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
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
        var o = this.isBoth(), s = this.isHorizontal(), i = this.element.parentElement, l = this.scrollWidth || "".concat(this.element.offsetWidth || i.offsetWidth, "px"), f = this.scrollHeight || "".concat(this.element.offsetHeight || i.offsetHeight, "px"), b = function(y, S) {
          return t.element.style[y] = S;
        };
        o || s ? (b("height", f), b("width", l)) : b("height", f);
      }
    },
    setSpacerSize: function() {
      var t = this, o = this.items;
      if (o) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), f = function(v, y, S) {
          var $ = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = hn(hn({}, t.spacerStyle), yi({}, "".concat(v), (y || []).length * S + $ + "px"));
        };
        s ? (f("height", o, this.itemSize[0], l.y), f("width", this.columns || o[1], this.itemSize[1], l.x)) : i ? f("width", this.columns || o, this.itemSize, l.x) : f("height", o, this.itemSize, l.y);
      }
    },
    setContentPosition: function(t) {
      var o = this;
      if (this.content && !this.appendOnly) {
        var s = this.isBoth(), i = this.isHorizontal(), l = t ? t.first : this.first, f = function(S, $) {
          return S * $;
        }, b = function() {
          var S = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, $ = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return o.contentStyle = hn(hn({}, o.contentStyle), {
            transform: "translate3d(".concat(S, "px, ").concat($, "px, 0)")
          });
        };
        if (s)
          b(f(l.cols, this.itemSize[1]), f(l.rows, this.itemSize[0]));
        else {
          var v = f(l, this.itemSize);
          i ? b(v, 0) : b(0, v);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var o = this, s = t.target, i = this.isBoth(), l = this.isHorizontal(), f = this.getContentPosition(), b = function(N, te) {
        return N ? N > te ? N - te : N : 0;
      }, v = function(N, te) {
        return Math.floor(N / (te || N));
      }, y = function(N, te, W, Z, ae, M) {
        return N <= ae ? ae : M ? W - Z - ae : te + ae - 1;
      }, S = function(N, te, W, Z, ae, M, B, Y) {
        if (N <= M) return 0;
        var ne = Math.max(0, B ? N < te ? W : N - M : N > te ? W : N - 2 * M), J = o.getLast(ne, Y);
        return ne > J ? J - ae : ne;
      }, $ = function(N, te, W, Z, ae, M) {
        var B = te + Z + 2 * ae;
        return N >= ae && (B += ae + 1), o.getLast(B, M);
      }, C = b(s.scrollTop, f.top), T = b(s.scrollLeft, f.left), A = i ? {
        rows: 0,
        cols: 0
      } : 0, F = this.last, H = !1, j = this.lastScrollPos;
      if (i) {
        var O = this.lastScrollPos.top <= C, D = this.lastScrollPos.left <= T;
        if (!this.appendOnly || this.appendOnly && (O || D)) {
          var E = {
            rows: v(C, this.itemSize[0]),
            cols: v(T, this.itemSize[1])
          }, d = {
            rows: y(E.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: y(E.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          A = {
            rows: S(E.rows, d.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], O),
            cols: S(E.cols, d.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, F = {
            rows: $(E.rows, A.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: $(E.cols, A.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, H = A.rows !== this.first.rows || F.rows !== this.last.rows || A.cols !== this.first.cols || F.cols !== this.last.cols || this.isRangeChanged, j = {
            top: C,
            left: T
          };
        }
      } else {
        var K = l ? T : C, p = this.lastScrollPos <= K;
        if (!this.appendOnly || this.appendOnly && p) {
          var g = v(K, this.itemSize), L = y(g, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p);
          A = S(g, L, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, p), F = $(g, A, this.last, this.numItemsInViewport, this.d_numToleratedItems), H = A !== this.first || F !== this.last || this.isRangeChanged, j = K;
        }
      }
      return {
        first: A,
        last: F,
        isRangeChanged: H,
        scrollPos: j
      };
    },
    onScrollChange: function(t) {
      var o = this.onScrollPositionChange(t), s = o.first, i = o.last, l = o.isRangeChanged, f = o.scrollPos;
      if (l) {
        var b = {
          first: s,
          last: i
        };
        if (this.setContentPosition(b), this.first = s, this.last = i, this.lastScrollPos = f, this.$emit("scroll-index-change", b), this.lazy && this.isPageChanged(s)) {
          var v, y, S = {
            first: this.step ? Math.min(this.getPageByFirst(s) * this.step, (((v = this.items) === null || v === void 0 ? void 0 : v.length) || 0) - this.step) : s,
            last: Math.min(this.step ? (this.getPageByFirst(s) + 1) * this.step : i, ((y = this.items) === null || y === void 0 ? void 0 : y.length) || 0)
          }, $ = this.lazyLoadState.first !== S.first || this.lazyLoadState.last !== S.last;
          $ && this.$emit("lazy-load", S), this.lazyLoadState = S;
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
        if (Vn(t.element)) {
          var o = t.isBoth(), s = t.isVertical(), i = t.isHorizontal(), l = [cn(t.element), pn(t.element)], f = l[0], b = l[1], v = f !== t.defaultWidth, y = b !== t.defaultHeight, S = o ? v || y : i ? v : s ? y : !1;
          S && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = f, t.defaultHeight = b, t.defaultContentWidth = cn(t.content), t.defaultContentHeight = pn(t.content), t.init());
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
      return hn({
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
      this.content = t || this.content || ni(this.element, '[data-pc-section="content"]');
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
    SpinnerIcon: Gn
  }
}, ml = ["tabindex"];
function hl(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon");
  return e.disabled ? (a(), r(X, {
    key: 1
  }, [ue(e.$slots, "default"), ue(e.$slots, "content", {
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
  }, e.ptmi("root")), [ue(e.$slots, "content", {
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
    }, e.ptm("content")), [(a(!0), r(X, null, de(l.loadedItems, function(b, v) {
      return ue(e.$slots, "item", {
        key: v,
        item: b,
        options: l.getOptions(v)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (a(), r("div", G({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: i.spacerStyle
  }, e.ptm("spacer")), null, 16)) : m("", !0), !e.loaderDisabled && e.showLoader && i.d_loading ? (a(), r("div", G({
    key: 1,
    class: l.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (a(!0), r(X, {
    key: 0
  }, de(i.loaderArr, function(b, v) {
    return ue(e.$slots, "loader", {
      key: v,
      options: l.getLoaderOptions(v, l.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : m("", !0), ue(e.$slots, "loadingicon", {}, function() {
    return [h(f, G({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : m("", !0)], 16, ml));
}
ki.render = hl;
var bl = `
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
`, vl = {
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
}, gl = Ot.extend({
  name: "select",
  style: bl,
  classes: vl
}), yl = {
  name: "BaseSelect",
  extends: vi,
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
  style: gl,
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
function kl(e) {
  return _l(e) || Cl(e) || Sl(e) || wl();
}
function wl() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sl(e, t) {
  if (e) {
    if (typeof e == "string") return ho(e, t);
    var o = {}.toString.call(e).slice(8, -1);
    return o === "Object" && e.constructor && (o = e.constructor.name), o === "Map" || o === "Set" ? Array.from(e) : o === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? ho(e, t) : void 0;
  }
}
function Cl(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function _l(e) {
  if (Array.isArray(e)) return ho(e);
}
function ho(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var o = 0, s = Array(t); o < t; o++) s[o] = e[o];
  return s;
}
function Fo(e, t) {
  var o = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    t && (s = s.filter(function(i) {
      return Object.getOwnPropertyDescriptor(e, i).enumerable;
    })), o.push.apply(o, s);
  }
  return o;
}
function Uo(e) {
  for (var t = 1; t < arguments.length; t++) {
    var o = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Fo(Object(o), !0).forEach(function(s) {
      Ut(e, s, o[s]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(o)) : Fo(Object(o)).forEach(function(s) {
      Object.defineProperty(e, s, Object.getOwnPropertyDescriptor(o, s));
    });
  }
  return e;
}
function Ut(e, t, o) {
  return (t = Il(t)) in e ? Object.defineProperty(e, t, { value: o, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = o, e;
}
function Il(e) {
  var t = xl(e, "string");
  return Ln(t) == "symbol" ? t : t + "";
}
function xl(e, t) {
  if (Ln(e) != "object" || !e) return e;
  var o = e[Symbol.toPrimitive];
  if (o !== void 0) {
    var s = o.call(e, t);
    if (Ln(s) != "object") return s;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Pn = {
  name: "Select",
  extends: yl,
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
    getOptionIndex: function(t, o) {
      return this.virtualScrollerDisabled ? t : o && o(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? Yt(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? Yt(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, o) {
      return (this.dataKey ? Yt(t, this.dataKey) : this.getOptionLabel(t)) + "_" + o;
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
      return this.optionDisabled ? Yt(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return Yt(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return Yt(t, this.optionGroupChildren);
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
      if (Hi())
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
          !s && ji(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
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
      !s && (this.focusedOptionIndex = -1), this.updateModel(t, o), !this.overlayVisible && Jt(o) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Xt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      Te(o);
    },
    onLastHiddenFocus: function(t) {
      var o = t.relatedTarget === this.$refs.focusInput ? Xo(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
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
      Ui.emit("overlay-click", {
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
      en.set("overlay", t, this.$primevue.config.zIndex.overlay), ti(t, {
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
      en.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Bi(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = ei(this.$el) + "px", Fi(this.overlay, this.$el));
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
      this.scrollHandler || (this.scrollHandler = new Vi(this.$refs.container, function() {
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
        var o = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        o && Vn(o) && (this.labelClickListener = function() {
          Te(t.$refs.focusInput);
        }, o.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Vn(t) && t.removeEventListener("click", this.labelClickListener);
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
      return Ri(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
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
      return Jt(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Pi(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(o) {
        return t.isValidOption(o);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return $o(this.visibleOptions, function(o) {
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
      var o = this, s = t > 0 ? $o(this.visibleOptions.slice(0, t), function(i) {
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
      return Jt(this.searchValue) && (i = this.visibleOptions.findIndex(function(f) {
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
        var s = o !== -1 ? "".concat(t.$id, "_").concat(o) : t.focusedOptionId, i = ni(t.list, 'li[id="'.concat(s, '"]'));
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
        return f && f.forEach(function(b) {
          return s.push(b);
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
        var s = Ei.filter(o, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var i = this.options || [], l = [];
          return i.forEach(function(f) {
            var b = t.getOptionGroupChildren(f), v = b.filter(function(y) {
              return s.includes(y);
            });
            v.length > 0 && l.push(Uo(Uo({}, f), {}, Ut({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", kl(v))));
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
      return Jt(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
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
      return ct(Ut({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ct(Ut(Ut({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ct(Ut({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ct(Ut({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: ko
  },
  components: {
    InputText: gi,
    VirtualScroller: ki,
    Portal: Qo,
    InputIcon: bi,
    IconField: hi,
    TimesIcon: _o,
    ChevronDownIcon: fi,
    SpinnerIcon: Gn,
    SearchIcon: mi,
    CheckIcon: pi,
    BlankIcon: ci
  }
}, $l = ["id", "data-p"], Ol = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Ll = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], zl = ["data-p"], Al = ["id"], Ml = ["id"], Tl = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function El(e, t, o, s, i, l) {
  var f = Me("SpinnerIcon"), b = Me("InputText"), v = Me("SearchIcon"), y = Me("InputIcon"), S = Me("IconField"), $ = Me("CheckIcon"), C = Me("BlankIcon"), T = Me("VirtualScroller"), A = Me("Portal"), F = wo("ripple");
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
  }, e.ptm("label")), null, 16, Ol)) : (a(), r("span", G({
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
  }, e.ptm("label")), [ue(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var H;
    return [I(c(l.label === "p-emptylabel" ? " " : (H = l.label) !== null && H !== void 0 ? H : "empty"), 1)];
  })], 16, Ll)), l.isClearIconVisible ? ue(e.$slots, "clearicon", {
    key: 2,
    class: ie(e.cx("clearIcon")),
    clearCallback: l.onClearClick
  }, function() {
    return [(a(), me(gn(e.clearIcon ? "i" : "TimesIcon"), G({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: l.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : m("", !0), u("div", G({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? ue(e.$slots, "loadingicon", {
    key: 0,
    class: ie(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (a(), r("span", G({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (a(), me(f, G({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : ue(e.$slots, "dropdownicon", {
    key: 1,
    class: ie(e.cx("dropdownIcon"))
  }, function() {
    return [(a(), me(gn(e.dropdownIcon ? "span" : "ChevronDownIcon"), G({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": l.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), h(A, {
    appendTo: e.appendTo
  }, {
    default: ee(function() {
      return [h(oi, G({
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
          }), null, 16), ue(e.$slots, "header", {
            value: e.d_value,
            options: l.visibleOptions
          }), e.filter ? (a(), r("div", G({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [h(S, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: ee(function() {
              return [h(b, {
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
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), h(y, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: ee(function() {
                  return [ue(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (a(), r("span", G({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (a(), me(v, qi(G({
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
          }, e.ptm("listContainer")), [h(T, G({
            ref: l.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: l.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: l.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), Wi({
            content: ee(function(H) {
              var j = H.styleClass, O = H.contentRef, D = H.items, E = H.getItemOptions, d = H.contentStyle, K = H.itemSize;
              return [u("ul", G({
                ref: function(g) {
                  return l.listRef(g, O);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), j],
                style: d,
                role: "listbox"
              }, e.ptm("list")), [(a(!0), r(X, null, de(D, function(p, g) {
                return a(), r(X, {
                  key: l.getOptionRenderKey(p, l.getOptionIndex(g, E))
                }, [l.isOptionGroup(p) ? (a(), r("li", G({
                  key: 0,
                  id: e.$id + "_" + l.getOptionIndex(g, E),
                  style: {
                    height: K ? K + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [ue(e.$slots, "optiongroup", {
                  option: p.optionGroup,
                  index: l.getOptionIndex(g, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), c(l.getOptionGroupLabel(p.optionGroup)), 17)];
                })], 16, Ml)) : be((a(), r("li", G({
                  key: 1,
                  id: e.$id + "_" + l.getOptionIndex(g, E),
                  class: e.cx("option", {
                    option: p,
                    focusedOption: l.getOptionIndex(g, E)
                  }),
                  style: {
                    height: K ? K + "px" : void 0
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
                  onClick: t[8] || (t[8] = Tn(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && l.isSelected(p),
                  "data-p-focused": i.focusedOptionIndex === l.getOptionIndex(g, E),
                  "data-p-disabled": l.isOptionDisabled(p)
                }, {
                  ref_for: !0
                }, l.getPTItemOptions(p, E, g, "option")), [e.checkmark ? (a(), r(X, {
                  key: 0
                }, [l.isSelected(p) ? (a(), me($, G({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (a(), me(C, G({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : m("", !0), ue(e.$slots, "option", {
                  option: p,
                  selected: l.isSelected(p),
                  index: l.getOptionIndex(g, E)
                }, function() {
                  return [u("span", G({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), c(l.getOptionLabel(p)), 17)];
                })], 16, Tl)), [[F]])], 64);
              }), 128)), i.filterValue && (!D || D && D.length === 0) ? (a(), r("li", G({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "emptyfilter", {}, function() {
                return [I(c(l.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (a(), r("li", G({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [ue(e.$slots, "empty", {}, function() {
                return [I(c(l.emptyMessageText), 1)];
              })], 16)) : m("", !0)], 16, Al)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: ee(function(H) {
              var j = H.options;
              return [ue(e.$slots, "loader", {
                options: j
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), ue(e.$slots, "footer", {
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
          }), null, 16)], 16, zl)) : m("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, $l);
}
Pn.render = El;
const Pl = 2e3;
function Ho(e) {
  const t = e.margin ?? 8, o = e.gap ?? 4, s = Math.max(0, e.viewportWidth), i = Math.max(0, e.viewportHeight), l = Math.max(0, s - t * 2), f = Math.min(Math.max(0, e.requestedWidth), l), b = e.align === "right" ? e.anchor.right - f : e.anchor.left, v = Math.max(t, Math.min(b, s - t - f)), y = Math.max(0, i - e.anchor.bottom - o - t), S = Math.max(0, e.anchor.top - o - t), $ = y < e.requestedMaxHeight && S > y ? "above" : "below", C = $ === "above" ? S : y, T = Math.round(Math.min(Math.max(0, e.requestedMaxHeight), C)), A = Math.min(Math.max(0, e.panelHeight ?? T), T), F = $ === "above" ? e.anchor.top - o - A : e.anchor.bottom + o, H = e.containingBlockOrigin ?? { left: 0, top: 0 };
  return {
    left: Math.round(v - H.left),
    width: Math.round(f),
    maxHeight: T,
    side: $,
    top: Math.round(F - H.top)
  };
}
const wi = /* @__PURE__ */ Pt({
  __name: "AnchoredPanel",
  props: {
    open: { type: Boolean },
    anchor: {},
    align: { default: "left" },
    width: { default: "anchor" },
    minWidth: { default: 0 },
    maxHeight: { default: 340 },
    gap: { default: 4 },
    zIndex: { default: Pl }
  },
  emits: ["update:open"],
  setup(e, { emit: t }) {
    const o = e, s = t, i = R(null), l = R({ position: "fixed", visibility: "hidden" });
    function f() {
      const F = o.anchor, H = i.value;
      if (!F || !H) return;
      const j = F instanceof HTMLElement ? F.getBoundingClientRect() : new DOMRect(F.x, F.y, 0, 0), O = o.width === "anchor" ? Math.max(o.minWidth, j.width) : Math.max(o.minWidth, o.width), D = {
        anchor: j,
        viewportWidth: window.innerWidth,
        viewportHeight: window.innerHeight,
        requestedWidth: O,
        requestedMaxHeight: o.maxHeight,
        align: o.align,
        gap: o.gap
      }, E = Ho(D);
      Object.assign(H.style, {
        position: "fixed",
        left: "0px",
        top: "0px",
        right: "auto",
        bottom: "auto",
        width: `${E.width}px`,
        maxHeight: `${E.maxHeight}px`,
        visibility: "hidden"
      });
      const d = H.getBoundingClientRect(), K = Ho({
        ...D,
        containingBlockOrigin: { left: d.left, top: d.top },
        panelHeight: d.height
      }), p = {
        position: "fixed",
        left: `${K.left}px`,
        top: `${K.top}px`,
        width: `${K.width}px`,
        maxHeight: `${K.maxHeight}px`,
        "--anchored-panel-available-height": `${K.maxHeight}px`,
        margin: "0",
        zIndex: String(o.zIndex),
        visibility: "visible"
      };
      l.value = p;
    }
    let b = null, v = !1;
    function y() {
      v || !o.open || (v = !0, requestAnimationFrame(() => {
        v = !1, o.open && f();
      }));
    }
    function S() {
      typeof ResizeObserver > "u" || (b = new ResizeObserver(y), i.value && b.observe(i.value), o.anchor instanceof HTMLElement && b.observe(o.anchor));
    }
    function $() {
      b?.disconnect(), b = null, v = !1;
    }
    We(() => o.open, async (F) => {
      $(), F && (l.value = { position: "fixed", visibility: "hidden" }, await nn(), f(), S());
    }, { immediate: !0 });
    function C(F) {
      if (!o.open) return;
      const H = F.composedPath();
      i.value && H.includes(i.value) || o.anchor instanceof HTMLElement && H.includes(o.anchor) || s("update:open", !1);
    }
    function T(F) {
      !o.open || F.key !== "Escape" || (F.preventDefault(), F.stopImmediatePropagation(), s("update:open", !1));
    }
    function A() {
      o.open && f();
    }
    return document.addEventListener("click", C), document.addEventListener("keydown", T, !0), window.addEventListener("resize", A), window.addEventListener("scroll", A, !0), qn(() => {
      $(), document.removeEventListener("click", C), document.removeEventListener("keydown", T, !0), window.removeEventListener("resize", A), window.removeEventListener("scroll", A, !0);
    }), (F, H) => e.open ? (a(), r("div", {
      key: 0,
      ref_key: "panel",
      ref: i,
      class: "anchored-panel",
      style: Ht(l.value)
    }, [
      ue(F.$slots, "default")
    ], 4)) : m("", !0);
  }
});
function Rl(e) {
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
function Kn(e, t) {
  const o = Rl(e);
  if (o === null) return "";
  const s = t?.now ?? Date.now(), i = t?.suffix ?? !0, l = t?.maxUnit ?? "day", f = t?.future ?? !1, b = 6e4, v = 60 * b, y = 24 * v, S = 30 * y, $ = 365 * y, C = s - o;
  if (f && C < 0) {
    const F = -C;
    return F < b ? "in <1m" : F < v ? `in ${Math.floor(F / b)}m` : F < y ? `in ${Math.floor(F / v)}h` : `in ${Math.floor(F / y)}d`;
  }
  const T = Math.max(0, C);
  if (T < b) return "just now";
  const A = i ? " ago" : "";
  return T < v ? `${Math.floor(T / b)}m${A}` : T < y ? `${Math.floor(T / v)}h${A}` : l === "year" ? T < S ? `${Math.floor(T / y)}d${A}` : T < $ ? `${Math.floor(T / S)}mo${A}` : `${Math.floor(T / $)}y${A}` : `${Math.floor(T / y)}d${A}`;
}
const bo = {
  tool: { label: "Tools", icon: "tabler:tool" },
  "agent.trait": { label: "Agent capabilities", icon: "tabler:robot" },
  "contract.binding": { label: "Contract bindings", icon: "tabler:plug-connected" },
  "contract.definition": { label: "Contracts", icon: "tabler:file-description" },
  "view.page": { label: "Pages", icon: "tabler:browser" },
  "view.component": { label: "Components", icon: "tabler:components" }
};
function Dl(e) {
  const t = e.meta?.type || "";
  return t && bo[t] ? t : e.kind;
}
function Vl(e) {
  return String(e.id).split(":").pop() || e.id;
}
function Bl(e) {
  const t = e.meta || {};
  return String(t.comment || t.title || "");
}
function Fl(e, t) {
  return String(e.meta?.icon || t);
}
function ft(e, t) {
  const o = t instanceof Error ? t.message : String(t);
  console.error(`[${e}]`, o, t);
}
function vo() {
  window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
}
function Ul(e) {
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
      const b = s.split("/");
      t.set(s, {
        id: s,
        namespace: b.length > 1 ? b[0] : "",
        name: b[b.length - 1] || s,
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
function jo(e) {
  const t = e.migrations || [];
  if (t.length === 0) return "";
  const o = t.filter((l) => l.status === "applied").length, s = t.filter((l) => l.status === "pending").length, i = [];
  return o > 0 && i.push(`${o} applied`), s > 0 && i.push(`${s} pending`), i.join(", ") || `${t.length} migrations`;
}
function Hl({ hub: e, installed: t, catalog: o, installedDepFor: s, installedCanUpdate: i, installedUpdateDisabledReason: l, installedCanUninstall: f, installedIsPrivate: b }) {
  const v = R(null), y = R(null), S = R(""), $ = R([]), C = R(!1), T = R("readme"), A = R([]), F = U(() => $.value.filter((W) => W.kind === "env.variable")), H = U(() => $.value.filter((W) => W.kind === "ns.requirement")), j = U(() => {
    const W = {};
    for (const Z of $.value) {
      if (Z.kind === "env.variable" || Z.kind === "ns.requirement") continue;
      const ae = Dl(Z);
      (W[ae] ||= []).push(Z);
    }
    return Object.entries(W).map(([Z, ae]) => ({
      key: Z,
      label: bo[Z]?.label || Z,
      icon: bo[Z]?.icon || "tabler:point",
      items: ae
    })).sort((Z, ae) => ae.items.length - Z.items.length);
  }), O = U(() => A.value.find((W) => W.version === v.value?.version) || A.value[0]), D = U(() => v.value ? s(v.value.component) : void 0), E = U(() => !!(D.value && i(D.value))), d = U(() => D.value && !i(D.value) ? l(D.value) : ""), K = U(() => !!(D.value && f(D.value))), p = U(() => yn(y.value) || !!(D.value && b(D.value)));
  async function g(W) {
    try {
      const Z = t.value.find((B) => B.component === W);
      return Z?.entries ? Z.entries : ((await e.listDependencies({ component: W, includeMigrations: !1 })).dependencies || []).find((B) => B.component === W)?.entries || [];
    } catch (Z) {
      return ft("modules:entries", Z), [];
    }
  }
  async function L(W, Z) {
    if (Z && Z.full_name) return Z;
    const ae = o.value.find((M) => Fn(M, W));
    if (ae) return ae;
    try {
      const M = W.split("/").pop() || W, Y = ((await e.browseModules({ query: M, pageSize: 50 })).items || []).find((ne) => Fn(ne, W));
      if (Y) return Y;
    } catch {
    }
    return { full_name: W, component: W, latest_version: "", type: "library" };
  }
  async function pe(W) {
    const Z = "component" in W && typeof W.component == "string" && !("full_name" in W) ? W.component : Bn(W), ae = s(Z), M = "full_name" in W ? W : void 0;
    v.value = {
      component: Z,
      label: M ? on(M) : Z,
      description: M?.description || "",
      version: ae ? pt(ae) : String(M?.latest_version || ""),
      installed: !!ae,
      installedId: ae?.id
    }, y.value = M || null, S.value = "", $.value = [], A.value = [], T.value = "readme", C.value = !0;
    try {
      const [B, Y, ne, J] = await Promise.all([
        L(Z, M),
        e.getReadme(Z).then((se) => se.content || "").catch(() => ""),
        ae ? g(Z) : Promise.resolve([]),
        e.listVersions(Z).then((se) => se.items || []).catch(() => [])
      ]);
      y.value = B, S.value = Y, $.value = ne, A.value = J, v.value && (v.value = {
        ...v.value,
        label: on(B),
        description: B.description || v.value.description,
        version: ae ? pt(ae) : String(B.latest_version || v.value.version)
      }), Y || (T.value = "overview");
    } finally {
      C.value = !1;
    }
  }
  function N() {
    v.value = null;
  }
  async function te() {
    if (!v.value) return;
    const W = v.value.component, Z = s(W);
    v.value = {
      ...v.value,
      installed: !!Z,
      installedId: Z?.id,
      version: Z ? pt(Z) : v.value.version
    }, $.value = Z ? await g(W) : [];
  }
  return {
    selected: v,
    selectedModule: y,
    detailReadme: S,
    detailEntries: $,
    detailLoading: C,
    detailTab: T,
    detailVersions: A,
    envVars: F,
    requirements: H,
    detailGroups: j,
    versionMeta: O,
    selectedInstalledDep: D,
    selectedCanUpdate: E,
    selectedUpdateDisabledReason: d,
    selectedCanUninstall: K,
    selectedIsPrivate: p,
    loadEntriesFor: g,
    findModule: L,
    openDetail: pe,
    closeDetail: N,
    refreshSelectedDetail: te
  };
}
const jl = [
  { until: 1e3, label: "Planning uninstall" },
  { until: 4e3, label: "Stopping services" },
  { until: 6e3, label: "Removing entries" },
  { until: 8e3, label: "Updating lock" },
  { until: 1 / 0, label: "Finalizing" }
];
function Nl(e, t) {
  const o = R(0);
  let s = 0, i = null;
  function l() {
    i && (clearInterval(i), i = null);
  }
  We(e, (v) => {
    l(), v ? (s = Date.now(), o.value = 0, i = setInterval(() => {
      o.value = Date.now() - s;
    }, 200)) : o.value = 0;
  }), So(l);
  const f = U(() => t.find((v) => o.value < v.until)?.label || t[t.length - 1].label), b = U(() => Math.floor(o.value / 1e3));
  return { phase: f, elapsedSec: b };
}
function Kl({ hub: e, selected: t, selectedInstalledDep: o, installedIsRoot: s, installedUninstallDisabledReason: i, installedCanUninstall: l, refreshAll: f, refreshSelectedDetail: b, showToast: v, notifyModulesChanged: y }) {
  const S = R(!1), $ = R(null), C = R("block"), T = R(!1), A = R(!1), F = R(null), H = R([]), j = R(null), O = R(null), D = R([]), { phase: E, elapsedSec: d } = Nl(T, jl), K = U(() => {
    const te = o.value;
    return !t.value?.installed || !te || s(te) ? "" : i(te);
  }), p = U(() => $.value ? T.value ? "Uninstall is running." : A.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : j.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : O.value && !F.value ? O.value : F.value ? "" : "Run Preview first so Keeper can show what will be removed." : ""), g = U(() => $.value ? T.value ? "Uninstall is running." : A.value ? "Waiting for uninstall preview to finish." : D.value.length > 0 ? `Still required by: ${D.value.join(", ")}. Uninstall those root modules first.` : j.value === "MIGRATIONS_APPLIED" ? 'Applied migrations exist. Choose "Leave applied migrations" or "Revert (down)", then preview again.' : "" : "No module selected.");
  async function L(te) {
    l(te) && ($.value = te, C.value = "block", j.value = null, O.value = null, D.value = [], F.value = null, H.value = [], S.value = !0, pe());
  }
  async function pe() {
    const te = $.value;
    if (te) {
      A.value = !0, j.value = null, O.value = null, D.value = [], F.value = null, H.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, dry_run: !0, migration_policy: C.value });
        F.value = W.preview || W.payload?.preview || null, F.value || (O.value = "Uninstall preview returned no preview data.");
      } catch (W) {
        if (ft("modules:uninstall-preview", W), W instanceof Tt && (j.value = W.code, D.value = Oo(W.details), W.code === "NOT_FOUND")) {
          S.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        O.value = Ee(W, "uninstall preview failed");
      } finally {
        A.value = !1;
      }
    }
  }
  async function N() {
    const te = $.value;
    if (!(!te || g.value)) {
      T.value = !0, j.value = null, O.value = null, H.value = [];
      try {
        const W = await e.uninstall({ id: te.id, component: te.component, migration_policy: C.value });
        H.value = so(W), v("ok", `Module uninstalled: ${te.id}`), y(), await f(), await b();
      } catch (W) {
        if (ft("modules:uninstall", W), W instanceof Tt && (j.value = W.code, D.value = Oo(W.details), H.value = so(W.details), W.code === "NOT_FOUND")) {
          S.value = !1, $.value = null, v("ok", "Module already removed; refreshed installed modules"), await f(), await b();
          return;
        }
        O.value = Ee(W, "uninstall failed");
      } finally {
        T.value = !1;
      }
    }
  }
  return We(C, () => {
    S.value && $.value && !T.value && pe();
  }), {
    uninstallDialogOpen: S,
    uninstallDep: $,
    uninstallPolicy: C,
    uninstallRunning: T,
    uninstallPreviewLoading: A,
    uninstallPreview: F,
    uninstallExecution: H,
    uninstallCode: j,
    uninstallError: O,
    uninstallRequiredBy: D,
    uninstallPhase: E,
    uninstallElapsedSec: d,
    selectedUninstallBlockedReason: K,
    uninstallBlockedReason: p,
    uninstallActionBlockedReason: g,
    openUninstallDialog: L,
    previewUninstall: pe,
    runUninstall: N
  };
}
const go = "kickside/kickside", at = "keeper/keeper", Io = "0.5.116", ql = `>=${Io}`, Si = { includeEntries: !1, includeMigrations: !1 };
function Ci(e) {
  return e?.match(/^v?(\d+\.\d+\.\d+)(?:\+[\w.-]+)?$/)?.[1];
}
function Rn(e) {
  const t = Ci(e);
  if (!t) return !1;
  const [o, s, i] = t.split(".").map(Number);
  return o > 0 || s > 5 || s === 5 && i >= 116;
}
function _i(e) {
  return e.modules?.find((t) => t.name === at && t.installed !== !1);
}
async function yo(e) {
  const t = await e.listDependencies(Si), o = _i(t);
  if (Rn(o?.version)) return null;
  const s = t.dependencies.find((i) => i.component === at && i.installed !== !1 && i.is_root !== !1);
  if (!o?.version || !s?.id || o.source === "local" || s.source === "local")
    throw new Error(`Verify an active Hub-installed Keeper ${Io} or newer before updating KickSide.`);
  return { active: o.version, root: s, state: t };
}
function No(e) {
  return JSON.stringify(e, (t, o) => !o || typeof o != "object" || Array.isArray(o) ? o : Object.fromEntries(Object.entries(o).sort(([s], [i]) => s.localeCompare(i))));
}
function Wl(e, t) {
  const o = Un(e), s = Un(t);
  if (o.length !== s.length) return !1;
  const i = /* @__PURE__ */ new Set();
  for (const l of o) {
    const f = s.filter((b) => b.name === l.name || !l.name.includes(":") && b.name.split(":").at(-1) === l.name);
    if (f.length !== 1 || i.has(f[0].name) || No(f[0].value) !== No(l.value)) return !1;
    i.add(f[0].name);
  }
  return !0;
}
const Ii = `Update Keeper to ${Io} or newer first, then retry the KickSide update.`;
async function Gl(e, t, o) {
  const s = t.root, i = Rn(o) ? `>=${Ci(o)}` : ql, l = await e.planBatchInstall({
    dependencies: [{ id: s.id, component: at, version: i, parameters: Un(s.parameters) }],
    run_migrations: !0,
    migration_policy: "up"
  }), f = l.plans?.[0], b = f && tn(f);
  if (b) throw new Error(`Keeper: ${b}`);
  const v = l.install_payload?.dependencies, y = v?.[0], S = f?.graph?.find((C) => C.module === at)?.version, $ = new Map(t.state.modules?.map((C) => [C.name, C.version]));
  if (!l.applicable || l.plans?.length !== 1 || v?.length !== 1 || y?.component !== at || y.id !== s.id || y.version !== i || !Wl(s.parameters, y.parameters) || !Rn(S) || f?.graph?.some((C) => C.module !== at && $.get(C.module) !== C.version))
    throw new Error(`The Keeper prerequisite needs a separate review. ${Ii}`);
  await Hn(e, l);
  for (let C = 0; C < 12; C++) {
    try {
      const T = await e.listDependencies(Si), A = _i(T), F = await e.securityProjectionStatus();
      if (A?.version && Rn(A.version) && F.current) return A.version;
    } catch {
    }
    C < 11 && await new Promise((T) => setTimeout(T, 750));
  }
  throw new Error("Keeper was installed but its active version could not be verified. Check the installed modules before retrying.");
}
function Zl({ hub: e, installed: t, installedError: o, installedCanUpdate: s, installedIsRoot: i, showToast: l, notifyModulesChanged: f, refreshAll: b, refreshSelectedDetail: v }) {
  const y = R({}), S = R(!1), $ = R(!1), C = R(null);
  let T = !1;
  const A = U(() => t.value.filter((M) => {
    const B = E(M);
    return s(M) && i(M) && B && ["available", "failed", "blocked", "skipped"].includes(B.status) && O(B.latestVersion, pt(M));
  }));
  function F(M) {
    return (String(M || "").trim().replace(/^[^\d]*/, "").match(/\d+(?:\.\d+)*/)?.[0] || "").split(".").filter(Boolean).map(Number);
  }
  function H(M, B) {
    const Y = F(M), ne = F(B), J = Math.max(Y.length, ne.length);
    for (let se = 0; se < J; se++) {
      const ve = Y[se] || 0, ge = ne[se] || 0;
      if (ve !== ge) return ve > ge ? 1 : -1;
    }
    return String(M || "").localeCompare(String(B || ""));
  }
  function j(M = []) {
    const B = M.find((Y) => Y.is_latest) || M[0];
    return String(B?.version || "");
  }
  function O(M, B) {
    return !!(M && B && M !== B && H(M, B) > 0);
  }
  function D(M) {
    const B = String(M || "").trim().replace(/^[>=<~^]+v?/, "");
    return B ? `>=${B}` : ">=v0.0.0";
  }
  function E(M) {
    return M?.component && y.value[M.component] || null;
  }
  function d(M, B) {
    const Y = y.value[M];
    y.value = {
      ...y.value,
      [M]: {
        component: M,
        currentVersion: B.currentVersion ?? Y?.currentVersion ?? "",
        latestVersion: B.latestVersion ?? Y?.latestVersion ?? "",
        status: B.status ?? Y?.status ?? "current",
        message: B.message
      }
    };
  }
  function K(M) {
    const B = E(M);
    return B ? B.status === "available" ? `${B.currentVersion || "?"} → ${B.latestVersion || "?"}` : B.status === "queued" ? "queued" : B.status === "skipped" ? "skipped" : B.status === "planning" ? "planning" : B.status === "updating" ? "updating" : B.status === "updated" ? "updated" : B.status === "blocked" ? "blocked" : B.status === "failed" ? "failed" : "" : "";
  }
  function p(M) {
    const B = E(M)?.status;
    return B === "planning" || B === "updating" ? "tabler:loader-2" : B === "updated" ? "tabler:check" : B === "queued" ? "tabler:clock" : B === "skipped" ? "tabler:player-skip-forward" : B === "blocked" ? "tabler:lock" : B === "failed" ? "tabler:alert-triangle" : "tabler:arrow-up-circle";
  }
  function g(M) {
    const B = E(M)?.status;
    return B === "planning" || B === "updating";
  }
  async function L() {
    if (!e || S.value) return;
    S.value = !0, o.value = null;
    const M = {};
    let B = 0, Y = 0;
    try {
      for (const ne of t.value) {
        if (!s(ne) || !i(ne)) continue;
        const J = pt(ne);
        try {
          const se = await e.listVersions(ne.component), ve = j(se.items), ge = O(ve, J) ? "available" : "current";
          ge === "available" && B++, M[ne.component] = { component: ne.component, currentVersion: J, latestVersion: ve, status: ge }, y.value = { ...M };
        } catch (se) {
          Y++, M[ne.component] = {
            component: ne.component,
            currentVersion: J,
            latestVersion: "",
            status: "failed",
            message: Ee(se, "version scan failed")
          }, y.value = { ...M };
        }
      }
      l("ok", `Found ${B} update${B === 1 ? "" : "s"}${Y ? `, ${Y} failed` : ""}`);
    } finally {
      S.value = !1;
    }
  }
  async function pe(M, B) {
    const Y = M.component;
    d(Y, { status: "planning", message: void 0 });
    try {
      const ne = await e.planInstall({ id: M.dependencyId, component: Y, version: B, migration_policy: "up" }), J = tn(ne);
      return J ? (d(Y, { status: "blocked", message: J }), null) : ne;
    } catch (ne) {
      const J = Ee(ne, "update plan failed");
      return d(Y, { status: "failed", message: J }), null;
    }
  }
  async function N(M) {
    const B = y.value[at]?.latestVersion;
    d(at, { currentVersion: M.active, status: "planning" });
    try {
      const Y = await Gl(e, M, B);
      d(at, { status: "updated", currentVersion: Y, latestVersion: Y });
    } catch (Y) {
      throw d(at, { status: "failed", message: Ee(Y, "Keeper update failed") }), Y;
    }
  }
  async function te(M) {
    if (!e || !M.component || $.value || T) return !1;
    T = !0;
    let B = !1;
    try {
      let Y = E(M);
      if (!Y) {
        const ve = pt(M), ge = await e.listVersions(M.component), Re = j(ge.items);
        Y = {
          component: M.component,
          currentVersion: ve,
          latestVersion: Re,
          status: O(Re, ve) ? "available" : "current"
        }, d(M.component, Y);
      }
      if (!Y.latestVersion || !O(Y.latestVersion, pt(M))) return !0;
      const ne = D(Y.latestVersion), J = M.component === go ? await yo(e) : null;
      let se = await pe(M, ne);
      if (!se) return !1;
      if (J && (await N(J), B = !0, se = await pe(M, ne), !se)) {
        const ve = E(M)?.message || "KickSide update paused";
        return d(M.component, { message: `Keeper was updated. ${ve}` }), !1;
      }
      return d(M.component, { status: "updating" }), await Hn(e, se), d(M.component, {
        status: "updated",
        currentVersion: Y.latestVersion,
        latestVersion: Y.latestVersion
      }), B || f(), !0;
    } catch (Y) {
      const ne = Ee(Y, "update failed");
      return d(M.component, { status: "failed", message: B ? `Keeper was updated. ${ne}` : ne }), !1;
    } finally {
      try {
        B && (f(), await W());
      } finally {
        T = !1;
      }
    }
  }
  async function W() {
    try {
      await b(), await v();
    } catch (M) {
      l("error", `Module status could not be refreshed: ${Ee(M, "refresh failed")}`);
    }
  }
  async function Z(M, B) {
    for (const J of M) d(J.component, { status: "planning" });
    const Y = await e.planBatchInstall({
      dependencies: M.map((J) => ({
        id: J.dependencyId,
        component: J.component,
        version: D(E(J).latestVersion)
      })),
      run_migrations: !0,
      migration_policy: "up"
    }), ne = /* @__PURE__ */ new Map();
    for (const J of Y.plans) {
      const se = tn(J);
      se && ne.set(J.dependency?.component || "Unknown module", se);
    }
    if (!Y.applicable || ne.size) {
      for (const se of M) d(se.component, {
        status: ne.has(se.component) ? "blocked" : "skipped",
        message: ne.get(se.component) || "Batch not applied because its plan is blocked"
      });
      const J = ne.size ? [...ne].map(([se, ve]) => `${se}: ${ve}`).join(". ") : B ? "Update plan cannot be applied." : "Update plan cannot be applied. No modules were changed.";
      return C.value = {
        message: B ? `Keeper was updated. ${J}` : J,
        code: "PLAN_NOT_APPLICABLE"
      }, l("error", C.value.message), null;
    }
    if (!Y.install_payload?.dependencies?.length)
      throw new Tt("INSTALL_PAYLOAD_MISSING", "Update plan returned no install payload");
    return Y;
  }
  async function ae() {
    if ($.value || T || A.value.length === 0) return;
    $.value = !0, C.value = null;
    let M = [...A.value], B = !1, Y = !1, ne = "plan";
    try {
      const J = M.some((ge) => ge.component === go) ? await yo(e) : null;
      let se = await Z(M, !1);
      if (!se || J && (ne = "install", await N(J), B = !0, M = M.filter((ge) => ge.component !== at), ne = "plan", se = await Z(M, !0), !se))
        return;
      const ve = M.length + (B ? 1 : 0);
      for (const ge of M) d(ge.component, { status: "updating" });
      ne = "install", await Hn(e, se), Y = !0;
      for (const ge of M) d(ge.component, { status: "updated" });
      l("ok", `Updated ${ve} module${ve === 1 ? "" : "s"}`);
    } catch (J) {
      const se = Ee(J, "update failed"), ve = B ? `Keeper was updated. ${se}` : se;
      for (const ge of M) d(ge.component, { status: "failed", message: ve });
      C.value = {
        message: `Could not ${ne} updates. ${ve}`,
        code: J instanceof Tt ? J.code : void 0
      }, l("error", ve);
    } finally {
      try {
        (B || Y) && f(), await W();
      } finally {
        $.value = !1;
      }
    }
  }
  return {
    updateScan: y,
    updateScanLoading: S,
    updateAllRunning: $,
    updateAllError: C,
    availableUpdates: A,
    updateInfoForDep: E,
    updateStatusLabel: K,
    updateStatusIcon: p,
    updateStatusBusy: g,
    scanInstalledUpdates: L,
    updateInstalledDependency: te,
    updateAllAvailable: ae
  };
}
function Yl({ hub: e, loadCatalog: t }) {
  const o = R(!1), s = R(!1), i = R(!1), l = R(!1), f = R(null), b = R(""), v = R(!1), y = R(!1), S = R(null), $ = U(() => f.value?.orgs || []), C = U(() => f.value?.username || f.value?.user_id || ""), T = U(() => !!f.value?.authenticated), A = U(() => !!(f.value?.authenticated && f.value?.expired)), F = U(() => i.value ? "tabler:key" : A.value ? "tabler:alert-triangle" : "tabler:key-off"), H = U(() => i.value ? "Hub token set" : A.value ? "Hub token expired" : "Set Hub token"), j = U(() => {
    const p = f.value?.expires_at;
    if (!p) return "";
    const g = new Date(p);
    return isNaN(g.getTime()) ? "" : g.toLocaleDateString();
  });
  function O(p) {
    f.value = p?.authenticated ? p : null;
    const g = Lo(p);
    i.value = g, l.value = g;
  }
  async function D() {
    try {
      const { data: p } = await Wn.get("/api/v1/user/me");
      o.value = !!(p?.success && p?.security?.is_admin);
    } catch (p) {
      ft("modules:auth", p), o.value = !1;
    } finally {
      s.value = !0;
    }
  }
  async function E() {
    try {
      const p = await e.authStatus();
      O(p);
    } catch (p) {
      ft("modules:hub-auth", p);
    }
  }
  async function d() {
    const p = b.value.trim();
    if (!p) {
      S.value = "Paste a Hub token first.";
      return;
    }
    S.value = null, y.value = !0;
    try {
      const g = await e.authenticate(p);
      O(g), Lo(g) ? (b.value = "", v.value = !1, await t()) : S.value = "That token is invalid or expired.";
    } catch (g) {
      S.value = Ee(g, "failed to save Hub token");
    } finally {
      y.value = !1;
    }
  }
  async function K() {
    S.value = null;
    try {
      await e.logout();
    } catch (p) {
      S.value = Ee(p, "failed to clear Hub token");
      return;
    }
    O(null), await t();
  }
  return {
    isAdmin: o,
    authLoaded: s,
    hubConnected: i,
    hubUsable: l,
    hubStatus: f,
    hubToken: b,
    showTokenPanel: v,
    hubConnecting: y,
    hubError: S,
    hubOrgs: $,
    hubIdentity: C,
    hubTokenStored: T,
    hubTokenExpired: A,
    hubTokenIcon: F,
    hubTokenButtonLabel: H,
    hubExpiry: j,
    applyHubAuthStatus: O,
    loadAuth: D,
    loadHubAuth: E,
    saveHubToken: d,
    clearHubToken: K
  };
}
const Xl = ["kickside", "kickside-plugin"], Ko = "kickside", Jl = "https://portal.wippy.ai/account/tokens", Ql = [
  { label: "Block if any applied", value: "block" },
  { label: "Leave applied migrations", value: "leave" },
  { label: "Revert (down) - may lose data", value: "down" }
];
function er() {
  const e = Co(Wn), t = R(!0), o = R(null), s = Yl({ hub: e, loadCatalog: An }), {
    isAdmin: i,
    authLoaded: l,
    hubConnected: f,
    hubUsable: b,
    hubStatus: v,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: C,
    hubOrgs: T,
    hubIdentity: A,
    hubTokenStored: F,
    hubTokenExpired: H,
    hubTokenIcon: j,
    hubTokenButtonLabel: O,
    hubExpiry: D,
    loadAuth: E,
    loadHubAuth: d,
    saveHubToken: K,
    clearHubToken: p
  } = s, g = R([]), L = R(""), pe = R("all"), N = R(!1), te = R(null), W = R(!0), Z = R([]), ae = R(!1), M = R(null), B = R(""), Y = R("downloads"), ne = Hl({
    hub: e,
    installed: g,
    catalog: Z,
    installedDepFor: $t,
    installedCanUpdate: xt,
    installedUpdateDisabledReason: Gt,
    installedCanUninstall: At,
    installedIsPrivate: Lt
  }), {
    selected: J,
    selectedModule: se,
    detailReadme: ve,
    detailEntries: ge,
    detailLoading: Re,
    detailTab: Ge,
    detailVersions: jt,
    envVars: Rt,
    requirements: De,
    detailGroups: Nt,
    versionMeta: mt,
    selectedInstalledDep: Ze,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: Qe,
    selectedCanUninstall: et,
    selectedIsPrivate: Ye,
    openDetail: lt,
    closeDetail: $e,
    refreshSelectedDetail: Ve
  } = ne, bt = Kl({
    hub: e,
    selected: J,
    selectedInstalledDep: Ze,
    installedIsRoot: Ne,
    installedUninstallDisabledReason: Wt,
    installedCanUninstall: At,
    refreshAll: Ft,
    refreshSelectedDetail: Ve,
    showToast: x,
    notifyModulesChanged: vo
  }), {
    uninstallDialogOpen: Be,
    uninstallDep: Dt,
    uninstallPolicy: _,
    uninstallRunning: z,
    uninstallPreviewLoading: V,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Le,
    uninstallPhase: tt,
    uninstallElapsedSec: Oe,
    selectedUninstallBlockedReason: vt,
    uninstallBlockedReason: gt,
    uninstallActionBlockedReason: Fe,
    openUninstallDialog: ye,
    previewUninstall: yt,
    runUninstall: kt
  } = bt, we = Zl({
    hub: e,
    installed: g,
    installedError: te,
    installedCanUpdate: xt,
    installedIsRoot: Ne,
    showToast: x,
    notifyModulesChanged: vo,
    refreshAll: Ft,
    refreshSelectedDetail: Ve
  }), {
    updateScanLoading: Ue,
    updateAllRunning: nt,
    updateAllError: ln,
    availableUpdates: Vt,
    updateInfoForDep: Kt,
    updateStatusLabel: ot,
    updateStatusIcon: rn,
    updateStatusBusy: Bt,
    scanInstalledUpdates: rt,
    updateInstalledDependency: un,
    updateAllAvailable: He
  } = we, Xe = U(() => {
    const P = /* @__PURE__ */ new Set();
    for (const le of g.value)
      if (le.installed !== !1)
        for (const Ie of zo(le)) P.add(Ie);
    return P;
  }), wt = U(() => Ji(Z.value, B.value)), _e = U(() => wt.value.filter((P) => !Zt(P))), St = U(() => B.value.trim() || _e.value.length < 7 ? [] : [..._e.value].sort((P, le) => (le.total_downloads || 0) - (P.total_downloads || 0)).slice(0, 6)), Ct = U(() => new Set(St.value.map(jn))), dn = U(() => Qi(_e.value.filter((P) => !Ct.value.has(jn(P))), Y.value)), it = U(() => g.value.filter((P) => P.installed !== !1).length), _t = U(() => {
    const P = L.value.trim().toLowerCase(), le = pe.value, Ie = g.value.filter((xe) => xe.installed === !1 || le === "root" && !Ne(xe) || le === "transitive" && Ne(xe) || le === "local" && xe.source !== "local" ? !1 : P ? [
      xe.component,
      xe.id,
      xe.name,
      xe.namespace,
      xe.version,
      xe.source,
      Ke(xe),
      zt(xe),
      jo(xe),
      pt(xe)
    ].filter(Boolean).join(" ").toLowerCase().includes(P) : !0);
    return es(Ie, je);
  }), ut = U(() => g.value.filter((P) => P.installed !== !1 && !!je(P.component)).length), ze = U(() => _t.value.filter((P) => !!je(P.component)).length), Ae = U(() => l.value && !i.value), Ce = R(null), st = U(() => Ce.value !== null);
  function je(P) {
    return Z.value.find((le) => Fn(le, P));
  }
  function It(P) {
    return kn({ full_name: P.component });
  }
  function qt(P) {
    const le = je(P.component);
    return le ? sn(le) : "tabler:package";
  }
  function Lt(P) {
    return yn(je(P.component)) || yn(P);
  }
  function Ne(P) {
    return ts(P || {});
  }
  function Ke(P) {
    return ns(P);
  }
  function zt(P) {
    return os(P);
  }
  function Wt(P) {
    if (Ne(P)) return "";
    const le = zt(P);
    return le ? `Installed as a dependency; ${le}` : "Installed as a dependency of another module";
  }
  function xt(P) {
    return !!(P?.component && P.source !== "local");
  }
  function Gt(P) {
    return P.source === "local" ? "Local replacement; update from source" : "No Hub dependency update action available";
  }
  function At(P) {
    return !!(P && Ne(P));
  }
  function Zt(P) {
    return zo(P).some((le) => Xe.value.has(le));
  }
  function $t(P) {
    return g.value.find((le) => Fn(le, P));
  }
  function x(P, le) {
    const Ie = ai?.toast;
    typeof Ie == "function" ? Ie({ severity: P === "ok" ? "success" : "error", summary: le }) : (o.value = { kind: P, message: le }, setTimeout(() => {
      o.value?.message === le && (o.value = null);
    }, 5e3));
  }
  function k() {
    J.value && Xn({
      full_name: J.value.component,
      latest_version: J.value.version,
      description: J.value.description
    });
  }
  function Je() {
    const P = J.value && $t(J.value.component);
    P && xt(P) && q(P);
  }
  function Zn() {
    const P = J.value && $t(J.value.component);
    P && At(P) && ye(P);
  }
  async function Yn() {
    N.value = !0, te.value = null;
    try {
      g.value = Ul(await e.listDependencies());
    } catch (P) {
      g.value = [], ft("modules:listDependencies", P), te.value = Ee(P, "dependency graph unavailable");
    }
    N.value = !1;
  }
  async function An() {
    ae.value = !0, M.value = null;
    try {
      Z.value = (await e.fetchAllByKeyword(Xl, 100, !0)).filter(is);
    } catch (P) {
      ft("modules:catalog", P), P instanceof Tt && (P.code === "UNAUTHORIZED" || P.code === "FORBIDDEN") ? b.value = !1 : M.value = Ee(P, `failed to load ${Ko} catalog`);
    } finally {
      ae.value = !1;
    }
  }
  async function Ft() {
    await Promise.all([Yn(), An()]);
  }
  function Xn(P) {
    const le = Bn(P);
    Ce.value = {
      mode: "install",
      component: le,
      version: P.latest_version ? String(P.latest_version) : "",
      currentId: null,
      catalogItem: je(le) || P,
      installedDep: null
    };
  }
  function q(P) {
    xt(P) && (Ce.value = {
      mode: "update",
      component: P.component,
      // Let the dialog load and select the newest published release. Seeding
      // this with the resolved version re-submits the current package while
      // presenting the operation as an update.
      version: "",
      currentId: P.dependencyId || null,
      catalogItem: je(P.component) || null,
      installedDep: P
    });
  }
  function ke() {
    Ce.value = null;
  }
  async function Se() {
    await Ft(), await Ve(), ke();
  }
  return zn(() => {
    si("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
    });
  }), Ni(async () => {
    try {
      if (await E(), !i.value) return;
      await d(), await Ft();
    } finally {
      t.value = !1;
    }
  }), {
    LABEL: Ko,
    HUB_PORTAL: Jl,
    UNINSTALL_MIGRATION_OPTIONS: Ql,
    initialLoading: t,
    accessDenied: Ae,
    statusBanner: o,
    hubConnected: f,
    hubStatus: v,
    hubToken: y,
    showTokenPanel: S,
    hubConnecting: $,
    hubError: C,
    hubOrgs: T,
    hubIdentity: A,
    hubTokenStored: F,
    hubTokenExpired: H,
    hubTokenIcon: j,
    hubTokenButtonLabel: O,
    hubExpiry: D,
    selected: J,
    selectedModule: se,
    detailReadme: ve,
    detailEntries: ge,
    detailLoading: Re,
    detailTab: Ge,
    detailVersions: jt,
    envVars: Rt,
    requirements: De,
    detailGroups: Nt,
    versionMeta: mt,
    selectedCanUpdate: ht,
    selectedUpdateDisabledReason: Qe,
    selectedCanUninstall: et,
    selectedIsPrivate: Ye,
    selectedUninstallBlockedReason: vt,
    entryName: Vl,
    entryDesc: Bl,
    entryIcon: Fl,
    installed: g,
    installedFilter: L,
    installedKindFilter: pe,
    installedTotal: it,
    updateScanLoading: Ue,
    updateAllRunning: nt,
    updateAllError: ln,
    availableUpdates: Vt,
    installedLoading: N,
    installedError: te,
    installedOpen: W,
    catalog: Z,
    catalogLoading: ae,
    catalogError: M,
    catalogInstalledTotal: ut,
    visibleCatalogInstalled: ze,
    browseFilter: B,
    sortBy: Y,
    availableItems: _e,
    featured: St,
    sortedItems: dn,
    visibleInstalled: _t,
    catalogItemFor: je,
    installedAccent: It,
    installedIcon: qt,
    installedIsPrivate: Lt,
    installedIsRoot: Ne,
    installedRole: Ke,
    installedUsedBy: zt,
    installedCanUpdate: xt,
    installedUpdateDisabledReason: Gt,
    installedCanUninstall: At,
    installedMigrationSummary: jo,
    updateInfoForDep: Kt,
    updateStatusLabel: ot,
    updateStatusIcon: rn,
    updateStatusBusy: Bt,
    scanInstalledUpdates: rt,
    updateInstalledDependency: un,
    updateAllAvailable: He,
    installDialogOpen: st,
    installTarget: Ce,
    closeInstallDialog: ke,
    onInstallChanged: Se,
    uninstallDialogOpen: Be,
    uninstallDep: Dt,
    uninstallPolicy: _,
    uninstallRunning: z,
    uninstallPreviewLoading: V,
    uninstallPreview: Q,
    uninstallExecution: oe,
    uninstallCode: ce,
    uninstallError: fe,
    uninstallRequiredBy: Le,
    uninstallBlockedReason: gt,
    uninstallActionBlockedReason: Fe,
    uninstallPhase: tt,
    uninstallElapsedSec: Oe,
    previewUninstall: yt,
    executionStepLabel: ii,
    openDetail: lt,
    closeDetail: $e,
    detailInstall: k,
    detailUpdate: Je,
    detailUninstall: Zn,
    refreshAll: Ft,
    saveHubToken: K,
    clearHubToken: p,
    openUpdateDialog: q,
    openUninstallDialog: ye,
    installedUninstallDisabledReason: Wt,
    runUninstall: kt
  };
}
const tr = ["aria-label", "aria-busy"], nr = /* @__PURE__ */ Pt({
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
      await nn();
      const b = i.value;
      b && (o.visible && !b.open ? b.showModal() : !o.visible && b.open && b.close());
    }
    function f(b) {
      b.preventDefault(), o.busy || s("close");
    }
    return We(() => o.visible, l), zn(l), qn(() => {
      i.value?.open && i.value.close();
    }), (b, v) => (a(), r("dialog", {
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
      u("header", {
        class: ie(e.headerClass)
      }, [
        ue(b.$slots, "header"),
        h(n(re), {
          type: "button",
          text: "",
          severity: "secondary",
          "aria-label": "Close dialog",
          disabled: e.busy,
          onClick: v[0] || (v[0] = (y) => s("close"))
        }, {
          default: ee(() => [...v[2] || (v[2] = [
            I("×", -1)
          ])]),
          _: 1
        }, 8, ["disabled"])
      ], 2),
      u("div", {
        class: ie(e.contentClass)
      }, [
        ue(b.$slots, "default")
      ], 2),
      b.$slots.footer ? (a(), r("footer", {
        key: 0,
        class: ie(e.footerClass)
      }, [
        ue(b.$slots, "footer")
      ], 2)) : m("", !0)
    ], 40, tr));
  }
}), bn = "data-kx-cut-title";
function or(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Qn(e, t) {
  const o = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (o && or(e))
    e.hasAttribute(bn) || e.setAttribute(bn, e.getAttribute("title") ?? ""), e.setAttribute("title", o);
  else if (e.hasAttribute(bn)) {
    const s = e.getAttribute(bn) ?? "";
    s ? e.setAttribute("title", s) : e.removeAttribute("title"), e.removeAttribute(bn);
  }
}
const eo = {
  mounted(e, t) {
    const o = { observer: null, text: t.value };
    e.__kxCut = o, typeof ResizeObserver < "u" && (o.observer = new ResizeObserver(() => Qn(e, o.text)), o.observer.observe(e)), Qn(e, o.text);
  },
  updated(e, t) {
    const o = e.__kxCut;
    o && (o.text = t.value), Qn(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, ir = ["aria-expanded", "aria-controls", "aria-label", "disabled"], sr = { class: "p-select-label" }, ar = {
  key: 0,
  class: "kx-ps-val"
}, lr = { class: "kx-ps-val-label kx-cut" }, rr = {
  key: 1,
  class: "kx-ps-ph"
}, ur = { class: "p-select-dropdown" }, dr = { class: "p-select-overlay kx-ps-panel" }, cr = {
  key: 0,
  class: "p-select-header"
}, pr = ["aria-label", "aria-controls", "placeholder", "aria-activedescendant"], fr = ["id", "aria-label"], mr = {
  key: 0,
  class: "p-select-option-group",
  role: "presentation"
}, hr = ["id", "aria-selected", "onClick", "onMousemove"], br = { class: "kx-ps-opt-body" }, vr = { class: "kx-ps-opt-title kx-cut" }, gr = {
  key: 0,
  class: "kx-ps-opt-sub kx-cut"
}, yr = {
  key: 0,
  class: "p-select-empty-message",
  role: "status"
}, kr = {
  key: 1,
  class: "p-select-empty-message",
  role: "presentation"
}, wr = {
  key: 1,
  class: "p-select-empty-message",
  role: "alert"
}, Sr = ["disabled"], Cr = 8, qo = /* @__PURE__ */ Pt({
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
    const o = e, s = t, i = R(null), l = R(null), f = R(!1), b = R(""), v = R(0), y = Gi(), S = U(() => o.remote || o.items.length > Cr), $ = U(() => o.items.some((O) => O.group)), C = U(() => {
      const O = b.value.trim().toLowerCase(), D = /* @__PURE__ */ new Map();
      for (const d of o.items) {
        if (!o.remote && O && ![d.title, d.subtitle, d.id, d.group].some((g) => g?.toLowerCase().includes(O))) continue;
        const K = d.group || "Other", p = D.get(K);
        p ? p.push(d) : D.set(K, [d]);
      }
      let E = 0;
      return [...D.entries()].sort((d, K) => d[0].localeCompare(K[0])).map(([d, K]) => ({ group: d, items: K.map((p) => ({ item: p, index: E++ })) }));
    }), T = U(() => C.value.flatMap((O) => O.items)), A = U(() => o.items.find((O) => O.id === o.modelValue)), F = U(() => T.value[v.value] ? `${y}-${v.value}` : void 0);
    We(b, () => {
      v.value = 0;
    }), We([f, b], ([O, D]) => {
      O && o.remote && s("search", D);
    }), We(() => o.disabled, (O) => {
      O && (f.value = !1);
    }), We(f, async (O) => {
      if (!O) {
        i.value?.focus();
        return;
      }
      b.value = "", v.value = Math.max(0, T.value.findIndex(({ item: D }) => D.id === o.modelValue)), await nn(), l.value?.focus();
    });
    function H(O) {
      o.disabled || o.loading || (s("update:modelValue", O.id), f.value = !1);
    }
    async function j(O) {
      if (O.key === "Escape" && f.value) {
        O.preventDefault(), O.stopPropagation(), f.value = !1;
        return;
      }
      if (!["ArrowDown", "ArrowUp", "Home", "End", "Enter"].includes(O.key)) return;
      if (O.preventDefault(), !f.value) {
        f.value = !0;
        return;
      }
      if (O.key === "Enter") {
        const d = T.value[v.value];
        d && H(d.item);
        return;
      }
      const D = T.value.length - 1;
      v.value = O.key === "Home" ? 0 : O.key === "End" ? D : Math.max(0, Math.min(D, v.value + (O.key === "ArrowDown" ? 1 : -1))), await nn(), i.value?.getRootNode()?.querySelector(`[id="${F.value}"]`)?.scrollIntoView({ block: "nearest" });
    }
    return (O, D) => (a(), r(X, null, [
      u("button", {
        ref_key: "anchor",
        ref: i,
        type: "button",
        class: "kx-ps p-select",
        role: "combobox",
        "aria-haspopup": "listbox",
        "aria-expanded": f.value,
        "aria-controls": n(y),
        "aria-label": e.ariaLabel,
        disabled: e.disabled,
        onClick: D[0] || (D[0] = (E) => f.value = !f.value),
        onKeydown: j
      }, [
        u("span", sr, [
          A.value ? (a(), r("span", ar, [
            A.value.icon ? (a(), me(n(w), {
              key: 0,
              icon: A.value.icon,
              class: "kx-ps-val-ico",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : m("", !0),
            be((a(), r("span", lr, [
              I(c(A.value.title), 1)
            ])), [
              [n(eo)]
            ])
          ])) : (a(), r("span", rr, c(e.placeholder || "Select…"), 1))
        ]),
        u("span", ur, [
          h(n(w), {
            icon: "tabler:chevron-down",
            "aria-hidden": "true"
          })
        ])
      ], 40, ir),
      h(wi, {
        open: f.value,
        "onUpdate:open": D[3] || (D[3] = (E) => f.value = E),
        anchor: i.value
      }, {
        default: ee(() => [
          u("div", dr, [
            S.value ? (a(), r("div", cr, [
              be(u("input", {
                ref_key: "search",
                ref: l,
                "onUpdate:modelValue": D[1] || (D[1] = (E) => b.value = E),
                type: "search",
                class: "p-inputtext p-select-filter",
                "aria-label": `Search ${e.ariaLabel || e.placeholder || "options"}`,
                "aria-controls": n(y),
                placeholder: e.searchPlaceholder,
                "aria-activedescendant": F.value,
                onKeydown: j
              }, null, 40, pr), [
                [En, b.value]
              ])
            ])) : m("", !0),
            u("ul", {
              id: n(y),
              class: "p-select-list kx-ps-options",
              role: "listbox",
              "aria-label": e.ariaLabel || e.placeholder || "Options"
            }, [
              (a(!0), r(X, null, de(C.value, (E) => (a(), r(X, {
                key: E.group
              }, [
                $.value ? (a(), r("li", mr, c(E.group), 1)) : m("", !0),
                (a(!0), r(X, null, de(E.items, ({ item: d, index: K }) => (a(), r("li", {
                  id: `${n(y)}-${K}`,
                  key: d.id,
                  class: ie(["p-select-option kx-ps-option", { "p-select-option-selected": d.id === e.modelValue, "p-focus": K === v.value }]),
                  role: "option",
                  "aria-selected": d.id === e.modelValue,
                  onClick: (p) => H(d),
                  onMousemove: (p) => v.value = K
                }, [
                  d.icon ? (a(), me(n(w), {
                    key: 0,
                    icon: d.icon,
                    class: "kx-ps-opt-ico",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : m("", !0),
                  u("span", br, [
                    be((a(), r("span", vr, [
                      I(c(d.title), 1)
                    ])), [
                      [n(eo)]
                    ]),
                    d.subtitle ? be((a(), r("span", gr, [
                      I(c(d.subtitle), 1)
                    ])), [
                      [n(eo)]
                    ]) : m("", !0)
                  ])
                ], 42, hr))), 128))
              ], 64))), 128)),
              e.loading ? (a(), r("li", yr, "Loading…")) : !T.value.length && !e.error ? (a(), r("li", kr, "No matches")) : m("", !0)
            ], 8, fr),
            e.error ? (a(), r("div", wr, c(e.error), 1)) : m("", !0),
            e.more ? (a(), r("button", {
              key: 2,
              type: "button",
              class: "p-button p-button-secondary",
              "data-testid": "picker-more",
              disabled: e.loading || e.disabled,
              onClick: D[2] || (D[2] = (E) => s("more"))
            }, "Load more", 8, Sr)) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 64));
  }
});
function Dn() {
  return { status: "idle", modules: [], findings: [], scanned: 0, total: 0 };
}
function _r(e) {
  return e.some((t) => t.severity === "critical") ? "critical" : e.some((t) => t.severity === "warning") ? "warnings" : "clean";
}
function Wo(e, t) {
  return e === "warnings" && t.length > 0 && t.every((o) => o.severity === "info") ? "clean" : e;
}
const to = {
  info: { label: "Info", icon: "tabler:info-circle", tone: "info" },
  warning: { label: "Warning", icon: "tabler:alert-triangle", tone: "warn" },
  critical: { label: "Critical", icon: "tabler:shield-x", tone: "danger" }
};
function Ir(e) {
  return e.severity === "warning";
}
function xr(e) {
  return e.severity === "info";
}
const $r = ["clean", "warnings", "critical", "error", "unavailable", "skipped"];
function Go(e) {
  return $r.includes(e) ? e : "clean";
}
function Or(e) {
  return e === "critical" ? "critical" : e === "warning" ? "warning" : "info";
}
function Lr(e) {
  const t = e && typeof e == "object" ? e : {}, o = [], s = [];
  let i;
  for (const v of t.modules || []) {
    const y = String(v.module || ""), S = v.version ? String(v.version) : void 0, $ = v.outcome_code === "TIMEOUT";
    $ && (i ??= v.findings?.[0]?.detail || "The reviewer reached the scan deadline.");
    const C = ($ ? [] : v.findings || []).map((T, A) => ({
      id: `${y}#${A}`,
      module: y,
      version: S,
      severity: Or(T.severity),
      title: String(T.title || "Issue"),
      detail: T.detail ? String(T.detail) : void 0,
      location: T.location ? String(T.location) : void 0
    }));
    for (const T of C) s.push(T);
    o.push({
      module: y,
      version: S,
      status: Wo(Go(v.status), C),
      outcomeCode: v.outcome_code,
      summary: v.summary ? String(v.summary) : void 0,
      findings: C
    });
  }
  const l = typeof t.total == "number" ? t.total : o.length, f = typeof t.scanned == "number" ? t.scanned : o.length, b = t.overall_status ? Wo(Go(t.overall_status), s) : _r(s);
  return {
    status: i && b !== "critical" ? "timed_out" : b,
    summary: t.overall_summary ? String(t.overall_summary) : void 0,
    timeoutReason: i,
    modules: o,
    findings: s,
    scanned: f,
    total: l
  };
}
const zr = "existing_short";
function Ar({ props: e, plan: t, plannedRequest: o, activeSection: s, invalidatePlan: i, refreshPlan: l, planCurrent: f }) {
  const b = R([]), v = R({}), y = R({}), S = U(() => {
    const _ = /* @__PURE__ */ new Map();
    for (const z of b.value) {
      const V = String(z.module || "");
      _.has(V) || _.set(V, []), _.get(V).push(z);
    }
    return Array.from(_.entries()).map(([z, V]) => ({ module: z, items: V, direct: !V.every((Q) => Mn(Q, e.component)) })).sort((z, V) => z.direct === V.direct ? z.module.localeCompare(V.module) : z.direct ? -1 : 1);
  }), $ = U(() => b.value.filter((_) => !Mn(_, e.component))), C = U(() => b.value.filter((_) => !J(_))), T = U(() => b.value.length - $.value.length), A = U(() => b.value.filter((_) => _.missing === !0).map(he).filter(Boolean)), F = U(() => b.value.filter((_) => !g(_.value)).length), H = U(() => Rt().length), j = R(!1), O = R(null);
  let D = null;
  const E = R(0), d = R({}), K = U(() => Object.keys(d.value).length);
  let p = 0;
  function g(_) {
    return _ == null || typeof _ == "string" && !_.trim();
  }
  function L(_) {
    return _ == null ? "" : typeof _ == "object" ? JSON.stringify(_) : String(_);
  }
  function pe(_) {
    if (_.expected_type) return _.expected_type;
    const z = [_.value, _.default, ...(_.suggestions || []).map((V) => V.value)];
    for (const V of z) {
      if (typeof V == "boolean" || typeof V == "number") return typeof V;
      if (Array.isArray(V)) return "array";
      if (V && typeof V == "object") return "object";
    }
    return "string";
  }
  function N(_, z) {
    if (typeof z != "string") return z;
    const V = z.trim(), Q = pe(_);
    if (Q === "boolean") return /^(true|false)$/.test(V) ? V === "true" : z;
    if (Q === "number" || Q === "integer") return V && Number.isFinite(Number(V)) ? Number(V) : z;
    if (Q === "array" || Q === "object")
      try {
        return JSON.parse(V);
      } catch {
        return z;
      }
    return z;
  }
  function te(_, z) {
    const V = pe(_);
    return V === "array" ? Array.isArray(z) : V === "object" ? z !== null && typeof z == "object" && !Array.isArray(z) : V === "integer" ? typeof z == "number" && Number.isInteger(z) : typeof z === V && (V !== "number" || Number.isFinite(z));
  }
  function W(_) {
    const z = y.value[he(_)];
    return z !== void 0 && !g(z) && !te(_, N(_, z));
  }
  function Z(_, z) {
    const V = he(_);
    if (!V || J(_)) return;
    const Q = L(z ?? ""), oe = N(_, z ?? ""), ce = g(oe) || !te(_, oe) ? void 0 : { value: typeof oe == "string" ? oe.trim() : oe, transitive: Mn(_, e.component) };
    if (y.value[V] === Q && JSON.stringify(v.value[V]) === JSON.stringify(ce)) return;
    y.value = { ...y.value, [V]: Q };
    const fe = { ...v.value };
    ce ? fe[V] = ce : delete fe[V], v.value = fe, i();
  }
  function ae(_) {
    return W(_);
  }
  function M(_) {
    const z = pe(_);
    return z === "boolean" ? "expects true or false" : `expects ${z === "integer" || z === "object" || z === "array" ? "an" : "a"} ${z}`;
  }
  const B = U(() => b.value.filter(W).map(he).filter(Boolean));
  function Y(_) {
    const z = y.value[he(_)];
    return z !== void 0 ? z : L(_.value);
  }
  function ne(_) {
    return _.missing === !0;
  }
  function J(_) {
    return Mn(_, e.component) && _.missing !== !0 && _.value_source !== "provided" && _.value_source !== "provided_bare" && !(he(_) in v.value) && !(he(_) in y.value);
  }
  function se() {
    const _ = [], z = [];
    for (const [V, Q] of Object.entries(v.value))
      (Q.transitive ? z : _).push({ name: V, value: Q.value });
    return { parameters: _, requirement_bindings: z };
  }
  function ve(_) {
    const z = /* @__PURE__ */ new Set(), V = [];
    for (const Q of _.suggestions || []) {
      const oe = L(Q.value).trim();
      if (!oe || z.has(oe)) continue;
      z.add(oe);
      const ce = String(Q.label || oe).trim(), fe = [Q.kind, Q.source, Q.description].filter(Boolean).map(String).join(" | ");
      V.push({ label: ce && ce !== oe ? `${ce} (${oe})` : oe, value: oe, title: fe });
    }
    return V;
  }
  function ge(_) {
    for (const z of t.value?.recommended_parameters || [])
      if (z.name === _ && L(z.value).trim() !== "") return L(z.value);
    return "";
  }
  function Re(_) {
    const z = new Set((_.suggestions || []).filter((V) => V.source === zr).map((V) => L(V.value).trim()).filter(Boolean));
    return z.size === 1 ? [...z][0] : "";
  }
  function Ge(_) {
    const z = he(_);
    if (!z || J(_) || !g(Y(_))) return "";
    const V = Re(_);
    if (V) return V;
    const Q = ge(z).trim();
    if (Q) return Q;
    const oe = L(_.default).trim();
    if (oe) return oe;
    const ce = ve(_).map((Le) => Le.value).filter(Boolean);
    if (ce.length === 1) return ce[0];
    const fe = jt(_);
    return fe.length && fe[0].score > 0 && (fe.length === 1 || fe[0].score > fe[1].score) ? fe[0].value : "";
  }
  function jt(_) {
    return String(_.expected_kind || "").trim() !== "security.scope" ? [] : (_.suggestions || []).map((z) => {
      const V = L(z.value).trim(), Q = String(z.label || "").toLowerCase(), oe = String(z.description || "").toLowerCase();
      let ce = 0;
      return V || (ce -= 1e3), (Q.includes("system") || oe.includes("system") || oe.includes("internal")) && (ce -= 50), (Q.includes("admin") || oe.includes("full access") || oe.includes("assign sparingly")) && (ce -= 50), (oe.includes("signed-in") || oe.includes("authenticated")) && (ce += 30), (Q === "user" || Q === "member") && (ce += 20), { value: V, score: ce };
    }).filter((z) => z.value).sort((z, V) => V.score - z.score || z.value.localeCompare(V.value));
  }
  function Rt() {
    const _ = [];
    for (const z of C.value) {
      if (!ne(z)) continue;
      const V = he(z), Q = Ge(z);
      V && Q && _.push({ name: V, value: Q });
    }
    return _;
  }
  function De(_) {
    return Ge(_) !== "";
  }
  function Nt(_) {
    const z = he(_), V = Ge(_);
    if (!z || !V) {
      s.value = "requirements", E.value++;
      return;
    }
    Z(_, V);
  }
  function mt() {
    const _ = Rt();
    if (!_.length) {
      s.value = "requirements", E.value++;
      return;
    }
    for (const z of _) {
      const V = b.value.find((Q) => he(Q) === z.name);
      V && Z(V, String(z.value));
    }
  }
  function Ze() {
    return C.value.filter((_) => g(Y(_)) && (_.missing || _.value_source === "conflict" || _.expected_type || ve(_).length)).map((_) => ({ name: _.full_id || he(_) }));
  }
  const ht = U(() => Ze().length);
  function Qe(_, z) {
    return g(z) || !te(_, z) ? !1 : !_.expected_kind || !!_.suggestions?.some((V) => V.value === z);
  }
  function et(_) {
    const z = { ...d.value };
    for (const V of _) {
      const Q = z[V];
      Q?.value !== void 0 && (delete z[V], Z(Q, Q.value));
    }
    return z;
  }
  async function Ye(_) {
    if (!f.value || j.value) return;
    const z = et(_), V = p;
    if (await l(), V !== p || !f.value) return;
    const Q = {};
    for (const oe of C.value) {
      const ce = he(oe), fe = z[ce];
      fe && g(Y(oe)) && oe.expected_type === fe.expected_type && oe.expected_kind === fe.expected_kind && Qe(oe, fe.value) && (Q[ce] = fe);
    }
    d.value = Q;
  }
  function lt(_) {
    const z = { ...d.value };
    for (const V of _) delete z[V];
    d.value = z;
  }
  function $e(_) {
    !f.value || j.value || et(_);
  }
  async function Ve(_) {
    const z = Ze();
    if (!f.value || !z.length || j.value) return;
    Be();
    const V = p, Q = new AbortController();
    D = Q, j.value = !0, O.value = null, d.value = {}, await new Promise((oe) => {
      let ce = !1, fe = !1;
      const Le = (gt) => {
        if (ce) return;
        if (ce = !0, clearTimeout(tt), Q.signal.aborted || V !== p || D !== Q) {
          oe();
          return;
        }
        D = null;
        const Fe = gt && typeof gt == "object" ? gt : {};
        if (Fe.success === !0) {
          const ye = new Set(z.map((we) => we.name)), yt = {}, kt = new Map((Fe.requirements || []).map((we) => [we.full_id, we]));
          b.value = b.value.map((we) => ({
            ...we,
            resolution_error: kt.get(we.full_id)?.resolution_error
          }));
          for (const we of Fe.parameters || []) {
            const Ue = b.value.find((nt) => (nt.full_id || he(nt)) === we.name || he(nt) === we.name);
            if (!Ue || !ye.has(Ue.full_id || he(Ue)) || !Qe(Ue, we.value) || typeof we.reason != "string" || !we.reason.trim()) {
              O.value = { tone: "warning", code: "INVALID_CHOICE", message: "AI returns an invalid planned value or omits its reason. Choose a value manually." };
              continue;
            }
            yt[he(Ue)] = { ...Ue, value: we.value, choice_reason: we.reason };
          }
          d.value = yt, Object.keys(yt).length ? O.value = { tone: "success", message: "Review AI suggestions before applying." } : O.value || (O.value = { tone: "warning", message: "No valid AI suggestion is available. Choose a value manually." });
        } else
          O.value = {
            tone: "warning",
            code: Fe.code,
            kind: Fe.kind,
            details: Fe.details,
            message: Fe.error || "AI could not resolve these settings. Choose a value manually."
          };
        j.value = !1, oe();
      }, tt = setTimeout(() => {
        Le({ success: !1, code: "TIMEOUT", error: "AI requirement resolution timed out." }), Q.abort();
      }, 2e4);
      Q.signal.addEventListener("abort", () => {
        ce || (ce = !0, clearTimeout(tt), oe());
      }, { once: !0 });
      const Oe = o.value, vt = {
        component: Oe?.component || e.component,
        ...Oe?.version ? { version: Oe.version } : {},
        ...Oe?.id ? { current_id: Oe.id } : {},
        parameters: Oe?.parameters || [],
        requirement_bindings: Oe?.requirement_bindings || [],
        requirements: z,
        signal: Q.signal,
        accept: () => {
          ce || (fe = !0);
        },
        respond: Le
      };
      _?.dispatchEvent(new CustomEvent("instrumentRequirementResolution", { detail: vt, bubbles: !0, composed: !0 })), fe || Le({ success: !1, code: "MODEL_UNAVAILABLE", error: "Configure an AI model to suggest settings, or choose values manually." });
    });
  }
  function bt(_) {
    t.value = _, b.value = (_.requirements || []).filter((V) => V.name !== "required_setup" && V.short_name !== "required_setup");
    const z = new Set(b.value.map(he));
    v.value = Object.fromEntries(Object.entries(v.value).filter(([V]) => z.has(V))), y.value = Object.fromEntries(Object.entries(y.value).filter(([V]) => {
      const Q = b.value.find((oe) => he(oe) === V);
      return Q !== void 0 && W(Q);
    }));
  }
  function Be() {
    D?.abort(), D = null, j.value = !1, p++, d.value = {}, O.value = null;
  }
  function Dt() {
    Be(), b.value = [], v.value = {}, y.value = {}, j.value = !1, O.value = null;
  }
  return {
    pendingSuggestions: d,
    pendingCount: K,
    acceptSuggestions: Ye,
    rejectSuggestions: lt,
    editSuggestions: $e,
    displayValue: L,
    requirements: b,
    requirementGroups: S,
    rootRequirements: $,
    editableRequirements: C,
    transitiveRequirementCount: T,
    missingRequirements: A,
    boundRequirementCount: F,
    autoFitCount: H,
    aiResolving: j,
    aiResolutionNotice: O,
    typeInvalidRequirements: B,
    highlightTick: E,
    aiResolvableCount: ht,
    setParameter: Z,
    requirementTypeInvalid: ae,
    requirementTypeHint: M,
    requirementValue: Y,
    requirementMissing: ne,
    requirementReadOnly: J,
    requirementOptions: ve,
    intent: se,
    applyPlan: bt,
    recommendedValueFor: ge,
    autoFitValue: Ge,
    canAutoFitRequirement: De,
    autoFitRequirement: Nt,
    autoFitRequirements: mt,
    resolveRequirementsWithAI: Ve,
    abortAI: Be,
    resetRequirements: Dt
  };
}
function no(e) {
  return e.map((t) => [t.module, t.version || ""].join("\0")).sort().join("");
}
function Mr({ props: e, hub: t, plan: o, planCurrent: s }) {
  const i = R(Dn()), l = R(/* @__PURE__ */ new Set()), f = R(!1);
  let b = 0, v = null;
  const y = U(() => i.value.findings.filter(Ir)), S = U(() => i.value.findings.filter(xr)), $ = U(() => y.value.filter((O) => !l.value.has(O.id)));
  function C(O) {
    const D = new Set(l.value);
    D.add(O.id), l.value = D;
  }
  function T() {
    const O = new Set(l.value);
    for (const D of y.value) O.add(D.id);
    l.value = O;
  }
  function A(O) {
    const D = O ? no(O) : null;
    D !== v && (b++, v = D, i.value = { ...Dn(), total: O?.length || 0 }, l.value = /* @__PURE__ */ new Set(), f.value = !1);
  }
  async function F() {
    const O = o.value?.install_payload;
    if (!t || !e.component || !s.value || !O) return;
    const D = o.value?.graph || [], E = no(D), d = ++b;
    l.value = /* @__PURE__ */ new Set(), f.value = !1, i.value = { status: "scanning", modules: [], findings: [], scanned: 0, total: D.length };
    try {
      const K = await t.scan({ component: O.component, version: O.version });
      if (d !== b) return;
      const p = Lr(K);
      if (no(p.modules) !== E)
        throw new Error("Security scan resolved different module versions. Refresh the install plan and scan again.");
      i.value = p;
    } catch (K) {
      if (d === b) {
        let p = "error", g = Ee(K, "The reviewer did not return a result.");
        K instanceof Tt && (K.code === "TIMEOUT" || K.status === 504 ? (p = "timed_out", K.code !== "TIMEOUT" && (g = "The reviewer did not respond before the deadline.")) : (K.code === "UNAVAILABLE" || K.code === "UNKNOWN" || K.code === "NETWORK" || K.status === 404 || K.status === 503) && (p = "unavailable")), i.value = { ...Dn(), status: p, total: D.length, error: g };
      }
    }
  }
  function H() {
    const O = o.value?.graph || [];
    b++, i.value = {
      status: "skipped",
      modules: [],
      findings: [],
      scanned: 0,
      total: O.length,
      summary: "Security scan skipped by operator."
    }, l.value = /* @__PURE__ */ new Set(), f.value = !1;
  }
  function j() {
    b++;
  }
  return { scan: i, acknowledged: l, criticalConfirmed: f, softFindings: y, notes: S, unacknowledgedSoft: $, acknowledge: C, acknowledgeAllSoft: T, resetScanForPlan: A, runScanNow: F, skipScan: H, cancelScan: j };
}
const Tr = {
  "hub.install.started": "Publishing changeset",
  "hub.install.finished": "Finalizing",
  "hub.migrations.started": "Running migrations",
  "hub.migrations.finished": "Migrations applied",
  "hub.uninstall.started": "Removing entries"
}, oo = [
  { label: "Run migrations (up)", value: "up" },
  { label: "Skip migrations (none)", value: "none" }
];
function Er(e) {
  if (!e || typeof e != "object") return "";
  const t = [e, e.data, e.payload, e.detail];
  for (const o of t)
    if (o && typeof o == "object" && typeof o.event == "string")
      return String(o.event);
  return "";
}
function Pr(e, t) {
  const o = Co(Wn), s = R("overview"), i = R(""), l = R("pin"), f = R([]), b = R(!1), v = U(() => [
    { label: "latest", value: "" },
    ...f.value.map((q) => String(q.version || "")).filter(Boolean).map((q) => ({ label: q, value: q }))
  ]), y = U(() => f.value.find((q) => q.version === i.value) || f.value[0]);
  function S() {
    const q = i.value.trim().replace(/^>=?/, "");
    if (q)
      return l.value === "track" ? `>=${q}` : q;
  }
  const $ = U(() => e.installedDep ? pt(e.installedDep) : ""), C = R(""), T = R(!1), A = R(null), F = R(null), H = R(!1), j = R(!1), O = R(null), D = R(null), E = R(null), d = U(() => (A.value?.graph || []).filter((q) => q.direct || q.module === e.component)), K = U(() => (A.value?.graph || []).filter((q) => !q.direct && q.module !== e.component)), p = U(() => ss(A.value?.graph || [])), g = U(() => {
    const q = [], ke = (Se, P) => {
      for (const le of Se)
        q.push({ ...le, level: P }), ke(le.children, P + 1);
    };
    return ke(p.value, 0), q;
  }), L = U(() => A.value?.module_count || A.value?.graph?.length || 0), pe = U(() => (A.value?.graph || []).reduce((q, ke) => q + (ke.size_bytes || 0), 0));
  function N(q) {
    return rs(q, { currentVersion: $.value, targetModule: e.component });
  }
  const te = Ar({ props: e, plan: A, plannedRequest: F, activeSection: s, invalidatePlan: k, refreshPlan: $t, planCurrent: j }), {
    pendingSuggestions: W,
    pendingCount: Z,
    acceptSuggestions: ae,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Y,
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    transitiveRequirementCount: ve,
    editableRequirements: ge,
    missingRequirements: Re,
    boundRequirementCount: Ge,
    autoFitCount: jt,
    aiResolvableCount: Rt,
    aiResolving: De,
    aiResolutionNotice: Nt,
    resolveRequirementsWithAI: mt,
    highlightTick: Ze,
    setParameter: ht,
    requirementValue: Qe,
    requirementMissing: et,
    requirementReadOnly: Ye,
    requirementOptions: lt,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: Ve,
    requirementTypeHint: bt,
    canAutoFitRequirement: Be,
    autoFitRequirement: Dt,
    autoFitRequirements: _,
    intent: z,
    applyPlan: V,
    resetRequirements: Q,
    abortAI: oe
  } = te, ce = R("up"), fe = R([]), Le = U(() => fe.value.length > 0), tt = U({
    get: () => Le.value ? "up" : ce.value,
    set: (q) => {
      ce.value = q;
    }
  }), Oe = U(() => Le.value ? [oo[0]] : oo), vt = U(() => A.value?.migrations || []), gt = U(() => A.value?.dependency?.id || A.value?.install_payload?.id || ""), Fe = Mr({ props: e, hub: o, plan: A, planCurrent: j }), {
    scan: ye,
    acknowledged: yt,
    criticalConfirmed: kt,
    softFindings: we,
    notes: Ue,
    unacknowledgedSoft: nt,
    acknowledge: ln,
    acknowledgeAllSoft: Vt,
    resetScanForPlan: Kt,
    runScanNow: ot,
    skipScan: rn,
    cancelScan: Bt
  } = Fe, rt = U(() => ye.value.findings.length - Ue.value.length), un = U(() => {
    const q = H.value || De.value ? { tone: "loading" } : Z.value ? { tone: "warn", badge: String(Z.value) } : Re.value.length || $e.value.length ? { tone: "danger", badge: String(Re.value.length + $e.value.length) } : ne.value.length ? { tone: "ok" } : { tone: "none" }, ke = {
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
      modules: H.value ? { tone: "loading" } : O.value ? { tone: "danger" } : A.value ? { tone: "none", badge: String(L.value) } : { tone: "none" },
      requirements: q,
      scan: { tone: ke, badge: rt.value ? String(rt.value) : void 0 },
      review: vt.value.length ? { tone: "none", badge: String(vt.value.length) } : { tone: "none" }
    };
  }), He = R(!1), Xe = R(!1), wt = R(null), _e = R(null), St = R(null), Ct = R(null), dn = U(() => so(wt.value || Ct.value)), it = R(""), _t = R(0);
  let ut = null, ze = null, Ae = 0, Ce = 0, st = 0;
  function je() {
    it.value = "", _t.value = 0;
    const q = Date.now();
    ut = setInterval(() => {
      _t.value = Math.floor((Date.now() - q) / 1e3);
    }, 250);
    try {
      const ke = cs("keeper.hub", (Se) => {
        const P = Tr[Er(Se)];
        P && (it.value = P);
      });
      ze = typeof ke == "function" ? ke : null;
    } catch {
      ze = null;
    }
  }
  function It() {
    if (ut && (clearInterval(ut), ut = null), ze) {
      try {
        ze();
      } catch {
      }
      ze = null;
    }
  }
  function qt() {
    const { parameters: q, requirement_bindings: ke } = z(), P = [...(e.mode === "update" ? Un(e.installedDep?.parameters) : []).filter((le) => !q.some((Ie) => Ie.name === le.name || !le.name.includes(":") && Ie.name.split(":").pop() === le.name)), ...q];
    return {
      component: e.component,
      version: S(),
      id: e.mode === "update" && e.currentId ? e.currentId : void 0,
      migration_policy: tt.value,
      parameters: P.length ? P : void 0,
      requirement_bindings: ke.length ? ke : void 0
    };
  }
  function Lt(q, ke) {
    const Se = ai?.toast;
    typeof Se == "function" && Se({ severity: q === "ok" ? "success" : "error", summary: ke });
  }
  async function Ne(q) {
    const ke = A.value;
    if (!o || !e.component || !ke || !j.value || tn(ke) || Z.value || De.value) return;
    const Se = ++st, P = () => Se === st && e.open;
    q ? Xe.value = !0 : He.value = !0, wt.value = null, St.value = null, _e.value = null, Ct.value = null, q || je();
    let le = !1;
    try {
      if (!q && e.mode === "update" && e.component === go) {
        if (await yo(o)) throw new Error(Ii);
        if (!P()) return;
      }
      const Ie = await Hn(o, ke, q);
      if (!P() || (q || await us(o, fe.value, {
        isCurrent: P,
        onPhase: (xe) => {
          it.value = xe;
        }
      }), !P())) return;
      if (wt.value = Ie, !q) {
        const xe = e.mode === "update" ? "updated" : "installed";
        Lt("ok", `Module ${xe}: ${Ie.dependency?.id || e.component}`), vo(), le = !0;
      }
    } catch (Ie) {
      if (!P()) return;
      ft("install:run", Ie), Ie instanceof Tt && (St.value = Ie.code, Ct.value = Ie.details), _e.value = Ee(Ie, q ? "preview failed" : "install failed"), Lt("error", _e.value);
    } finally {
      Se === st && (q ? Xe.value = !1 : (He.value = !1, It()));
    }
    le && t("changed");
  }
  const Ke = U(() => !A.value || O.value ? "modules" : Z.value || De.value || Re.value.length || $e.value.length || !j.value || tn(A.value) ? "requirements" : ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !kt.value || nt.value.length ? "scan" : null), zt = U(() => He.value || Xe.value || H.value || !A.value || !!O.value || !j.value || Z.value > 0 || De.value || ye.value.status === "scanning" || s.value === "scan" && ye.value.status === "idle"), Wt = U(() => {
    if (Z.value) return `Review ${Z.value} AI suggestion${Z.value === 1 ? "" : "s"}`;
    if (De.value) return "Resolving settings…";
    if (!j.value) return "Validating settings…";
    const q = Re.value.length;
    return q ? `${q} required setting${q === 1 ? "" : "s"} missing` : "Review requirement errors";
  }), xt = U(() => He.value || Xe.value || H.value || !A.value || !!O.value || !j.value || Z.value > 0 || De.value), Gt = U(() => He.value ? e.mode === "update" ? "Updating…" : "Installing…" : ye.value.status === "scanning" ? "Waiting for security scan…" : Ke.value === "scan" && ye.value.status === "idle" ? s.value === "scan" ? "Choose scan option" : "Review scan choice" : ye.value.status === "timed_out" && (!Ke.value || Ke.value === "scan") ? Ke.value === "scan" && s.value !== "scan" ? "Review scan findings" : "Install anyway" : Ke.value === "scan" && s.value === "scan" && (ye.value.status === "warnings" || ye.value.status === "critical") ? "Install anyway" : e.mode === "update" ? "Update" : "Install");
  function At() {
    if (zt.value) return;
    const q = Ke.value;
    if (q === "requirements") {
      s.value = "requirements", Ze.value++;
      return;
    }
    if (q === "scan") {
      if (s.value !== "scan") {
        s.value = "scan";
        return;
      }
      if (ye.value.status === "idle" || ye.value.status === "scanning" || ye.value.status === "critical" && !kt.value || (Vt(), Ke.value)) return;
    }
    if (q === "modules") {
      s.value = "modules";
      return;
    }
    Ne(!1);
  }
  function Zt() {
    if (!A.value || !j.value || tn(A.value) || Z.value || De.value || $e.value.length) {
      s.value = "requirements", Ze.value++;
      return;
    }
    s.value = "review", Ne(!0);
  }
  async function $t() {
    if (!o || !e.component) return;
    x && (clearTimeout(x), x = null);
    const q = ++Ae;
    j.value = !1, H.value = !0, O.value = null, D.value = null, E.value = null;
    const ke = qt();
    try {
      const Se = await o.planInstall(ke);
      if (q !== Ae || !e.open) return;
      const P = ls(Se.requirements || []);
      if (fe.value = P, q !== Ae) return;
      F.value = ke, V(Se), j.value = $e.value.length === 0, Kt(Se.graph || []);
    } catch (Se) {
      if (q !== Ae || !e.open) return;
      ft("install:plan", Se), A.value = null, F.value = null, ye.value = Dn(), O.value = Ee(Se, "failed to plan install"), Se instanceof Tt && (D.value = Se.code, E.value = Se.details);
    } finally {
      q === Ae && (H.value = !1);
    }
  }
  let x = null;
  function k() {
    Ae++, j.value = !1, oe(), Je();
  }
  function Je() {
    x && clearTimeout(x), x = setTimeout(() => {
      $t();
    }, 350);
  }
  async function Zn() {
    if (f.value = [], !(!o || !e.component)) {
      b.value = !0;
      try {
        const q = await o.listVersions(e.component);
        f.value = q.items || [];
      } catch (q) {
        ft("install:versions", q);
      } finally {
        b.value = !1;
      }
    }
  }
  async function Yn() {
    if (C.value = "", !(!o || !e.component)) {
      T.value = !0;
      try {
        const q = await o.getReadme(e.component);
        C.value = q.content || "";
      } catch {
      } finally {
        T.value = !1;
      }
    }
  }
  function An() {
    Ae++, s.value = "overview", A.value = null, F.value = null, j.value = !1, H.value = !1, fe.value = [], He.value = !1, Xe.value = !1, O.value = null, D.value = null, E.value = null, tt.value = "up", wt.value = null, _e.value = null, St.value = null, Ct.value = null, Q(), Kt(), C.value = "", f.value = [];
  }
  async function Ft() {
    const q = ++Ce;
    An(), i.value = e.mode === "update" ? "" : e.version || "", l.value = "track", await Promise.all([Zn(), Yn()]), !(!e.open || q !== Ce) && (e.mode === "update" && !i.value && f.value.length && (i.value = String(f.value[0].version || "")), await $t());
  }
  We(() => e.open, (q) => {
    if (q) {
      Ft();
      return;
    }
    oe(), It(), st++, He.value = !1, Xe.value = !1, Ce++, Ae++, Bt(), x && (clearTimeout(x), x = null);
  }, { immediate: !0 }), We([i, l], () => {
    e.open && o && k();
  }, { flush: "sync" }), We(tt, () => {
    e.open && o && (A.value || H.value) && k();
  }, { flush: "sync" }), So(() => {
    st++, oe(), It(), Ce++, Ae++, Bt(), x && clearTimeout(x);
  });
  function Xn() {
    oe(), st++, He.value = !1, Xe.value = !1, It(), t("close");
  }
  return {
    // nav
    activeSection: s,
    sectionStatus: un,
    blockingSection: Ke,
    // version
    version: i,
    versionMode: l,
    versionOptions: v,
    versionsLoading: b,
    versionMeta: y,
    currentVersion: $,
    // overview
    readme: C,
    readmeLoading: T,
    // plan
    plan: A,
    planCurrent: j,
    planLoading: H,
    planError: O,
    planCode: D,
    planErrorDetails: E,
    directModules: d,
    transitiveModules: K,
    planTree: p,
    planRows: g,
    moduleCount: L,
    totalSize: pe,
    badgesForNode: N,
    // requirements
    requirements: ne,
    requirementGroups: J,
    rootRequirements: se,
    editableRequirements: ge,
    transitiveRequirementCount: ve,
    missingRequirements: Re,
    boundRequirementCount: Ge,
    autoFitCount: jt,
    aiResolvableCount: Rt,
    aiResolving: De,
    aiResolutionNotice: Nt,
    resolveRequirementsWithAI: mt,
    pendingSuggestions: W,
    pendingCount: Z,
    acceptSuggestions: ae,
    rejectSuggestions: M,
    editSuggestions: B,
    displayValue: Y,
    highlightTick: Ze,
    setParameter: ht,
    requirementValue: Qe,
    requirementMissing: et,
    requirementReadOnly: Ye,
    requirementOptions: lt,
    requirementConfiguredBy: as,
    typeInvalidRequirements: $e,
    requirementTypeInvalid: Ve,
    requirementTypeHint: bt,
    canAutoFitRequirement: Be,
    autoFitRequirement: Dt,
    autoFitRequirements: _,
    // review / options
    requiredSetup: Le,
    migrationPolicy: tt,
    migrationOptions: Oe,
    migrations: vt,
    destinationId: gt,
    INSTALL_MIGRATION_OPTIONS: oo,
    // scan
    scan: ye,
    acknowledged: yt,
    criticalConfirmed: kt,
    softFindings: we,
    notes: Ue,
    scanIssueCount: rt,
    unacknowledgedSoft: nt,
    acknowledge: ln,
    acknowledgeAllSoft: Vt,
    runScanNow: ot,
    skipScan: rn,
    // execution
    running: He,
    dryRunning: Xe,
    result: wt,
    resultError: _e,
    resultCode: St,
    resultErrorDetails: Ct,
    resultExecution: dn,
    executionStepLabel: ii,
    progressPhase: it,
    elapsedSec: _t,
    requirementStatusMessage: Wt,
    primaryDisabled: zt,
    previewDisabled: xt,
    primaryLabel: Gt,
    primaryAction: At,
    preview: Zt,
    refreshPlan: $t,
    close: Xn
  };
}
const Rr = { class: "km-2p-head-icon" }, Dr = { class: "km-2p-head-text" }, Vr = { class: "km-2p-head-title" }, Br = { class: "km-2p-head-sub kx-cut" }, Fr = { class: "km-dim km-mono" }, Ur = { class: "km-2p" }, Hr = {
  class: "km-2p-nav",
  "aria-label": "Install steps"
}, jr = ["onClick"], Nr = { class: "km-2p-navlabel kx-cut" }, Kr = { class: "km-2p-navstatus" }, qr = {
  key: 2,
  class: "km-dot km-dot-danger",
  "aria-hidden": "true"
}, Wr = {
  key: 3,
  class: "km-dot km-dot-warn",
  "aria-hidden": "true"
}, Gr = {
  key: 4,
  class: "km-navbadge"
}, Zr = { class: "km-sec" }, Yr = { class: "km-ov-hero" }, Xr = { class: "km-ov-icon" }, Jr = { class: "km-grow km-min0" }, Qr = { class: "km-row-wrap" }, eu = { class: "km-ov-name" }, tu = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, nu = {
  key: 1,
  class: "badge-warn kx-tag-caps"
}, ou = { class: "km-ov-org km-mono" }, iu = {
  key: 0,
  class: "km-ov-desc"
}, su = {
  key: 1,
  class: "km-msg km-msg-err",
  role: "alert"
}, au = {
  key: 2,
  class: "km-hint"
}, lu = { class: "km-field" }, ru = { class: "km-ver-row" }, uu = {
  class: "km-seg",
  role: "group",
  "aria-label": "Version mode"
}, du = ["aria-pressed"], cu = ["title"], pu = ["aria-pressed"], fu = { class: "km-hint" }, mu = { class: "km-ov-meta" }, hu = { class: "km-meta-row" }, bu = {
  key: 0,
  class: "km-meta-row"
}, vu = {
  key: 1,
  class: "km-meta-row"
}, gu = ["title"], yu = {
  key: 2,
  class: "km-meta-row"
}, ku = {
  key: 3,
  class: "km-meta-row"
}, wu = {
  key: 4,
  class: "km-meta-row"
}, Su = {
  key: 5,
  class: "km-meta-row"
}, Cu = {
  key: 3,
  class: "kx-loading"
}, _u = {
  key: 4,
  class: "km-ov-readme"
}, Iu = { class: "km-sec" }, xu = {
  key: 1,
  class: "kx-notice error km-gap"
}, $u = {
  key: 0,
  class: "km-code"
}, Ou = { class: "km-sec-title" }, Lu = {
  key: 0,
  class: "km-dim"
}, zu = { class: "km-mlist" }, Au = ["title"], Mu = {
  key: 1,
  class: "km-tree-spacer",
  "aria-hidden": "true"
}, Tu = { class: "km-mrow-badge kx-tag-caps" }, Eu = { class: "km-mrow-name km-mono kx-cut" }, Pu = {
  key: 2,
  class: "km-mrow-ver km-mono"
}, Ru = {
  key: 3,
  class: "km-dim km-mono km-mrow-extra"
}, Du = {
  key: 4,
  class: "km-dim km-mrow-extra"
}, Vu = { class: "km-sec" }, Bu = {
  key: 1,
  class: "kx-empty"
}, Fu = { class: "kx-empty-ico" }, Uu = { class: "km-sec-title" }, Hu = { class: "km-dim" }, ju = { class: "km-req-toolbar" }, Nu = {
  key: 0,
  class: "km-code"
}, Ku = {
  key: 1,
  class: "km-code"
}, qu = {
  key: 2,
  class: "km-mono"
}, Wu = {
  key: 1,
  class: "km-req-toolbar",
  role: "status"
}, Gu = { class: "km-grow" }, Zu = { class: "km-req-group-head" }, Yu = { class: "km-mono" }, Xu = {
  key: 0,
  class: "km-dim"
}, Ju = { class: "km-req-meta" }, Qu = { class: "km-mono km-req-name" }, ed = {
  key: 0,
  class: "km-req-flag"
}, td = {
  key: 1,
  class: "km-chip km-mono"
}, nd = ["aria-label", "disabled", "value", "list", "placeholder", "onInput"], od = ["id"], id = ["value", "title"], sd = {
  key: 1,
  class: "km-readonly-field km-mono"
}, ad = { class: "km-req-foot" }, ld = {
  key: 0,
  class: "km-req-src"
}, rd = {
  key: 1,
  class: "km-req-invalid"
}, ud = {
  key: 2,
  class: "km-req-invalid"
}, dd = {
  key: 3,
  class: "km-req-info"
}, cd = {
  key: 4,
  class: "km-req-info"
}, pd = ["aria-label"], fd = { class: "km-mono" }, md = { class: "km-row-gap" }, hd = {
  key: 3,
  class: "kx-notice error km-gap",
  role: "alert"
}, bd = { class: "km-code" }, vd = { key: 0 }, gd = {
  key: 4,
  class: "km-req-desc"
}, yd = { class: "km-sec" }, kd = { class: "km-sec-title" }, wd = {
  key: 0,
  class: "km-scan-run"
}, Sd = {
  key: 1,
  class: "kx-notice info km-gap"
}, Cd = {
  key: 2,
  class: "km-scan-run",
  role: "status"
}, _d = { class: "km-grow" }, Id = {
  key: 3,
  class: "kx-empty"
}, xd = { class: "kx-empty-ico" }, $d = { class: "kx-empty-sub" }, Od = {
  key: 4,
  class: "kx-notice error km-gap",
  role: "status"
}, Ld = {
  key: 5,
  class: "kx-notice info km-gap",
  role: "status"
}, zd = {
  key: 0,
  class: "kx-notice info km-gap",
  role: "status"
}, Ad = {
  key: 1,
  class: "km-scan-overall"
}, Md = {
  key: 2,
  class: "kx-notice error km-gap"
}, Td = { class: "km-scan-mod-head" }, Ed = { class: "km-mono km-scan-mod-name" }, Pd = { class: "km-chip" }, Rd = {
  key: 0,
  class: "km-scan-mod-sum"
}, Dd = { class: "km-grow km-min0" }, Vd = { class: "km-finding-head" }, Bd = { class: "km-finding-title" }, Fd = {
  key: 0,
  class: "km-finding-detail"
}, Ud = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Hd = ["onClick"], jd = {
  key: 1,
  class: "km-dim km-scan-mod-clean"
}, Nd = {
  key: 3,
  class: "km-check km-mt"
}, Kd = {
  key: 7,
  class: "km-adv km-mt"
}, qd = { class: "km-adv-body" }, Wd = { class: "km-grow km-min0" }, Gd = { class: "km-finding-head" }, Zd = { class: "km-finding-title" }, Yd = {
  key: 0,
  class: "km-finding-detail"
}, Xd = {
  key: 1,
  class: "km-finding-loc km-mono"
}, Jd = { class: "km-sec" }, Qd = { class: "km-sec-title" }, ec = { class: "km-review-grid" }, tc = { class: "km-review-tile" }, nc = { class: "km-review-tile" }, oc = { class: "km-review-tile" }, ic = { class: "km-review-tile" }, sc = { class: "km-field" }, ac = {
  key: 0,
  class: "km-hint"
}, lc = {
  key: 1,
  class: "km-mig-list"
}, rc = { class: "km-mono km-trunc kx-cut" }, uc = { class: "km-chip" }, dc = { class: "km-hint" }, cc = { class: "km-adv" }, pc = { class: "km-adv-body" }, fc = { class: "km-meta-row" }, mc = { class: "km-mono" }, hc = { class: "km-meta-row" }, bc = { class: "km-mono" }, vc = {
  key: 0,
  class: "km-panel km-panel-ok"
}, gc = { class: "km-panel-title" }, yc = {
  key: 0,
  class: "km-dim"
}, kc = {
  key: 1,
  class: "km-dim"
}, wc = {
  key: 0,
  class: "km-dim"
}, Sc = {
  key: 1,
  class: "km-ledger"
}, Cc = { class: "km-ledger-step" }, _c = { class: "km-grow" }, Ic = { class: "km-chip" }, xc = {
  key: 0,
  class: "km-ledger-msg"
}, $c = {
  key: 2,
  class: "kx-notice error km-gap"
}, Oc = {
  key: 0,
  class: "km-code"
}, Lc = {
  key: 0,
  class: "km-running km-2p-progress"
}, zc = { class: "km-grow km-running-label" }, Ac = { class: "km-dim" }, Mc = {
  key: 0,
  class: "km-foot-note"
}, Tc = /* @__PURE__ */ Pt({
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
    const o = e, i = Pr(o, t), l = [
      { key: "overview", label: "Overview", icon: "tabler:info-circle" },
      { key: "modules", label: "Modules", icon: "tabler:hierarchy-2" },
      { key: "requirements", label: "Requirements", icon: "tabler:adjustments" },
      { key: "scan", label: "Security scan", icon: "tabler:shield-check" },
      { key: "review", label: "Review & install", icon: "tabler:checklist" }
    ], f = U(() => o.catalogItem || { full_name: o.component, component: o.component }), b = U(() => kn(f.value)), v = U(() => o.mode === "update" ? "Update module" : "Install module");
    function y(E) {
      const d = i.requirementOptions(E), K = i.requirementValue(E);
      return K && !d.some((p) => p.value === K) ? [{ label: `${K} (current)`, value: K }, ...d] : d;
    }
    function S(E) {
      return `km-req-options-${he(E).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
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
    const C = R(null), T = R(!1);
    let A;
    So(() => clearTimeout(A)), We(() => i.highlightTick.value, async (E, d, K) => {
      let p = !0;
      if (K(() => {
        p = !1;
      }), i.activeSection.value !== "requirements" || (await nn(), !p)) return;
      C.value?.querySelector(".km-req.is-missing, .km-req.is-invalid")?.scrollIntoView({ block: "center", behavior: "smooth" }), T.value = !0, clearTimeout(A), A = setTimeout(() => {
        T.value = !1;
      }, 1200);
    });
    function F(E) {
      return to[E.severity].tone;
    }
    function H(E) {
      return E === "critical" || E === "error" ? "km-dot-danger" : E === "warnings" ? "km-dot-warn" : "km-dot-ok";
    }
    function j(E) {
      return `km-plan-badge kx-tag-caps km-plan-badge-${E}`;
    }
    function O(E) {
      return E === "failed" || E === "rollback_failed" ? "km-ledger-bad" : E === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok";
    }
    const D = U(() => i.progressPhase.value || (o.mode === "update" ? "Updating…" : "Installing…"));
    return zn(() => {
      si("wc-render-markdown", { timeoutMs: 8e3 }).catch(() => {
      });
    }), (E, d) => {
      const K = Me("wc-render-markdown");
      return a(), me(nr, {
        visible: e.open,
        busy: n(i).running.value || n(i).dryRunning.value,
        label: v.value,
        class: "km-dialog km-dialog-2p",
        "header-class": "km-modal-head km-2p-head",
        "content-class": "km-dialog-content km-dialog-content-2p",
        "footer-class": "km-modal-foot km-2p-foot",
        style: Ht({ "--accent": b.value }),
        onClose: d[22] || (d[22] = (p) => n(i).close())
      }, {
        header: ee(() => [
          u("span", Rr, [
            h(n(w), {
              icon: n(sn)(f.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", Dr, [
            u("span", Vr, c(v.value), 1),
            be((a(), r("span", Br, [
              I(c(n(on)(f.value)) + " ", 1),
              u("span", Fr, c(o.component), 1)
            ])), [
              [n(qe)]
            ])
          ])
        ]),
        footer: ee(() => [
          n(i).running.value ? (a(), r("div", Lc, [
            h(n(w), {
              icon: "tabler:loader-2",
              class: "km-i spin km-accent",
              "aria-hidden": "true"
            }),
            u("span", zc, c(D.value), 1),
            u("span", Ac, c(n(i).elapsedSec.value) + "s", 1)
          ])) : (a(), r(X, { key: 1 }, [
            n(i).blockingSection.value === "requirements" ? (a(), r("span", Mc, [
              h(n(w), {
                icon: "tabler:alert-triangle",
                class: "km-i-sm",
                "aria-hidden": "true"
              }),
              I(" " + c(n(i).requirementStatusMessage.value), 1)
            ])) : m("", !0),
            n(i).blockingSection.value === "requirements" ? (a(), me(n(re), {
              key: 1,
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).autoFitCount.value === 0,
              onClick: d[17] || (d[17] = (p) => n(i).autoFitRequirements())
            }, {
              default: ee(() => [
                h(n(w), {
                  icon: "tabler:wand",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[82] || (d[82] = I(" Auto-fit ", -1))
              ]),
              _: 1
            }, 8, ["disabled"])) : m("", !0),
            d[86] || (d[86] = u("span", { class: "km-grow" }, null, -1)),
            h(n(re), {
              size: "small",
              severity: "secondary",
              text: "",
              onClick: d[18] || (d[18] = (p) => n(i).close())
            }, {
              default: ee(() => [...d[83] || (d[83] = [
                I("Cancel", -1)
              ])]),
              _: 1
            }),
            n(i).scan.value.status === "scanning" ? (a(), me(n(re), {
              key: 2,
              size: "small",
              severity: "secondary",
              outlined: "",
              onClick: d[19] || (d[19] = (p) => n(i).skipScan())
            }, {
              default: ee(() => [
                h(n(w), {
                  icon: "tabler:player-skip-forward",
                  class: "km-i",
                  "aria-hidden": "true"
                }),
                d[84] || (d[84] = I(" Skip scan ", -1))
              ]),
              _: 1
            })) : m("", !0),
            h(n(re), {
              size: "small",
              severity: "secondary",
              outlined: "",
              disabled: n(i).previewDisabled.value,
              onClick: d[20] || (d[20] = (p) => n(i).preview())
            }, {
              default: ee(() => [
                h(n(w), {
                  icon: n(i).dryRunning.value ? "tabler:loader-2" : "tabler:eye",
                  class: ie(["km-i", n(i).dryRunning.value && "spin"]),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"]),
                d[85] || (d[85] = I(" Preview changes ", -1))
              ]),
              _: 1
            }, 8, ["disabled"]),
            h(n(re), {
              size: "small",
              disabled: n(i).primaryDisabled.value,
              onClick: d[21] || (d[21] = (p) => n(i).primaryAction())
            }, {
              default: ee(() => [
                h(n(w), {
                  icon: o.mode === "update" ? "tabler:refresh-dot" : "tabler:download",
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                I(" " + c(n(i).primaryLabel.value), 1)
              ]),
              _: 1
            }, 8, ["disabled"])
          ], 64))
        ]),
        default: ee(() => [
          u("div", Ur, [
            u("nav", Hr, [
              (a(), r(X, null, de(l, (p) => u("button", {
                key: p.key,
                class: ie(["km-2p-navitem", { active: n(i).activeSection.value === p.key }]),
                onClick: (g) => n(i).activeSection.value = p.key
              }, [
                h(n(w), {
                  icon: p.icon,
                  class: "km-i",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                be((a(), r("span", Nr, [
                  I(c(p.label), 1)
                ])), [
                  [n(qe)]
                ]),
                u("span", Kr, [
                  n(i).sectionStatus.value[p.key].tone === "loading" ? (a(), me(n(w), {
                    key: 0,
                    icon: "tabler:loader-2",
                    class: "km-i-sm spin km-dim",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "ok" ? (a(), me(n(w), {
                    key: 1,
                    icon: "tabler:circle-check-filled",
                    class: "km-i-sm km-sev-ok-fg",
                    "aria-hidden": "true"
                  })) : n(i).sectionStatus.value[p.key].tone === "danger" ? (a(), r("span", qr)) : n(i).sectionStatus.value[p.key].tone === "warn" ? (a(), r("span", Wr)) : m("", !0),
                  n(i).sectionStatus.value[p.key].badge ? (a(), r("span", Gr, c(n(i).sectionStatus.value[p.key].badge), 1)) : m("", !0)
                ])
              ], 10, jr)), 64))
            ]),
            u("div", {
              ref_key: "mainRef",
              ref: C,
              class: "km-2p-main"
            }, [
              be(u("section", Zr, [
                u("div", Yr, [
                  u("span", Xr, [
                    h(n(w), {
                      icon: n(sn)(f.value),
                      class: "km-i-lg",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", Jr, [
                    u("div", Qr, [
                      u("span", eu, c(n(on)(f.value)), 1),
                      n(vn)(f.value) ? (a(), r("span", tu, "app")) : m("", !0),
                      f.value.deprecated ? (a(), r("span", nu, "deprecated")) : m("", !0)
                    ]),
                    u("div", ou, c(o.component), 1)
                  ])
                ]),
                f.value.description ? (a(), r("p", iu, c(f.value.description), 1)) : m("", !0),
                n(i).planError.value && !n(i).planLoading.value ? (a(), r("div", su, [
                  d[23] || (d[23] = u("span", { class: "km-grow" }, "This module cannot be installed: its dependency check failed.", -1)),
                  u("button", {
                    type: "button",
                    class: "kx-btn kx-btn-secondary",
                    onClick: d[0] || (d[0] = (p) => n(i).activeSection.value = "modules")
                  }, "Show why")
                ])) : m("", !0),
                o.mode === "update" && !o.currentId ? (a(), r("p", au, " Updating this module creates an application root dependency for the selected version. This version also applies to modules that depend on it; the plan shows any conflicts. ")) : m("", !0),
                u("div", lu, [
                  d[26] || (d[26] = u("label", { class: "km-label" }, "Version", -1)),
                  u("div", ru, [
                    h(qo, {
                      modelValue: n(i).version.value,
                      "onUpdate:modelValue": d[1] || (d[1] = (p) => n(i).version.value = p),
                      items: n(i).versionOptions.value.map((p) => ({ id: p.value, title: p.label })),
                      placeholder: "latest",
                      "search-placeholder": "Search versions",
                      "aria-label": "Version"
                    }, null, 8, ["modelValue", "items"]),
                    u("div", uu, [
                      u("button", {
                        class: ie(["km-seg-btn", { active: n(i).versionMode.value === "pin" }]),
                        "aria-pressed": n(i).versionMode.value === "pin",
                        onClick: d[2] || (d[2] = (p) => n(i).versionMode.value = "pin")
                      }, [
                        h(n(w), {
                          icon: "tabler:pin",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[24] || (d[24] = I()),
                        u("span", {
                          class: "km-seg-label",
                          title: n(i).version.value || "latest"
                        }, "Pin " + c(n(i).version.value || "latest"), 9, cu)
                      ], 10, du),
                      u("button", {
                        class: ie(["km-seg-btn", { active: n(i).versionMode.value === "track" }]),
                        "aria-pressed": n(i).versionMode.value === "track",
                        onClick: d[3] || (d[3] = (p) => n(i).versionMode.value = "track")
                      }, [
                        h(n(w), {
                          icon: "tabler:arrow-up-circle",
                          class: "km-i-sm",
                          "aria-hidden": "true"
                        }),
                        d[25] || (d[25] = I(" Track updates ", -1))
                      ], 10, pu)
                    ])
                  ]),
                  u("p", fu, c(n(i).versionMode.value === "pin" ? "Locks to this exact version; future updates are manual." : `Tracks ${n(i).version.value ? "≥ " + n(i).version.value : "all"} releases on the next resolve.`), 1)
                ]),
                u("div", mu, [
                  u("div", hu, [
                    h(n(w), {
                      icon: "tabler:download",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[27] || (d[27] = u("span", null, "Downloads", -1)),
                    u("b", null, c(n(wn)(f.value.total_downloads)), 1)
                  ]),
                  f.value.favorites_count ? (a(), r("div", bu, [
                    h(n(w), {
                      icon: "tabler:star",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[28] || (d[28] = u("span", null, "Favorites", -1)),
                    u("b", null, c(f.value.favorites_count), 1)
                  ])) : m("", !0),
                  f.value.license ? (a(), r("div", vu, [
                    h(n(w), {
                      icon: "tabler:license",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[29] || (d[29] = u("span", null, "License", -1)),
                    u("b", {
                      title: f.value.license
                    }, c(n(Nn)(f.value.license)), 9, gu)
                  ])) : m("", !0),
                  f.value.type ? (a(), r("div", yu, [
                    h(n(w), {
                      icon: "tabler:category",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[30] || (d[30] = u("span", null, "Type", -1)),
                    u("b", null, c(f.value.type), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.entry_count ? (a(), r("div", ku, [
                    h(n(w), {
                      icon: "tabler:list-numbers",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[31] || (d[31] = u("span", null, "Entries", -1)),
                    u("b", null, c(n(i).versionMeta.value.entry_count), 1)
                  ])) : m("", !0),
                  n(i).versionMeta.value?.size_bytes ? (a(), r("div", wu, [
                    h(n(w), {
                      icon: "tabler:weight",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[32] || (d[32] = u("span", null, "Size", -1)),
                    u("b", null, c(n(Qt)(n(i).versionMeta.value.size_bytes)), 1)
                  ])) : m("", !0),
                  f.value.update_time ? (a(), r("div", Su, [
                    h(n(w), {
                      icon: "tabler:clock",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    d[33] || (d[33] = u("span", null, "Updated", -1)),
                    u("b", null, c(n(Kn)(f.value.update_time, { maxUnit: "year" })), 1)
                  ])) : m("", !0)
                ]),
                n(i).readmeLoading.value ? (a(), r("div", Cu, [
                  h(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin",
                    "aria-hidden": "true"
                  }),
                  d[34] || (d[34] = I(" Loading README…", -1))
                ])) : n(i).readme.value ? (a(), r("article", _u, [
                  h(K, {
                    source: n(i).readme.value
                  }, null, 8, ["source"])
                ])) : m("", !0)
              ], 512), [
                [fn, n(i).activeSection.value === "overview"]
              ]),
              be(u("section", Iu, [
                n(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[35] || (d[35] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "40%" }
                  }, null, -1)),
                  (a(), r(X, null, de(4, (p) => u("div", {
                    class: "km-skel km-skel-card",
                    key: p
                  })), 64))
                ], 64)) : n(i).planError.value ? (a(), r("div", xu, [
                  n(i).planCode.value ? (a(), r("span", $u, c(n(i).planCode.value), 1)) : m("", !0),
                  I(c(n(i).planError.value), 1)
                ])) : n(i).plan.value ? (a(), r(X, { key: 2 }, [
                  u("div", Ou, [
                    h(n(w), {
                      icon: "tabler:hierarchy-2",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    I(" Installs " + c(n(i).moduleCount.value) + " module" + c(n(i).moduleCount.value === 1 ? "" : "s") + " ", 1),
                    n(i).totalSize.value ? (a(), r("span", Lu, "· " + c(n(Qt)(n(i).totalSize.value)), 1)) : m("", !0)
                  ]),
                  d[37] || (d[37] = u("p", { class: "km-hint" }, "Includes these dependencies at the versions shown.", -1)),
                  u("div", zu, [
                    (a(!0), r(X, null, de(n(i).planRows.value, (p) => (a(), r("div", {
                      key: p.path || p.module,
                      class: ie(["km-mrow", { "km-mrow-direct": p.direct || p.module === o.component, "km-mrow-transitive": !(p.direct || p.module === o.component) }]),
                      style: Ht({ "--tree-level": p.level }),
                      title: [p.constraint, p.size_bytes ? n(Qt)(p.size_bytes) : ""].filter(Boolean).join(" · ") || void 0
                    }, [
                      p.level > 0 ? (a(), me(n(w), {
                        key: 0,
                        icon: "tabler:corner-down-right",
                        class: "km-i-sm km-dim",
                        "aria-hidden": "true"
                      })) : (a(), r("span", Mu)),
                      u("span", Tu, c(p.direct || p.module === o.component ? "direct" : "transitive"), 1),
                      be((a(), r("span", Eu, [
                        I(c(p.module), 1)
                      ])), [
                        [n(qe)]
                      ]),
                      p.version ? (a(), r("span", Pu, c(p.version), 1)) : m("", !0),
                      p.constraint ? (a(), r("span", Ru, c(p.constraint), 1)) : m("", !0),
                      d[36] || (d[36] = u("span", { class: "km-grow" }, null, -1)),
                      (a(!0), r(X, null, de(n(i).badgesForNode(p), (g) => (a(), r("span", {
                        key: g.label,
                        class: ie(j(g.tone))
                      }, c(g.label), 3))), 128)),
                      p.size_bytes ? (a(), r("span", Du, c(n(Qt)(p.size_bytes)), 1)) : m("", !0)
                    ], 14, Au))), 128))
                  ])
                ], 64)) : m("", !0)
              ], 512), [
                [fn, n(i).activeSection.value === "modules"]
              ]),
              be(u("section", Vu, [
                n(i).planLoading.value ? (a(), r(X, { key: 0 }, [
                  d[38] || (d[38] = u("div", {
                    class: "km-skel km-skel-line",
                    style: { width: "30%" }
                  }, null, -1)),
                  (a(), r(X, null, de(3, (p) => u("div", {
                    class: "km-skel km-skel-field",
                    key: p
                  })), 64))
                ], 64)) : n(i).requirements.value.length ? (a(), r(X, { key: 2 }, [
                  u("div", Uu, [
                    h(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    d[40] || (d[40] = I(" Configuration ", -1)),
                    u("span", Hu, "(" + c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length) + " set)", 1)
                  ]),
                  u("div", ju, [
                    d[42] || (d[42] = u("p", { class: "km-hint km-grow" }, "Connect required resources. Resources already configured by a dependency are shown for review.", -1)),
                    n(i).aiResolvableCount.value ? (a(), me(n(re), {
                      key: 0,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).aiResolving.value || !n(i).planCurrent.value,
                      onClick: d[4] || (d[4] = (p) => n(i).resolveRequirementsWithAI(C.value))
                    }, {
                      default: ee(() => [
                        h(n(w), {
                          icon: n(i).aiResolving.value ? "tabler:loader-2" : "tabler:sparkles",
                          class: ie(["km-i", n(i).aiResolving.value && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        I(" " + c(n(i).aiResolving.value ? "Resolving…" : "Resolve with AI"), 1)
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0),
                    n(i).missingRequirements.value.length ? (a(), me(n(re), {
                      key: 1,
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      disabled: n(i).autoFitCount.value === 0,
                      onClick: d[5] || (d[5] = (p) => n(i).autoFitRequirements())
                    }, {
                      default: ee(() => [
                        h(n(w), {
                          icon: "tabler:wand",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[41] || (d[41] = I(" Auto-fit ", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])) : m("", !0)
                  ]),
                  n(i).aiResolutionNotice.value ? (a(), r("div", {
                    key: 0,
                    class: ie(["kx-notice km-gap", n(i).aiResolutionNotice.value.tone === "success" ? "km-msg-ok" : "km-msg-warn"]),
                    role: "status"
                  }, [
                    n(i).aiResolutionNotice.value.code ? (a(), r("span", Nu, c(n(i).aiResolutionNotice.value.code), 1)) : m("", !0),
                    n(i).aiResolutionNotice.value.kind ? (a(), r("span", Ku, c(n(i).aiResolutionNotice.value.kind), 1)) : m("", !0),
                    I(" " + c(n(i).aiResolutionNotice.value.message) + " ", 1),
                    n(i).aiResolutionNotice.value.details ? (a(), r("pre", qu, c(JSON.stringify(n(i).aiResolutionNotice.value.details, null, 2)), 1)) : m("", !0)
                  ], 2)) : m("", !0),
                  n(i).pendingCount.value ? (a(), r("div", Wu, [
                    u("span", Gu, "Review " + c(n(i).pendingCount.value) + " AI suggestion" + c(n(i).pendingCount.value === 1 ? "" : "s") + " before applying.", 1),
                    h(n(re), {
                      size: "small",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[6] || (d[6] = (p) => n(i).acceptSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[43] || (d[43] = [
                        I("Accept all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"]),
                    h(n(re), {
                      size: "small",
                      severity: "secondary",
                      onClick: d[7] || (d[7] = (p) => n(i).rejectSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[44] || (d[44] = [
                        I("Reject all", -1)
                      ])]),
                      _: 1
                    }),
                    h(n(re), {
                      size: "small",
                      severity: "secondary",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[8] || (d[8] = (p) => n(i).editSuggestions(Object.keys(n(i).pendingSuggestions.value)))
                    }, {
                      default: ee(() => [...d[45] || (d[45] = [
                        I("Edit all", -1)
                      ])]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : m("", !0),
                  (a(!0), r(X, null, de(n(i).requirementGroups.value, (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-req-group"
                  }, [
                    u("div", Zu, [
                      h(n(w), {
                        icon: p.direct ? "tabler:package" : "tabler:corner-down-right",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("span", Yu, c(p.module), 1),
                      p.direct ? m("", !0) : (a(), r("span", Xu, "dependency"))
                    ]),
                    (a(!0), r(X, null, de(p.items, (g) => (a(), r("div", {
                      key: n(he)(g),
                      class: ie(["km-req", { "is-missing": n(i).requirementMissing(g), "is-invalid": n(i).requirementTypeInvalid(g), "is-flash": T.value && (n(i).requirementMissing(g) || n(i).requirementTypeInvalid(g)) }])
                    }, [
                      u("div", Ju, [
                        u("span", Qu, c(g.name || n(he)(g)), 1),
                        g.required || g.missing ? (a(), r("span", ed, "required")) : m("", !0),
                        g.expected_kind ? (a(), r("span", td, c(g.expected_kind), 1)) : m("", !0),
                        d[47] || (d[47] = u("span", { class: "km-grow" }, null, -1)),
                        n(i).requirementMissing(g) && n(i).canAutoFitRequirement(g) ? (a(), me(n(re), {
                          key: 2,
                          size: "small",
                          severity: "secondary",
                          outlined: "",
                          class: "km-req-fit",
                          onClick: (L) => n(i).autoFitRequirement(g)
                        }, {
                          default: ee(() => [
                            h(n(w), {
                              icon: "tabler:wand",
                              class: "km-i-sm",
                              "aria-hidden": "true"
                            }),
                            d[46] || (d[46] = I(" Auto-fit ", -1))
                          ]),
                          _: 1
                        }, 8, ["onClick"])) : m("", !0)
                      ]),
                      n(i).requirementReadOnly(g) ? (a(), r("div", sd, c(n(i).requirementValue(g) || n(i).displayValue(g.default) || "not set"), 1)) : (a(), r(X, { key: 0 }, [
                        u("input", {
                          class: "km-input km-w-full",
                          "aria-label": g.name || n(he)(g),
                          disabled: n(i).running.value || n(i).dryRunning.value,
                          value: n(i).requirementValue(g),
                          list: y(g).length ? S(g) : void 0,
                          placeholder: n(i).displayValue(g.default) || (g.expected_kind ? `Enter ${g.expected_kind} id` : "Enter registry id or value"),
                          onInput: (L) => n(i).setParameter(g, L.target.value)
                        }, null, 40, nd),
                        y(g).length ? (a(), r("datalist", {
                          key: 0,
                          id: S(g)
                        }, [
                          (a(!0), r(X, null, de(y(g), (L) => (a(), r("option", {
                            key: L.value,
                            value: L.value,
                            title: L.title
                          }, c(L.label), 9, id))), 128))
                        ], 8, od)) : m("", !0)
                      ], 64)),
                      u("div", ad, [
                        $(g) ? (a(), r("span", ld, [
                          h(n(w), {
                            icon: "tabler:wand",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c($(g)), 1)
                        ])) : m("", !0),
                        n(i).requirementTypeInvalid(g) ? (a(), r("span", rd, [
                          h(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(n(i).requirementTypeHint(g)), 1)
                        ])) : g.invalid ? (a(), r("span", ud, [
                          h(n(w), {
                            icon: "tabler:alert-triangle",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(g.invalid_reason || "invalid value"), 1)
                        ])) : m("", !0),
                        n(i).requirementMissing(g) && !n(i).canAutoFitRequirement(g) ? (a(), r("span", dd, [
                          h(n(w), {
                            icon: "tabler:hand-click",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          d[48] || (d[48] = I(" choose a value to continue ", -1))
                        ])) : m("", !0),
                        n(i).requirementReadOnly(g) ? (a(), r("span", cd, [
                          h(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" configured by " + c(n(i).requirementConfiguredBy(g)) + "; install it directly to override ", 1)
                        ])) : m("", !0)
                      ]),
                      n(i).pendingSuggestions.value[n(he)(g)] ? (a(), r("div", {
                        key: 2,
                        class: "km-ai-proposal",
                        role: "group",
                        "aria-label": `AI suggestion for ${g.name || n(he)(g)}`
                      }, [
                        u("div", fd, "Suggested value: " + c(n(i).displayValue(n(i).pendingSuggestions.value[n(he)(g)].value)), 1),
                        u("p", null, c(n(i).pendingSuggestions.value[n(he)(g)].choice_reason), 1),
                        u("div", md, [
                          h(n(re), {
                            size: "small",
                            disabled: !n(i).planCurrent.value,
                            onClick: (L) => n(i).acceptSuggestions([n(he)(g)])
                          }, {
                            default: ee(() => [...d[49] || (d[49] = [
                              I("Accept", -1)
                            ])]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          h(n(re), {
                            size: "small",
                            severity: "secondary",
                            onClick: (L) => n(i).rejectSuggestions([n(he)(g)])
                          }, {
                            default: ee(() => [...d[50] || (d[50] = [
                              I("Reject", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"]),
                          h(n(re), {
                            size: "small",
                            severity: "secondary",
                            onClick: (L) => n(i).editSuggestions([n(he)(g)])
                          }, {
                            default: ee(() => [...d[51] || (d[51] = [
                              I("Edit", -1)
                            ])]),
                            _: 1
                          }, 8, ["onClick"])
                        ])
                      ], 8, pd)) : m("", !0),
                      g.resolution_error ? (a(), r("div", hd, [
                        u("span", bd, c(g.resolution_error.kind || g.resolution_error.code), 1),
                        I(" " + c(g.resolution_error.message) + " ", 1),
                        g.resolution_error.details ? (a(), r("pre", vd, c(JSON.stringify(g.resolution_error.details, null, 2)), 1)) : m("", !0)
                      ])) : m("", !0),
                      g.description ? (a(), r("div", gd, c(g.description), 1)) : m("", !0)
                    ], 2))), 128))
                  ]))), 128))
                ], 64)) : (a(), r("div", Bu, [
                  u("div", Fu, [
                    h(n(w), {
                      icon: "tabler:circle-check",
                      "aria-hidden": "true"
                    })
                  ]),
                  d[39] || (d[39] = u("p", { class: "kx-empty-sub" }, "Nothing to configure — this module needs no additional resources.", -1))
                ]))
              ], 512), [
                [fn, n(i).activeSection.value === "requirements"]
              ]),
              be(u("section", yd, [
                u("div", kd, [
                  h(n(w), {
                    icon: "tabler:shield-check",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[52] || (d[52] = I(" Security scan", -1))
                ]),
                d[67] || (d[67] = u("p", { class: "km-hint" }, "The reviewer checks module code for risks. Review flagged items before proceeding.", -1)),
                n(i).scan.value.status === "idle" ? (a(), r("div", wd, [
                  h(n(w), {
                    icon: "tabler:shield-question",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[55] || (d[55] = u("span", { class: "km-grow" }, "Security scan not run. Running the reviewer may spend LLM tokens.", -1)),
                  h(n(re), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    onClick: d[9] || (d[9] = (p) => n(i).skipScan())
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: "tabler:player-skip-forward",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[53] || (d[53] = I(" Skip scan ", -1))
                    ]),
                    _: 1
                  }),
                  h(n(re), {
                    size: "small",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[10] || (d[10] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[54] || (d[54] = I(" Run scan ", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "skipped" ? (a(), r("div", Sd, [
                  h(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[57] || (d[57] = I(" Security scan skipped. Install can continue without a scan result. ", -1)),
                  h(n(re), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[11] || (d[11] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: "tabler:shield-check",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[56] || (d[56] = I(" Run scan", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "scanning" ? (a(), r("div", Cd, [
                  h(n(w), {
                    icon: "tabler:loader-2",
                    class: "km-i spin km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", _d, "Waiting for the reviewer to check " + c(n(i).scan.value.total) + " module" + c(n(i).scan.value.total === 1 ? "" : "s") + "…", 1)
                ])) : n(i).scan.value.status === "clean" ? (a(), r("div", Id, [
                  u("div", xd, [
                    h(n(w), {
                      icon: "tabler:shield-check-filled",
                      "aria-hidden": "true"
                    })
                  ]),
                  u("p", $d, "Reviewed " + c(n(i).scan.value.scanned) + " module" + c(n(i).scan.value.scanned === 1 ? "" : "s") + " and found no security risks.", 1)
                ])) : n(i).scan.value.status === "error" ? (a(), r("div", Od, [
                  d[59] || (d[59] = u("strong", null, "Security scan failed.", -1)),
                  I(" " + c(n(i).scan.value.error) + " ", 1),
                  h(n(re), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[12] || (d[12] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[58] || (d[58] = I(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : n(i).scan.value.status === "unavailable" ? (a(), r("div", Ld, [
                  h(n(w), {
                    icon: "tabler:shield-off",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  d[61] || (d[61] = u("strong", null, "Security scan unavailable.", -1)),
                  I(" " + c(n(i).scan.value.error) + " ", 1),
                  h(n(re), {
                    size: "small",
                    severity: "secondary",
                    outlined: "",
                    class: "km-mt",
                    disabled: !n(i).planCurrent.value,
                    onClick: d[13] || (d[13] = (p) => n(i).runScanNow())
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: "tabler:refresh",
                        class: "km-i",
                        "aria-hidden": "true"
                      }),
                      d[60] || (d[60] = I(" Retry", -1))
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])) : (a(), r(X, { key: 6 }, [
                  n(i).scan.value.status === "timed_out" || n(i).scan.value.timeoutReason ? (a(), r("div", zd, [
                    h(n(w), {
                      icon: "tabler:shield-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[63] || (d[63] = u("strong", null, "The security review timed out.", -1)),
                    I(" " + c(n(i).scan.value.timeoutReason || n(i).scan.value.error) + " ", 1),
                    h(n(re), {
                      size: "small",
                      severity: "secondary",
                      outlined: "",
                      class: "km-mt",
                      disabled: !n(i).planCurrent.value,
                      onClick: d[14] || (d[14] = (p) => n(i).runScanNow())
                    }, {
                      default: ee(() => [
                        h(n(w), {
                          icon: "tabler:refresh",
                          class: "km-i",
                          "aria-hidden": "true"
                        }),
                        d[62] || (d[62] = I(" Retry", -1))
                      ]),
                      _: 1
                    }, 8, ["disabled"])
                  ])) : n(i).scan.value.summary ? (a(), r("p", Ad, c(n(i).scan.value.summary), 1)) : m("", !0),
                  n(i).scan.value.status === "critical" ? (a(), r("div", Md, [
                    h(n(w), {
                      icon: "tabler:shield-x",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    d[64] || (d[64] = I(" Critical findings must be reviewed and confirmed before install.", -1))
                  ])) : m("", !0),
                  (a(!0), r(X, null, de(n(i).scan.value.modules.filter((p) => p.outcomeCode !== "TIMEOUT"), (p) => (a(), r("div", {
                    key: p.module,
                    class: "km-scan-mod"
                  }, [
                    u("div", Td, [
                      u("span", {
                        class: ie(["km-dot", H(p.status)]),
                        "aria-hidden": "true"
                      }, null, 2),
                      u("span", Ed, [
                        I(c(p.module), 1),
                        p.version ? (a(), r(X, { key: 0 }, [
                          I("@" + c(p.version), 1)
                        ], 64)) : m("", !0)
                      ]),
                      d[65] || (d[65] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", Pd, c(p.status), 1)
                    ]),
                    p.summary ? (a(), r("p", Rd, c(p.summary), 1)) : m("", !0),
                    (a(!0), r(X, null, de(p.findings.filter((g) => g.severity !== "info"), (g) => (a(), r("div", {
                      key: g.id,
                      class: ie(["km-finding", `km-sev-${F(g)}`])
                    }, [
                      h(n(w), {
                        icon: n(to)[g.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Dd, [
                        u("div", Vd, [
                          u("span", Bd, c(g.title), 1)
                        ]),
                        g.detail ? (a(), r("div", Fd, c(g.detail), 1)) : m("", !0),
                        g.location ? (a(), r("div", Ud, c(g.location), 1)) : m("", !0),
                        g.severity !== "critical" ? (a(), r("button", {
                          key: 2,
                          class: ie(["km-ack", { done: n(i).acknowledged.value.has(g.id) }]),
                          onClick: (L) => n(i).acknowledge(g)
                        }, [
                          h(n(w), {
                            icon: n(i).acknowledged.value.has(g.id) ? "tabler:check" : "tabler:eye",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }, null, 8, ["icon"]),
                          I(" " + c(n(i).acknowledged.value.has(g.id) ? "Acknowledged" : "Acknowledge"), 1)
                        ], 10, Hd)) : m("", !0)
                      ])
                    ], 2))), 128)),
                    p.findings.some((g) => g.severity !== "info") ? m("", !0) : (a(), r("p", jd, "No issues in this module."))
                  ]))), 128)),
                  n(i).scan.value.status === "critical" ? (a(), r("label", Nd, [
                    be(u("input", {
                      type: "checkbox",
                      "onUpdate:modelValue": d[15] || (d[15] = (p) => n(i).criticalConfirmed.value = p)
                    }, null, 512), [
                      [Zi, n(i).criticalConfirmed.value]
                    ]),
                    d[66] || (d[66] = u("span", null, "I understand the critical findings and want to install anyway.", -1))
                  ])) : m("", !0)
                ], 64)),
                n(i).notes.value.length && ["clean", "warnings", "critical"].includes(n(i).scan.value.status) ? (a(), r("details", Kd, [
                  u("summary", null, "Notes (" + c(n(i).notes.value.length) + ")", 1),
                  u("div", qd, [
                    (a(!0), r(X, null, de(n(i).notes.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: ie(["km-finding", `km-sev-${F(p)}`])
                    }, [
                      h(n(w), {
                        icon: n(to)[p.severity].icon,
                        class: "km-i km-finding-icon",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      u("div", Wd, [
                        u("div", Gd, [
                          u("span", Zd, c(p.title), 1)
                        ]),
                        p.detail ? (a(), r("div", Yd, c(p.detail), 1)) : m("", !0),
                        p.location ? (a(), r("div", Xd, c(p.location), 1)) : m("", !0)
                      ])
                    ], 2))), 128))
                  ])
                ])) : m("", !0)
              ], 512), [
                [fn, n(i).activeSection.value === "scan"]
              ]),
              be(u("section", Jd, [
                u("div", Qd, [
                  h(n(w), {
                    icon: "tabler:checklist",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  d[68] || (d[68] = I(" Review & install", -1))
                ]),
                u("div", ec, [
                  u("div", tc, [
                    h(n(w), {
                      icon: "tabler:package",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).moduleCount.value), 1),
                    d[69] || (d[69] = u("span", null, "modules", -1))
                  ]),
                  u("div", nc, [
                    h(n(w), {
                      icon: "tabler:adjustments",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).boundRequirementCount.value) + "/" + c(n(i).requirements.value.length), 1),
                    d[70] || (d[70] = u("span", null, "configured", -1))
                  ]),
                  u("div", oc, [
                    h(n(w), {
                      icon: "tabler:database",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }),
                    u("b", null, c(n(i).migrations.value.length), 1),
                    d[71] || (d[71] = u("span", null, "migrations", -1))
                  ]),
                  u("div", ic, [
                    h(n(w), {
                      icon: n(i).scan.value.status === "clean" ? "tabler:shield-check" : n(i).scan.value.status === "critical" ? "tabler:shield-x" : n(i).scan.value.status === "skipped" ? "tabler:shield-off" : "tabler:shield",
                      class: "km-i km-accent",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    u("b", null, c(n(i).scan.value.status === "scanning" ? "…" : n(i).scan.value.status === "skipped" || n(i).scan.value.status === "idle" ? "—" : n(i).scanIssueCount.value), 1),
                    d[72] || (d[72] = u("span", null, "scan findings", -1))
                  ])
                ]),
                u("div", sc, [
                  d[75] || (d[75] = u("label", { class: "km-label" }, "Migration policy", -1)),
                  h(qo, {
                    modelValue: n(i).migrationPolicy.value,
                    "onUpdate:modelValue": d[16] || (d[16] = (p) => n(i).migrationPolicy.value = p),
                    items: n(i).migrationOptions.value.map((p) => ({ id: p.value, title: p.label })),
                    "aria-label": "Migration policy"
                  }, null, 8, ["modelValue", "items"]),
                  n(i).requiredSetup.value ? (a(), r("p", ac, "This module requires setup. Installation completes after migrations and setup pass verification.")) : m("", !0),
                  n(i).migrations.value.length ? (a(), r("div", lc, [
                    (a(!0), r(X, null, de(n(i).migrations.value, (p) => (a(), r("div", {
                      key: p.id,
                      class: "km-mig-row"
                    }, [
                      h(n(w), {
                        icon: "tabler:database-import",
                        class: "km-i-xs km-dim",
                        "aria-hidden": "true"
                      }),
                      be((a(), r("span", rc, [
                        I(c(p.id), 1)
                      ])), [
                        [n(qe)]
                      ]),
                      d[73] || (d[73] = u("span", { class: "km-grow" }, null, -1)),
                      u("span", uc, c(p.status), 1)
                    ]))), 128))
                  ])) : m("", !0),
                  u("p", dc, [
                    h(n(w), {
                      icon: "tabler:shield-lock",
                      class: "km-i-xs",
                      "aria-hidden": "true"
                    }),
                    d[74] || (d[74] = I(" Changes are transactional — if any step fails, the registry, lock and migrations are rolled back.", -1))
                  ])
                ]),
                u("details", cc, [
                  d[78] || (d[78] = u("summary", null, "Advanced", -1)),
                  u("div", pc, [
                    u("div", fc, [
                      d[76] || (d[76] = u("span", null, "Installs as", -1)),
                      u("b", mc, c(n(i).destinationId.value || "—"), 1)
                    ]),
                    u("div", hc, [
                      d[77] || (d[77] = u("span", null, "Version", -1)),
                      u("b", bc, c(n(i).versionMode.value === "pin" ? n(i).version.value || "latest" : "≥ " + (n(i).version.value || "0.0.0")), 1)
                    ])
                  ])
                ]),
                n(i).result.value ? (a(), r("div", vc, [
                  u("div", gc, c(n(i).result.value.dry_run ? "Dry-run preview" : "Applied"), 1),
                  n(i).result.value.dry_run ? (a(), r(X, { key: 0 }, [
                    d[79] || (d[79] = u("div", { class: "km-dim" }, "No changes were applied.", -1)),
                    n(i).resultExecution.value.length ? (a(), r("div", yc, c(n(i).resultExecution.value.length) + " planned step" + c(n(i).resultExecution.value.length === 1 ? "" : "s") + " below.", 1)) : (a(), r("div", kc, "No install steps are available for this preview."))
                  ], 64)) : (a(), r(X, { key: 1 }, [
                    d[80] || (d[80] = u("div", { class: "km-dim" }, "Changes applied successfully.", -1)),
                    n(i).result.value.apply?.message ? (a(), r("div", wc, c(n(i).result.value.apply.message), 1)) : m("", !0)
                  ], 64))
                ])) : m("", !0),
                n(i).resultExecution.value.length ? (a(), r("div", Sc, [
                  d[81] || (d[81] = u("div", { class: "km-panel-title" }, "Install steps", -1)),
                  (a(!0), r(X, null, de(n(i).resultExecution.value, (p, g) => (a(), r("div", {
                    key: `${p.step}-${g}`,
                    class: ie(["km-ledger-row", O(p.status)])
                  }, [
                    u("span", Cc, c(g + 1), 1),
                    u("span", _c, c(n(i).executionStepLabel(p)), 1),
                    u("span", Ic, c(p.status), 1),
                    p.message ? (a(), r("span", xc, c(p.message), 1)) : m("", !0)
                  ], 2))), 128))
                ])) : m("", !0),
                n(i).resultError.value ? (a(), r("div", $c, [
                  n(i).resultCode.value ? (a(), r("span", Oc, c(n(i).resultCode.value), 1)) : m("", !0),
                  I(c(n(i).resultError.value), 1)
                ])) : m("", !0)
              ], 512), [
                [fn, n(i).activeSection.value === "review"]
              ])
            ], 512)
          ])
        ]),
        _: 1
      }, 8, ["visible", "busy", "label", "style"]);
    };
  }
}), Ec = ["title"], Pc = 44, io = /* @__PURE__ */ Pt({
  __name: "ChipLine",
  props: {
    items: {},
    chipClass: {}
  },
  setup(e) {
    const t = e, o = R(null), s = R(t.items.length);
    let i = null, l = !1;
    async function f() {
      const b = o.value;
      if (!b || l) return;
      l = !0, s.value = t.items.length, await nn();
      const v = Array.from(b.querySelectorAll("[data-chip]")), y = b.clientWidth;
      let S = v.length;
      if (v.length && v[v.length - 1].offsetLeft + v[v.length - 1].offsetWidth > y) {
        S = 0;
        for (const $ of v) {
          if ($.offsetLeft + $.offsetWidth > y - Pc) break;
          S++;
        }
      }
      s.value = S, l = !1;
    }
    return zn(() => {
      typeof ResizeObserver < "u" && o.value && (i = new ResizeObserver(() => {
        f();
      }), i.observe(o.value)), f();
    }), qn(() => i?.disconnect()), We(() => t.items, () => {
      f();
    }), (b, v) => (a(), r("div", {
      ref_key: "line",
      ref: o,
      class: "kx-chipline"
    }, [
      (a(!0), r(X, null, de(e.items.slice(0, s.value), (y, S) => (a(), r("span", {
        key: S,
        "data-chip": "",
        class: ie(e.chipClass)
      }, c(y), 3))), 128)),
      s.value < e.items.length ? (a(), r("span", {
        key: 0,
        class: ie(["kx-chipline-more", e.chipClass]),
        title: e.items.slice(s.value).join(", ")
      }, "+" + c(e.items.length - s.value), 11, Ec)) : m("", !0)
    ], 512));
  }
}), Rc = { class: "d-hero" }, Dc = { class: "d-hero-icon" }, Vc = { class: "km-grow km-min0" }, Bc = { class: "km-row-wrap" }, Fc = { class: "d-hero-name" }, Uc = { class: "d-ver" }, Hc = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, jc = {
  key: 1,
  class: "badge-installed kx-tag-caps"
}, Nc = {
  key: 2,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Kc = {
  key: 3,
  class: "badge-warn kx-tag-caps"
}, qc = { class: "d-hero-org" }, Wc = {
  key: 0,
  class: "d-hero-desc"
}, Gc = { class: "d-hero-actions" }, Zc = ["href"], Yc = ["href"], Xc = { class: "d-grid" }, Jc = { class: "d-side" }, Qc = { class: "d-block" }, ep = { class: "d-row" }, tp = { class: "d-row-v" }, np = {
  key: 0,
  class: "d-row"
}, op = { class: "d-row-v" }, ip = {
  key: 1,
  class: "d-row"
}, sp = ["title"], ap = {
  key: 2,
  class: "d-row"
}, lp = { class: "d-row-v" }, rp = {
  key: 3,
  class: "d-row"
}, up = {
  key: 4,
  class: "d-row"
}, dp = { class: "d-row-v" }, cp = {
  key: 5,
  class: "d-row"
}, pp = { class: "d-row-v" }, fp = {
  key: 6,
  class: "d-row"
}, mp = { class: "d-row-v" }, hp = {
  key: 0,
  class: "d-block"
}, bp = {
  key: 1,
  class: "d-block"
}, vp = { class: "km-dep-list" }, gp = { class: "km-trunc kx-cut" }, yp = { class: "km-dim" }, kp = {
  key: 2,
  class: "d-block"
}, wp = { class: "d-main" }, Sp = { class: "d-tab-body" }, Cp = {
  key: 0,
  class: "kx-loading"
}, _p = {
  key: 0,
  class: "d-empty"
}, Ip = {
  key: 1,
  class: "rm"
}, xp = {
  key: 2,
  class: "km-stack-lg"
}, $p = { key: 0 }, Op = { class: "d-block-title d-accent" }, Lp = { class: "km-dim" }, zp = { class: "km-2col" }, Ap = { class: "d-field-i" }, Mp = { class: "km-grow km-min0" }, Tp = { class: "d-cfg-name" }, Ep = {
  key: 0,
  class: "d-cfg-desc"
}, Pp = { key: 1 }, Rp = { class: "d-block-title" }, Dp = { class: "km-2col" }, Vp = { class: "d-field-i d-field-i-req" }, Bp = { class: "km-grow km-min0" }, Fp = { class: "d-cfg-name" }, Up = {
  key: 0,
  class: "d-cfg-desc"
}, Hp = { class: "d-field-i d-field-i-req" }, jp = { class: "km-grow km-min0" }, Np = { class: "d-cfg-name" }, Kp = {
  key: 0,
  class: "d-cfg-desc"
}, qp = {
  key: 1,
  class: "d-cfg-desc km-mono"
}, Wp = { class: "d-block-title" }, Gp = { key: 0 }, Zp = { class: "d-sub" }, Yp = {
  key: 1,
  class: "km-muted"
}, Xp = {
  key: 1,
  class: "km-muted"
}, Jp = {
  key: 2,
  class: "km-stack"
}, Qp = { class: "km-group-head" }, ef = { class: "km-dim" }, tf = { class: "km-2col" }, nf = { class: "d-entry-name kx-cut" }, of = { class: "d-entry-id kx-cut" }, sf = {
  key: 0,
  class: "km-muted"
}, af = {
  key: 1,
  class: "d-vers"
}, lf = { class: "d-ver-tag" }, rf = {
  key: 0,
  class: "km-dim"
}, uf = {
  key: 1,
  class: "km-dim km-inline"
}, df = {
  key: 2,
  class: "km-dim"
}, cf = /* @__PURE__ */ Pt({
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
      selectedUninstallBlockedReason: b,
      detailUpdate: v,
      detailUninstall: y,
      detailInstall: S,
      closeDetail: $,
      versionMeta: C,
      detailTab: T,
      detailReadme: A,
      detailLoading: F,
      detailVersions: H,
      envVars: j,
      requirements: O,
      entryIcon: D,
      entryName: E,
      entryDesc: d,
      detailGroups: K
    } = t.page, p = U(() => t.page.selected.value);
    return (g, L) => {
      const pe = Me("wc-render-markdown");
      return a(), r("div", {
        class: "d-page",
        style: Ht({ "--accent": n(o) ? n(kn)(n(o)) : "var(--p-primary-color)" })
      }, [
        u("button", {
          class: "d-back",
          onClick: L[0] || (L[0] = //@ts-ignore
          (...N) => n($) && n($)(...N))
        }, [
          h(n(w), {
            icon: "tabler:arrow-left",
            class: "km-i-sm",
            "aria-hidden": "true"
          }),
          L[2] || (L[2] = I(" Back to modules ", -1))
        ]),
        u("header", Rc, [
          u("div", Dc, [
            h(n(w), {
              icon: n(o) ? n(sn)(n(o)) : "tabler:package",
              class: "km-i-lg",
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", Vc, [
            u("div", Bc, [
              u("h2", Fc, c(p.value.label), 1),
              u("span", Uc, c(p.value.version || "—"), 1),
              n(vn)(n(o)) ? (a(), r("span", Hc, "app")) : m("", !0),
              p.value.installed ? (a(), r("span", jc, "installed")) : m("", !0),
              n(s) ? (a(), r("span", Nc, [
                h(n(w), {
                  icon: "tabler:lock",
                  class: "km-i-xs",
                  "aria-hidden": "true"
                }),
                L[3] || (L[3] = I(" private", -1))
              ])) : m("", !0),
              n(o)?.deprecated ? (a(), r("span", Kc, "deprecated")) : m("", !0)
            ]),
            u("div", qc, c(p.value.component), 1),
            p.value.description ? (a(), r("p", Wc, c(p.value.description), 1)) : m("", !0),
            u("div", Gc, [
              p.value.installed ? (a(), r(X, { key: 0 }, [
                n(i) ? (a(), me(n(re), {
                  key: 0,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  onClick: n(v)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: "tabler:refresh-dot",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[4] || (L[4] = I(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : (a(), me(n(re), {
                  key: 1,
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: "",
                  title: n(l) || void 0
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: "tabler:refresh-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[5] || (L[5] = I(" Update ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])),
                n(f) ? (a(), me(n(re), {
                  key: 2,
                  size: "small",
                  severity: "danger",
                  text: "",
                  onClick: n(y)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: "tabler:trash",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[6] || (L[6] = I(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["onClick"])) : n(b) ? (a(), me(n(re), {
                  key: 3,
                  size: "small",
                  severity: "danger",
                  text: "",
                  disabled: "",
                  title: n(b)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: "tabler:trash-off",
                      class: "km-i",
                      "aria-hidden": "true"
                    }),
                    L[7] || (L[7] = I(" Uninstall ", -1))
                  ]),
                  _: 1
                }, 8, ["title"])) : m("", !0)
              ], 64)) : (a(), me(n(re), {
                key: 1,
                size: "small",
                onClick: n(S)
              }, {
                default: ee(() => [
                  h(n(w), {
                    icon: "tabler:download",
                    class: "km-i",
                    "aria-hidden": "true"
                  }),
                  L[8] || (L[8] = I(" Install ", -1))
                ]),
                _: 1
              }, 8, ["onClick"])),
              n(o)?.repository ? (a(), r("a", {
                key: 2,
                href: String(n(o).repository),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                h(n(w), {
                  icon: "tabler:brand-github",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                L[9] || (L[9] = I(" Repository", -1))
              ], 8, Zc)) : m("", !0),
              n(o)?.homepage ? (a(), r("a", {
                key: 3,
                href: String(n(o).homepage),
                target: "_blank",
                rel: "noopener",
                class: "d-link"
              }, [
                h(n(w), {
                  icon: "tabler:home",
                  class: "km-i-sm",
                  "aria-hidden": "true"
                }),
                L[10] || (L[10] = I(" Homepage", -1))
              ], 8, Yc)) : m("", !0)
            ])
          ])
        ]),
        u("div", Xc, [
          u("aside", Jc, [
            u("section", Qc, [
              u("div", ep, [
                h(n(w), {
                  icon: "tabler:download",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[11] || (L[11] = u("span", { class: "d-row-k" }, "Downloads", -1)),
                u("span", tp, c(n(wn)(n(o)?.total_downloads)), 1)
              ]),
              n(o)?.favorites_count ? (a(), r("div", np, [
                h(n(w), {
                  icon: "tabler:star",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[12] || (L[12] = u("span", { class: "d-row-k" }, "Favorites", -1)),
                u("span", op, c(n(o).favorites_count), 1)
              ])) : m("", !0),
              n(o)?.license ? (a(), r("div", ip, [
                h(n(w), {
                  icon: "tabler:license",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[13] || (L[13] = u("span", { class: "d-row-k" }, "License", -1)),
                u("span", {
                  class: "d-row-v",
                  title: n(o).license
                }, c(n(Nn)(n(o).license)), 9, sp)
              ])) : m("", !0),
              n(o)?.type ? (a(), r("div", ap, [
                h(n(w), {
                  icon: "tabler:category",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[14] || (L[14] = u("span", { class: "d-row-k" }, "Type", -1)),
                u("span", lp, c(n(o).type), 1)
              ])) : m("", !0),
              n(s) ? (a(), r("div", rp, [
                h(n(w), {
                  icon: "tabler:lock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[15] || (L[15] = u("span", { class: "d-row-k" }, "Visibility", -1)),
                L[16] || (L[16] = u("span", { class: "d-row-v" }, "Private", -1))
              ])) : m("", !0),
              n(o)?.update_time ? (a(), r("div", up, [
                h(n(w), {
                  icon: "tabler:clock",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[17] || (L[17] = u("span", { class: "d-row-k" }, "Updated", -1)),
                u("span", dp, c(n(Kn)(n(o).update_time, { maxUnit: "year" })), 1)
              ])) : m("", !0),
              n(C)?.entry_count ? (a(), r("div", cp, [
                h(n(w), {
                  icon: "tabler:list-numbers",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[18] || (L[18] = u("span", { class: "d-row-k" }, "Entries", -1)),
                u("span", pp, c(n(C).entry_count), 1)
              ])) : m("", !0),
              n(C)?.size_bytes ? (a(), r("div", fp, [
                h(n(w), {
                  icon: "tabler:weight",
                  class: "d-row-i",
                  "aria-hidden": "true"
                }),
                L[19] || (L[19] = u("span", { class: "d-row-k" }, "Size", -1)),
                u("span", mp, c(n(Qt)(n(C).size_bytes)), 1)
              ])) : m("", !0)
            ]),
            (n(o)?.keywords || []).length ? (a(), r("section", hp, [
              L[20] || (L[20] = u("div", { class: "d-block-title" }, "Keywords", -1)),
              h(io, {
                items: n(o).keywords,
                "chip-class": "provides-pill"
              }, null, 8, ["items"])
            ])) : m("", !0),
            (n(C)?.dependencies || []).length ? (a(), r("section", bp, [
              L[21] || (L[21] = u("div", { class: "d-block-title" }, "Dependencies", -1)),
              u("div", vp, [
                (a(!0), r(X, null, de(n(C).dependencies, (N, te) => (a(), r("div", {
                  key: te,
                  class: "km-dep"
                }, [
                  be((a(), r("span", gp, [
                    I(c(N.org) + "/" + c(N.name), 1)
                  ])), [
                    [n(qe)]
                  ]),
                  u("span", yp, c(N.version_constraint), 1)
                ]))), 128))
              ])
            ])) : m("", !0),
            (n(C)?.lua_modules || []).length ? (a(), r("section", kp, [
              L[22] || (L[22] = u("div", { class: "d-block-title" }, "Lua modules", -1)),
              h(io, {
                items: n(C).lua_modules,
                "chip-class": "provides-pill"
              }, null, 8, ["items"])
            ])) : m("", !0)
          ]),
          u("main", wp, [
            h(ds, {
              value: n(T),
              label: "Module details",
              items: [
                { value: "readme", label: "Readme" },
                { value: "overview", label: "Overview" },
                { value: "versions", label: "Versions", count: n(H).length || void 0 }
              ],
              "onUpdate:value": L[1] || (L[1] = (N) => T.value = N)
            }, null, 8, ["value", "items"]),
            u("div", Sp, [
              n(F) ? (a(), r("div", Cp, [
                h(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                L[23] || (L[23] = I(" Loading… ", -1))
              ])) : n(T) === "readme" ? (a(), r(X, { key: 1 }, [
                n(A) ? (a(), r("article", Ip, [
                  h(pe, { source: n(A) }, null, 8, ["source"])
                ])) : (a(), r("div", _p, [
                  h(n(w), {
                    icon: "tabler:file-off",
                    class: "km-i-xl km-dim",
                    "aria-hidden": "true"
                  }),
                  L[24] || (L[24] = u("p", { class: "km-mt" }, "No README provided.", -1))
                ]))
              ], 64)) : n(T) === "overview" ? (a(), r("div", xp, [
                n(j).length ? (a(), r("section", $p, [
                  u("div", Op, [
                    h(n(w), {
                      icon: "tabler:settings-2",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    L[25] || (L[25] = I(" Environment ", -1)),
                    u("span", Lp, c(n(j).length), 1)
                  ]),
                  L[26] || (L[26] = u("p", { class: "d-sub" }, "Variables this module reads — set them in your environment.", -1)),
                  u("div", zp, [
                    (a(!0), r(X, null, de(n(j), (N) => (a(), r("div", {
                      key: N.id,
                      class: "d-field d-field-env"
                    }, [
                      u("span", Ap, [
                        h(n(w), {
                          icon: n(D)(N, "tabler:variable"),
                          class: "km-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"])
                      ]),
                      u("span", Mp, [
                        u("span", Tp, c(n(E)(N)), 1),
                        n(d)(N) ? (a(), r("span", Ep, c(n(d)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                n(O).length || (n(C)?.requirements || []).length ? (a(), r("section", Pp, [
                  u("div", Rp, [
                    h(n(w), {
                      icon: "tabler:plug-connected",
                      class: "km-i-sm",
                      "aria-hidden": "true"
                    }),
                    L[27] || (L[27] = I(" Requires", -1))
                  ]),
                  L[28] || (L[28] = u("p", { class: "d-sub" }, "Host resources this module is wired to at install.", -1)),
                  u("div", Dp, [
                    n(O).length ? (a(!0), r(X, { key: 0 }, de(n(O), (N) => (a(), r("div", {
                      key: N.id,
                      class: "d-field d-field-req"
                    }, [
                      u("span", Vp, [
                        h(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", Bp, [
                        u("span", Fp, c(n(E)(N)), 1),
                        n(d)(N) ? (a(), r("span", Up, c(n(d)(N)), 1)) : m("", !0)
                      ])
                    ]))), 128)) : (a(!0), r(X, { key: 1 }, de(n(C).requirements, (N, te) => (a(), r("div", {
                      key: te,
                      class: "d-field d-field-req"
                    }, [
                      u("span", Hp, [
                        h(n(w), {
                          icon: "tabler:link",
                          class: "km-i",
                          "aria-hidden": "true"
                        })
                      ]),
                      u("span", jp, [
                        u("span", Np, c(N.name), 1),
                        N.description ? (a(), r("span", Kp, c(N.description), 1)) : m("", !0),
                        N.default ? (a(), r("span", qp, "default: " + c(N.default), 1)) : m("", !0)
                      ])
                    ]))), 128))
                  ])
                ])) : m("", !0),
                u("section", null, [
                  u("div", Wp, [
                    h(n(w), {
                      icon: "tabler:package",
                      class: "km-i-sm d-accent-i",
                      "aria-hidden": "true"
                    }),
                    L[29] || (L[29] = I(" Provides", -1))
                  ]),
                  p.value.installed ? n(K).length ? (a(), r("div", Jp, [
                    (a(!0), r(X, null, de(n(K), (N) => (a(), r("div", {
                      key: N.key
                    }, [
                      u("div", Qp, [
                        h(n(w), {
                          icon: N.icon,
                          class: "km-i-sm d-accent-i",
                          "aria-hidden": "true"
                        }, null, 8, ["icon"]),
                        I(" " + c(N.label) + " ", 1),
                        u("span", ef, c(N.items.length), 1)
                      ]),
                      u("div", tf, [
                        (a(!0), r(X, null, de(N.items, (te) => (a(), r("div", {
                          key: te.id,
                          class: "d-entry"
                        }, [
                          be((a(), r("div", nf, [
                            I(c(te.meta && te.meta.title || n(E)(te)), 1)
                          ])), [
                            [n(qe)]
                          ]),
                          be((a(), r("div", of, [
                            I(c(te.id), 1)
                          ])), [
                            [n(qe)]
                          ])
                        ]))), 128))
                      ])
                    ]))), 128))
                  ])) : (a(), r("p", Xp, "No registry entries.")) : (a(), r("div", Gp, [
                    (n(C)?.entry_kinds || []).length ? (a(), r(X, { key: 0 }, [
                      u("p", Zp, "Publishes " + c(n(C).entry_count || n(C).entry_kinds.length) + " entries; per-entry detail resolves after install.", 1),
                      h(io, {
                        items: n(C).entry_kinds,
                        "chip-class": "provides-pill"
                      }, null, 8, ["items"])
                    ], 64)) : (a(), r("p", Yp, [...L[30] || (L[30] = [
                      I("See the ", -1),
                      u("strong", null, "Readme", -1),
                      I(" tab for details.", -1)
                    ])]))
                  ]))
                ])
              ])) : (a(), r(X, { key: 3 }, [
                n(H).length ? (a(), r("div", af, [
                  (a(!0), r(X, null, de(n(H), (N) => (a(), r("div", {
                    key: N.version,
                    class: "d-ver-row"
                  }, [
                    u("span", lf, c(N.version), 1),
                    N.create_time ? (a(), r("span", rf, c(n(Kn)(N.create_time, { maxUnit: "year" })), 1)) : m("", !0),
                    L[31] || (L[31] = u("span", { class: "km-grow" }, null, -1)),
                    N.download_count ? (a(), r("span", uf, [
                      h(n(w), {
                        icon: "tabler:download",
                        class: "km-i-xs",
                        "aria-hidden": "true"
                      }),
                      I(" " + c(n(wn)(N.download_count)), 1)
                    ])) : m("", !0),
                    N.size_bytes ? (a(), r("span", df, c(n(Qt)(N.size_bytes)), 1)) : m("", !0)
                  ]))), 128))
                ])) : (a(), r("p", sf, "No published versions."))
              ], 64))
            ])
          ])
        ])
      ], 4);
    };
  }
}), pf = {
  key: 0,
  class: "km-first-boot",
  "aria-live": "polite"
}, ff = { class: "km-first-boot-title" }, mf = {
  key: 0,
  class: "km-first-boot-msg"
}, hf = { class: "km-first-boot-list" }, bf = { class: "km-first-boot-name" }, vf = { class: "km-first-boot-state" }, gf = {
  key: 0,
  class: "km-first-boot-msg"
}, yf = {
  key: 1,
  class: "km-first-boot-msg"
}, kf = {
  key: 2,
  class: "km-first-boot-msg"
}, wf = {
  key: 3,
  class: "km-first-boot-msg"
}, Zo = 3e3, Sf = /* @__PURE__ */ Pt({
  __name: "FirstBootStatus",
  setup(e) {
    const t = Co(Wn), o = R(null);
    let s, i = !1, l = !1, f = Zo;
    const b = {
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
    async function y() {
      try {
        const S = await t.firstBootStatus();
        if (i) return;
        o.value = S;
        const $ = S.retryable === !1 && S.modules.length === 0;
        S.configured && S.status !== "completed" && !$ ? (l = !0, f = S.status === "failed" ? Math.min(3e4, f * 2) : Zo, s = setTimeout(y, f)) : l && (l = !1, window.dispatchEvent(new CustomEvent("kickside:modules-changed")));
      } catch {
        if (i) return;
        s = setTimeout(y, f), f = Math.min(3e4, f * 2);
      }
    }
    return zn(y), qn(() => {
      i = !0, s && clearTimeout(s);
    }), (S, $) => o.value?.configured && o.value.status !== "completed" ? (a(), r("section", pf, [
      u("p", ff, c(o.value.status === "failed" ? "Review the modules chosen at signup" : "Installing the modules chosen at signup"), 1),
      o.value.message ? (a(), r("p", mf, c(o.value.message), 1)) : m("", !0),
      u("ul", hf, [
        (a(!0), r(X, null, de(o.value.modules, (C) => (a(), r("li", {
          key: C.component,
          class: "km-first-boot-item"
        }, [
          h(n(w), {
            icon: b[C.status],
            class: ie(["km-i", C.status === "installing" && "spin", `km-first-boot-${C.status}`]),
            "aria-hidden": "true"
          }, null, 8, ["icon", "class"]),
          u("span", bf, c(C.component), 1),
          u("span", vf, c(v[C.status]), 1),
          C.message ? (a(), r("span", gf, c(C.message), 1)) : m("", !0)
        ]))), 128))
      ]),
      o.value.retryable === !1 && o.value.modules.length === 0 ? (a(), r("p", yf, "Correct the module list in the workspace configuration.")) : o.value.status === "failed" && o.value.retryable === !0 ? (a(), r("p", kf, "Pending modules retry automatically. Review the failed modules separately.")) : o.value.status === "failed" ? (a(), r("p", wf, "Restarting uses the same saved state. Review the previous install or setup outcomes for the failed modules.")) : m("", !0)
    ])) : m("", !0);
  }
}), Cf = { class: "km" }, _f = {
  key: 1,
  class: "kx-loading kx-loading-centered",
  role: "status",
  "aria-live": "polite"
}, If = { class: "kx-loading-inner" }, xf = {
  key: 2,
  class: "km-denied"
}, $f = { class: "km-denied-box" }, Of = {
  key: 3,
  class: "km-scroll"
}, Lf = {
  key: 1,
  class: "km-list"
}, zf = { class: "km-sec-bar km-sec-bar-toolbar" }, Af = { class: "km-controls" }, Mf = {
  key: 0,
  class: "km-btn-count"
}, Tf = { class: "km-hub-auth-panel" }, Ef = { class: "km-hub-auth-row" }, Pf = {
  key: 0,
  class: "km-hub-auth-meta"
}, Rf = {
  key: 1,
  class: "km-hub-auth-meta"
}, Df = {
  key: 2,
  class: "km-hub-auth-orgs"
}, Vf = { class: "km-hub-auth-org-name kx-cut" }, Bf = {
  key: 0,
  class: "km-hub-auth-org-role"
}, Ff = { class: "km-hub-auth-hint" }, Uf = ["href"], Hf = { class: "km-hub-auth-actions" }, jf = {
  key: 0,
  class: "kx-notice error km-gap",
  role: "alert"
}, Nf = { key: 0 }, Kf = {
  key: 1,
  class: "kx-notice error km-gap"
}, qf = {
  key: 2,
  class: "kx-notice km-gap"
}, Wf = {
  key: 3,
  class: "kx-notice error km-gap"
}, Gf = {
  key: 4,
  class: "kx-loading kx-loading-centered"
}, Zf = { class: "kx-loading-inner" }, Yf = { key: 0 }, Xf = { class: "hub-section-head" }, Jf = { class: "feat-grid" }, Qf = ["onClick"], em = { class: "feat-icon" }, tm = { class: "feat-body" }, nm = { class: "km-row-wrap" }, om = { class: "feat-name" }, im = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, sm = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, am = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, lm = { class: "feat-org" }, rm = {
  key: 0,
  class: "feat-desc kx-clamp-2"
}, um = { class: "feat-meta" }, dm = { class: "meta-pill" }, cm = { class: "meta-pill" }, pm = ["title"], fm = { class: "hub-section-head" }, mm = { class: "hub-section-title" }, hm = { class: "hub-section-sub" }, bm = { class: "mod-grid" }, vm = ["onClick"], gm = { class: "mod-icon" }, ym = { class: "mod-body" }, km = { class: "km-row-wrap" }, wm = { class: "mod-name" }, Sm = { class: "mod-version" }, Cm = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, _m = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, Im = {
  key: 2,
  class: "badge-warn kx-tag-caps"
}, xm = { class: "mod-org" }, $m = {
  key: 0,
  class: "mod-desc kx-clamp-2"
}, Om = { class: "mod-foot" }, Lm = { class: "foot-stat" }, zm = {
  key: 0,
  class: "foot-stat"
}, Am = ["title"], Mm = {
  key: 2,
  class: "foot-stat km-dim km-ml-auto"
}, Tm = {
  key: 6,
  class: "kx-empty"
}, Em = { class: "kx-empty-ico" }, Pm = { class: "kx-empty-sub" }, Rm = { class: "km-mono" }, Dm = {
  key: 7,
  class: "kx-empty"
}, Vm = {
  key: 8,
  class: "kx-empty"
}, Bm = { class: "kx-empty-ico" }, Fm = { class: "kx-empty-sub" }, Um = { class: "km-mono" }, Hm = {
  key: 0,
  class: "km-installed"
}, jm = ["aria-expanded"], Nm = { class: "km-sub" }, Km = {
  key: 0,
  class: "km-update-count"
}, qm = {
  key: 1,
  class: "km-update-count"
}, Wm = {
  key: 0,
  class: "kx-notice error km-gap km-mb"
}, Gm = {
  key: 1,
  class: "inst-toolbar"
}, Zm = {
  key: 2,
  class: "inst-list"
}, Ym = ["onClick"], Xm = { class: "inst-icon" }, Jm = { class: "km-grow km-min0" }, Qm = { class: "km-row-tight" }, eh = { class: "inst-name kx-cut" }, th = {
  key: 0,
  class: "badge-app kx-tag-caps"
}, nh = {
  key: 1,
  class: "badge-private kx-tag-caps",
  title: "Private Hub module"
}, oh = {
  key: 2,
  class: "km-chip"
}, ih = ["title"], sh = { class: "inst-id kx-cut" }, ah = {
  key: 0,
  class: "km-dim"
}, lh = {
  key: 0,
  class: "inst-update-msg"
}, rh = { class: "inst-ver" }, uh = { class: "inst-migs" }, dh = { class: "inst-actions" }, ch = ["disabled", "aria-label", "onClick"], ph = ["disabled", "aria-label", "onClick"], fh = ["title", "aria-label"], mh = ["aria-label", "onClick"], hh = ["title", "aria-label"], bh = {
  key: 3,
  class: "kx-empty"
}, vh = { class: "kx-empty-ico" }, gh = { class: "km-modal-body" }, yh = { class: "km-uninstall-target" }, kh = { class: "km-mono" }, wh = { class: "km-dim" }, Sh = {
  key: 0,
  class: "kx-notice error km-gap"
}, Ch = {
  key: 0,
  class: "km-code"
}, _h = {
  key: 1,
  class: "km-mt"
}, Ih = {
  key: 1,
  class: "kx-notice info km-gap"
}, xh = {
  key: 2,
  class: "km-running"
}, $h = {
  key: 3,
  class: "km-uninstall-preview"
}, Oh = {
  key: 0,
  class: "kx-notice km-gap"
}, Lh = {
  key: 1,
  class: "km-preview-block"
}, zh = { class: "km-mono" }, Ah = { class: "km-dim" }, Mh = {
  key: 2,
  class: "km-preview-block"
}, Th = { class: "km-mono" }, Eh = { class: "km-dim" }, Ph = {
  key: 3,
  class: "km-preview-block"
}, Rh = { class: "km-mono" }, Dh = { class: "km-dim" }, Vh = {
  key: 4,
  class: "km-ledger"
}, Bh = { class: "km-ledger-step" }, Fh = { class: "km-grow" }, Uh = { class: "km-chip" }, Hh = {
  key: 0,
  class: "km-ledger-msg"
}, jh = {
  key: 5,
  class: "km-running"
}, Nh = { class: "km-grow km-running-label" }, Kh = { class: "km-dim" }, qh = /* @__PURE__ */ Pt({
  __name: "modules",
  setup(e) {
    const t = er(), {
      LABEL: o,
      HUB_PORTAL: s,
      UNINSTALL_MIGRATION_OPTIONS: i,
      initialLoading: l,
      accessDenied: f,
      statusBanner: b,
      hubConnected: v,
      hubStatus: y,
      hubToken: S,
      showTokenPanel: $,
      hubConnecting: C,
      hubError: T,
      hubOrgs: A,
      hubIdentity: F,
      hubTokenStored: H,
      hubTokenExpired: j,
      hubTokenIcon: O,
      hubTokenButtonLabel: D,
      hubExpiry: E,
      saveHubToken: d,
      clearHubToken: K,
      selected: p,
      selectedModule: g,
      detailReadme: L,
      detailLoading: pe,
      detailTab: N,
      detailVersions: te,
      envVars: W,
      requirements: Z,
      detailGroups: ae,
      versionMeta: M,
      selectedCanUpdate: B,
      selectedUpdateDisabledReason: Y,
      selectedCanUninstall: ne,
      selectedIsPrivate: J,
      selectedUninstallBlockedReason: se,
      entryName: ve,
      entryDesc: ge,
      entryIcon: Re,
      openDetail: Ge,
      closeDetail: jt,
      detailInstall: Rt,
      detailUpdate: De,
      detailUninstall: Nt,
      installed: mt,
      installedFilter: Ze,
      installedKindFilter: ht,
      installedTotal: Qe,
      updateScanLoading: et,
      updateAllRunning: Ye,
      updateAllError: lt,
      availableUpdates: $e,
      installedLoading: Ve,
      installedError: bt,
      installedOpen: Be,
      catalog: Dt,
      catalogLoading: _,
      catalogError: z,
      catalogInstalledTotal: V,
      visibleCatalogInstalled: Q,
      browseFilter: oe,
      sortBy: ce,
      availableItems: fe,
      featured: Le,
      sortedItems: tt,
      visibleInstalled: Oe,
      catalogItemFor: vt,
      installedAccent: gt,
      installedIcon: Fe,
      installedIsRoot: ye,
      installedIsPrivate: yt,
      installedRole: kt,
      installedUsedBy: we,
      installedCanUpdate: Ue,
      installedUpdateDisabledReason: nt,
      installedCanUninstall: ln,
      installedUninstallDisabledReason: Vt,
      installedMigrationSummary: Kt,
      updateInfoForDep: ot,
      updateStatusLabel: rn,
      updateStatusIcon: Bt,
      updateStatusBusy: rt,
      scanInstalledUpdates: un,
      updateInstalledDependency: He,
      updateAllAvailable: Xe,
      refreshAll: wt,
      installTarget: _e,
      closeInstallDialog: St,
      onInstallChanged: Ct,
      openUpdateDialog: dn,
      uninstallDialogOpen: it,
      uninstallDep: _t,
      uninstallPolicy: ut,
      uninstallRunning: ze,
      uninstallPreviewLoading: Ae,
      uninstallPreview: Ce,
      uninstallExecution: st,
      uninstallCode: je,
      uninstallError: It,
      uninstallRequiredBy: qt,
      uninstallBlockedReason: Lt,
      uninstallActionBlockedReason: Ne,
      uninstallPhase: Ke,
      uninstallElapsedSec: zt,
      openUninstallDialog: Wt,
      previewUninstall: xt,
      executionStepLabel: Gt,
      runUninstall: At
    } = t, Zt = R(null);
    return ($t, x) => (a(), r("div", Cf, [
      n(b) ? (a(), r("div", {
        key: 0,
        class: ie(["kx-notice km-banner", n(b).kind === "ok" ? "info" : "error"])
      }, c(n(b).message), 3)) : m("", !0),
      n(l) ? (a(), r("div", _f, [
        u("div", If, [
          h(n(w), {
            icon: "tabler:loader-2",
            class: "km-i spin",
            "aria-hidden": "true"
          }),
          x[12] || (x[12] = I(" Loading modules…", -1))
        ])
      ])) : n(f) ? (a(), r("div", xf, [
        u("div", $f, [
          h(n(w), {
            icon: "tabler:lock",
            class: "km-denied-icon",
            "aria-hidden": "true"
          }),
          x[13] || (x[13] = u("p", { class: "km-denied-title" }, "Admins only", -1)),
          x[14] || (x[14] = u("p", { class: "km-denied-sub" }, "You need admin access to manage modules.", -1))
        ])
      ])) : (a(), r("div", Of, [
        n(p) ? (a(), me(cf, {
          key: 0,
          page: n(t)
        }, null, 8, ["page"])) : (a(), r("div", Lf, [
          h(Sf),
          u("section", null, [
            u("div", zf, [
              u("div", Af, [
                h(n(re), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(Ve) || n(_),
                  onClick: n(wt)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: n(Ve) || n(_) ? "tabler:loader-2" : "tabler:refresh",
                      class: ie(["km-i", (n(Ve) || n(_)) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[15] || (x[15] = I(" Refresh ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                h(n(re), {
                  size: "small",
                  severity: "secondary",
                  outlined: "",
                  disabled: n(et) || n(Ye) || n(Ve) || n(Qe) === 0,
                  onClick: n(un)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: n(et) ? "tabler:loader-2" : "tabler:refresh-dot",
                      class: ie(["km-i", n(et) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[16] || (x[16] = I(" Scan updates ", -1))
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                h(n(re), {
                  size: "small",
                  disabled: n(Ye) || n(et) || n($e).length === 0,
                  onClick: n(Xe)
                }, {
                  default: ee(() => [
                    h(n(w), {
                      icon: n(Ye) ? "tabler:loader-2" : "tabler:download",
                      class: ie(["km-i", n(Ye) && "spin"]),
                      "aria-hidden": "true"
                    }, null, 8, ["icon", "class"]),
                    x[17] || (x[17] = I(" Update all ", -1)),
                    n($e).length ? (a(), r("span", Mf, c(n($e).length), 1)) : m("", !0)
                  ]),
                  _: 1
                }, 8, ["disabled", "onClick"]),
                be(u("input", {
                  "onUpdate:modelValue": x[0] || (x[0] = (k) => Mt(oe) ? oe.value = k : null),
                  class: "km-input km-filter",
                  placeholder: "Filter…"
                }, null, 512), [
                  [En, n(oe)]
                ]),
                h(n(Pn), {
                  modelValue: n(ce),
                  "onUpdate:modelValue": x[1] || (x[1] = (k) => Mt(ce) ? ce.value = k : null),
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
                u("div", {
                  ref_key: "anchorEl",
                  ref: Zt,
                  class: "km-hub-auth"
                }, [
                  h(n(re), {
                    size: "small",
                    severity: n(v) ? "secondary" : n(j) ? "warn" : void 0,
                    outlined: n(v) || n(j),
                    disabled: n(C),
                    onClick: x[2] || (x[2] = (k) => $.value = !n($))
                  }, {
                    default: ee(() => [
                      h(n(w), {
                        icon: n(O),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"]),
                      I(" " + c(n(D)) + " ", 1),
                      h(n(w), {
                        icon: "tabler:chevron-down",
                        class: "km-i-sm",
                        "aria-hidden": "true"
                      })
                    ]),
                    _: 1
                  }, 8, ["severity", "outlined", "disabled"]),
                  h(wi, {
                    open: n($),
                    "onUpdate:open": x[5] || (x[5] = (k) => Mt($) ? $.value = k : null),
                    anchor: Zt.value,
                    align: "right",
                    width: 300
                  }, {
                    default: ee(() => [
                      u("div", Tf, [
                        x[21] || (x[21] = u("div", { class: "km-hub-auth-title" }, "Wippy Hub token", -1)),
                        n(H) ? (a(), r("div", {
                          key: 0,
                          class: ie(["km-hub-auth-active", n(j) && "is-expired"])
                        }, [
                          u("div", Ef, [
                            h(n(w), {
                              icon: n(j) ? "tabler:alert-triangle" : "tabler:circle-check-filled",
                              class: ie(["km-i-sm", n(j) ? "km-hub-warn" : "km-hub-ok"]),
                              "aria-hidden": "true"
                            }, null, 8, ["icon", "class"]),
                            u("span", null, [
                              I(c(n(j) ? "Token expired" : "Token active"), 1),
                              n(F) ? (a(), r(X, { key: 0 }, [
                                x[18] || (x[18] = I(" — ", -1)),
                                u("strong", null, c(n(F)), 1)
                              ], 64)) : m("", !0)
                            ])
                          ]),
                          n(y)?.registry ? (a(), r("div", Pf, c(n(y).registry), 1)) : m("", !0),
                          n(E) ? (a(), r("div", Rf, "Expires " + c(n(E)), 1)) : m("", !0),
                          n(A).length ? (a(), r("div", Df, [
                            x[19] || (x[19] = u("div", { class: "km-hub-auth-orgs-label" }, "Organizations", -1)),
                            (a(!0), r(X, null, de(n(A), (k) => (a(), r("div", {
                              key: k.id || k.name,
                              class: "km-hub-auth-org"
                            }, [
                              h(n(w), {
                                icon: "tabler:building",
                                class: "km-i-sm",
                                "aria-hidden": "true"
                              }),
                              be((a(), r("span", Vf, [
                                I(c(k.display_name || k.name), 1)
                              ])), [
                                [n(qe)]
                              ]),
                              k.role ? (a(), r("span", Bf, c(k.role), 1)) : m("", !0)
                            ]))), 128))
                          ])) : m("", !0)
                        ], 2)) : m("", !0),
                        u("p", Ff, [
                          I(c(n(H) ? "Replace the token, or" : "Paste a Hub registry token to browse and install private modules.") + " ", 1),
                          n(H) ? (a(), r(X, { key: 0 }, [
                            I("create a new one")
                          ], 64)) : m("", !0),
                          u("a", {
                            href: n(s),
                            target: "_blank",
                            rel: "noopener"
                          }, c(n(H) ? "↗" : "Create one →"), 9, Uf)
                        ]),
                        be(u("input", {
                          "onUpdate:modelValue": x[3] || (x[3] = (k) => Mt(S) ? S.value = k : null),
                          type: "password",
                          class: "km-input km-hub-auth-input",
                          placeholder: "wpy_…",
                          autocomplete: "off",
                          onKeyup: x[4] || (x[4] = Yi(
                            //@ts-ignore
                            (...k) => n(d) && n(d)(...k),
                            ["enter"]
                          ))
                        }, null, 544), [
                          [En, n(S)]
                        ]),
                        u("div", Hf, [
                          h(n(re), {
                            size: "small",
                            disabled: n(C),
                            onClick: n(d)
                          }, {
                            default: ee(() => [
                              h(n(w), {
                                icon: n(C) ? "tabler:loader-2" : "tabler:device-floppy",
                                class: ie(["km-i", n(C) && "spin"]),
                                "aria-hidden": "true"
                              }, null, 8, ["icon", "class"]),
                              I(" " + c(n(C) ? "Saving…" : n(H) ? "Replace token" : "Save token"), 1)
                            ]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          n(H) ? (a(), me(n(re), {
                            key: 0,
                            size: "small",
                            severity: "secondary",
                            outlined: "",
                            onClick: n(K)
                          }, {
                            default: ee(() => [
                              h(n(w), {
                                icon: "tabler:trash",
                                class: "km-i",
                                "aria-hidden": "true"
                              }),
                              x[20] || (x[20] = I(" Clear ", -1))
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
            n(lt) ? (a(), r("div", jf, [
              I(c(n(lt).message) + " ", 1),
              n(lt).code ? (a(), r("code", Nf, "(" + c(n(lt).code) + ")", 1)) : m("", !0)
            ])) : m("", !0),
            n(T) ? (a(), r("div", Kf, c(n(T)), 1)) : m("", !0),
            !n(v) && n(j) ? (a(), r("div", qf, "Your Wippy Hub token is expired.")) : m("", !0),
            n(z) ? (a(), r("div", Wf, c(n(z)), 1)) : m("", !0),
            n(_) || n(Ve) ? (a(), r("div", Gf, [
              u("div", Zf, [
                h(n(w), {
                  icon: "tabler:loader-2",
                  class: "km-i spin",
                  "aria-hidden": "true"
                }),
                x[22] || (x[22] = I(" Loading modules…", -1))
              ])
            ])) : n(fe).length > 0 ? (a(), r(X, { key: 5 }, [
              n(Le).length ? (a(), r("div", Yf, [
                u("div", Xf, [
                  h(n(w), {
                    icon: "tabler:flame",
                    class: "km-i km-flame",
                    "aria-hidden": "true"
                  }),
                  x[23] || (x[23] = u("span", { class: "hub-section-title" }, "Most popular", -1)),
                  x[24] || (x[24] = u("span", { class: "hub-section-sub" }, "by downloads", -1))
                ]),
                u("div", Jf, [
                  (a(!0), r(X, null, de(n(Le), (k) => (a(), r("button", {
                    key: "f" + n(jn)(k),
                    class: "feat-card",
                    style: Ht({ "--accent": n(kn)(k) }),
                    onClick: (Je) => n(Ge)(k)
                  }, [
                    x[26] || (x[26] = u("span", { class: "feat-strip" }, null, -1)),
                    u("span", em, [
                      h(n(w), {
                        icon: n(sn)(k),
                        class: "km-i-lg",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", tm, [
                      u("span", nm, [
                        u("span", om, c(n(on)(k)), 1),
                        n(vn)(k) ? (a(), r("span", im, "app")) : m("", !0),
                        n(yn)(k) ? (a(), r("span", sm, [
                          h(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[25] || (x[25] = I(" private", -1))
                        ])) : m("", !0),
                        k.deprecated ? (a(), r("span", am, "deprecated")) : m("", !0)
                      ]),
                      u("span", lm, c(n(Bn)(k)), 1),
                      k.description ? be((a(), r("span", rm, [
                        I(c(k.description), 1)
                      ])), [
                        [n(qe)]
                      ]) : m("", !0),
                      u("span", um, [
                        u("span", dm, [
                          h(n(w), {
                            icon: "tabler:tag",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(k.latest_version || "?"), 1)
                        ]),
                        u("span", cm, [
                          h(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(n(wn)(k.total_downloads)), 1)
                        ]),
                        k.license ? be((a(), r("span", {
                          key: 0,
                          class: "meta-pill",
                          title: k.license
                        }, [
                          h(n(w), {
                            icon: "tabler:license",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(n(Nn)(k.license)), 1)
                        ], 8, pm)), [
                          [n(qe)]
                        ]) : m("", !0)
                      ])
                    ])
                  ], 12, Qf))), 128))
                ])
              ])) : m("", !0),
              u("div", {
                class: ie(n(Le).length ? "km-mt-sm" : "")
              }, [
                u("div", fm, [
                  h(n(w), {
                    icon: "tabler:apps",
                    class: "km-i km-accent",
                    "aria-hidden": "true"
                  }),
                  u("span", mm, c(n(Le).length ? "All modules" : "Available"), 1),
                  u("span", hm, c(n(fe).length) + " available", 1)
                ]),
                u("div", bm, [
                  (a(!0), r(X, null, de(n(tt), (k) => (a(), r("button", {
                    key: n(jn)(k),
                    class: "mod-card",
                    style: Ht({ "--accent": n(kn)(k) }),
                    onClick: (Je) => n(Ge)(k)
                  }, [
                    u("span", gm, [
                      h(n(w), {
                        icon: n(sn)(k),
                        class: "km-i",
                        "aria-hidden": "true"
                      }, null, 8, ["icon"])
                    ]),
                    u("span", ym, [
                      u("span", km, [
                        u("span", wm, c(n(on)(k)), 1),
                        u("span", Sm, c(k.latest_version || "—"), 1),
                        n(vn)(k) ? (a(), r("span", Cm, "app")) : m("", !0),
                        n(yn)(k) ? (a(), r("span", _m, [
                          h(n(w), {
                            icon: "tabler:lock",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          x[27] || (x[27] = I(" private", -1))
                        ])) : m("", !0),
                        k.deprecated ? (a(), r("span", Im, "deprecated")) : m("", !0)
                      ]),
                      u("span", xm, c(n(Bn)(k)), 1),
                      k.description ? be((a(), r("span", $m, [
                        I(c(k.description), 1)
                      ])), [
                        [n(qe)]
                      ]) : m("", !0),
                      u("span", Om, [
                        u("span", Lm, [
                          h(n(w), {
                            icon: "tabler:download",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(n(wn)(k.total_downloads)), 1)
                        ]),
                        k.favorites_count ? (a(), r("span", zm, [
                          h(n(w), {
                            icon: "tabler:star",
                            class: "km-i-xs",
                            "aria-hidden": "true"
                          }),
                          I(" " + c(k.favorites_count), 1)
                        ])) : m("", !0),
                        k.license ? (a(), r("span", {
                          key: 1,
                          class: "foot-stat km-dim",
                          title: k.license
                        }, c(n(Nn)(k.license)), 9, Am)) : m("", !0),
                        k.update_time ? (a(), r("span", Mm, c(n(Kn)(k.update_time, { maxUnit: "year" })), 1)) : m("", !0)
                      ])
                    ])
                  ], 12, vm))), 128))
                ])
              ], 2)
            ], 64)) : !n(z) && n(Dt).length === 0 ? (a(), r("div", Tm, [
              u("div", Em, [
                h(n(w), {
                  icon: "tabler:package-off",
                  "aria-hidden": "true"
                })
              ]),
              u("p", Pm, [
                x[28] || (x[28] = I(" No modules tagged ", -1)),
                u("code", Rm, c(n(o)), 1),
                x[29] || (x[29] = I(" are published yet. ", -1))
              ])
            ])) : !n(z) && n(oe) ? (a(), r("div", Dm, [...x[30] || (x[30] = [
              u("p", { class: "kx-empty-sub" }, "No available modules match this filter.", -1)
            ])])) : n(z) ? m("", !0) : (a(), r("div", Vm, [
              u("div", Bm, [
                h(n(w), {
                  icon: "tabler:circle-check",
                  "aria-hidden": "true"
                })
              ]),
              u("p", Fm, [
                x[31] || (x[31] = I(" All ", -1)),
                u("code", Um, c(n(o)), 1),
                x[32] || (x[32] = I(" modules are installed — manage them under Installed below. ", -1))
              ])
            ]))
          ]),
          n(mt).length > 0 || n(bt) ? (a(), r("section", Hm, [
            u("button", {
              class: "km-collapse-head",
              "aria-expanded": n(Be),
              onClick: x[6] || (x[6] = (k) => Be.value = !n(Be))
            }, [
              h(n(w), {
                icon: n(Be) ? "tabler:chevron-down" : "tabler:chevron-right",
                class: "km-i",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              x[33] || (x[33] = u("span", { class: "km-h2" }, "Installed", -1)),
              u("span", Nm, [
                I(c(n(Oe).length), 1),
                n(Oe).length !== n(Qe) ? (a(), r(X, { key: 0 }, [
                  I(" of " + c(n(Qe)), 1)
                ], 64)) : m("", !0),
                I(" module" + c(n(Oe).length === 1 ? "" : "s"), 1)
              ]),
              n(V) > 0 && n(V) !== n(Qe) ? (a(), r("span", Km, c(n(Q)) + " of " + c(n(V)) + " hub module" + c(n(V) === 1 ? "" : "s"), 1)) : m("", !0),
              n($e).length ? (a(), r("span", qm, c(n($e).length) + " update" + c(n($e).length === 1 ? "" : "s"), 1)) : m("", !0)
            ], 8, jm),
            n(Be) ? (a(), r(X, { key: 0 }, [
              n(bt) ? (a(), r("div", Wm, c(n(bt)), 1)) : m("", !0),
              n(mt).length > 0 ? (a(), r("div", Gm, [
                be(u("input", {
                  "onUpdate:modelValue": x[7] || (x[7] = (k) => Mt(Ze) ? Ze.value = k : null),
                  class: "km-input km-filter inst-filter",
                  placeholder: "Search installed…",
                  "aria-label": "Search installed modules"
                }, null, 512), [
                  [En, n(Ze)]
                ]),
                h(n(Pn), {
                  modelValue: n(ht),
                  "onUpdate:modelValue": x[8] || (x[8] = (k) => Mt(ht) ? ht.value = k : null),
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
              n(Oe).length > 0 ? (a(), r("div", Zm, [
                (a(!0), r(X, null, de(n(Oe), (k) => (a(), r("button", {
                  key: k.id,
                  class: "inst-row",
                  style: Ht({ "--accent": n(gt)(k) }),
                  onClick: (Je) => n(Ge)(k)
                }, [
                  x[35] || (x[35] = u("span", {
                    class: "inst-strip",
                    "aria-hidden": "true"
                  }, null, -1)),
                  u("div", Xm, [
                    h(n(w), {
                      icon: n(Fe)(k),
                      class: "km-i",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ]),
                  u("div", Jm, [
                    u("div", Qm, [
                      be((a(), r("span", eh, [
                        I(c(k.component), 1)
                      ])), [
                        [n(qe)]
                      ]),
                      n(vn)(n(vt)(k.component)) ? (a(), r("span", th, "app")) : m("", !0),
                      u("span", {
                        class: ie(n(ye)(k) ? "badge-installed kx-tag-caps" : "km-chip")
                      }, c(n(kt)(k)), 3),
                      n(yt)(k) ? (a(), r("span", nh, [
                        h(n(w), {
                          icon: "tabler:lock",
                          class: "km-i-xs",
                          "aria-hidden": "true"
                        }),
                        x[34] || (x[34] = I(" private", -1))
                      ])) : m("", !0),
                      k.source ? (a(), r("span", oh, c(k.source), 1)) : m("", !0),
                      n(ot)(k) && n(ot)(k)?.status !== "current" ? (a(), r("span", {
                        key: 3,
                        class: ie(["inst-update", n(ot)(k)?.status]),
                        title: n(ot)(k)?.message || ""
                      }, [
                        h(n(w), {
                          icon: n(Bt)(k),
                          class: ie(["km-i-xs", n(rt)(k) && "spin"]),
                          "aria-hidden": "true"
                        }, null, 8, ["icon", "class"]),
                        I(" " + c(n(rn)(k)), 1)
                      ], 10, ih)) : m("", !0)
                    ]),
                    be((a(), r("div", sh, [
                      I(c(k.id) + " ", 1),
                      n(we)(k) ? (a(), r("span", ah, " · " + c(n(we)(k)), 1)) : m("", !0)
                    ])), [
                      [n(qe)]
                    ]),
                    n(ot)(k)?.message ? (a(), r("div", lh, c(n(ot)(k)?.message), 1)) : m("", !0)
                  ]),
                  u("span", rh, c(n(pt)(k)), 1),
                  u("span", uh, c(n(Kt)(k)), 1),
                  u("div", dh, [
                    n(ot)(k)?.status === "available" || n(rt)(k) ? (a(), r("button", {
                      key: 0,
                      class: "kx-iconbtn",
                      disabled: n(rt)(k) || n(Ye),
                      "aria-label": `Update ${k.component}`,
                      onClick: Tn((Je) => n(He)(k), ["stop"])
                    }, [
                      h(n(w), {
                        icon: n(Bt)(k),
                        class: ie(["km-i", n(rt)(k) && "spin"]),
                        "aria-hidden": "true"
                      }, null, 8, ["icon", "class"])
                    ], 8, ch)) : n(Ue)(k) ? (a(), r("button", {
                      key: 1,
                      class: "kx-iconbtn",
                      disabled: n(Ye),
                      "aria-label": `Open update planner for ${k.component}`,
                      onClick: Tn((Je) => n(dn)(k), ["stop"])
                    }, [
                      h(n(w), {
                        icon: "tabler:refresh-dot",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, ph)) : (a(), r("button", {
                      key: 2,
                      class: "kx-iconbtn",
                      disabled: "",
                      title: n(nt)(k),
                      "aria-label": `Cannot update ${k.component}: ${n(nt)(k)}`
                    }, [
                      h(n(w), {
                        icon: "tabler:refresh-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, fh)),
                    n(ln)(k) ? (a(), r("button", {
                      key: 3,
                      class: "kx-iconbtn km-danger",
                      "aria-label": `Uninstall ${k.component}`,
                      onClick: Tn((Je) => n(Wt)(k), ["stop"])
                    }, [
                      h(n(w), {
                        icon: "tabler:trash",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, mh)) : (a(), r("button", {
                      key: 4,
                      class: "kx-iconbtn",
                      disabled: "",
                      title: n(Vt)(k),
                      "aria-label": `Cannot uninstall ${k.component}: ${n(Vt)(k)}`
                    }, [
                      h(n(w), {
                        icon: "tabler:trash-off",
                        class: "km-i",
                        "aria-hidden": "true"
                      })
                    ], 8, hh))
                  ]),
                  h(n(w), {
                    icon: "tabler:chevron-right",
                    class: "km-i km-chev",
                    "aria-hidden": "true"
                  })
                ], 12, Ym))), 128))
              ])) : n(mt).length > 0 ? (a(), r("div", bh, [
                u("div", vh, [
                  h(n(w), {
                    icon: "tabler:filter-off",
                    "aria-hidden": "true"
                  })
                ]),
                x[36] || (x[36] = u("p", { class: "kx-empty-sub" }, "No installed modules match this filter.", -1))
              ])) : m("", !0)
            ], 64)) : m("", !0)
          ])) : m("", !0)
        ]))
      ])),
      n(_e) ? (a(), me(Tc, {
        key: 4,
        open: !0,
        mode: n(_e).mode,
        component: n(_e).component,
        version: n(_e).version,
        "current-id": n(_e).currentId,
        "catalog-item": n(_e).catalogItem,
        "installed-dep": n(_e).installedDep,
        onClose: n(St),
        onChanged: n(Ct)
      }, null, 8, ["mode", "component", "version", "current-id", "catalog-item", "installed-dep", "onClose", "onChanged"])) : m("", !0),
      h(n(di), {
        visible: n(it),
        "onUpdate:visible": x[11] || (x[11] = (k) => Mt(it) ? it.value = k : null),
        modal: "",
        closable: !n(ze),
        "dismissable-mask": !n(ze),
        "close-on-escape": !n(ze),
        class: "km-dialog",
        pt: { header: { class: "km-modal-head" }, content: { class: "km-dialog-content" }, footer: { class: "km-modal-foot" } },
        style: { width: "min(560px, calc(100vw - 40px))" }
      }, {
        header: ee(() => [...x[37] || (x[37] = [
          u("span", null, "Uninstall module", -1)
        ])]),
        footer: ee(() => [
          h(n(re), {
            size: "small",
            severity: "secondary",
            text: "",
            disabled: n(ze),
            onClick: x[10] || (x[10] = (k) => it.value = !1)
          }, {
            default: ee(() => [...x[50] || (x[50] = [
              I("Cancel", -1)
            ])]),
            _: 1
          }, 8, ["disabled"]),
          h(n(re), {
            size: "small",
            severity: "secondary",
            outlined: "",
            disabled: n(ze) || n(Ae),
            onClick: n(xt)
          }, {
            default: ee(() => [
              h(n(w), {
                icon: n(Ae) ? "tabler:loader-2" : "tabler:eye",
                class: ie(["km-i", n(Ae) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[51] || (x[51] = I(" Preview ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "onClick"]),
          h(n(re), {
            size: "small",
            severity: "danger",
            disabled: !!n(Ne),
            title: n(Ne) || void 0,
            onClick: n(At)
          }, {
            default: ee(() => [
              h(n(w), {
                icon: n(ze) ? "tabler:loader-2" : "tabler:trash",
                class: ie(["km-i", n(ze) && "spin"]),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              x[52] || (x[52] = I(" Uninstall ", -1))
            ]),
            _: 1
          }, 8, ["disabled", "title", "onClick"])
        ]),
        default: ee(() => [
          u("div", gh, [
            u("p", yh, [
              x[38] || (x[38] = I(" Uninstall ", -1)),
              u("code", kh, c(n(_t)?.component), 1),
              u("span", wh, "(" + c(n(_t)?.id) + ")", 1)
            ]),
            u("div", null, [
              x[39] || (x[39] = u("label", { class: "km-label" }, "Migration policy", -1)),
              h(n(Pn), {
                modelValue: n(ut),
                "onUpdate:modelValue": x[9] || (x[9] = (k) => Mt(ut) ? ut.value = k : null),
                class: "km-sort km-w-full",
                options: n(i),
                "option-label": "label",
                "option-value": "value",
                "aria-label": "Uninstall migration policy"
              }, null, 8, ["modelValue", "options"]),
              x[40] || (x[40] = u("p", { class: "km-req-desc" }, [
                I("Default "),
                u("code", { class: "km-mono" }, "block"),
                I(". Choose "),
                u("code", { class: "km-mono" }, "down"),
                I(" only if the module's down migrations are safe; data loss is possible.")
              ], -1))
            ]),
            n(It) ? (a(), r("div", Sh, [
              n(je) ? (a(), r("span", Ch, c(n(je)), 1)) : m("", !0),
              I(c(n(It)) + " ", 1),
              n(qt).length ? (a(), r("div", _h, "required by: " + c(n(qt).join(", ")), 1)) : m("", !0)
            ])) : m("", !0),
            n(Lt) ? (a(), r("div", Ih, [
              x[41] || (x[41] = u("strong", null, "Uninstall blocked:", -1)),
              I(" " + c(n(Lt)), 1)
            ])) : m("", !0),
            n(Ae) ? (a(), r("div", xh, [
              h(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              x[42] || (x[42] = u("span", { class: "km-grow km-running-label" }, "Previewing uninstall", -1))
            ])) : n(Ce) ? (a(), r("div", $h, [
              n(Ce).warnings?.length ? (a(), r("div", Oh, [
                (a(!0), r(X, null, de(n(Ce).warnings, (k) => (a(), r("div", { key: k }, c(k), 1))), 128))
              ])) : m("", !0),
              n(Ce).removed?.length ? (a(), r("div", Lh, [
                x[44] || (x[44] = u("div", { class: "km-preview-title" }, "Removed", -1)),
                (a(!0), r(X, null, de(n(Ce).removed, (k) => (a(), r("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(n(w), {
                    icon: "tabler:minus",
                    class: "km-i-xs km-danger-fg",
                    "aria-hidden": "true"
                  }),
                  u("span", zh, c(k.name || k.component), 1),
                  x[43] || (x[43] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Ah, c(k.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Ce).kept?.length ? (a(), r("div", Mh, [
                x[46] || (x[46] = u("div", { class: "km-preview-title" }, "Kept, still needed", -1)),
                (a(!0), r(X, null, de(n(Ce).kept, (k) => (a(), r("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(n(w), {
                    icon: "tabler:lock",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Th, c(k.name || k.component), 1),
                  x[45] || (x[45] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Eh, c(k.version), 1)
                ]))), 128))
              ])) : m("", !0),
              n(Ce).kept_under_uncertainty?.length ? (a(), r("div", Ph, [
                x[48] || (x[48] = u("div", { class: "km-preview-title" }, "Kept because usage is unclear", -1)),
                (a(!0), r(X, null, de(n(Ce).kept_under_uncertainty, (k) => (a(), r("div", {
                  key: k.name || k.component,
                  class: "km-preview-row"
                }, [
                  h(n(w), {
                    icon: "tabler:help",
                    class: "km-i-xs km-dim",
                    "aria-hidden": "true"
                  }),
                  u("span", Rh, c(k.name || k.component), 1),
                  x[47] || (x[47] = u("span", { class: "km-grow" }, null, -1)),
                  u("span", Dh, c(k.reason || k.version), 1)
                ]))), 128))
              ])) : m("", !0)
            ])) : m("", !0),
            n(st).length ? (a(), r("div", Vh, [
              x[49] || (x[49] = u("div", { class: "km-panel-title" }, "Uninstall steps", -1)),
              (a(!0), r(X, null, de(n(st), (k, Je) => (a(), r("div", {
                key: `${k.step}-${Je}`,
                class: ie(["km-ledger-row", k.status === "failed" || k.status === "rollback_failed" ? "km-ledger-bad" : k.status === "rolled_back" ? "km-ledger-warn" : "km-ledger-ok"])
              }, [
                u("span", Bh, c(Je + 1), 1),
                u("span", Fh, c(n(Gt)(k)), 1),
                u("span", Uh, c(k.status), 1),
                k.message ? (a(), r("span", Hh, c(k.message), 1)) : m("", !0)
              ], 2))), 128))
            ])) : m("", !0),
            n(ze) ? (a(), r("div", jh, [
              h(n(w), {
                icon: "tabler:loader-2",
                class: "km-i spin km-accent",
                "aria-hidden": "true"
              }),
              u("span", Nh, c(n(Ke)), 1),
              u("span", Kh, c(n(zt)) + "s", 1)
            ])) : m("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible", "closable", "dismissable-mask", "close-on-escape"])
    ]));
  }
}), Qh = {
  rootComponent: qh,
  plugins: [Ki]
};
export {
  Qh as mountConfig
};
//# sourceMappingURL=lazy-mount-BasEl139.js.map
