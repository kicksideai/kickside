import { B as wt, b as Re, s as Me, c as Tt, f as _t, R as je, d as Te, L as In, e as kt, v as St, g as Ln, U as An, I as _e, h as Rn, r as Be, i as Mn, j as jn, k as Tn, C as Bn, m as On, S as Fn, _ as Nn, x as te, n as Un, u as Hn, a as Vn, o as Kn, P as qn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as l, createElementBlock as c, mergeProps as M, renderSlot as Q, createTextVNode as st, toDisplayString as C, resolveComponent as Nt, resolveDirective as Oe, withDirectives as bt, createBlock as O, resolveDynamicComponent as Ut, withCtx as T, createCommentVNode as $, normalizeClass as V, createElementVNode as u, defineComponent as gt, computed as I, withModifiers as ee, Fragment as K, createVNode as D, unref as r, watch as Et, onBeforeUnmount as de, Transition as Wn, isRef as Yn, vModelText as re, renderList as rt, vModelCheckbox as Fe, vModelDynamic as Zn, ref as A, nextTick as ne } from "vue";
import { s as Gn, a as Xn, b as Jn } from "./index-BSqkwqpC.js";
import { on as Ne, api as pt, host as ae, loadByTagName as Qn } from "@wippy-fe/proxy";
import { Icon as R } from "@iconify/vue";
import { e as ot, _ as Ht } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { i as Ue, a as to, e as eo, b as no, f as oo, d as xe, v as ro, c as ao, u as io } from "./install-form-6s2z0ljk.js";
import { _ as so } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { r as lo } from "./principals-Bury5BH3.js";
var uo = `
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
`, co = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Me(n.value) && String(n.value).length === 1,
      "p-badge-dot": Re(n.value) && !o.$slots.default,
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
}, bo = wt.extend({
  name: "badge",
  style: uo,
  classes: co
}), po = {
  name: "BaseBadge",
  extends: Tt,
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
  style: bo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function It(t) {
  "@babel/helpers - typeof";
  return It = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, It(t);
}
function we(t, e, n) {
  return (e = fo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function fo(t) {
  var e = mo(t, "string");
  return It(e) == "symbol" ? e : e + "";
}
function mo(t, e) {
  if (It(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (It(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var He = {
  name: "Badge",
  extends: po,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return _t(we(we({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, go = ["data-p"];
function vo(t, e, n, o, s, a) {
  return l(), c("span", M({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [Q(t.$slots, "default", {}, function() {
    return [st(C(t.value), 1)];
  })], 16, go);
}
He.render = vo;
var ho = `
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
function Lt(t) {
  "@babel/helpers - typeof";
  return Lt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Lt(t);
}
function ut(t, e, n) {
  return (e = yo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function yo(t) {
  var e = ko(t, "string");
  return Lt(e) == "symbol" ? e : e + "";
}
function ko(t, e) {
  if (Lt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Lt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var _o = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", ut(ut(ut(ut(ut(ut(ut(ut(ut({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", ut({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, xo = wt.extend({
  name: "button",
  style: ho,
  classes: _o
}), wo = {
  name: "BaseButton",
  extends: Tt,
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
  style: xo,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function At(t) {
  "@babel/helpers - typeof";
  return At = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, At(t);
}
function J(t, e, n) {
  return (e = $o(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function $o(t) {
  var e = Co(t, "string");
  return At(e) == "symbol" ? e : e + "";
}
function Co(t, e) {
  if (At(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (At(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var G = {
  name: "Button",
  extends: wo,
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
      return Re(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return _t(J(J(J(J(J(J(J(J(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return _t(J(J({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return _t(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Gn,
    Badge: He
  },
  directives: {
    ripple: je
  }
}, So = ["data-p"], Po = ["data-p"];
function Do(t, e, n, o, s, a) {
  var g = Nt("SpinnerIcon"), f = Nt("Badge"), x = Oe("ripple");
  return t.asChild ? Q(t.$slots, "default", {
    key: 1,
    class: V(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : bt((l(), O(Ut(t.as), M({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: T(function() {
      return [Q(t.$slots, "default", {}, function() {
        return [t.loading ? Q(t.$slots, "loadingicon", M({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (l(), c("span", M({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (l(), O(g, M({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Q(t.$slots, "icon", M({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (l(), c("span", M({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, So)) : $("", !0)];
        }), t.label ? (l(), c("span", M({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), C(t.label), 17, Po)) : $("", !0), t.badge ? (l(), O(f, {
          key: 3,
          value: t.badge,
          class: V(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : $("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[x]]);
}
G.render = Do;
var zo = `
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
`, Eo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Io = wt.extend({
  name: "progressspinner",
  style: zo,
  classes: Eo
}), Lo = {
  name: "BaseProgressSpinner",
  extends: Tt,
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
  style: Io,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ve = {
  name: "ProgressSpinner",
  extends: Lo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, Ao = ["fill", "stroke-width"];
function Ro(t, e, n, o, s, a) {
  return l(), c("div", M({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(l(), c("svg", M({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [u("circle", M({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, Ao)], 16))], 16);
}
Ve.render = Ro;
const Mo = { key: 0 }, jo = /* @__PURE__ */ gt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = I(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, s) => t.state.deleting_at ? (l(), c("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: s[1] || (s[1] = ee(() => {
      }, ["stop"])),
      onKeydown: s[2] || (s[2] = ee(() => {
      }, ["stop"]))
    }, [
      n.value ? (l(), c(K, { key: 0 }, [
        u("span", null, [
          s[3] || (s[3] = st("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (l(), c("span", Mo, ": " + C(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        D(r(G), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: s[0] || (s[0] = ee((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (l(), c(K, { key: 1 }, [
        D(r(Ve), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        s[4] || (s[4] = u("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
});
function Pt(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function To(t, e) {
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
function Bo(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, s] of Object.entries(t))
    n[o] = To(e[o], s);
  return n;
}
function Ke(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Pt(t) ? t : {}, s = [
    o,
    Pt(o.data) ? o.data : null,
    Pt(o.payload) ? o.payload : null,
    Pt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of s) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), f = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (g && g !== e || !g && f !== `component.${e}`) continue;
    const x = g || e || f.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: x, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: Bo(Pt(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function Oo(t, e, n) {
  const o = Ke(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Fo(t, e) {
  const n = Ke(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function No(t, e, n) {
  if (!t) return null;
  const o = Ne(`component.${t}`, (s) => {
    const a = Oo(s, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function Uo(t, e, n, o) {
  const s = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function g(p, h) {
    const v = t.value.find((B) => e(B) === p), m = a.get(p), d = h?.job_id || m?.state.deletion_job_id || v?.deletion_job_id, S = m ? m.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((m || v?.deleting_at) && d === S || d && m?.superseded.has(d)) return;
    const P = {
      deleting_at: m?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, U = new Set(m?.superseded);
    for (const B of [m?.state.deletion_job_id, v?.deletion_job_id])
      B && B !== d && U.add(B);
    a.set(p, { state: P, superseded: U }), v && (Object.assign(v, P), v.deletion_job = void 0);
  }
  const f = Et(() => t.value, (p, h = []) => {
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
  }, { immediate: !0 }), x = Ne("@message", (p) => {
    const h = Fo(p);
    if (!h) return;
    const v = t.value.find((m) => e(m) === h.component_id);
    h.event === "component.deleted" ? (v && !s.has(h.component_id) && o?.(h.component_id), s.add(h.component_id), a.delete(h.component_id), t.value = t.value.filter((m) => e(m) !== h.component_id)) : v && g(h.component_id, { job_id: h.deletion_job_id });
  });
  return de(() => {
    f(), typeof x == "function" && x();
  }), { acceptDeletion: g };
}
var qe = {
  name: "WindowMaximizeIcon",
  extends: Te
};
function Ho(t) {
  return Wo(t) || qo(t) || Ko(t) || Vo();
}
function Vo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ko(t, e) {
  if (t) {
    if (typeof t == "string") return ie(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ie(t, e) : void 0;
  }
}
function qo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Wo(t) {
  if (Array.isArray(t)) return ie(t);
}
function ie(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Yo(t, e, n, o, s, a) {
  return l(), c("svg", M({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ho(e[0] || (e[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qe.render = Yo;
var We = {
  name: "WindowMinimizeIcon",
  extends: Te
};
function Zo(t) {
  return Qo(t) || Jo(t) || Xo(t) || Go();
}
function Go() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Xo(t, e) {
  if (t) {
    if (typeof t == "string") return se(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? se(t, e) : void 0;
  }
}
function Jo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Qo(t) {
  if (Array.isArray(t)) return se(t);
}
function se(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function tr(t, e, n, o, s, a) {
  return l(), c("svg", M({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Zo(e[0] || (e[0] = [u("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
We.render = tr;
var er = wt.extend({
  name: "focustrap-directive"
}), nr = Ln.extend({
  style: er
});
function Rt(t) {
  "@babel/helpers - typeof";
  return Rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Rt(t);
}
function $e(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ce(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? $e(Object(n), !0).forEach(function(o) {
      or(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : $e(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function or(t, e, n) {
  return (e = rr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function rr(t) {
  var e = ar(t, "string");
  return Rt(e) == "symbol" ? e : e + "";
}
function ar(t, e) {
  if (Rt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Rt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ir = nr.extend("focustrap", {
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
        f.forEach(function(x) {
          if (x.type === "childList" && !e.contains(document.activeElement)) {
            var p = function(v) {
              var m = _e(v) ? _e(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : St(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : St(v);
              return Me(m) ? m : v.nextSibling && p(v.nextSibling);
            };
            kt(p(x.nextSibling));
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
        value: Ce(Ce({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, s = o.autoFocusSelector, a = s === void 0 ? "" : s, g = o.firstFocusableSelector, f = g === void 0 ? "" : g, x = o.autoFocus, p = x === void 0 ? !1 : x, h = St(e, "[autofocus]".concat(this.getComputedSelector(a)));
      p && !h && (h = St(e, this.getComputedSelector(f))), kt(h);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, a = s === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? St(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      kt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, a = s === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? In(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      kt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, s = n.value || {}, a = s.tabIndex, g = a === void 0 ? 0 : a, f = s.firstFocusableSelector, x = f === void 0 ? "" : f, p = s.lastFocusableSelector, h = p === void 0 ? "" : p, v = function(P) {
        return An("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(o)
        });
      }, m = v(this.onFirstHiddenElementFocus), d = v(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = x, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = h, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
    }
  }
});
function Se() {
  Mn({
    variableName: Be("scrollbar.width").name
  });
}
function Pe() {
  Rn({
    variableName: Be("scrollbar.width").name
  });
}
var sr = `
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
`, lr = {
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
}, ur = {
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
}, dr = wt.extend({
  name: "dialog",
  style: sr,
  classes: ur,
  inlineStyles: lr
}), cr = {
  name: "BaseDialog",
  extends: Tt,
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
  style: dr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, zt = {
  name: "Dialog",
  extends: cr,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: I(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && te.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && te.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Un(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), kt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && te.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && kt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Se() : Pe());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Se();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Pe();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Nn(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Fn(document.body, {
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
          var o = Tn(e.container), s = Bn(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), x = f.left + a, p = f.top + g, h = On(), v = getComputedStyle(e.container), m = parseFloat(v.marginLeft), d = parseFloat(v.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (x >= e.minX && x + o < h.width && (e.lastPageX = n.pageX, e.container.style.left = x - m + "px"), p >= e.minY && p + s < h.height && (e.lastPageY = n.pageY, e.container.style.top = p - d + "px")) : (e.lastPageX = n.pageX, e.container.style.left = x - m + "px", e.lastPageY = n.pageY, e.container.style.top = p - d + "px");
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
    ripple: je,
    focustrap: ir
  },
  components: {
    Button: G,
    Portal: jn,
    WindowMinimizeIcon: We,
    WindowMaximizeIcon: qe,
    TimesIcon: Xn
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
function De(t, e) {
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
    e % 2 ? De(Object(n), !0).forEach(function(o) {
      br(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : De(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function br(t, e, n) {
  return (e = pr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function pr(t) {
  var e = fr(t, "string");
  return Mt(e) == "symbol" ? e : e + "";
}
function fr(t, e) {
  if (Mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Mt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var mr = ["data-p"], gr = ["aria-labelledby", "aria-modal", "data-p"], vr = ["id"], hr = ["data-p"];
function yr(t, e, n, o, s, a) {
  var g = Nt("Button"), f = Nt("Portal"), x = Oe("focustrap");
  return l(), O(f, {
    appendTo: t.appendTo
  }, {
    default: T(function() {
      return [s.containerVisible ? (l(), c("div", M({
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
      }, t.ptm("mask")), [D(Wn, M({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: T(function() {
          return [t.visible ? bt((l(), c("div", M({
            key: 0,
            ref: a.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": a.dataP
          }, t.ptmi("root")), [t.$slots.container ? Q(t.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(h) {
              return a.maximize(h);
            },
            initDragCallback: a.initDrag
          }) : (l(), c(K, {
            key: 1
          }, [t.showHeader ? (l(), c("div", M({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [Q(t.$slots, "header", {
            class: V(t.cx("title"))
          }, function() {
            return [t.header ? (l(), c("span", M({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), C(t.header), 17, vr)) : $("", !0)];
          }), u("div", M({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? Q(t.$slots, "maximizebutton", {
            key: 0,
            maximized: s.maximized,
            maximizeCallback: function(h) {
              return a.maximize(h);
            }
          }, function() {
            return [D(g, M({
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
                return [Q(t.$slots, "maximizeicon", {
                  maximized: s.maximized
                }, function() {
                  return [(l(), O(Ut(a.maximizeIconComponent), M({
                    class: [p.class, s.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? Q(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [D(g, M({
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
                return [Q(t.$slots, "closeicon", {}, function() {
                  return [(l(), O(Ut(t.closeIcon ? "span" : "TimesIcon"), M({
                    class: [t.closeIcon, p.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), u("div", M({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, ze(ze({}, t.contentProps), t.ptm("content"))), [Q(t.$slots, "default")], 16, hr), t.footer || t.$slots.footer ? (l(), c("div", M({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [Q(t.$slots, "footer", {}, function() {
            return [st(C(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, gr)), [[x, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, mr)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
zt.render = yr;
var kr = `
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
`, _r = {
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
}, xr = wt.extend({
  name: "tag",
  style: kr,
  classes: _r
}), wr = {
  name: "BaseTag",
  extends: Tt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: xr,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function jt(t) {
  "@babel/helpers - typeof";
  return jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jt(t);
}
function $r(t, e, n) {
  return (e = Cr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Cr(t) {
  var e = Sr(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function Sr(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ce = {
  name: "Tag",
  extends: wr,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return _t($r({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Pr = ["data-p"];
function Dr(t, e, n, o, s, a) {
  return l(), c("span", M({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (l(), O(Ut(t.$slots.icon), M({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (l(), c("span", M({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : $("", !0), t.value != null || t.$slots.default ? Q(t.$slots, "default", {
    key: 2
  }, function() {
    return [u("span", M({
      class: t.cx("label")
    }, t.ptm("label")), C(t.value), 17)];
  }) : $("", !0)], 16, Pr);
}
ce.render = Dr;
function zr(t) {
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
function mt(t, e) {
  const n = zr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), s = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, f = 6e4, x = 60 * f, p = 24 * x, h = 30 * p, v = 365 * p, m = o - n;
  if (g && m < 0) {
    const P = -m;
    return P < f ? "in <1m" : P < x ? `in ${Math.floor(P / f)}m` : P < p ? `in ${Math.floor(P / x)}h` : `in ${Math.floor(P / p)}d`;
  }
  const d = Math.max(0, m);
  if (d < f) return "just now";
  const S = s ? " ago" : "";
  return d < x ? `${Math.floor(d / f)}m${S}` : d < p ? `${Math.floor(d / x)}h${S}` : a === "year" ? d < h ? `${Math.floor(d / p)}d${S}` : d < v ? `${Math.floor(d / h)}mo${S}` : `${Math.floor(d / v)}y${S}` : `${Math.floor(d / p)}d${S}`;
}
const Er = "create";
function Ir(t) {
  const [e, n, o, ...s] = (t ?? "").split("/");
  if (e !== Er || !n || o === "" || s.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: Ue(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function le(t) {
  return String(t.description || "").trim();
}
function Ye(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function Ze(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function ue(t) {
  return Ye(t?.component?.create_ui);
}
function Lr(t) {
  return Ze(t?.component?.create_ui);
}
function be(t) {
  return Ye(t?.component?.manage_ui);
}
function Ge(t) {
  return Ze(t?.component?.manage_ui);
}
function Xe(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let Ee = 0;
function Ar(t) {
  t && (Ee += 1, t.setAttribute("submit-nonce", String(Ee)));
}
const Rr = { class: "kx-modal-head-icon" }, Mr = { class: "kx-modal-head-text" }, jr = { class: "kx-modal-head-title" }, Tr = {
  key: 0,
  class: "kx-2p-l"
}, Br = { class: "kx-cat-search" }, Or = {
  key: 0,
  class: "kx-cat-empty"
}, Fr = {
  key: 1,
  class: "kx-cat"
}, Nr = ["onClick"], Ur = { class: "kx-cat-ico" }, Hr = { class: "kx-cat-text" }, Vr = { class: "kx-cat-name" }, Kr = {
  key: 0,
  class: "kx-cat-desc"
}, qr = { class: "kx-2p-r" }, Wr = {
  key: 0,
  class: "kx-2p-r-head"
}, Yr = { class: "kx-2p-r-body" }, Zr = {
  key: 0,
  class: "kx-2p-r-note"
}, Gr = {
  key: 1,
  class: "kx-2p-r-note"
}, Xr = {
  key: 2,
  class: "kx-form"
}, Jr = { class: "kx-field-lbl" }, Qr = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, ta = ["onUpdate:modelValue"], ea = ["onUpdate:modelValue"], na = ["onUpdate:modelValue", "type", "placeholder"], oa = {
  key: 4,
  class: "kx-field-hint"
}, ra = {
  key: 5,
  class: "kx-field-hint"
}, aa = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, ia = /* @__PURE__ */ gt({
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
      customSaving: x,
      installError: p,
      customInstallHost: h,
      installSearchInput: v,
      typeSearch: m,
      filteredTypes: d,
      chooseType: S,
      closeInstall: P,
      focusInstallDialog: U,
      onCreate: B
    } = e.flow;
    return (at, Y) => (l(), O(r(zt), {
      visible: r(s),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: V(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Y[1] || (Y[1] = (L) => {
        L || r(P)();
      }),
      onShow: r(U)
    }, {
      header: T(() => [
        u("span", Rr, [
          D(r(R), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        u("span", Mr, [
          u("span", jr, C(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          Y[2] || (Y[2] = u("span", { class: "kx-modal-head-sub" }, "Configure an automation.", -1))
        ])
      ]),
      footer: T(() => [
        r(p) ? (l(), c("div", aa, C(r(p)), 1)) : $("", !0),
        D(r(G), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(x),
          onClick: r(P)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (l(), O(r(G), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(x) ? "Creating…" : "Create",
          loading: r(f) || r(x),
          disabled: r(f) || r(x),
          onClick: r(B)
        }, {
          icon: T(({ class: L }) => [
            D(r(R), {
              icon: "tabler:plus",
              class: V(L),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: T(() => [
        u("div", {
          class: V(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (l(), c("div", Tr, [
            u("div", Br, [
              D(r(R), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              bt(u("input", {
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": Y[0] || (Y[0] = (L) => Yn(m) ? m.value = L : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [re, r(m)]
              ])
            ]),
            r(d).length ? (l(), c("div", Fr, [
              (l(!0), c(K, null, rt(r(d), (L) => (l(), c("button", {
                key: L.id,
                class: V(["kx-cat-card", r(a)?.id === L.id && "sel"]),
                onClick: (F) => r(S)(L)
              }, [
                u("span", Ur, [
                  D(r(R), {
                    icon: L.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                u("span", Hr, [
                  u("span", Vr, C(L.title || L.name), 1),
                  r(le)(L) ? (l(), c("span", Kr, C(r(le)(L)), 1)) : $("", !0)
                ]),
                D(r(R), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, Nr))), 128))
            ])) : (l(), c("div", Or, "No setups match “" + C(r(m)) + "”.", 1))
          ])) : $("", !0),
          u("div", qr, [
            r(n) ? (l(), c("div", Wr, "Setup")) : $("", !0),
            u("div", Yr, [
              r(a) ? (l(), c(K, { key: 1 }, [
                r(ue)(r(a)) ? (l(), c("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: h,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (l(), c("div", Xr, [
                  (l(!0), c(K, null, rt(r(o), ([L, F]) => (l(), c("label", {
                    key: L,
                    class: "kx-field"
                  }, [
                    u("span", Jr, [
                      st(C(F.title || L) + " ", 1),
                      r(to)(r(a), L) ? (l(), c("span", Qr, "*")) : $("", !0)
                    ]),
                    F.enum ? (l(), O(r(Jn), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(g)[L],
                      options: r(eo)(r(a), L, F),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": F.title || L,
                      "onUpdate:modelValue": (H) => r(g)[L] = H
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : F.type === "boolean" ? bt((l(), c("input", {
                      key: 1,
                      "onUpdate:modelValue": (H) => r(g)[L] = H,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, ta)), [
                      [Fe, r(g)[L]]
                    ]) : F.type === "number" || F.type === "integer" ? bt((l(), c("input", {
                      key: 2,
                      "onUpdate:modelValue": (H) => r(g)[L] = H,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ea)), [
                      [
                        re,
                        r(g)[L],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : bt((l(), c("input", {
                      key: 3,
                      "onUpdate:modelValue": (H) => r(g)[L] = H,
                      class: "kx-input",
                      type: r(no)(F),
                      placeholder: F.description || ""
                    }, null, 8, na)), [
                      [Zn, r(g)[L]]
                    ]),
                    F.description && !(F.type !== "boolean" && !F.enum) ? (l(), c("span", oa, C(F.description), 1)) : F.description && F.enum ? (l(), c("span", ra, C(F.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (l(), c("div", Gr, "This automation needs no configuration."))
              ], 64)) : (l(), c("p", Zr, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), sa = {
  key: 0,
  class: "kx-metrics"
}, la = { class: "kx-metric-k" }, ua = ["title"], da = {
  key: 1,
  class: "kx-metric-details"
}, ca = { class: "kx-metrics kx-metrics-detail" }, ba = { class: "kx-metric-k" }, pa = ["title"], fa = /* @__PURE__ */ gt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (l(), c(K, null, [
      t.face.length ? (l(), c("div", sa, [
        (l(!0), c(K, null, rt(t.face, (o) => (l(), c("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (l(), O(r(R), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          u("span", la, C(o.label), 1),
          u("span", {
            class: "kx-metric-v",
            title: o.title
          }, C(o.value), 9, ua)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (l(), c("details", da, [
        n[0] || (n[0] = u("summary", { class: "kx-metric-more" }, "Details", -1)),
        u("div", ca, [
          (l(!0), c(K, null, rt(t.detail, (o) => (l(), c("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (l(), O(r(R), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            u("span", ba, C(o.label), 1),
            u("span", {
              class: "kx-metric-v",
              title: o.title
            }, C(o.value), 9, pa)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), ma = /* @__PURE__ */ new Set(["pause", "resume"]), ga = /* @__PURE__ */ new Set(["reconfigure"]), Ie = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), oe = {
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
function Je(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function va(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Le(t) {
  return { label: va(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function Qe(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function tn(t) {
  const e = [...Qe(t)], n = !!be(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: Je(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function en(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function nn(t) {
  const e = [];
  if (t.runNow) {
    const o = oe[t.runNow] || oe.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (ma.has(o) || o === t.runNow || t.runNow !== "run_now" && Ie.has(o) || ga.has(o) || n.has(o)) continue;
    n.add(o);
    const s = t.runNow === "run_now" && Ie.has(o) ? { ...Le(o), group: "run" } : oe[o] || Le(o);
    e.push({ method: o, ...s, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const ha = ["run", "recovery", "edit", "delete"], ya = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function ka(t) {
  return ha.map((e) => ({ group: e, label: ya[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function _a(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const xa = ["aria-label"], wa = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, $a = ["data-testid", "aria-label", "disabled", "onClick"], Ca = { class: "kx-menu-item-body" }, Sa = { class: "kx-menu-item-label" }, Pa = { class: "kx-menu-item-desc" }, on = /* @__PURE__ */ gt({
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
    const n = t, o = e, s = A(!1), a = A(null), g = I(() => ka(n.items));
    function f() {
      s.value = !s.value;
    }
    function x() {
      s.value = !1;
    }
    function p(h) {
      n.disabled || h.disabled || (x(), o("select", h.method));
    }
    return (h, v) => (l(), c("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      D(r(G), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: V(["kx-menu-trigger", s.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": s.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: T(({ class: m }) => [
          D(r(R), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: V(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      D(so, {
        open: s.value,
        "onUpdate:open": v[0] || (v[0] = (m) => s.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: T(() => [
          u("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (l(!0), c(K, null, rt(g.value, (m, d) => (l(), c(K, {
              key: m.group
            }, [
              m.label ? (l(), c("div", {
                key: 0,
                class: V(["kx-menu-group", d === 0 && "is-first"])
              }, C(m.label), 3)) : d > 0 ? (l(), c("div", wa)) : $("", !0),
              (l(!0), c(K, null, rt(m.items, (S) => (l(), c("button", {
                key: S.method,
                type: "button",
                role: "menuitem",
                class: V(["kx-menu-item", [S.danger && "is-danger", S.warn && "is-warn"]]),
                "data-testid": `action-${S.method}`,
                "aria-label": r(_a)(S, t.name),
                disabled: t.disabled || S.disabled || t.busy && S.kind === "call",
                onClick: (P) => p(S)
              }, [
                D(r(R), {
                  icon: S.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", Ca, [
                  u("span", Sa, [
                    st(C(S.label) + " ", 1),
                    S.warn ? (l(), O(r(R), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  u("span", Pa, C(S.description), 1)
                ])
              ], 10, $a))), 128))
            ], 64))), 128))
          ], 8, xa)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), Da = {
  "aria-label": "History",
  class: "kx-history"
}, za = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, Ea = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, Ia = {
  key: 0,
  class: "kx-dnote"
}, La = { class: "kx-history-head" }, Aa = ["datetime"], Ra = { class: "kx-history-state" }, Ma = { class: "kx-history-kv" }, ja = { class: "kx-dfact-k" }, Ta = ["aria-label"], Ba = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Oa = { class: "kx-history-v" }, Fa = { class: "kx-history-v" }, Na = ["href"], Ua = {
  key: 0,
  class: "kx-dmsg is-err"
}, Ha = {
  key: 1,
  class: "kx-dmsg is-err"
}, Va = /* @__PURE__ */ gt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = A([]), a = A([]), g = A([]), f = A(""), x = A(""), p = A(!1), h = A("");
    let v = 0;
    function m() {
      s.value = [], a.value = [], g.value = [], f.value = "", x.value = "";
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
    function U(i) {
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
    const B = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function at(i) {
      if (typeof i == "string")
        try {
          const y = new URL(i);
          if (y.protocol === "https:" || y.protocol === "http:") return y.href;
        } catch {
          return;
        }
    }
    const Y = I(() => [
      ...s.value.map((i) => ({
        key: L(i),
        at: i.round_at,
        state: i.state,
        account: P(i),
        role: "Run by",
        authorizer: i.evidence?.identity?.authorized_by ? S(i, i.evidence.identity.authorized_by) : void 0,
        error: F(i.error),
        workflowRun: i.workflow_run,
        sourceLink: at(i.source_url)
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
    function L(i) {
      return JSON.stringify([i.drive_key, i.round_token, i.source_port, i.item_key, i.identity_key]);
    }
    function F(i) {
      return ot(i, typeof i == "string" ? i : "");
    }
    async function H(i, y, k = "") {
      const { data: j } = await pt.get(
        "/api/v1/automations/" + encodeURIComponent(i) + "/history",
        { params: { kind: y, page_size: 25, ...k ? { page_token: k } : {} } }
      );
      if (!j.success || j.kind !== y || !Array.isArray(j.entries)) throw new Error(j.error?.message || "Could not read execution history");
      if (j.next_page_token && j.next_page_token === k) throw new Error("History page repeats its cursor");
      return j;
    }
    async function X(i, y) {
      const k = /* @__PURE__ */ new Map();
      function j(q) {
        q && (q.kind === "user" || q.kind === "group") && k.set(q.kind + ":" + q.id, { type: q.kind, id: q.id });
      }
      for (const q of i)
        j(q.evidence?.identity?.principal), j(q.evidence?.identity?.authorized_by);
      for (const q of y)
        q.initiation && j({ kind: "user", id: q.initiation.actor_id });
      return lo([...k.values()]);
    }
    function it(i) {
      m(), h.value = ot(i, "Could not read execution history"), o("error", { message: h.value, error: i });
    }
    async function Z() {
      const i = ++v, y = n.root;
      if (m(), h.value = "", p.value = !1, !!y) {
        p.value = !0;
        try {
          const [k, j] = await Promise.all([H(y, "deliveries"), H(y, "controls")]), q = await X(k.entries, j.entries);
          if (i !== v) return;
          s.value = k.entries, a.value = j.entries, g.value = q, f.value = k.next_page_token || "", x.value = j.next_page_token || "";
        } catch (k) {
          i === v && it(k);
        } finally {
          i === v && (p.value = !1);
        }
      }
    }
    async function nt() {
      if (p.value || !f.value && !x.value) return;
      const i = v, y = n.root;
      p.value = !0, h.value = "";
      try {
        const [k, j] = await Promise.all([
          f.value ? H(y, "deliveries", f.value) : null,
          x.value ? H(y, "controls", x.value) : null
        ]), q = [...s.value, ...k?.entries || []], N = [...a.value, ...j?.entries || []], z = await X(q, N);
        if (i !== v) return;
        s.value = q, a.value = N, g.value = z, f.value = k?.next_page_token || "", x.value = j?.next_page_token || "";
      } catch (k) {
        i === v && it(k);
      } finally {
        i === v && (p.value = !1);
      }
    }
    return Et(() => n.root, () => {
      Z();
    }, { immediate: !0 }), de(() => {
      v += 1;
    }), (i, y) => (l(), c("section", Da, [
      y[3] || (y[3] = u("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      p.value ? (l(), c("p", za, "Loading history…")) : $("", !0),
      h.value ? (l(), c("p", Ea, C(h.value), 1)) : (l(), c(K, { key: 2 }, [
        !p.value && !Y.value.length ? (l(), c("p", Ia, "No history yet.")) : $("", !0),
        (l(!0), c(K, null, rt(Y.value, (k) => (l(), c("article", {
          key: k.key,
          class: "kx-history-entry"
        }, [
          u("div", La, [
            u("time", {
              class: "kx-history-meta",
              datetime: k.at
            }, C(r(mt)(k.at, { future: !0 })), 9, Aa),
            u("span", Ra, C(U(k.state)), 1)
          ]),
          u("dl", Ma, [
            u("dt", ja, C(k.role), 1),
            u("dd", {
              class: "kx-history-v",
              "aria-label": k.role
            }, C(k.account), 9, Ta),
            k.authorizer ? (l(), c(K, { key: 0 }, [
              y[0] || (y[0] = u("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              u("dd", Ba, C(k.authorizer), 1)
            ], 64)) : $("", !0),
            k.workflowRun ? (l(), c(K, { key: 1 }, [
              y[1] || (y[1] = u("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              u("dd", Oa, C(B[k.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            k.sourceLink ? (l(), c(K, { key: 2 }, [
              y[2] || (y[2] = u("dt", { class: "kx-dfact-k" }, "Source", -1)),
              u("dd", Fa, [
                u("a", {
                  href: k.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Na)
              ])
            ], 64)) : $("", !0)
          ]),
          k.error ? (l(), c("p", Ua, C(k.error), 1)) : $("", !0),
          k.workflowRun?.error ? (l(), c("p", Ha, C(k.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        f.value || x.value ? (l(), O(r(G), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: p.value,
          onClick: nt
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function xt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ot(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ka(t) {
  return xt(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function qa(t) {
  if (!xt(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Ot(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!xt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Wa(t) {
  if (!xt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(qa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!xt(e) || e.state !== "awaiting_adoption" || !Ot(e.unresolved) || !Ot(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || xt(n) && Ot(n.count) && (n.last_error === void 0 || Ka(n.last_error));
}
const rn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Kt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Ft(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function Ae(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ya(t) {
  const e = Kt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((s) => (s.phase || "") in rn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Ft)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((s) => s.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((s) => s.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((s) => !Ft(s) && s.phase === "pending" && !Ae(s))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((s) => !Ft(s) && s.source_kind !== "reconcile");
  return o.length && o.every(Ae) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function Za(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = Kt(t);
  for (const o of n) {
    const s = rn[o.phase || ""];
    if (s) return s;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function Ga(t) {
  const e = Kt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const s = Dt(t).next;
  s && n.push({ label: "Next run", value: s, time: !0 });
  const a = e.reduce((g, f) => g + (f.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function Dt(t) {
  const e = Kt(t), n = e.map((s) => s.last_run_at).filter((s) => typeof s == "string" && !!s).sort().at(-1), o = e.filter((s) => !Ft(s)).map((s) => s.next_run_at).filter((s) => typeof s == "string" && !!s).sort()[0];
  return { last: n, next: o };
}
const Xa = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function Ja(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Qa(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function ti(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function ei(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? mt(n, { future: !0 }) || n : t.type === "text" ? ti(n) : n;
}
function an(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function ni(t) {
  return an(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const oi = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function ri(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of oi)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function sn(t) {
  return /reason/i.test(t);
}
function ai(t, e) {
  return sn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && an(e);
}
function ii(t, e) {
  const n = Qa(t.label || Ja(t.key));
  if (sn(t.key)) {
    const { text: a, title: g } = ri(String(e));
    return { label: n, value: a, title: g, icon: t.icon };
  }
  const { text: o, title: s } = ni(ei(t, e));
  return { label: n, value: o, title: s, icon: t.icon };
}
function Vt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const s = [];
  for (const a of t) {
    if (!a?.key || Xa.has(a.key) || a.role === "subtitle") continue;
    const g = o[a.key];
    g == null || g === "" || a.hidden || a.hide_zero && g === 0 || ai(a, g) === n && s.push(ii(a, g));
  }
  return s;
}
function pe(t) {
  return String(t?.status || "").toLowerCase();
}
function si(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function ln(t) {
  const e = pe(t);
  return e === "completed" || e === "failed";
}
function fe(t) {
  const e = pe(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !si(t.last_error);
}
function un(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? fe(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function dn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const s = Ya(n);
  if (s) return s;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = pe(t);
  return fe(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function cn(t) {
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
function bn(t, e) {
  const n = (t || []).find((s) => s?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function pn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, s, a;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await pt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Wa(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), s = f.delivery_failures, f.legacy_adoption) {
      const { state: x, unresolved: p, dependency_blocked: h } = f.legacy_adoption;
      a = { state: x, unresolved: p, dependency_blocked: h };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: s, legacy_adoption: a };
}
const li = ["aria-label"], ui = { class: "kx-drawer-head" }, di = { class: "kx-ficon" }, ci = { class: "kx-drawer-id" }, bi = ["title"], pi = { class: "kx-drawer-sub" }, fi = { class: "kx-drawer-controls" }, mi = {
  class: "kx-tabs",
  role: "tablist"
}, gi = ["aria-selected", "data-testid", "onClick"], vi = { class: "kx-drawer-body" }, hi = {
  key: 0,
  class: "kx-dsec"
}, yi = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, ki = { class: "kx-errcard-head" }, _i = { class: "kx-errcard-cause" }, xi = { class: "kx-dgrid" }, wi = { class: "kx-dfact-k" }, $i = { class: "kx-dfact-v" }, Ci = {
  key: 1,
  class: "kx-dsub"
}, Si = { class: "kx-metrics" }, Pi = { class: "kx-metric-k" }, Di = ["title"], zi = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Ei = {
  key: 2,
  class: "kx-dnote"
}, Ii = {
  key: 2,
  class: "kx-dsec"
}, Li = { class: "kx-dgrid" }, Ai = { class: "kx-dfact" }, Ri = { class: "kx-dfact-v" }, Mi = { class: "kx-dfact" }, ji = { class: "kx-dfact-v" }, Ti = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v" }, Oi = {
  key: 0,
  class: "kx-dsub"
}, Fi = /* @__PURE__ */ gt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {}
  },
  emits: ["close", "action", "recover", "changed"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = A("overview"), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], g = I(() => n.automation.title || n.automation.id), f = I(() => n.automation.icon || n.type?.icon || "tabler:bolt"), x = I(() => n.type?.title || "Automation"), p = I(() => n.automation.public_state), h = I(() => tn(n.type)), v = I(() => nn(h.value)), m = I(() => h.value.declared.includes("status")), d = A(null);
    let S = 0;
    async function P(N) {
      const z = ++S;
      if (!N || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const E = await pn(N);
      z === S && n.automation.id === N && (d.value = E);
    }
    Et(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([N]) => {
      P(N).catch((z) => ae.handleError("other", { message: String(z) }));
    }, { immediate: !0 });
    const U = I(() => dn(p.value, m.value, d.value, n.automation.availability)), B = I(() => U.value.kind === "off"), at = I(() => ln(p.value)), Y = I(() => (h.value.declared.includes("pause") || h.value.declared.includes("resume")) && !at.value), L = I(() => fe(p.value)), F = I(() => en(h.value.declared)), H = I(() => {
      if (n.automation.availability) return un(p.value, n.automation.availability)?.text || "";
      const N = Za(d.value);
      if (N) return N;
      const z = typeof p.value?.last_error == "string" ? p.value.last_error.trim() : "";
      return L.value ? z : "";
    }), X = I(() => bn(n.type?.public_state_schema?.fields, p.value)), it = I(() => {
      const N = n.type?.public_state_schema?.fields;
      return [...Vt(N, p.value, !1), ...Vt(N, p.value, !0)];
    }), Z = I(() => {
      const N = p.value, z = [];
      X.value && z.push({ label: "When", value: X.value });
      const E = Ga(d.value);
      !d.value?.legacy_adoption && N?.next_run_at && !E.some((dt) => dt.label === "Next run") && z.push({ label: "Next run", value: mt(N.next_run_at, { future: !0 }) });
      for (const dt of E)
        z.push({ label: dt.label, value: dt.time ? mt(dt.value, { future: !0 }) : dt.value });
      return z;
    }), nt = I(() => {
      const N = d.value?.drives.flatMap((E) => typeof E.last_round_at == "string" ? [E.last_round_at] : []) || [], z = d.value?.delivery_failures?.last_error?.at;
      return z && N.push(z), N.sort().at(-1) || p.value?.last_run_at;
    }), i = I(() => d.value?.delivery_failures), y = I(() => {
      const N = i.value?.last_error;
      return N ? `${N.code}: ${N.message}` : p.value?.last_error;
    }), k = I(() => be(n.type)), j = I(() => Xe(n.automation, n.type)), q = I(() => ({ location: Ge(n.type) }));
    return Et(() => n.automation.id, () => {
      s.value = "overview";
    }), (N, z) => (l(), c(K, null, [
      u("div", {
        class: "kx-drawer-scrim",
        onClick: z[0] || (z[0] = (E) => o("close"))
      }),
      u("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        u("header", ui, [
          u("span", di, [
            D(r(R), {
              icon: f.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("div", ci, [
            u("div", {
              class: "kx-drawer-name",
              title: g.value
            }, C(g.value), 9, bi),
            u("div", pi, C(x.value), 1)
          ]),
          D(r(ce), {
            severity: r(cn)(U.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: T(() => [
              U.value.kind === "live" ? (l(), O(r(R), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : $("", !0),
              st(" " + C(U.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          u("div", fi, [
            Y.value ? (l(), O(r(G), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${B.value ? "Resume" : "Pause"} ${g.value}`,
              title: B.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: z[1] || (z[1] = (E) => !t.automation.deleting_at && o("action", B.value ? "resume" : "pause"))
            }, {
              icon: T(({ class: E }) => [
                D(r(R), {
                  icon: B.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: V(E)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : $("", !0),
            D(on, {
              items: v.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: z[2] || (z[2] = (E) => !t.automation.deleting_at && o("action", E))
            }, null, 8, ["items", "name", "disabled"]),
            D(r(G), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: z[3] || (z[3] = (E) => o("close"))
            }, {
              icon: T(({ class: E }) => [
                D(r(R), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: V(E)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        u("nav", mi, [
          (l(), c(K, null, rt(a, (E) => u("button", {
            key: E.id,
            type: "button",
            role: "tab",
            class: V(["kx-tab", s.value === E.id && "is-active"]),
            "aria-selected": s.value === E.id,
            "data-testid": `drawer-tab-${E.id}`,
            onClick: (dt) => s.value = E.id
          }, [
            D(r(R), {
              icon: E.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            st(" " + C(E.label), 1)
          ], 10, gi)), 64))
        ]),
        u("div", vi, [
          s.value === "overview" ? (l(), c("section", hi, [
            H.value ? (l(), c("div", yi, [
              u("div", ki, [
                D(r(R), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                u("span", null, C(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              u("p", _i, C(H.value), 1),
              F.value ? (l(), O(r(G), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[4] || (z[4] = (E) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: T(({ class: E }) => [
                  D(r(R), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: V(E)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            u("div", xi, [
              (l(!0), c(K, null, rt(Z.value, (E) => (l(), c("div", {
                key: E.label,
                class: "kx-dfact"
              }, [
                u("span", wi, C(E.label), 1),
                u("strong", $i, C(E.value), 1)
              ]))), 128))
            ]),
            it.value.length ? (l(), c("div", Ci, [
              z[9] || (z[9] = u("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              u("div", Si, [
                (l(!0), c(K, null, rt(it.value, (E) => (l(), c("span", {
                  key: E.label,
                  class: "kx-metric"
                }, [
                  E.icon ? (l(), O(r(R), {
                    key: 0,
                    icon: E.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  u("span", Pi, C(E.label), 1),
                  u("span", {
                    class: "kx-metric-v",
                    title: E.title
                  }, C(E.value), 9, Di)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : s.value === "config" ? (l(), c("section", zi, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (l(), O(Ht, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: z[5] || (z[5] = (E) => o("changed"))
            }, null, 8, ["attrs"])) : $("", !0),
            k.value && !t.automation.deleting_at ? (l(), O(Ht, {
              key: 1,
              class: "kx-manage-host",
              tag: k.value,
              config: j.value,
              meta: q.value,
              onChange: z[6] || (z[6] = (E) => o("changed")),
              onClose: z[7] || (z[7] = (E) => s.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (l(), c("div", Ei, "This automation type declares no settings view."))
          ])) : (l(), c("section", Ii, [
            u("div", Li, [
              u("div", Ai, [
                z[10] || (z[10] = u("span", { class: "kx-dfact-k" }, "Last run", -1)),
                u("strong", Ri, C(nt.value ? r(mt)(nt.value, { future: !0 }) : "Never"), 1)
              ]),
              u("div", Mi, [
                z[11] || (z[11] = u("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                u("strong", ji, C(i.value?.count ? "Failed delivery" : p.value?.status || "—"), 1)
              ]),
              u("div", Ti, [
                z[12] || (z[12] = u("span", { class: "kx-dfact-k" }, "Failed deliveries", -1)),
                u("strong", Bi, C(i.value?.count ?? 0), 1)
              ])
            ]),
            typeof y.value == "string" && y.value.trim() ? (l(), c("div", Oi, [
              z[13] || (z[13] = u("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              u("p", {
                class: V(["kx-dmsg", L.value || i.value?.count ? "is-err" : "is-ok"])
              }, C(y.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (l(), O(Va, {
              key: 1,
              root: t.automation.id,
              onError: z[8] || (z[8] = (E) => r(ae).handleError("other", { message: E.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ])
      ], 8, li)
    ], 64));
  }
});
function Ni(t) {
  const e = A(!1), n = A(null), o = A({}), s = A(!1), a = A(!1), g = A(""), f = A(null), x = A(null);
  let p = null;
  const h = A(""), v = I(() => t.types.value.filter(
    (i) => i.installable !== !1 && Object.entries(t.inputPreset.value).every(([y, k]) => {
      const j = i.inputs?.properties?.[y];
      return !!j && (!j.enum || typeof k == "string" && j.enum.includes(k));
    })
  )), m = I(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = I(() => n.value ? oo(n.value).filter(([i]) => !(i in t.inputPreset.value)) : []), S = I(() => {
    const i = h.value.trim().toLowerCase();
    return i ? v.value.filter(
      (y) => (y.title || "").toLowerCase().includes(i) || (y.name || "").toLowerCase().includes(i) || le(y).toLowerCase().includes(i)
    ) : v.value;
  });
  function P(i) {
    X(), h.value = "", n.value = i || null, o.value = i ? { ...xe(i), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, ne(Y);
  }
  function U(i) {
    X(), n.value = i, o.value = { ...xe(i), ...t.inputPreset.value }, g.value = "", ne(Y);
  }
  function B() {
    X(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function at() {
    !m.value || n.value || ne(() => x.value?.focus({ preventScroll: !0 }));
  }
  async function Y() {
    const i = n.value, y = ue(i);
    if (!(!y || !i || !f.value))
      try {
        if (await Qn(y, { timeoutMs: 8e3 }), n.value?.id !== i.id || !f.value) return;
        const k = document.createElement(y);
        k.setAttribute("type-id", i.id), k.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && k.setAttribute("parent-id", t.effectiveParentId.value), k.setAttribute("embedded", "true"), k.addEventListener("automation-installed", H), k.addEventListener("submit-state", L), f.value.innerHTML = "", f.value.appendChild(k), p = k;
      } catch (k) {
        const j = Lr(i);
        g.value = `Failed to load setup UI (${y}${j ? ` at ${j}` : ""}): ` + (k instanceof Error ? k.message : String(k));
      }
  }
  function L(i) {
    a.value = !!i.detail?.saving;
  }
  function F() {
    ue(n.value) ? Ar(p) : nt();
  }
  async function H(i) {
    const y = i.detail;
    if (y?.success === !1) {
      g.value = y?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: y?.id });
      return;
    }
    B(), await t.reload();
  }
  function X() {
    p && (p.removeEventListener("automation-installed", H), p.removeEventListener("submit-state", L), p.remove(), p = null), f.value && (f.value.innerHTML = "");
  }
  function it() {
    const i = t.preferredTypeId.value;
    return i ? v.value.find((y) => y.id === i) : void 0;
  }
  function Z() {
    P(it());
  }
  async function nt() {
    const i = n.value;
    if (!i) return;
    const y = ro(i, o.value);
    if (y) {
      g.value = y;
      return;
    }
    s.value = !0, g.value = "";
    try {
      const { data: k } = await pt.post("/api/v1/automations", {
        type: i.id,
        input: ao(i, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (k?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: k.id });
          return;
        }
        B(), await t.reload();
      } else
        g.value = ot({ response: { data: k } }, "install failed");
    } catch (k) {
      g.value = ot(k, "install failed");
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
    installSearchInput: x,
    typeSearch: h,
    filteredTypes: S,
    openInstall: P,
    openPreferredInstall: Z,
    chooseType: U,
    closeInstall: B,
    focusInstallDialog: at,
    onCreate: F,
    unmountCustomInstallUi: X
  };
}
function Ui({ automations: t, types: e, query: n, drawerId: o }) {
  const s = I(() => {
    const i = {};
    for (const y of e.value) i[y.id] = y;
    return i;
  }), a = I(() => {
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
  function x(i) {
    return i.icon ? i.icon : f(i)?.icon || "tabler:bolt";
  }
  function p(i) {
    return Qe(f(i));
  }
  function h(i, y) {
    return p(i).has(y);
  }
  function v(i) {
    return Je(p(i));
  }
  function m(i) {
    return nn(tn(f(i)));
  }
  function d(i) {
    return en(p(i));
  }
  function S(i) {
    return be(f(i));
  }
  function P(i) {
    return Ge(f(i));
  }
  function U(i) {
    return i ? Xe(i, f(i)) : {};
  }
  function B(i) {
    return i.public_state;
  }
  function at(i) {
    return Vt(f(i)?.public_state_schema?.fields, B(i), !1);
  }
  function Y(i) {
    return Vt(f(i)?.public_state_schema?.fields, B(i), !0);
  }
  function L(i) {
    return ln(B(i));
  }
  function F(i) {
    return un(B(i), i.availability);
  }
  function H(i) {
    return dn(B(i), h(i, "status"), i.drive_status, i.availability);
  }
  function X(i) {
    return H(i).kind === "off";
  }
  function it(i) {
    return bn(f(i)?.public_state_schema?.fields, B(i));
  }
  const Z = I(() => t.value.find((i) => i.id === o.value) || null), nt = I(() => Z.value ? f(Z.value) : void 0);
  return {
    typeById: s,
    filtered: a,
    pretty: g,
    typeFor: f,
    iconFor: x,
    declaredActions: p,
    hasAction: h,
    runNowFor: v,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: S,
    manageLocation: P,
    manageConfig: U,
    statusFor: B,
    metrics: at,
    detailMetrics: Y,
    isTerminal: L,
    rowMessage: F,
    statusOf: H,
    isPaused: X,
    subtitleLine: it,
    drawerAutomation: Z,
    drawerType: nt
  };
}
function Hi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let s = 0;
  const a = /* @__PURE__ */ new Map();
  function g(v, m) {
    const d = m.meta, S = t.value.find((P) => P.id === v);
    S && (S.public_state = { ...S.public_state || {}, ...d }, typeof d.title == "string" && (S.title = d.title), typeof d.comment == "string" && (S.description = d.comment), f(v).catch((P) => ae.handleError("other", { message: String(P) })));
  }
  async function f(v) {
    if (!t.value.some((P) => P.id === v && P.drive_status)) return;
    const m = Symbol(v);
    a.set(v, m);
    const d = await pn(v);
    if (a.get(v) !== m) return;
    a.delete(v);
    const S = t.value.find((P) => P.id === v);
    S && (S.drive_status = d);
  }
  function x(v) {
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
      const S = t.value.find((U) => U.id === d), P = No(d, (U) => g(d, U), S ? x(S) : void 0);
      if (o.delete(d), !!P) {
        if (m !== s || !t.value.some((U) => U.id === d)) {
          P();
          continue;
        }
        n.set(d, P);
      }
    }
  }
  return { syncRealtimeSubscriptions: h, clearRealtimeSubscriptions: p, refreshDriveStatus: f };
}
function Vi() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Ki({ automations: t, types: e, loading: n, error: o, parentId: s, syncRealtimeSubscriptions: a }) {
  async function g() {
    try {
      const { data: h } = await pt.get("/api/v1/automations/types");
      e.value = h?.success ? h.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const f = Vi();
  async function x() {
    const h = f();
    n.value = !0, o.value = "";
    try {
      const { data: v } = await pt.get("/api/v1/automations", { params: { class: "automation", parent_id: s() } });
      if (!v?.success) throw new Error(ot(v?.error, "failed to load automations"));
      if (!h()) return;
      t.value = v.automations || [], a();
    } catch (v) {
      if (!h()) return;
      a(), o.value = ot(v, "failed to load automations");
    } finally {
      h() && (n.value = !1);
    }
  }
  async function p() {
    await g(), await x();
  }
  return { fetchTypes: g, fetchAutomations: x, reload: p };
}
function qi(t, e, n) {
  async function o(s) {
    t.value = s.id, e.value = "";
    try {
      const { data: a } = await pt.get(`/api/v1/automations/${encodeURIComponent(s.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(s).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), x = URL.createObjectURL(f), p = document.createElement("a");
      p.href = x, p.download = `${g}.automation.json`, document.body.appendChild(p), p.click(), p.remove(), URL.revokeObjectURL(x);
    } catch (a) {
      e.value = ot(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Wi = { class: "kx" }, Yi = {
  key: 0,
  class: "kx-head"
}, Zi = { class: "kx-head-icon" }, Gi = { class: "kx-head-actions" }, Xi = { class: "kx-count" }, Ji = { class: "kx-search" }, Qi = {
  key: 1,
  class: "kx-err"
}, ts = {
  key: 2,
  class: "kx-body"
}, es = {
  key: 0,
  class: "kx-loading"
}, ns = {
  key: 1,
  class: "kx-empty"
}, os = { class: "kx-empty-ico" }, rs = {
  key: 2,
  class: "kx-empty"
}, as = {
  key: 3,
  class: "kx-list"
}, is = ["aria-label", "onClick", "disabled"], ss = { class: "kx-ficon" }, ls = { class: "kx-id" }, us = ["title"], ds = { class: "kx-sub" }, cs = { key: 0 }, bs = { key: 1 }, ps = { key: 2 }, fs = { class: "kx-actions" }, ms = {
  key: 0,
  class: "kx-rowfoot"
}, gs = ["title"], vs = { class: "kx-modal-head-icon" }, hs = { class: "kx-modal-head-text" }, ys = { class: "kx-modal-head-title" }, ks = { class: "kx-modal-head-sub" }, _s = { class: "kx-modal-body" }, xs = { class: "kx-modal-head-icon" }, ws = { class: "kx-modal-head-text" }, $s = { class: "kx-modal-head-title" }, Cs = { class: "kx-modal-head-sub" }, Ss = { class: "kx-modal-body" }, Ps = { class: "kx-modal-body" }, Ds = {
  key: 0,
  class: "kx-delopts"
}, zs = ["onUpdate:modelValue"], Es = { class: "kx-delopt-copy" }, Is = { class: "kx-delopt-t" }, Ls = {
  key: 0,
  class: "kx-delopt-d"
}, As = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, Rs = /* @__PURE__ */ gt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = A([]), o = A([]), s = A(!1), a = A(""), g = A(""), f = A(""), x = /* @__PURE__ */ new Map(), p = A(""), h = A(""), v = Ui({ automations: n, types: o, query: g, drawerId: h }), {
      filtered: m,
      pretty: d,
      typeFor: S,
      iconFor: P,
      hasAction: U,
      actionItemsFor: B,
      recoverFor: at,
      manageTag: Y,
      manageLocation: L,
      manageConfig: F,
      metrics: H,
      detailMetrics: X,
      isTerminal: it,
      rowMessage: Z,
      statusOf: nt,
      isPaused: i,
      subtitleLine: y,
      drawerAutomation: k,
      drawerType: j
    } = v, q = Hi(n, S), { syncRealtimeSubscriptions: N, clearRealtimeSubscriptions: z, refreshDriveStatus: E } = q, dt = qi(p, a, d), { exportAutomation: fn } = dt, ft = Hn(), mn = Vn(), $t = I(() => ft.value?.mode === "create"), qt = I(() => ft.value?.mode === "component"), gn = io(ft), me = I(() => String(ft.value?.componentId || "").trim()), Wt = I(() => Ir(ft.value?.route)), ge = I(() => Wt.value?.typeId || String(ft.value?.typeId || "").trim()), vn = I(() => me.value || gn.value), hn = Ki({
      automations: n,
      types: o,
      loading: s,
      error: a,
      parentId: () => me.value || void 0,
      syncRealtimeSubscriptions: N
    }), { fetchAutomations: vt, reload: Yt } = hn, ht = Ni({
      types: o,
      createMode: $t,
      componentMode: qt,
      effectiveParentId: vn,
      preferredTypeId: ge,
      inputPreset: I(() => Wt.value?.input ?? Ue(ft.value?.input)),
      emitHost: (_, w) => mn(_, w),
      reload: () => Yt()
    });
    Et([Wt, () => o.value.some((_) => _.id === ge.value)], ([_, w]) => {
      _ && w && ht.openPreferredInstall();
    }, { immediate: !0 });
    const lt = A(null), Bt = A({}), Ct = A(!1), yt = A(""), tt = A(null), ct = A(null);
    function yn(_) {
      ct.value = _;
    }
    function ve() {
      ct.value = null;
    }
    function kn(_) {
      const w = _?.id || "";
      return {
        resource_id: w,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(w)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(w)}`,
        title: _ ? d(_) : ""
      };
    }
    function he(_, w) {
      if (!_.deleting_at)
        switch (w) {
          case "reconfigure":
            Dn(_);
            break;
          case "share":
            yn(_);
            break;
          case "export":
            fn(_);
            break;
          case "delete":
            Gt(_);
            break;
          default:
            Zt(_, w);
        }
    }
    function ye(_) {
      if (_.deleting_at) return;
      const w = at(_);
      w && Zt(_, w);
    }
    function _n(_) {
      h.value = _.id, vt();
    }
    function xn() {
      h.value = "";
    }
    function wn(_) {
      const w = k.value;
      w && he(w, _);
    }
    function $n() {
      const _ = k.value;
      _ && ye(_);
    }
    async function Zt(_, w) {
      if (_.deleting_at || f.value) return;
      f.value = _.id, a.value = "";
      const b = S(_)?.controls?.some((et) => et.name === w) === !0, W = `${_.id}:${w}`, ke = b ? x.get(W) || crypto.randomUUID() : "";
      b && x.set(W, ke);
      try {
        const { data: et } = await pt.post(
          `/api/v1/automations/${_.id}/actions/${w}`,
          b ? { request_id: ke } : {}
        );
        if (!et?.success) {
          a.value = ot({ response: { data: et } }, `${w} failed`);
          return;
        }
        if (b && et.result?.state === "succeeded" && x.delete(W), et.result && typeof et.result == "object") {
          const { success: Qt, ...En } = et.result;
          _.public_state = { ..._.public_state || {}, ...En };
        }
        if (_.drive_status?.drives?.length)
          await E(_.id);
        else if (w === "pause" || w === "resume") {
          const Qt = typeof et.result?.paused == "boolean" ? et.result.paused : w === "pause";
          _.public_state = {
            ..._.public_state || {},
            enabled: !Qt,
            status: et.result?.status || (Qt ? "paused" : "active")
          };
        }
      } catch (et) {
        a.value = ot(et, `${w} failed`);
      } finally {
        f.value = "";
      }
    }
    async function Cn(_) {
      await Zt(_, i(_) ? "resume" : "pause");
    }
    function Gt(_) {
      lt.value = _, yt.value = "";
      const w = S(_), b = {};
      for (const W of w?.delete_options || []) b[W.key] = !!W.default;
      Bt.value = b;
    }
    function Xt(_) {
      return _ ? S(_)?.delete_options || [] : [];
    }
    function Sn(_) {
      tt.value = null, Gt(_);
    }
    async function Pn() {
      const _ = lt.value;
      if (_) {
        Ct.value = !0, yt.value = "";
        try {
          const b = Xt(_).length ? { options: { ...Bt.value } } : {}, { data: W } = await pt.delete(`/api/v1/automations/${_.id}`, { data: b });
          W?.success ? (zn(_.id, W), lt.value = null, await vt()) : yt.value = ot({ response: { data: W } }, "failed to delete automation");
        } catch (w) {
          yt.value = ot(w, "failed to delete automation");
        } finally {
          Ct.value = !1;
        }
      }
    }
    function Dn(_) {
      Y(_) && (tt.value = _);
    }
    async function Jt(_ = !0) {
      tt.value = null, _ && await Yt();
    }
    Kn(async () => {
      try {
        await Yt(), $t.value && ht.openPreferredInstall();
      } catch (_) {
        a.value = ot(_, "host API unavailable");
      }
    }), de(() => {
      ht.unmountCustomInstallUi(), z();
    });
    const { acceptDeletion: zn } = Uo(n, (_) => _.id, void 0, vt);
    return (_, w) => (l(), c("div", Wi, [
      $t.value ? $("", !0) : (l(), c("header", Yi, [
        qt.value ? $("", !0) : (l(), c(K, { key: 0 }, [
          u("div", Zi, [
            D(r(R), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[10] || (w[10] = u("div", { class: "kx-head-text" }, [
            u("h1", { class: "kx-head-title" }, "Automations"),
            u("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        u("div", Gi, [
          u("span", Xi, C(n.value.length) + " automation" + C(n.value.length !== 1 ? "s" : ""), 1),
          u("div", Ji, [
            D(r(R), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            bt(u("input", {
              "onUpdate:modelValue": w[0] || (w[0] = (b) => g.value = b),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [re, g.value]
            ])
          ]),
          D(r(G), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: w[1] || (w[1] = (b) => r(ht).openPreferredInstall())
          }, {
            icon: T(({ class: b }) => [
              D(r(R), {
                icon: "tabler:plus",
                class: V(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !$t.value && a.value ? (l(), c("div", Qi, C(a.value), 1)) : $("", !0),
      $t.value ? $("", !0) : (l(), c("div", ts, [
        s.value && !n.value.length ? (l(), c("div", es, [
          D(r(R), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          w[11] || (w[11] = st(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (l(), c("div", as, [
          (l(!0), c(K, null, rt(r(m), (b) => (l(), c("div", {
            key: b.id,
            class: V(["kx-row", h.value === b.id && "is-open"])
          }, [
            u("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(d)(b)} details`,
              onClick: (W) => !b.deleting_at && _n(b),
              disabled: !!b.deleting_at
            }, [
              u("span", ss, [
                D(r(R), {
                  icon: r(P)(b),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              u("span", ls, [
                u("span", {
                  class: "kx-name",
                  title: r(d)(b)
                }, C(r(d)(b)), 9, us),
                u("span", ds, [
                  u("span", null, C(r(S)(b)?.title || "Automation"), 1),
                  r(y)(b) ? (l(), c("span", cs, " · " + C(r(y)(b)), 1)) : $("", !0),
                  r(Dt)(b.drive_status).last ? (l(), c("span", bs, " · last ran " + C(r(mt)(r(Dt)(b.drive_status).last, { future: !0 })), 1)) : $("", !0),
                  r(Dt)(b.drive_status).next ? (l(), c("span", ps, " · next " + C(r(mt)(r(Dt)(b.drive_status).next, { future: !0 })), 1)) : $("", !0)
                ])
              ])
            ], 8, is),
            D(r(ce), {
              severity: r(cn)(r(nt)(b).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: T(() => [
                r(nt)(b).kind === "live" ? (l(), O(r(R), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                st(" " + C(r(nt)(b).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            u("div", fs, [
              (r(U)(b, "pause") || r(U)(b, "resume")) && !r(it)(b) ? (l(), O(r(G), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!b.deleting_at || f.value === b.id,
                "aria-label": `${r(i)(b) ? "Resume" : "Pause"} ${r(d)(b)}`,
                title: r(i)(b) ? "Resume" : "Pause",
                onClick: (W) => Cn(b)
              }, {
                icon: T(({ class: W }) => [
                  D(r(R), {
                    icon: r(i)(b) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: V(W)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : $("", !0),
              D(on, {
                items: r(B)(b),
                name: r(d)(b),
                busy: !!b.deleting_at || f.value === b.id,
                onSelect: (W) => he(b, W)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            b.deleting_at || r(Z)(b) || r(X)(b).length || r(H)(b).length ? (l(), c("div", ms, [
              D(jo, {
                state: b,
                onRetry: (W) => Gt(b)
              }, null, 8, ["state", "onRetry"]),
              r(Z)(b) ? (l(), c("div", {
                key: 0,
                class: V(["kx-rowmsg", `kx-rowmsg-${r(Z)(b)?.tone}`])
              }, [
                D(r(R), {
                  icon: r(Z)(b)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                u("span", {
                  class: "kx-rowmsg-txt",
                  title: r(Z)(b)?.text
                }, C(r(Z)(b)?.text), 9, gs),
                r(Z)(b)?.tone === "error" && r(at)(b) ? (l(), O(r(G), {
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
                  onClick: (W) => ye(b)
                }, {
                  icon: T(({ class: W }) => [
                    D(r(R), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: V(W)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
              ], 2)) : $("", !0),
              D(fa, {
                face: r(H)(b),
                detail: r(X)(b)
              }, null, 8, ["face", "detail"])
            ])) : $("", !0)
          ], 2))), 128))
        ])) : (l(), c("div", rs, [...w[14] || (w[14] = [
          u("div", { class: "kx-empty-title" }, "No matches", -1),
          u("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (l(), c("div", ns, [
          u("div", os, [
            D(r(R), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[12] || (w[12] = u("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          w[13] || (w[13] = u("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1)),
          D(r(G), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: w[2] || (w[2] = (b) => r(ht).openPreferredInstall())
          }, {
            icon: T(({ class: b }) => [
              D(r(R), {
                icon: "tabler:plus",
                class: V(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ])),
      r(k) ? (l(), O(Fi, {
        key: 3,
        automation: r(k),
        type: r(j),
        onClose: xn,
        onAction: wn,
        onRecover: $n,
        onChanged: r(vt)
      }, null, 8, ["automation", "type", "onChanged"])) : $("", !0),
      D(ia, {
        flow: r(ht),
        "component-mode": qt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      tt.value ? (l(), O(r(zt), {
        key: 4,
        visible: !!tt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(d)(tt.value),
        "onUpdate:visible": w[6] || (w[6] = (b) => {
          b || Jt(!1);
        })
      }, {
        header: T(() => [
          u("span", vs, [
            D(r(R), {
              icon: r(P)(tt.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          u("span", hs, [
            u("span", ys, C(r(d)(tt.value)), 1),
            u("span", ks, C(r(S)(tt.value)?.title || "Automation"), 1)
          ])
        ]),
        footer: T(() => [
          D(r(G), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: w[5] || (w[5] = (b) => Sn(tt.value))
          }, {
            icon: T(({ class: b }) => [
              D(r(R), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: V(b)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: T(() => [
          u("div", _s, [
            D(Ht, {
              class: "kx-manage-host",
              tag: r(Y)(tt.value),
              config: r(F)(tt.value),
              meta: { location: r(L)(tt.value) },
              onCreated: w[3] || (w[3] = (b) => Jt(!0)),
              onClose: w[4] || (w[4] = (b) => Jt(!0)),
              onChange: r(vt)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      ct.value ? (l(), O(r(zt), {
        key: 5,
        visible: !!ct.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(d)(ct.value)}`,
        "onUpdate:visible": w[7] || (w[7] = (b) => {
          b || ve();
        })
      }, {
        header: T(() => [
          u("span", xs, [
            D(r(R), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          u("span", ws, [
            u("span", $s, "Share " + C(r(d)(ct.value)), 1),
            u("span", Cs, C(r(S)(ct.value)?.title || "Automation"), 1)
          ])
        ]),
        default: T(() => [
          u("div", Ss, [
            D(Ht, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: kn(ct.value),
              onClose: ve,
              onChange: r(vt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      lt.value ? (l(), O(r(zt), {
        key: 6,
        visible: !!lt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": w[9] || (w[9] = (b) => {
          b || (lt.value = null);
        })
      }, {
        footer: T(() => [
          D(r(G), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Ct.value,
            onClick: w[8] || (w[8] = (b) => lt.value = null)
          }, null, 8, ["disabled"]),
          D(r(G), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Ct.value,
            disabled: Ct.value,
            onClick: Pn
          }, {
            icon: T(({ class: b }) => [
              D(r(R), {
                icon: "tabler:trash",
                class: V(b),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: T(() => [
          u("div", Ps, [
            u("p", null, [
              w[15] || (w[15] = st(" Delete ", -1)),
              u("strong", null, C(r(d)(lt.value)), 1),
              w[16] || (w[16] = st("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            Xt(lt.value).length ? (l(), c("div", Ds, [
              (l(!0), c(K, null, rt(Xt(lt.value), (b) => (l(), c("label", {
                key: b.key,
                class: "kx-delopt"
              }, [
                bt(u("input", {
                  "onUpdate:modelValue": (W) => Bt.value[b.key] = W,
                  type: "checkbox"
                }, null, 8, zs), [
                  [Fe, Bt.value[b.key]]
                ]),
                u("span", Es, [
                  u("span", Is, C(b.title || b.key), 1),
                  b.description ? (l(), c("span", Ls, C(b.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            yt.value ? (l(), c("div", As, C(yt.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ]));
  }
}), Vs = {
  rootComponent: Rs,
  plugins: [qn]
};
export {
  Vs as mountConfig
};
//# sourceMappingURL=lazy-mount-CT3vv-J1.js.map
