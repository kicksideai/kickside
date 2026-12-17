import { B as $t, b as Te, s as Oe, c as Bt, f as _t, R as Be, d as Fe, L as Rn, e as xt, v as Pt, g as Mn, U as jn, I as $e, h as Tn, r as Ne, i as On, j as Bn, k as Fn, C as Nn, m as Un, S as Hn, _ as Vn, x as ne, n as Kn, u as qn, a as Wn, o as Yn, P as Zn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as l, createElementBlock as u, mergeProps as M, renderSlot as nt, createTextVNode as U, toDisplayString as C, resolveComponent as Ht, resolveDirective as Ue, withDirectives as q, createBlock as B, resolveDynamicComponent as Vt, withCtx as T, createCommentVNode as $, normalizeClass as K, createElementVNode as c, defineComponent as vt, computed as E, withModifiers as oe, Fragment as W, createVNode as z, unref as r, watch as It, onBeforeUnmount as pe, Transition as Gn, isRef as Xn, vModelText as se, renderList as st, vModelCheckbox as He, vModelDynamic as Jn, ref as L, nextTick as re } from "vue";
import { s as Qn, a as to, b as eo } from "./index-BSqkwqpC.js";
import { on as Ve, api as ft, host as le, loadByTagName as no } from "@wippy-fe/proxy";
import { Icon as R } from "@iconify/vue";
import { e as it, _ as Kt } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { i as Ke, a as oo, e as ro, b as ao, f as io, d as Ce, v as so, c as lo, u as uo } from "./install-form-6s2z0ljk.js";
import { _ as co } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { r as bo } from "./principals-Bury5BH3.js";
const zt = "data-kx-cut-title";
function po(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function ae(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && po(t))
    t.hasAttribute(zt) || t.setAttribute(zt, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(zt)) {
    const o = t.getAttribute(zt) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(zt);
  }
}
const Q = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => ae(t, n.text)), n.observer.observe(t)), ae(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), ae(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
var fo = `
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
`, mo = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Oe(n.value) && String(n.value).length === 1,
      "p-badge-dot": Te(n.value) && !o.$slots.default,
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
}, go = $t.extend({
  name: "badge",
  style: fo,
  classes: mo
}), vo = {
  name: "BaseBadge",
  extends: Bt,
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
  style: go,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Lt(t) {
  "@babel/helpers - typeof";
  return Lt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Lt(t);
}
function Se(t, e, n) {
  return (e = ho(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ho(t) {
  var e = yo(t, "string");
  return Lt(e) == "symbol" ? e : e + "";
}
function yo(t, e) {
  if (Lt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Lt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var qe = {
  name: "Badge",
  extends: vo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return _t(Se(Se({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ko = ["data-p"];
function xo(t, e, n, o, s, a) {
  return l(), u("span", M({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [nt(t.$slots, "default", {}, function() {
    return [U(C(t.value), 1)];
  })], 16, ko);
}
qe.render = xo;
var _o = `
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
function Rt(t) {
  "@babel/helpers - typeof";
  return Rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Rt(t);
}
function ct(t, e, n) {
  return (e = wo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function wo(t) {
  var e = $o(t, "string");
  return Rt(e) == "symbol" ? e : e + "";
}
function $o(t, e) {
  if (Rt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Rt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Co = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", ct(ct(ct(ct(ct(ct(ct(ct(ct({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", ct({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, So = $t.extend({
  name: "button",
  style: _o,
  classes: Co
}), Po = {
  name: "BaseButton",
  extends: Bt,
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
  style: So,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function Mt(t) {
  "@babel/helpers - typeof";
  return Mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Mt(t);
}
function et(t, e, n) {
  return (e = zo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function zo(t) {
  var e = Do(t, "string");
  return Mt(e) == "symbol" ? e : e + "";
}
function Do(t, e) {
  if (Mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Mt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var J = {
  name: "Button",
  extends: Po,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(e) {
      var n = e === "root" ? this.ptmi : this.ptm;
      return n(e, {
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
      return M(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Te(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return _t(et(et(et(et(et(et(et(et(et(et({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return _t(et(et({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return _t(et(et({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Qn,
    Badge: qe
  },
  directives: {
    ripple: Be
  }
}, Ao = ["data-p"], Eo = ["data-p"];
function Io(t, e, n, o, s, a) {
  var g = Ht("SpinnerIcon"), f = Ht("Badge"), _ = Ue("ripple");
  return t.asChild ? nt(t.$slots, "default", {
    key: 1,
    class: K(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : q((l(), B(Vt(t.as), M({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: T(function() {
      return [nt(t.$slots, "default", {}, function() {
        return [t.loading ? nt(t.$slots, "loadingicon", M({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (l(), u("span", M({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (l(), B(g, M({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : nt(t.$slots, "icon", M({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (l(), u("span", M({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, Ao)) : $("", !0)];
        }), t.label ? (l(), u("span", M({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), C(t.label), 17, Eo)) : $("", !0), t.badge ? (l(), B(f, {
          key: 3,
          value: t.badge,
          class: K(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : $("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[_]]);
}
J.render = Io;
var Lo = `
    .p-progressspinner {
        position: relative;
        margin: 0 auto;
        width: 100px;
        height: 100px;
        display: inline-block;
    }

    .p-progressspinner::before {
        content: '';
        display: block;
        padding-top: 100%;
    }

    .p-progressspinner-spin {
        height: 100%;
        transform-origin: center center;
        width: 100%;
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        right: 0;
        margin: auto;
        animation: p-progressspinner-rotate 2s linear infinite;
    }

    .p-progressspinner-circle {
        stroke-dasharray: 89, 200;
        stroke-dashoffset: 0;
        stroke: dt('progressspinner.colorOne');
        animation:
            p-progressspinner-dash 1.5s ease-in-out infinite,
            p-progressspinner-color 6s ease-in-out infinite;
        stroke-linecap: round;
    }

    @keyframes p-progressspinner-rotate {
        100% {
            transform: rotate(360deg);
        }
    }
    @keyframes p-progressspinner-dash {
        0% {
            stroke-dasharray: 1, 200;
            stroke-dashoffset: 0;
        }
        50% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -35px;
        }
        100% {
            stroke-dasharray: 89, 200;
            stroke-dashoffset: -124px;
        }
    }
    @keyframes p-progressspinner-color {
        100%,
        0% {
            stroke: dt('progressspinner.color.one');
        }
        40% {
            stroke: dt('progressspinner.color.two');
        }
        66% {
            stroke: dt('progressspinner.color.three');
        }
        80%,
        90% {
            stroke: dt('progressspinner.color.four');
        }
    }
`, Ro = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Mo = $t.extend({
  name: "progressspinner",
  style: Lo,
  classes: Ro
}), jo = {
  name: "BaseProgressSpinner",
  extends: Bt,
  props: {
    strokeWidth: {
      type: String,
      default: "2"
    },
    fill: {
      type: String,
      default: "none"
    },
    animationDuration: {
      type: String,
      default: "2s"
    }
  },
  style: Mo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, We = {
  name: "ProgressSpinner",
  extends: jo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, To = ["fill", "stroke-width"];
function Oo(t, e, n, o, s, a) {
  return l(), u("div", M({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(l(), u("svg", M({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [c("circle", M({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, To)], 16))], 16);
}
We.render = Oo;
const Bo = { key: 0 }, Fo = /* @__PURE__ */ vt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = E(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, s) => t.state.deleting_at ? (l(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: s[1] || (s[1] = oe(() => {
      }, ["stop"])),
      onKeydown: s[2] || (s[2] = oe(() => {
      }, ["stop"]))
    }, [
      n.value ? (l(), u(W, { key: 0 }, [
        c("span", null, [
          s[3] || (s[3] = U("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (l(), u("span", Bo, ": " + C(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        z(r(J), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: s[0] || (s[0] = oe((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (l(), u(W, { key: 1 }, [
        z(r(We), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        s[4] || (s[4] = c("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
});
function Dt(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function No(t, e) {
  if (e == null) return e;
  switch (t) {
    case "boolean":
    case "checkbox":
      return typeof e == "boolean" ? e : e === "true" ? !0 : e === "false" ? !1 : e;
    case "number":
    case "integer": {
      if (typeof e == "number") return e;
      if (typeof e == "string" && e.trim() !== "") {
        const n = Number(e);
        if (!Number.isNaN(n)) return n;
      }
      return e;
    }
    case "object":
    case "array":
      if (typeof e == "string")
        try {
          const n = JSON.parse(e);
          if (n && typeof n == "object") return n;
        } catch {
        }
      return e;
    default:
      return e;
  }
}
function Uo(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, s] of Object.entries(t))
    n[o] = No(e[o], s);
  return n;
}
function Ye(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Dt(t) ? t : {}, s = [
    o,
    Dt(o.data) ? o.data : null,
    Dt(o.payload) ? o.payload : null,
    Dt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of s) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), f = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (g && g !== e || !g && f !== `component.${e}`) continue;
    const _ = g || e || f.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: _, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: _ } : {
      event: "component.meta.changed",
      component_id: _,
      meta: Uo(Dt(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function Ho(t, e, n) {
  const o = Ye(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Vo(t, e) {
  const n = Ye(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Ko(t, e, n) {
  if (!t) return null;
  const o = Ve(`component.${t}`, (s) => {
    const a = Ho(s, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function qo(t, e, n, o) {
  const s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function g(p, h) {
    const v = t.value.find((O) => e(O) === p), m = a.get(p), d = h?.job_id || m?.state.deletion_job_id || v?.deletion_job_id, S = m ? m.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((m || v?.deleting_at) && d === S || d && m?.superseded.has(d)) return;
    const P = {
      deleting_at: m?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, H = new Set(m?.superseded);
    for (const O of [m?.state.deletion_job_id, v?.deletion_job_id])
      O && O !== d && H.add(O);
    a.set(p, { state: P, superseded: H }), v && (Object.assign(v, P), v.deletion_job = void 0);
  }
  const f = It(() => t.value, (p, h = []) => {
    const v = p.filter((m) => !s.has(e(m)));
    for (const m of h)
      s.has(e(m)) || v.some((d) => e(d) === e(m)) || m.deleting_at && o?.(e(m));
    if (v.length !== p.length) {
      t.value = v;
      return;
    }
    for (const m of p) {
      m.deleting_at && m.deletion_job === void 0 && !h.includes(m) && (m.deletion_job = null);
      const d = a.get(e(m));
      if (d) {
        const P = m.deletion_job_id;
        m.deleting_at && P && P !== d.state.deletion_job_id && !d.superseded.has(P) && (d.state.deletion_job_id && d.superseded.add(d.state.deletion_job_id), d.state.deletion_job_id = P), P !== d.state.deletion_job_id && (m.deletion_job = void 0), Object.assign(m, d.state);
      }
      const S = h.find((P) => e(P) === e(m));
      m.deletion_job === void 0 && S?.deletion_job_id === m.deletion_job_id && (m.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), _ = Ve("@message", (p) => {
    const h = Vo(p);
    if (!h) return;
    const v = t.value.find((m) => e(m) === h.component_id);
    h.event === "component.deleted" ? (v && !s.has(h.component_id) && o?.(h.component_id), s.add(h.component_id), a.delete(h.component_id), t.value = t.value.filter((m) => e(m) !== h.component_id)) : v && g(h.component_id, { job_id: h.deletion_job_id });
  });
  return pe(() => {
    f(), typeof _ == "function" && _();
  }), { acceptDeletion: g };
}
var Ze = {
  name: "WindowMaximizeIcon",
  extends: Fe
};
function Wo(t) {
  return Xo(t) || Go(t) || Zo(t) || Yo();
}
function Yo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zo(t, e) {
  if (t) {
    if (typeof t == "string") return ue(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ue(t, e) : void 0;
  }
}
function Go(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Xo(t) {
  if (Array.isArray(t)) return ue(t);
}
function ue(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Jo(t, e, n, o, s, a) {
  return l(), u("svg", M({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Wo(e[0] || (e[0] = [c("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ze.render = Jo;
var Ge = {
  name: "WindowMinimizeIcon",
  extends: Fe
};
function Qo(t) {
  return or(t) || nr(t) || er(t) || tr();
}
function tr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function er(t, e) {
  if (t) {
    if (typeof t == "string") return de(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? de(t, e) : void 0;
  }
}
function nr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function or(t) {
  if (Array.isArray(t)) return de(t);
}
function de(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function rr(t, e, n, o, s, a) {
  return l(), u("svg", M({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Qo(e[0] || (e[0] = [c("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ge.render = rr;
var ar = $t.extend({
  name: "focustrap-directive"
}), ir = Mn.extend({
  style: ar
});
function jt(t) {
  "@babel/helpers - typeof";
  return jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jt(t);
}
function Pe(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function ze(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Pe(Object(n), !0).forEach(function(o) {
      sr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Pe(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function sr(t, e, n) {
  return (e = lr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function lr(t) {
  var e = ur(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function ur(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var dr = ir.extend("focustrap", {
  mounted: function(e, n) {
    var o = n.value || {}, s = o.disabled;
    s || (this.createHiddenFocusableElements(e, n), this.bind(e, n), this.autoElementFocus(e, n)), e.setAttribute("data-pd-focustrap", !0), this.$el = e;
  },
  updated: function(e, n) {
    var o = n.value || {}, s = o.disabled;
    s && this.unbind(e);
  },
  unmounted: function(e) {
    this.unbind(e);
  },
  methods: {
    getComputedSelector: function(e) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(e ?? "");
    },
    bind: function(e, n) {
      var o = this, s = n.value || {}, a = s.onFocusIn, g = s.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(_) {
          if (_.type === "childList" && !e.contains(document.activeElement)) {
            var p = function(v) {
              var m = $e(v) ? $e(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : Pt(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Pt(v);
              return Oe(m) ? m : v.nextSibling && p(v.nextSibling);
            };
            xt(p(_.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(f) {
        return a && a(f);
      }, e.$_pfocustrap_focusoutlistener = function(f) {
        return g && g(f);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: ze(ze({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, s = o.autoFocusSelector, a = s === void 0 ? "" : s, g = o.firstFocusableSelector, f = g === void 0 ? "" : g, _ = o.autoFocus, p = _ === void 0 ? !1 : _, h = Pt(e, "[autofocus]".concat(this.getComputedSelector(a)));
      p && !h && (h = Pt(e, this.getComputedSelector(f))), xt(h);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, a = s === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Pt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      xt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, a = s === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Rn(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      xt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, s = n.value || {}, a = s.tabIndex, g = a === void 0 ? 0 : a, f = s.firstFocusableSelector, _ = f === void 0 ? "" : f, p = s.lastFocusableSelector, h = p === void 0 ? "" : p, v = function(P) {
        return jn("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(o)
        });
      }, m = v(this.onFirstHiddenElementFocus), d = v(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = _, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = h, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
    }
  }
});
function De() {
  On({
    variableName: Ne("scrollbar.width").name
  });
}
function Ae() {
  Tn({
    variableName: Ne("scrollbar.width").name
  });
}
var cr = `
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
`, br = {
  mask: function(e) {
    var n = e.position, o = e.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" || n === "topleft" || n === "bottomleft" ? "flex-start" : n === "right" || n === "topright" || n === "bottomright" ? "flex-end" : "center",
      alignItems: n === "top" || n === "topleft" || n === "topright" ? "flex-start" : n === "bottom" || n === "bottomleft" || n === "bottomright" ? "flex-end" : "center",
      pointerEvents: o ? "auto" : "none"
    };
  },
  root: {
    display: "flex",
    flexDirection: "column",
    pointerEvents: "auto"
  }
}, pr = {
  mask: function(e) {
    var n = e.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], s = o.find(function(a) {
      return a === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, s ? "p-dialog-".concat(s) : ""];
  },
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-dialog p-component", {
      "p-dialog-maximized": n.maximizable && o.maximized
    }];
  },
  header: "p-dialog-header",
  title: "p-dialog-title",
  headerActions: "p-dialog-header-actions",
  pcMaximizeButton: "p-dialog-maximize-button",
  pcCloseButton: "p-dialog-close-button",
  content: "p-dialog-content",
  footer: "p-dialog-footer"
}, fr = $t.extend({
  name: "dialog",
  style: cr,
  classes: pr,
  inlineStyles: br
}), mr = {
  name: "BaseDialog",
  extends: Bt,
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
  style: fr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, Et = {
  name: "Dialog",
  extends: mr,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: E(function() {
        return e._instance;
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && ne.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && ne.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Kn(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), xt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && ne.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(e) {
      this.maskMouseDownTarget = e.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var e = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && xt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? De() : Ae());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && De();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ae();
    },
    onKeyDown: function(e) {
      e.code === "Escape" && this.closeOnEscape && !e.isComposing && this.close();
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeyDown.bind(this), window.document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (window.document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    containerRef: function(e) {
      this.container = e;
    },
    maskRef: function(e) {
      this.mask = e;
    },
    contentRef: function(e) {
      this.content = e;
    },
    headerContainerRef: function(e) {
      this.headerContainer = e;
    },
    footerContainerRef: function(e) {
      this.footerContainer = e;
    },
    maximizableRef: function(e) {
      this.maximizableButton = e ? e.$el : void 0;
    },
    closeButtonRef: function(e) {
      this.closeButton = e ? e.$el : void 0;
    },
    createStyle: function() {
      if (!this.styleElement && !this.isUnstyled) {
        var e;
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Vn(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
        var n = "";
        for (var o in this.breakpoints)
          n += `
                        @media screen and (max-width: `.concat(o, `) {
                            .p-dialog[`).concat(this.$attrSelector, `] {
                                width: `).concat(this.breakpoints[o], ` !important;
                            }
                        }
                    `);
        this.styleElement.innerHTML = n;
      }
    },
    destroyStyle: function() {
      this.styleElement && (document.head.removeChild(this.styleElement), this.styleElement = null);
    },
    initDrag: function(e) {
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Hn(document.body, {
        "user-select": "none"
      }), this.$emit("dragstart", e));
    },
    bindGlobalListeners: function() {
      this.draggable && (this.bindDocumentDragListener(), this.bindDocumentDragEndListener()), this.closeOnEscape && this.bindDocumentKeyDownListener();
    },
    unbindGlobalListeners: function() {
      this.unbindDocumentDragListener(), this.unbindDocumentDragEndListener(), this.unbindDocumentKeyDownListener();
    },
    bindDocumentDragListener: function() {
      var e = this;
      this.documentDragListener = function(n) {
        if (e.dragging) {
          var o = Fn(e.container), s = Nn(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), _ = f.left + a, p = f.top + g, h = Un(), v = getComputedStyle(e.container), m = parseFloat(v.marginLeft), d = parseFloat(v.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (_ >= e.minX && _ + o < h.width && (e.lastPageX = n.pageX, e.container.style.left = _ - m + "px"), p >= e.minY && p + s < h.height && (e.lastPageY = n.pageY, e.container.style.top = p - d + "px")) : (e.lastPageX = n.pageX, e.container.style.left = _ - m + "px", e.lastPageY = n.pageY, e.container.style.top = p - d + "px");
        }
      }, window.document.addEventListener("mousemove", this.documentDragListener);
    },
    unbindDocumentDragListener: function() {
      this.documentDragListener && (window.document.removeEventListener("mousemove", this.documentDragListener), this.documentDragListener = null);
    },
    bindDocumentDragEndListener: function() {
      var e = this;
      this.documentDragEndListener = function(n) {
        e.dragging && (e.dragging = !1, document.body.removeAttribute("data-p-unselectable-text"), !e.isUnstyled && (document.body.style["user-select"] = ""), e.$emit("dragend", n));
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
      return _t({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Be,
    focustrap: dr
  },
  components: {
    Button: J,
    Portal: Bn,
    WindowMinimizeIcon: Ge,
    WindowMaximizeIcon: Ze,
    TimesIcon: to
  }
};
function Tt(t) {
  "@babel/helpers - typeof";
  return Tt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Tt(t);
}
function Ee(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ie(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ee(Object(n), !0).forEach(function(o) {
      gr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ee(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function gr(t, e, n) {
  return (e = vr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vr(t) {
  var e = hr(t, "string");
  return Tt(e) == "symbol" ? e : e + "";
}
function hr(t, e) {
  if (Tt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Tt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var yr = ["data-p"], kr = ["aria-labelledby", "aria-modal", "data-p"], xr = ["id"], _r = ["data-p"];
function wr(t, e, n, o, s, a) {
  var g = Ht("Button"), f = Ht("Portal"), _ = Ue("focustrap");
  return l(), B(f, {
    appendTo: t.appendTo
  }, {
    default: T(function() {
      return [s.containerVisible ? (l(), u("div", M({
        key: 0,
        ref: a.maskRef,
        class: t.cx("mask"),
        style: t.sx("mask", !0, {
          position: t.position,
          modal: t.modal
        }),
        onMousedown: e[1] || (e[1] = function() {
          return a.onMaskMouseDown && a.onMaskMouseDown.apply(a, arguments);
        }),
        onMouseup: e[2] || (e[2] = function() {
          return a.onMaskMouseUp && a.onMaskMouseUp.apply(a, arguments);
        }),
        "data-p": a.dataP
      }, t.ptm("mask")), [z(Gn, M({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: T(function() {
          return [t.visible ? q((l(), u("div", M({
            key: 0,
            ref: a.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": a.dataP
          }, t.ptmi("root")), [t.$slots.container ? nt(t.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(h) {
              return a.maximize(h);
            },
            initDragCallback: a.initDrag
          }) : (l(), u(W, {
            key: 1
          }, [t.showHeader ? (l(), u("div", M({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [nt(t.$slots, "header", {
            class: K(t.cx("title"))
          }, function() {
            return [t.header ? (l(), u("span", M({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), C(t.header), 17, xr)) : $("", !0)];
          }), c("div", M({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? nt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: s.maximized,
            maximizeCallback: function(h) {
              return a.maximize(h);
            }
          }, function() {
            return [z(g, M({
              ref: a.maximizableRef,
              autofocus: s.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: a.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: T(function(p) {
                return [nt(t.$slots, "maximizeicon", {
                  maximized: s.maximized
                }, function() {
                  return [(l(), B(Vt(a.maximizeIconComponent), M({
                    class: [p.class, s.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? nt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [z(g, M({
              ref: a.closeButtonRef,
              autofocus: s.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: a.close,
              "aria-label": a.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: T(function(p) {
                return [nt(t.$slots, "closeicon", {}, function() {
                  return [(l(), B(Vt(t.closeIcon ? "span" : "TimesIcon"), M({
                    class: [t.closeIcon, p.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), c("div", M({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, Ie(Ie({}, t.contentProps), t.ptm("content"))), [nt(t.$slots, "default")], 16, _r), t.footer || t.$slots.footer ? (l(), u("div", M({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [nt(t.$slots, "footer", {}, function() {
            return [U(C(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, kr)), [[_, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, yr)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Et.render = wr;
var $r = `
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
`, Cr = {
  root: function(e) {
    var n = e.props;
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
}, Sr = $t.extend({
  name: "tag",
  style: $r,
  classes: Cr
}), Pr = {
  name: "BaseTag",
  extends: Bt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Sr,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Ot(t) {
  "@babel/helpers - typeof";
  return Ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ot(t);
}
function zr(t, e, n) {
  return (e = Dr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Dr(t) {
  var e = Ar(t, "string");
  return Ot(e) == "symbol" ? e : e + "";
}
function Ar(t, e) {
  if (Ot(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ot(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var fe = {
  name: "Tag",
  extends: Pr,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return _t(zr({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Er = ["data-p"];
function Ir(t, e, n, o, s, a) {
  return l(), u("span", M({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (l(), B(Vt(t.$slots.icon), M({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (l(), u("span", M({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : $("", !0), t.value != null || t.$slots.default ? nt(t.$slots, "default", {
    key: 2
  }, function() {
    return [c("span", M({
      class: t.cx("label")
    }, t.ptm("label")), C(t.value), 17)];
  }) : $("", !0)], 16, Er);
}
fe.render = Ir;
function Lr(t) {
  if (!t) return null;
  let e;
  if (typeof t == "number")
    e = t;
  else {
    const n = t.trim();
    if (/^\d+$/.test(n))
      e = Number(n);
    else {
      const o = Date.parse(n);
      return Number.isNaN(o) ? null : o;
    }
  }
  return Number.isFinite(e) ? e < 1e12 ? e * 1e3 : e : null;
}
function gt(t, e) {
  const n = Lr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), s = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, f = 6e4, _ = 60 * f, p = 24 * _, h = 30 * p, v = 365 * p, m = o - n;
  if (g && m < 0) {
    const P = -m;
    return P < f ? "in <1m" : P < _ ? `in ${Math.floor(P / f)}m` : P < p ? `in ${Math.floor(P / _)}h` : `in ${Math.floor(P / p)}d`;
  }
  const d = Math.max(0, m);
  if (d < f) return "just now";
  const S = s ? " ago" : "";
  return d < _ ? `${Math.floor(d / f)}m${S}` : d < p ? `${Math.floor(d / _)}h${S}` : a === "year" ? d < h ? `${Math.floor(d / p)}d${S}` : d < v ? `${Math.floor(d / h)}mo${S}` : `${Math.floor(d / v)}y${S}` : `${Math.floor(d / p)}d${S}`;
}
const Rr = "create";
function Mr(t) {
  const [e, n, o, ...s] = (t ?? "").split("/");
  if (e !== Rr || !n || o === "" || s.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: Ke(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function ce(t) {
  return String(t.description || "").trim();
}
function Xe(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function Je(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function be(t) {
  return Xe(t?.component?.create_ui);
}
function jr(t) {
  return Je(t?.component?.create_ui);
}
function me(t) {
  return Xe(t?.component?.manage_ui);
}
function Qe(t) {
  return Je(t?.component?.manage_ui);
}
function tn(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let Le = 0;
function Tr(t) {
  t && (Le += 1, t.setAttribute("submit-nonce", String(Le)));
}
const Or = { class: "kx-modal-head-icon" }, Br = { class: "kx-modal-head-text" }, Fr = { class: "kx-modal-head-title" }, Nr = { class: "kx-modal-head-sub" }, Ur = {
  key: 0,
  class: "kx-2p-l"
}, Hr = { class: "kx-search kx-cat-search" }, Vr = {
  key: 0,
  class: "kx-cat-empty"
}, Kr = {
  key: 1,
  class: "kx-cat"
}, qr = ["onClick"], Wr = { class: "kx-cat-ico" }, Yr = { class: "kx-cat-text" }, Zr = { class: "kx-cat-name" }, Gr = {
  key: 0,
  class: "kx-cat-desc"
}, Xr = { class: "kx-2p-r" }, Jr = {
  key: 0,
  class: "kx-2p-r-head"
}, Qr = { class: "kx-2p-r-body" }, ta = {
  key: 0,
  class: "kx-2p-r-note"
}, ea = {
  key: 1,
  class: "kx-2p-r-note"
}, na = {
  key: 2,
  class: "kx-form"
}, oa = { class: "kx-field-lbl" }, ra = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, aa = ["onUpdate:modelValue"], ia = ["onUpdate:modelValue"], sa = ["onUpdate:modelValue", "type", "placeholder"], la = {
  key: 4,
  class: "kx-field-hint"
}, ua = {
  key: 5,
  class: "kx-field-hint"
}, da = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, ca = /* @__PURE__ */ vt({
  __name: "InstallDialog",
  props: {
    flow: {},
    componentMode: { type: Boolean },
    dialogPt: {}
  },
  setup(t) {
    const e = t, {
      showTypeCatalog: n,
      installFields: o,
      showInstall: s,
      installType: a,
      installForm: g,
      installing: f,
      customSaving: _,
      installError: p,
      customInstallHost: h,
      installSearchInput: v,
      typeSearch: m,
      filteredTypes: d,
      chooseType: S,
      closeInstall: P,
      focusInstallDialog: H,
      onCreate: O
    } = e.flow;
    return (lt, G) => (l(), B(r(Et), {
      visible: r(s),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: K(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": G[1] || (G[1] = (I) => {
        I || r(P)();
      }),
      onShow: r(H)
    }, {
      header: T(() => [
        c("span", Or, [
          z(r(R), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Br, [
          c("span", Fr, C(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          q((l(), u("span", Nr, [...G[2] || (G[2] = [
            U("Configure an automation.", -1)
          ])])), [
            [r(Q)]
          ])
        ])
      ]),
      footer: T(() => [
        r(p) ? (l(), u("div", da, C(r(p)), 1)) : $("", !0),
        z(r(J), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(_),
          onClick: r(P)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (l(), B(r(J), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(_) ? "Creating…" : "Create",
          loading: r(f) || r(_),
          disabled: r(f) || r(_),
          onClick: r(O)
        }, {
          icon: T(({ class: I }) => [
            z(r(R), {
              icon: "tabler:plus",
              class: K(I),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: T(() => [
        c("div", {
          class: K(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (l(), u("div", Ur, [
            c("div", Hr, [
              z(r(R), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              q(c("input", {
                class: "kx-search-input",
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": G[0] || (G[0] = (I) => Xn(m) ? m.value = I : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [se, r(m)]
              ])
            ]),
            r(d).length ? (l(), u("div", Kr, [
              (l(!0), u(W, null, st(r(d), (I) => (l(), u("button", {
                key: I.id,
                class: K(["kx-cat-card", r(a)?.id === I.id && "sel"]),
                onClick: (F) => r(S)(I)
              }, [
                c("span", Wr, [
                  z(r(R), {
                    icon: I.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                c("span", Yr, [
                  c("span", Zr, C(I.title || I.name), 1),
                  r(ce)(I) ? q((l(), u("span", Gr, [
                    U(C(r(ce)(I)), 1)
                  ])), [
                    [r(Q)]
                  ]) : $("", !0)
                ]),
                z(r(R), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, qr))), 128))
            ])) : (l(), u("div", Vr, "No setups match “" + C(r(m)) + "”.", 1))
          ])) : $("", !0),
          c("div", Xr, [
            r(n) ? (l(), u("div", Jr, "Setup")) : $("", !0),
            c("div", Qr, [
              r(a) ? (l(), u(W, { key: 1 }, [
                r(be)(r(a)) ? (l(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: h,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (l(), u("div", na, [
                  (l(!0), u(W, null, st(r(o), ([I, F]) => (l(), u("label", {
                    key: I,
                    class: "kx-field"
                  }, [
                    c("span", oa, [
                      U(C(F.title || I) + " ", 1),
                      r(oo)(r(a), I) ? (l(), u("span", ra, "*")) : $("", !0)
                    ]),
                    F.enum ? (l(), B(r(eo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(g)[I],
                      options: r(ro)(r(a), I, F),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": F.title || I,
                      "onUpdate:modelValue": (V) => r(g)[I] = V
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : F.type === "boolean" ? q((l(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (V) => r(g)[I] = V,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, aa)), [
                      [He, r(g)[I]]
                    ]) : F.type === "number" || F.type === "integer" ? q((l(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (V) => r(g)[I] = V,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ia)), [
                      [
                        se,
                        r(g)[I],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : q((l(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (V) => r(g)[I] = V,
                      class: "kx-input",
                      type: r(ao)(F),
                      placeholder: F.description || ""
                    }, null, 8, sa)), [
                      [Jn, r(g)[I]]
                    ]),
                    F.description && !(F.type !== "boolean" && !F.enum) ? (l(), u("span", la, C(F.description), 1)) : F.description && F.enum ? (l(), u("span", ua, C(F.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (l(), u("div", ea, "This automation needs no configuration."))
              ], 64)) : (l(), u("p", ta, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), ba = {
  key: 0,
  class: "kx-metrics"
}, pa = { class: "kx-metric-k" }, fa = ["title"], ma = {
  key: 1,
  class: "kx-metric-details"
}, ga = { class: "kx-metrics kx-metrics-detail" }, va = { class: "kx-metric-k" }, ha = ["title"], ya = /* @__PURE__ */ vt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (l(), u(W, null, [
      t.face.length ? (l(), u("div", ba, [
        (l(!0), u(W, null, st(t.face, (o) => (l(), u("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (l(), B(r(R), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          c("span", pa, C(o.label), 1),
          q((l(), u("span", {
            class: "kx-metric-v kx-cut",
            title: o.title
          }, [
            U(C(o.value), 1)
          ], 8, fa)), [
            [r(Q)]
          ])
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (l(), u("details", ma, [
        n[0] || (n[0] = c("summary", { class: "kx-metric-more" }, "Details", -1)),
        c("div", ga, [
          (l(!0), u(W, null, st(t.detail, (o) => (l(), u("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (l(), B(r(R), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            c("span", va, C(o.label), 1),
            q((l(), u("span", {
              class: "kx-metric-v kx-cut",
              title: o.title
            }, [
              U(C(o.value), 1)
            ], 8, ha)), [
              [r(Q)]
            ])
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), ka = /* @__PURE__ */ new Set(["pause", "resume"]), xa = /* @__PURE__ */ new Set(["reconfigure"]), Re = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), ie = {
  run_now: { label: "Run now", description: "Wake the drive to process available work. Paused drives stay paused.", group: "run", icon: "tabler:player-play" },
  discard: { label: "Discard", description: "Select uncertain item keys to discard them.", group: "recovery", icon: "tabler:trash" },
  trigger: { label: "Run now", description: "Run this automation immediately.", group: "run", icon: "tabler:player-play" },
  execute: { label: "Run now", description: "Run this automation immediately.", group: "run", icon: "tabler:player-play" },
  run: { label: "Run now", description: "Run this automation immediately.", group: "run", icon: "tabler:player-play" },
  rewind: { label: "Rewind & reprocess", description: "Reset progress to the start and re-drain every item.", group: "recovery", icon: "tabler:rotate-clockwise-2", warn: !0 },
  resync: { label: "Resync", description: "Reset source progress and reconcile from scratch.", group: "recovery", icon: "tabler:refresh", warn: !0 },
  replay: { label: "Replay", description: "Retry failed, uncertain, or waiting items.", group: "recovery", icon: "tabler:player-track-next", warn: !0 },
  reconcile: { label: "Reconcile", description: "Recompute state against the source of truth.", group: "recovery", icon: "tabler:adjustments-check" },
  status: { label: "Refresh status", description: "Fetch the latest run status now.", group: "recovery", icon: "tabler:activity-heartbeat" }
};
function en(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function _a(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Me(t) {
  return { label: _a(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function nn(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function on(t) {
  const e = [...nn(t)], n = !!me(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: en(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function rn(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function an(t) {
  const e = [];
  if (t.runNow) {
    const o = ie[t.runNow] || ie.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (ka.has(o) || o === t.runNow || t.runNow !== "run_now" && Re.has(o) || xa.has(o) || n.has(o)) continue;
    n.add(o);
    const s = t.runNow === "run_now" && Re.has(o) ? { ...Me(o), group: "run" } : ie[o] || Me(o);
    e.push({ method: o, ...s, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const wa = ["run", "recovery", "edit", "delete"], $a = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function Ca(t) {
  return wa.map((e) => ({ group: e, label: $a[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function Sa(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const Pa = ["aria-label"], za = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, Da = ["data-testid", "aria-label", "disabled", "onClick"], Aa = { class: "kx-menu-item-body" }, Ea = { class: "kx-menu-item-label" }, Ia = { class: "kx-menu-item-desc" }, sn = /* @__PURE__ */ vt({
  __name: "ActionMenu",
  props: {
    items: {},
    name: {},
    busy: { type: Boolean },
    disabled: { type: Boolean },
    size: {},
    triggerLabel: {}
  },
  emits: ["select"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = L(!1), a = L(null), g = E(() => Ca(n.items));
    function f() {
      s.value = !s.value;
    }
    function _() {
      s.value = !1;
    }
    function p(h) {
      n.disabled || h.disabled || (_(), o("select", h.method));
    }
    return (h, v) => (l(), u("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      z(r(J), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: K(["kx-menu-trigger", s.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": s.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: T(({ class: m }) => [
          z(r(R), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: K(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      z(co, {
        open: s.value,
        "onUpdate:open": v[0] || (v[0] = (m) => s.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: T(() => [
          c("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (l(!0), u(W, null, st(g.value, (m, d) => (l(), u(W, {
              key: m.group
            }, [
              m.label ? (l(), u("div", {
                key: 0,
                class: K(["kx-menu-group", d === 0 && "is-first"])
              }, C(m.label), 3)) : d > 0 ? (l(), u("div", za)) : $("", !0),
              (l(!0), u(W, null, st(m.items, (S) => (l(), u("button", {
                key: S.method,
                type: "button",
                role: "menuitem",
                class: K(["kx-menu-item", [S.danger && "is-danger", S.warn && "is-warn"]]),
                "data-testid": `action-${S.method}`,
                "aria-label": r(Sa)(S, t.name),
                disabled: t.disabled || S.disabled || t.busy && S.kind === "call",
                onClick: (P) => p(S)
              }, [
                z(r(R), {
                  icon: S.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                c("span", Aa, [
                  c("span", Ea, [
                    U(C(S.label) + " ", 1),
                    S.warn ? (l(), B(r(R), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  c("span", Ia, C(S.description), 1)
                ])
              ], 10, Da))), 128))
            ], 64))), 128))
          ], 8, Pa)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), La = {
  "aria-label": "History",
  class: "kx-history"
}, Ra = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, Ma = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, ja = {
  key: 0,
  class: "kx-dnote"
}, Ta = { class: "kx-history-head" }, Oa = ["datetime"], Ba = { class: "kx-history-state" }, Fa = { class: "kx-history-kv" }, Na = { class: "kx-dfact-k" }, Ua = ["aria-label"], Ha = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Va = { class: "kx-history-v" }, Ka = { class: "kx-history-v" }, qa = ["href"], Wa = {
  key: 0,
  class: "kx-dmsg is-err"
}, Ya = {
  key: 1,
  class: "kx-dmsg is-err"
}, Za = /* @__PURE__ */ vt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = L([]), a = L([]), g = L([]), f = L(""), _ = L(""), p = L(!1), h = L("");
    let v = 0;
    function m() {
      s.value = [], a.value = [], g.value = [], f.value = "", _.value = "";
    }
    function d(i) {
      return g.value.find((y) => y.type === i?.kind && y.id === i?.id)?.label || "Account unavailable";
    }
    function S(i, y) {
      const k = d(y);
      return i.evidence_status === "inferred" ? `${k} (unverified)` : k;
    }
    function P(i) {
      return i.evidence_status === "absent" ? "Account not recorded" : i.evidence_status === "unresolved" ? "Account unavailable" : S(i, i.evidence?.identity?.principal);
    }
    function H(i) {
      return {
        resolved: "Delivered",
        waiting: "Waiting to retry",
        uncertain: "Needs attention",
        failed: "Failed",
        filtered: "Skipped",
        superseded: "Replaced",
        succeeded: "Accepted",
        pending: "Updating…"
      }[i] || "Outcome unavailable";
    }
    const O = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function lt(i) {
      if (typeof i == "string")
        try {
          const y = new URL(i);
          if (y.protocol === "https:" || y.protocol === "http:") return y.href;
        } catch {
          return;
        }
    }
    const G = E(() => [
      ...s.value.map((i) => ({
        key: I(i),
        at: i.round_at,
        state: i.state,
        account: P(i),
        role: "Run by",
        authorizer: i.evidence?.identity?.authorized_by ? S(i, i.evidence.identity.authorized_by) : void 0,
        error: F(i.error),
        workflowRun: i.workflow_run,
        sourceLink: lt(i.source_url)
      })),
      ...a.value.map((i) => ({
        key: `${i.generation}:${i.request_id}`,
        at: i.created_at,
        state: i.state,
        account: i.initiation ? d({ kind: "user", id: i.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((i, y) => y.at.localeCompare(i.at) || i.key.localeCompare(y.key)));
    function I(i) {
      return JSON.stringify([i.drive_key, i.round_token, i.source_port, i.item_key, i.identity_key]);
    }
    function F(i) {
      return it(i, typeof i == "string" ? i : "");
    }
    async function V(i, y, k = "") {
      const { data: j } = await ft.get(
        "/api/v1/automations/" + encodeURIComponent(i) + "/history",
        { params: { kind: y, page_size: 25, ...k ? { page_token: k } : {} } }
      );
      if (!j.success || j.kind !== y || !Array.isArray(j.entries)) throw new Error(j.error?.message || "Could not read execution history");
      if (j.next_page_token && j.next_page_token === k) throw new Error("History page repeats its cursor");
      return j;
    }
    async function tt(i, y) {
      const k = /* @__PURE__ */ new Map();
      function j(Y) {
        Y && (Y.kind === "user" || Y.kind === "group") && k.set(Y.kind + ":" + Y.id, { type: Y.kind, id: Y.id });
      }
      for (const Y of i)
        j(Y.evidence?.identity?.principal), j(Y.evidence?.identity?.authorized_by);
      for (const Y of y)
        Y.initiation && j({ kind: "user", id: Y.initiation.actor_id });
      return bo([...k.values()]);
    }
    function ut(i) {
      m(), h.value = it(i, "Could not read execution history"), o("error", { message: h.value, error: i });
    }
    async function X() {
      const i = ++v, y = n.root;
      if (m(), h.value = "", p.value = !1, !!y) {
        p.value = !0;
        try {
          const [k, j] = await Promise.all([V(y, "deliveries"), V(y, "controls")]), Y = await tt(k.entries, j.entries);
          if (i !== v) return;
          s.value = k.entries, a.value = j.entries, g.value = Y, f.value = k.next_page_token || "", _.value = j.next_page_token || "";
        } catch (k) {
          i === v && ut(k);
        } finally {
          i === v && (p.value = !1);
        }
      }
    }
    async function at() {
      if (p.value || !f.value && !_.value) return;
      const i = v, y = n.root;
      p.value = !0, h.value = "";
      try {
        const [k, j] = await Promise.all([
          f.value ? V(y, "deliveries", f.value) : null,
          _.value ? V(y, "controls", _.value) : null
        ]), Y = [...s.value, ...k?.entries || []], N = [...a.value, ...j?.entries || []], D = await tt(Y, N);
        if (i !== v) return;
        s.value = Y, a.value = N, g.value = D, f.value = k?.next_page_token || "", _.value = j?.next_page_token || "";
      } catch (k) {
        i === v && ut(k);
      } finally {
        i === v && (p.value = !1);
      }
    }
    return It(() => n.root, () => {
      X();
    }, { immediate: !0 }), pe(() => {
      v += 1;
    }), (i, y) => (l(), u("section", La, [
      y[3] || (y[3] = c("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      p.value ? (l(), u("p", Ra, "Loading history…")) : $("", !0),
      h.value ? (l(), u("p", Ma, C(h.value), 1)) : (l(), u(W, { key: 2 }, [
        !p.value && !G.value.length ? (l(), u("p", ja, "No history yet.")) : $("", !0),
        (l(!0), u(W, null, st(G.value, (k) => (l(), u("article", {
          key: k.key,
          class: "kx-history-entry"
        }, [
          c("div", Ta, [
            c("time", {
              class: "kx-history-meta",
              datetime: k.at
            }, C(r(gt)(k.at, { future: !0 })), 9, Oa),
            c("span", Ba, C(H(k.state)), 1)
          ]),
          c("dl", Fa, [
            c("dt", Na, C(k.role), 1),
            c("dd", {
              class: "kx-history-v",
              "aria-label": k.role
            }, C(k.account), 9, Ua),
            k.authorizer ? (l(), u(W, { key: 0 }, [
              y[0] || (y[0] = c("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              c("dd", Ha, C(k.authorizer), 1)
            ], 64)) : $("", !0),
            k.workflowRun ? (l(), u(W, { key: 1 }, [
              y[1] || (y[1] = c("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              c("dd", Va, C(O[k.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            k.sourceLink ? (l(), u(W, { key: 2 }, [
              y[2] || (y[2] = c("dt", { class: "kx-dfact-k" }, "Source", -1)),
              c("dd", Ka, [
                c("a", {
                  href: k.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, qa)
              ])
            ], 64)) : $("", !0)
          ]),
          k.error ? (l(), u("p", Wa, C(k.error), 1)) : $("", !0),
          k.workflowRun?.error ? (l(), u("p", Ya, C(k.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        f.value || _.value ? (l(), B(r(J), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: p.value,
          onClick: at
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function wt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Nt(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ga(t) {
  return wt(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Xa(t) {
  if (!wt(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Nt(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!wt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Ja(t) {
  if (!wt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Xa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!wt(e) || e.state !== "awaiting_adoption" || !Nt(e.unresolved) || !Nt(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || wt(n) && Nt(n.count) && (n.last_error === void 0 || Ga(n.last_error));
}
const ln = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Wt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Ut(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function je(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Qa(t) {
  const e = Wt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((s) => (s.phase || "") in ln)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Ut)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((s) => s.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((s) => s.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((s) => !Ut(s) && s.phase === "pending" && !je(s))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((s) => !Ut(s) && s.source_kind !== "reconcile");
  return o.length && o.every(je) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function ti(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = Wt(t);
  for (const o of n) {
    const s = ln[o.phase || ""];
    if (s) return s;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function ei(t) {
  const e = Wt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const s = At(t).next;
  s && n.push({ label: "Next run", value: s, time: !0 });
  const a = e.reduce((g, f) => g + (f.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function At(t) {
  const e = Wt(t), n = e.map((s) => s.last_run_at).filter((s) => typeof s == "string" && !!s).sort().at(-1), o = e.filter((s) => !Ut(s)).map((s) => s.next_run_at).filter((s) => typeof s == "string" && !!s).sort()[0];
  return { last: n, next: o };
}
const ni = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function oi(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ri(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function ai(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function ii(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? gt(n, { future: !0 }) || n : t.type === "text" ? ai(n) : n;
}
function un(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function si(t) {
  return un(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const li = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function ui(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of li)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function dn(t) {
  return /reason/i.test(t);
}
function di(t, e) {
  return dn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && un(e);
}
function ci(t, e) {
  const n = ri(t.label || oi(t.key));
  if (dn(t.key)) {
    const { text: a, title: g } = ui(String(e));
    return { label: n, value: a, title: g, icon: t.icon };
  }
  const { text: o, title: s } = si(ii(t, e));
  return { label: n, value: o, title: s, icon: t.icon };
}
function qt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const s = [];
  for (const a of t) {
    if (!a?.key || ni.has(a.key) || a.role === "subtitle") continue;
    const g = o[a.key];
    g == null || g === "" || a.hidden || a.hide_zero && g === 0 || di(a, g) === n && s.push(ci(a, g));
  }
  return s;
}
function ge(t) {
  return String(t?.status || "").toLowerCase();
}
function bi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function cn(t) {
  const e = ge(t);
  return e === "completed" || e === "failed";
}
function ve(t) {
  const e = ge(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !bi(t.last_error);
}
function bn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? ve(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function pn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const s = Qa(n);
  if (s) return s;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = ge(t);
  return ve(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function fn(t) {
  switch (t) {
    case "on":
    case "live":
    case "done":
      return "success";
    case "warn":
      return "danger";
    case "off":
      return "warn";
    default:
      return "secondary";
  }
}
function mn(t, e) {
  const n = (t || []).find((s) => s?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function gn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, s, a;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await ft.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Ja(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), s = f.delivery_failures, f.legacy_adoption) {
      const { state: _, unresolved: p, dependency_blocked: h } = f.legacy_adoption;
      a = { state: _, unresolved: p, dependency_blocked: h };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: s, legacy_adoption: a };
}
const pi = ["aria-label"], fi = { class: "kx-drawer-head" }, mi = { class: "kx-ficon" }, gi = { class: "kx-drawer-id" }, vi = ["title"], hi = { class: "kx-drawer-sub kx-cut" }, yi = { class: "kx-drawer-controls" }, ki = {
  class: "kx-tabs",
  role: "tablist"
}, xi = ["aria-selected", "data-testid", "onClick"], _i = { class: "kx-drawer-body" }, wi = {
  key: 0,
  class: "kx-dsec"
}, $i = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, Ci = { class: "kx-errcard-head" }, Si = { class: "kx-errcard-cause" }, Pi = { class: "kx-dgrid" }, zi = { class: "kx-dfact-k" }, Di = { class: "kx-dfact-v kx-cut" }, Ai = {
  key: 1,
  class: "kx-dsub"
}, Ei = { class: "kx-metrics" }, Ii = { class: "kx-metric-k" }, Li = ["title"], Ri = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Mi = {
  key: 2,
  class: "kx-dnote"
}, ji = {
  key: 2,
  class: "kx-dsec"
}, Ti = { class: "kx-dgrid" }, Oi = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v kx-cut" }, Fi = { class: "kx-dfact" }, Ni = { class: "kx-dfact-v kx-cut" }, Ui = { class: "kx-dfact" }, Hi = { class: "kx-dfact-v kx-cut" }, Vi = {
  key: 0,
  class: "kx-dsub"
}, Ki = /* @__PURE__ */ vt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {}
  },
  emits: ["close", "action", "recover", "changed"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = L("overview"), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], g = E(() => n.automation.title || n.automation.id), f = E(() => n.automation.icon || n.type?.icon || "tabler:bolt"), _ = E(() => n.type?.title || "Automation"), p = E(() => n.automation.public_state), h = E(() => on(n.type)), v = E(() => an(h.value)), m = E(() => h.value.declared.includes("status")), d = L(null);
    let S = 0;
    async function P(N) {
      const D = ++S;
      if (!N || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const A = await gn(N);
      D === S && n.automation.id === N && (d.value = A);
    }
    It(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([N]) => {
      P(N).catch((D) => le.handleError("other", { message: String(D) }));
    }, { immediate: !0 });
    const H = E(() => pn(p.value, m.value, d.value, n.automation.availability)), O = E(() => H.value.kind === "off"), lt = E(() => cn(p.value)), G = E(() => (h.value.declared.includes("pause") || h.value.declared.includes("resume")) && !lt.value), I = E(() => ve(p.value)), F = E(() => rn(h.value.declared)), V = E(() => {
      if (n.automation.availability) return bn(p.value, n.automation.availability)?.text || "";
      const N = ti(d.value);
      if (N) return N;
      const D = typeof p.value?.last_error == "string" ? p.value.last_error.trim() : "";
      return I.value ? D : "";
    }), tt = E(() => mn(n.type?.public_state_schema?.fields, p.value)), ut = E(() => {
      const N = n.type?.public_state_schema?.fields;
      return [...qt(N, p.value, !1), ...qt(N, p.value, !0)];
    }), X = E(() => {
      const N = p.value, D = [];
      tt.value && D.push({ label: "When", value: tt.value });
      const A = ei(d.value);
      !d.value?.legacy_adoption && N?.next_run_at && !A.some((bt) => bt.label === "Next run") && D.push({ label: "Next run", value: gt(N.next_run_at, { future: !0 }) });
      for (const bt of A)
        D.push({ label: bt.label, value: bt.time ? gt(bt.value, { future: !0 }) : bt.value });
      return D;
    }), at = E(() => {
      const N = d.value?.drives.flatMap((A) => typeof A.last_round_at == "string" ? [A.last_round_at] : []) || [], D = d.value?.delivery_failures?.last_error?.at;
      return D && N.push(D), N.sort().at(-1) || p.value?.last_run_at;
    }), i = E(() => d.value?.delivery_failures), y = E(() => {
      const N = i.value?.last_error;
      return N ? `${N.code}: ${N.message}` : p.value?.last_error;
    }), k = E(() => me(n.type)), j = E(() => tn(n.automation, n.type)), Y = E(() => ({ location: Qe(n.type) }));
    return It(() => n.automation.id, () => {
      s.value = "overview";
    }), (N, D) => (l(), u(W, null, [
      c("div", {
        class: "kx-drawer-scrim",
        onClick: D[0] || (D[0] = (A) => o("close"))
      }),
      c("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        c("header", fi, [
          c("span", mi, [
            z(r(R), {
              icon: f.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          c("div", gi, [
            q((l(), u("div", {
              class: "kx-drawer-name kx-cut",
              title: g.value
            }, [
              U(C(g.value), 1)
            ], 8, vi)), [
              [r(Q)]
            ]),
            q((l(), u("div", hi, [
              U(C(_.value), 1)
            ])), [
              [r(Q)]
            ])
          ]),
          z(r(fe), {
            severity: r(fn)(H.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: T(() => [
              H.value.kind === "live" ? (l(), B(r(R), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : $("", !0),
              U(" " + C(H.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          c("div", yi, [
            G.value ? (l(), B(r(J), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${O.value ? "Resume" : "Pause"} ${g.value}`,
              title: O.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: D[1] || (D[1] = (A) => !t.automation.deleting_at && o("action", O.value ? "resume" : "pause"))
            }, {
              icon: T(({ class: A }) => [
                z(r(R), {
                  icon: O.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: K(A)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : $("", !0),
            z(sn, {
              items: v.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: D[2] || (D[2] = (A) => !t.automation.deleting_at && o("action", A))
            }, null, 8, ["items", "name", "disabled"]),
            z(r(J), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: D[3] || (D[3] = (A) => o("close"))
            }, {
              icon: T(({ class: A }) => [
                z(r(R), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: K(A)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        c("nav", ki, [
          (l(), u(W, null, st(a, (A) => c("button", {
            key: A.id,
            type: "button",
            role: "tab",
            class: K(["kx-tab", s.value === A.id && "is-active"]),
            "aria-selected": s.value === A.id,
            "data-testid": `drawer-tab-${A.id}`,
            onClick: (bt) => s.value = A.id
          }, [
            z(r(R), {
              icon: A.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            U(" " + C(A.label), 1)
          ], 10, xi)), 64))
        ]),
        c("div", _i, [
          s.value === "overview" ? (l(), u("section", wi, [
            V.value ? (l(), u("div", $i, [
              c("div", Ci, [
                z(r(R), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                c("span", null, C(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              c("p", Si, C(V.value), 1),
              F.value ? (l(), B(r(J), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: D[4] || (D[4] = (A) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: T(({ class: A }) => [
                  z(r(R), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: K(A)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            c("div", Pi, [
              (l(!0), u(W, null, st(X.value, (A) => (l(), u("div", {
                key: A.label,
                class: "kx-dfact"
              }, [
                c("span", zi, C(A.label), 1),
                q((l(), u("strong", Di, [
                  U(C(A.value), 1)
                ])), [
                  [r(Q)]
                ])
              ]))), 128))
            ]),
            ut.value.length ? (l(), u("div", Ai, [
              D[9] || (D[9] = c("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              c("div", Ei, [
                (l(!0), u(W, null, st(ut.value, (A) => (l(), u("span", {
                  key: A.label,
                  class: "kx-metric"
                }, [
                  A.icon ? (l(), B(r(R), {
                    key: 0,
                    icon: A.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  c("span", Ii, C(A.label), 1),
                  q((l(), u("span", {
                    class: "kx-metric-v kx-cut",
                    title: A.title
                  }, [
                    U(C(A.value), 1)
                  ], 8, Li)), [
                    [r(Q)]
                  ])
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : s.value === "config" ? (l(), u("section", Ri, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (l(), B(Kt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: D[5] || (D[5] = (A) => o("changed"))
            }, null, 8, ["attrs"])) : $("", !0),
            k.value && !t.automation.deleting_at ? (l(), B(Kt, {
              key: 1,
              class: "kx-manage-host",
              tag: k.value,
              config: j.value,
              meta: Y.value,
              onChange: D[6] || (D[6] = (A) => o("changed")),
              onClose: D[7] || (D[7] = (A) => s.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (l(), u("div", Mi, "This automation type declares no settings view."))
          ])) : (l(), u("section", ji, [
            c("div", Ti, [
              c("div", Oi, [
                D[10] || (D[10] = c("span", { class: "kx-dfact-k" }, "Last run", -1)),
                q((l(), u("strong", Bi, [
                  U(C(at.value ? r(gt)(at.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(Q)]
                ])
              ]),
              c("div", Fi, [
                D[11] || (D[11] = c("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                q((l(), u("strong", Ni, [
                  U(C(i.value?.count ? "Failed delivery" : p.value?.status || "—"), 1)
                ])), [
                  [r(Q)]
                ])
              ]),
              c("div", Ui, [
                D[12] || (D[12] = c("span", { class: "kx-dfact-k" }, "Failed deliveries", -1)),
                q((l(), u("strong", Hi, [
                  U(C(i.value?.count ?? 0), 1)
                ])), [
                  [r(Q)]
                ])
              ])
            ]),
            typeof y.value == "string" && y.value.trim() ? (l(), u("div", Vi, [
              D[13] || (D[13] = c("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              c("p", {
                class: K(["kx-dmsg", I.value || i.value?.count ? "is-err" : "is-ok"])
              }, C(y.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (l(), B(Za, {
              key: 1,
              root: t.automation.id,
              onError: D[8] || (D[8] = (A) => r(le).handleError("other", { message: A.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ])
      ], 8, pi)
    ], 64));
  }
});
function qi(t) {
  const e = L(!1), n = L(null), o = L({}), s = L(!1), a = L(!1), g = L(""), f = L(null), _ = L(null);
  let p = null;
  const h = L(""), v = E(() => t.types.value.filter(
    (i) => i.installable !== !1 && Object.entries(t.inputPreset.value).every(([y, k]) => {
      const j = i.inputs?.properties?.[y];
      return !!j && (!j.enum || typeof k == "string" && j.enum.includes(k));
    })
  )), m = E(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = E(() => n.value ? io(n.value).filter(([i]) => !(i in t.inputPreset.value)) : []), S = E(() => {
    const i = h.value.trim().toLowerCase();
    return i ? v.value.filter(
      (y) => (y.title || "").toLowerCase().includes(i) || (y.name || "").toLowerCase().includes(i) || ce(y).toLowerCase().includes(i)
    ) : v.value;
  });
  function P(i) {
    tt(), h.value = "", n.value = i || null, o.value = i ? { ...Ce(i), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, re(G);
  }
  function H(i) {
    tt(), n.value = i, o.value = { ...Ce(i), ...t.inputPreset.value }, g.value = "", re(G);
  }
  function O() {
    tt(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function lt() {
    !m.value || n.value || re(() => _.value?.focus({ preventScroll: !0 }));
  }
  async function G() {
    const i = n.value, y = be(i);
    if (!(!y || !i || !f.value))
      try {
        if (await no(y, { timeoutMs: 8e3 }), n.value?.id !== i.id || !f.value) return;
        const k = document.createElement(y);
        k.setAttribute("type-id", i.id), k.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && k.setAttribute("parent-id", t.effectiveParentId.value), k.setAttribute("embedded", "true"), k.addEventListener("automation-installed", V), k.addEventListener("submit-state", I), f.value.innerHTML = "", f.value.appendChild(k), p = k;
      } catch (k) {
        const j = jr(i);
        g.value = `Failed to load setup UI (${y}${j ? ` at ${j}` : ""}): ` + (k instanceof Error ? k.message : String(k));
      }
  }
  function I(i) {
    a.value = !!i.detail?.saving;
  }
  function F() {
    be(n.value) ? Tr(p) : at();
  }
  async function V(i) {
    const y = i.detail;
    if (y?.success === !1) {
      g.value = y?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: y?.id });
      return;
    }
    O(), await t.reload();
  }
  function tt() {
    p && (p.removeEventListener("automation-installed", V), p.removeEventListener("submit-state", I), p.remove(), p = null), f.value && (f.value.innerHTML = "");
  }
  function ut() {
    const i = t.preferredTypeId.value;
    return i ? v.value.find((y) => y.id === i) : void 0;
  }
  function X() {
    P(ut());
  }
  async function at() {
    const i = n.value;
    if (!i) return;
    const y = so(i, o.value);
    if (y) {
      g.value = y;
      return;
    }
    s.value = !0, g.value = "";
    try {
      const { data: k } = await ft.post("/api/v1/automations", {
        type: i.id,
        input: lo(i, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (k?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: k.id });
          return;
        }
        O(), await t.reload();
      } else
        g.value = it({ response: { data: k } }, "install failed");
    } catch (k) {
      g.value = it(k, "install failed");
    } finally {
      s.value = !1;
    }
  }
  return {
    showTypeCatalog: m,
    installFields: d,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: s,
    customSaving: a,
    installError: g,
    customInstallHost: f,
    installSearchInput: _,
    typeSearch: h,
    filteredTypes: S,
    openInstall: P,
    openPreferredInstall: X,
    chooseType: H,
    closeInstall: O,
    focusInstallDialog: lt,
    onCreate: F,
    unmountCustomInstallUi: tt
  };
}
function Wi({ automations: t, types: e, query: n, drawerId: o }) {
  const s = E(() => {
    const i = {};
    for (const y of e.value) i[y.id] = y;
    return i;
  }), a = E(() => {
    const i = n.value.trim().toLowerCase();
    return i ? t.value.filter(
      (y) => (y.title || "").toLowerCase().includes(i) || (y.description || "").toLowerCase().includes(i) || (y.type || "").toLowerCase().includes(i)
    ) : t.value;
  });
  function g(i) {
    return i.title || i.id;
  }
  function f(i) {
    return i.type ? s.value[i.type] : void 0;
  }
  function _(i) {
    return i.icon ? i.icon : f(i)?.icon || "tabler:bolt";
  }
  function p(i) {
    return nn(f(i));
  }
  function h(i, y) {
    return p(i).has(y);
  }
  function v(i) {
    return en(p(i));
  }
  function m(i) {
    return an(on(f(i)));
  }
  function d(i) {
    return rn(p(i));
  }
  function S(i) {
    return me(f(i));
  }
  function P(i) {
    return Qe(f(i));
  }
  function H(i) {
    return i ? tn(i, f(i)) : {};
  }
  function O(i) {
    return i.public_state;
  }
  function lt(i) {
    return qt(f(i)?.public_state_schema?.fields, O(i), !1);
  }
  function G(i) {
    return qt(f(i)?.public_state_schema?.fields, O(i), !0);
  }
  function I(i) {
    return cn(O(i));
  }
  function F(i) {
    return bn(O(i), i.availability);
  }
  function V(i) {
    return pn(O(i), h(i, "status"), i.drive_status, i.availability);
  }
  function tt(i) {
    return V(i).kind === "off";
  }
  function ut(i) {
    return mn(f(i)?.public_state_schema?.fields, O(i));
  }
  const X = E(() => t.value.find((i) => i.id === o.value) || null), at = E(() => X.value ? f(X.value) : void 0);
  return {
    typeById: s,
    filtered: a,
    pretty: g,
    typeFor: f,
    iconFor: _,
    declaredActions: p,
    hasAction: h,
    runNowFor: v,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: S,
    manageLocation: P,
    manageConfig: H,
    statusFor: O,
    metrics: lt,
    detailMetrics: G,
    isTerminal: I,
    rowMessage: F,
    statusOf: V,
    isPaused: tt,
    subtitleLine: ut,
    drawerAutomation: X,
    drawerType: at
  };
}
function Yi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let s = 0;
  const a = /* @__PURE__ */ new Map();
  function g(v, m) {
    const d = m.meta, S = t.value.find((P) => P.id === v);
    S && (S.public_state = { ...S.public_state || {}, ...d }, typeof d.title == "string" && (S.title = d.title), typeof d.comment == "string" && (S.description = d.comment), f(v).catch((P) => le.handleError("other", { message: String(P) })));
  }
  async function f(v) {
    if (!t.value.some((P) => P.id === v && P.drive_status)) return;
    const m = Symbol(v);
    a.set(v, m);
    const d = await gn(v);
    if (a.get(v) !== m) return;
    a.delete(v);
    const S = t.value.find((P) => P.id === v);
    S && (S.drive_status = d);
  }
  function _(v) {
    const m = {};
    for (const d of e(v)?.public_state_schema?.fields || [])
      d?.key && d.type && (m[d.key] = d.type);
    return m;
  }
  function p() {
    s++, o.clear(), a.clear();
    for (const v of n.values()) v();
    n.clear();
  }
  function h() {
    const v = new Set(t.value.map((d) => d.id).filter(Boolean));
    for (const [d, S] of n)
      v.has(d) || (S(), n.delete(d), a.delete(d));
    const m = s;
    for (const d of v) {
      if (n.has(d) || o.has(d)) continue;
      o.add(d);
      const S = t.value.find((H) => H.id === d), P = Ko(d, (H) => g(d, H), S ? _(S) : void 0);
      if (o.delete(d), !!P) {
        if (m !== s || !t.value.some((H) => H.id === d)) {
          P();
          continue;
        }
        n.set(d, P);
      }
    }
  }
  return { syncRealtimeSubscriptions: h, clearRealtimeSubscriptions: p, refreshDriveStatus: f };
}
function Zi() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Gi({ automations: t, types: e, loading: n, error: o, parentId: s, syncRealtimeSubscriptions: a }) {
  async function g() {
    try {
      const { data: h } = await ft.get("/api/v1/automations/types");
      e.value = h?.success ? h.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const f = Zi();
  async function _() {
    const h = f();
    n.value = !0, o.value = "";
    try {
      const { data: v } = await ft.get("/api/v1/automations", { params: { class: "automation", parent_id: s() } });
      if (!v?.success) throw new Error(it(v?.error, "failed to load automations"));
      if (!h()) return;
      t.value = v.automations || [], a();
    } catch (v) {
      if (!h()) return;
      a(), o.value = it(v, "failed to load automations");
    } finally {
      h() && (n.value = !1);
    }
  }
  async function p() {
    await g(), await _();
  }
  return { fetchTypes: g, fetchAutomations: _, reload: p };
}
function Xi(t, e, n) {
  async function o(s) {
    t.value = s.id, e.value = "";
    try {
      const { data: a } = await ft.get(`/api/v1/automations/${encodeURIComponent(s.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(s).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), _ = URL.createObjectURL(f), p = document.createElement("a");
      p.href = _, p.download = `${g}.automation.json`, document.body.appendChild(p), p.click(), p.remove(), URL.revokeObjectURL(_);
    } catch (a) {
      e.value = it(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Ji = { class: "kx" }, Qi = {
  key: 0,
  class: "kx-head"
}, ts = { class: "kx-head-icon" }, es = { class: "kx-head-actions" }, ns = { class: "kx-count" }, os = { class: "kx-search kx-search-bar" }, rs = {
  key: 1,
  class: "kx-err"
}, as = {
  key: 2,
  class: "kx-body"
}, is = {
  key: 0,
  class: "kx-loading"
}, ss = {
  key: 1,
  class: "kx-empty"
}, ls = { class: "kx-empty-ico" }, us = {
  key: 2,
  class: "kx-empty"
}, ds = {
  key: 3,
  class: "kx-list"
}, cs = ["aria-label", "onClick", "disabled"], bs = { class: "kx-ficon" }, ps = { class: "kx-id" }, fs = ["title"], ms = { class: "kx-sub kx-cut" }, gs = { key: 0 }, vs = { key: 1 }, hs = { key: 2 }, ys = { class: "kx-actions" }, ks = {
  key: 0,
  class: "kx-rowfoot"
}, xs = ["title"], _s = { class: "kx-modal-head-icon" }, ws = { class: "kx-modal-head-text" }, $s = { class: "kx-modal-head-title" }, Cs = { class: "kx-modal-head-sub" }, Ss = { class: "kx-modal-body" }, Ps = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, Ds = { class: "kx-modal-head-title" }, As = { class: "kx-modal-head-sub" }, Es = { class: "kx-modal-body" }, Is = { class: "kx-modal-body" }, Ls = {
  key: 0,
  class: "kx-delopts"
}, Rs = ["onUpdate:modelValue"], Ms = { class: "kx-delopt-copy" }, js = { class: "kx-delopt-t" }, Ts = {
  key: 0,
  class: "kx-delopt-d"
}, Os = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, Bs = /* @__PURE__ */ vt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = L([]), o = L([]), s = L(!1), a = L(""), g = L(""), f = L(""), _ = /* @__PURE__ */ new Map(), p = L(""), h = L(""), v = Wi({ automations: n, types: o, query: g, drawerId: h }), {
      filtered: m,
      pretty: d,
      typeFor: S,
      iconFor: P,
      hasAction: H,
      actionItemsFor: O,
      recoverFor: lt,
      manageTag: G,
      manageLocation: I,
      manageConfig: F,
      metrics: V,
      detailMetrics: tt,
      isTerminal: ut,
      rowMessage: X,
      statusOf: at,
      isPaused: i,
      subtitleLine: y,
      drawerAutomation: k,
      drawerType: j
    } = v, Y = Yi(n, S), { syncRealtimeSubscriptions: N, clearRealtimeSubscriptions: D, refreshDriveStatus: A } = Y, bt = Xi(p, a, d), { exportAutomation: vn } = bt, mt = qn(), hn = Wn(), Ct = E(() => mt.value?.mode === "create"), Yt = E(() => mt.value?.mode === "component"), yn = uo(mt), he = E(() => String(mt.value?.componentId || "").trim()), Zt = E(() => Mr(mt.value?.route)), ye = E(() => Zt.value?.typeId || String(mt.value?.typeId || "").trim()), kn = E(() => he.value || yn.value), xn = Gi({
      automations: n,
      types: o,
      loading: s,
      error: a,
      parentId: () => he.value || void 0,
      syncRealtimeSubscriptions: N
    }), { fetchAutomations: ht, reload: Gt } = xn, yt = qi({
      types: o,
      createMode: Ct,
      componentMode: Yt,
      effectiveParentId: kn,
      preferredTypeId: ye,
      inputPreset: E(() => Zt.value?.input ?? Ke(mt.value?.input)),
      emitHost: (x, w) => hn(x, w),
      reload: () => Gt()
    });
    It([Zt, () => o.value.some((x) => x.id === ye.value)], ([x, w]) => {
      x && w && yt.openPreferredInstall();
    }, { immediate: !0 });
    const dt = L(null), Ft = L({}), St = L(!1), kt = L(""), ot = L(null), pt = L(null);
    function _n(x) {
      pt.value = x;
    }
    function ke() {
      pt.value = null;
    }
    function wn(x) {
      const w = x?.id || "";
      return {
        resource_id: w,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(w)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(w)}`,
        title: x ? d(x) : ""
      };
    }
    function xe(x, w) {
      if (!x.deleting_at)
        switch (w) {
          case "reconfigure":
            En(x);
            break;
          case "share":
            _n(x);
            break;
          case "export":
            vn(x);
            break;
          case "delete":
            Jt(x);
            break;
          default:
            Xt(x, w);
        }
    }
    function _e(x) {
      if (x.deleting_at) return;
      const w = lt(x);
      w && Xt(x, w);
    }
    function $n(x) {
      h.value = x.id, ht();
    }
    function Cn() {
      h.value = "";
    }
    function Sn(x) {
      const w = k.value;
      w && xe(w, x);
    }
    function Pn() {
      const x = k.value;
      x && _e(x);
    }
    async function Xt(x, w) {
      if (x.deleting_at || f.value) return;
      f.value = x.id, a.value = "";
      const b = S(x)?.controls?.some((rt) => rt.name === w) === !0, Z = `${x.id}:${w}`, we = b ? _.get(Z) || crypto.randomUUID() : "";
      b && _.set(Z, we);
      try {
        const { data: rt } = await ft.post(
          `/api/v1/automations/${x.id}/actions/${w}`,
          b ? { request_id: we } : {}
        );
        if (!rt?.success) {
          a.value = it({ response: { data: rt } }, `${w} failed`);
          return;
        }
        if (b && rt.result?.state === "succeeded" && _.delete(Z), rt.result && typeof rt.result == "object") {
          const { success: ee, ...Ln } = rt.result;
          x.public_state = { ...x.public_state || {}, ...Ln };
        }
        if (x.drive_status?.drives?.length)
          await A(x.id);
        else if (w === "pause" || w === "resume") {
          const ee = typeof rt.result?.paused == "boolean" ? rt.result.paused : w === "pause";
          x.public_state = {
            ...x.public_state || {},
            enabled: !ee,
            status: rt.result?.status || (ee ? "paused" : "active")
          };
        }
      } catch (rt) {
        a.value = it(rt, `${w} failed`);
      } finally {
        f.value = "";
      }
    }
    async function zn(x) {
      await Xt(x, i(x) ? "resume" : "pause");
    }
    function Jt(x) {
      dt.value = x, kt.value = "";
      const w = S(x), b = {};
      for (const Z of w?.delete_options || []) b[Z.key] = !!Z.default;
      Ft.value = b;
    }
    function Qt(x) {
      return x ? S(x)?.delete_options || [] : [];
    }
    function Dn(x) {
      ot.value = null, Jt(x);
    }
    async function An() {
      const x = dt.value;
      if (x) {
        St.value = !0, kt.value = "";
        try {
          const b = Qt(x).length ? { options: { ...Ft.value } } : {}, { data: Z } = await ft.delete(`/api/v1/automations/${x.id}`, { data: b });
          Z?.success ? (In(x.id, Z), dt.value = null, await ht()) : kt.value = it({ response: { data: Z } }, "failed to delete automation");
        } catch (w) {
          kt.value = it(w, "failed to delete automation");
        } finally {
          St.value = !1;
        }
      }
    }
    function En(x) {
      G(x) && (ot.value = x);
    }
    async function te(x = !0) {
      ot.value = null, x && await Gt();
    }
    Yn(async () => {
      try {
        await Gt(), Ct.value && yt.openPreferredInstall();
      } catch (x) {
        a.value = it(x, "host API unavailable");
      }
    }), pe(() => {
      yt.unmountCustomInstallUi(), D();
    });
    const { acceptDeletion: In } = qo(n, (x) => x.id, void 0, ht);
    return (x, w) => (l(), u("div", Ji, [
      Ct.value ? $("", !0) : (l(), u("header", Qi, [
        Yt.value ? $("", !0) : (l(), u(W, { key: 0 }, [
          c("div", ts, [
            z(r(R), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[10] || (w[10] = c("div", { class: "kx-head-text" }, [
            c("h1", { class: "kx-head-title" }, "Automations"),
            c("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        c("div", es, [
          c("span", ns, C(n.value.length) + " automation" + C(n.value.length !== 1 ? "s" : ""), 1),
          c("div", os, [
            z(r(R), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            q(c("input", {
              "onUpdate:modelValue": w[0] || (w[0] = (b) => g.value = b),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [se, g.value]
            ])
          ]),
          z(r(J), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: w[1] || (w[1] = (b) => r(yt).openPreferredInstall())
          }, {
            icon: T(({ class: b }) => [
              z(r(R), {
                icon: "tabler:plus",
                class: K(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !Ct.value && a.value ? (l(), u("div", rs, C(a.value), 1)) : $("", !0),
      Ct.value ? $("", !0) : (l(), u("div", as, [
        s.value && !n.value.length ? (l(), u("div", is, [
          z(r(R), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          w[11] || (w[11] = U(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (l(), u("div", ds, [
          (l(!0), u(W, null, st(r(m), (b) => (l(), u("div", {
            key: b.id,
            class: K(["kx-row", h.value === b.id && "is-open"])
          }, [
            c("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(d)(b)} details`,
              onClick: (Z) => !b.deleting_at && $n(b),
              disabled: !!b.deleting_at
            }, [
              c("span", bs, [
                z(r(R), {
                  icon: r(P)(b),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("span", ps, [
                q((l(), u("span", {
                  class: "kx-name kx-cut",
                  title: r(d)(b)
                }, [
                  U(C(r(d)(b)), 1)
                ], 8, fs)), [
                  [r(Q)]
                ]),
                q((l(), u("span", ms, [
                  c("span", null, C(r(S)(b)?.title || "Automation"), 1),
                  r(y)(b) ? (l(), u("span", gs, " · " + C(r(y)(b)), 1)) : $("", !0),
                  r(At)(b.drive_status).last ? (l(), u("span", vs, " · last ran " + C(r(gt)(r(At)(b.drive_status).last, { future: !0 })), 1)) : $("", !0),
                  r(At)(b.drive_status).next ? (l(), u("span", hs, " · next " + C(r(gt)(r(At)(b.drive_status).next, { future: !0 })), 1)) : $("", !0)
                ])), [
                  [r(Q)]
                ])
              ])
            ], 8, cs),
            z(r(fe), {
              severity: r(fn)(r(at)(b).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: T(() => [
                r(at)(b).kind === "live" ? (l(), B(r(R), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                U(" " + C(r(at)(b).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            c("div", ys, [
              (r(H)(b, "pause") || r(H)(b, "resume")) && !r(ut)(b) ? (l(), B(r(J), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!b.deleting_at || f.value === b.id,
                "aria-label": `${r(i)(b) ? "Resume" : "Pause"} ${r(d)(b)}`,
                title: r(i)(b) ? "Resume" : "Pause",
                onClick: (Z) => zn(b)
              }, {
                icon: T(({ class: Z }) => [
                  z(r(R), {
                    icon: r(i)(b) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: K(Z)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : $("", !0),
              z(sn, {
                items: r(O)(b),
                name: r(d)(b),
                busy: !!b.deleting_at || f.value === b.id,
                onSelect: (Z) => xe(b, Z)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            b.deleting_at || r(X)(b) || r(tt)(b).length || r(V)(b).length ? (l(), u("div", ks, [
              z(Fo, {
                state: b,
                onRetry: (Z) => Jt(b)
              }, null, 8, ["state", "onRetry"]),
              r(X)(b) ? (l(), u("div", {
                key: 0,
                class: K(["kx-rowmsg", `kx-rowmsg-${r(X)(b)?.tone}`])
              }, [
                z(r(R), {
                  icon: r(X)(b)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                q((l(), u("span", {
                  class: "kx-rowmsg-txt kx-cut",
                  title: r(X)(b)?.text
                }, [
                  U(C(r(X)(b)?.text), 1)
                ], 8, xs)), [
                  [r(Q)]
                ]),
                r(X)(b)?.tone === "error" && r(lt)(b) ? (l(), B(r(J), {
                  key: 0,
                  type: "button",
                  severity: "danger",
                  text: "",
                  size: "small",
                  class: "kx-recover",
                  "data-testid": "row-recover",
                  "aria-label": `Recover ${r(d)(b)}`,
                  disabled: !!b.deleting_at || f.value === b.id,
                  label: "Recover",
                  onClick: (Z) => _e(b)
                }, {
                  icon: T(({ class: Z }) => [
                    z(r(R), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: K(Z)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
              ], 2)) : $("", !0),
              z(ya, {
                face: r(V)(b),
                detail: r(tt)(b)
              }, null, 8, ["face", "detail"])
            ])) : $("", !0)
          ], 2))), 128))
        ])) : (l(), u("div", us, [...w[14] || (w[14] = [
          c("div", { class: "kx-empty-title" }, "No matches", -1),
          c("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (l(), u("div", ss, [
          c("div", ls, [
            z(r(R), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[12] || (w[12] = c("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          w[13] || (w[13] = c("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1)),
          z(r(J), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: w[2] || (w[2] = (b) => r(yt).openPreferredInstall())
          }, {
            icon: T(({ class: b }) => [
              z(r(R), {
                icon: "tabler:plus",
                class: K(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ])),
      r(k) ? (l(), B(Ki, {
        key: 3,
        automation: r(k),
        type: r(j),
        onClose: Cn,
        onAction: Sn,
        onRecover: Pn,
        onChanged: r(ht)
      }, null, 8, ["automation", "type", "onChanged"])) : $("", !0),
      z(ca, {
        flow: r(yt),
        "component-mode": Yt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      ot.value ? (l(), B(r(Et), {
        key: 4,
        visible: !!ot.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(d)(ot.value),
        "onUpdate:visible": w[6] || (w[6] = (b) => {
          b || te(!1);
        })
      }, {
        header: T(() => [
          c("span", _s, [
            z(r(R), {
              icon: r(P)(ot.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          c("span", ws, [
            c("span", $s, C(r(d)(ot.value)), 1),
            q((l(), u("span", Cs, [
              U(C(r(S)(ot.value)?.title || "Automation"), 1)
            ])), [
              [r(Q)]
            ])
          ])
        ]),
        footer: T(() => [
          z(r(J), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: w[5] || (w[5] = (b) => Dn(ot.value))
          }, {
            icon: T(({ class: b }) => [
              z(r(R), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: K(b)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: T(() => [
          c("div", Ss, [
            z(Kt, {
              class: "kx-manage-host",
              tag: r(G)(ot.value),
              config: r(F)(ot.value),
              meta: { location: r(I)(ot.value) },
              onCreated: w[3] || (w[3] = (b) => te(!0)),
              onClose: w[4] || (w[4] = (b) => te(!0)),
              onChange: r(ht)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      pt.value ? (l(), B(r(Et), {
        key: 5,
        visible: !!pt.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(d)(pt.value)}`,
        "onUpdate:visible": w[7] || (w[7] = (b) => {
          b || ke();
        })
      }, {
        header: T(() => [
          c("span", Ps, [
            z(r(R), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          c("span", zs, [
            c("span", Ds, "Share " + C(r(d)(pt.value)), 1),
            q((l(), u("span", As, [
              U(C(r(S)(pt.value)?.title || "Automation"), 1)
            ])), [
              [r(Q)]
            ])
          ])
        ]),
        default: T(() => [
          c("div", Es, [
            z(Kt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: wn(pt.value),
              onClose: ke,
              onChange: r(ht)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      dt.value ? (l(), B(r(Et), {
        key: 6,
        visible: !!dt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": w[9] || (w[9] = (b) => {
          b || (dt.value = null);
        })
      }, {
        footer: T(() => [
          z(r(J), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: St.value,
            onClick: w[8] || (w[8] = (b) => dt.value = null)
          }, null, 8, ["disabled"]),
          z(r(J), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: St.value,
            disabled: St.value,
            onClick: An
          }, {
            icon: T(({ class: b }) => [
              z(r(R), {
                icon: "tabler:trash",
                class: K(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: T(() => [
          c("div", Is, [
            c("p", null, [
              w[15] || (w[15] = U(" Delete ", -1)),
              c("strong", null, C(r(d)(dt.value)), 1),
              w[16] || (w[16] = U("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            Qt(dt.value).length ? (l(), u("div", Ls, [
              (l(!0), u(W, null, st(Qt(dt.value), (b) => (l(), u("label", {
                key: b.key,
                class: "kx-delopt"
              }, [
                q(c("input", {
                  "onUpdate:modelValue": (Z) => Ft.value[b.key] = Z,
                  type: "checkbox"
                }, null, 8, Rs), [
                  [He, Ft.value[b.key]]
                ]),
                c("span", Ms, [
                  c("span", js, C(b.title || b.key), 1),
                  b.description ? (l(), u("span", Ts, C(b.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            kt.value ? (l(), u("div", Os, C(kt.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ]));
  }
}), Zs = {
  rootComponent: Bs,
  plugins: [Zn]
};
export {
  Zs as mountConfig
};
//# sourceMappingURL=lazy-mount-D9BRiVMM.js.map
