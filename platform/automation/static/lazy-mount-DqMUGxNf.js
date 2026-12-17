import { B as St, b as je, s as Te, c as Ot, f as $t, R as Be, d as Oe, L as In, e as wt, v as zt, g as Ln, U as An, I as we, h as Rn, r as Fe, i as Mn, j as jn, k as Tn, C as Bn, m as On, S as Fn, _ as Nn, x as ne, n as Un, u as Hn, a as Vn, o as Kn, P as qn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as c, mergeProps as B, renderSlot as nt, createTextVNode as ut, toDisplayString as $, resolveComponent as Ht, resolveDirective as Ne, withDirectives as mt, createBlock as U, resolveDynamicComponent as Vt, withCtx as F, createCommentVNode as w, normalizeClass as K, createElementVNode as l, defineComponent as yt, computed as I, withModifiers as oe, Fragment as q, createVNode as D, unref as r, watch as vt, onBeforeUnmount as be, Transition as Wn, isRef as Yn, vModelText as ie, renderList as st, vModelCheckbox as Ue, vModelDynamic as Zn, ref as M, nextTick as re } from "vue";
import { s as Gn, a as Xn, b as Jn } from "./index-BSqkwqpC.js";
import { on as He, api as gt, host as se, loadByTagName as Qn } from "@wippy-fe/proxy";
import { Icon as j } from "@iconify/vue";
import { e as it, _ as Kt } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { i as Ve, a as to, e as eo, b as no, f as oo, d as $e, v as ro, c as ao, u as io } from "./install-form-6s2z0ljk.js";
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
      "p-badge-circle": Te(n.value) && String(n.value).length === 1,
      "p-badge-dot": je(n.value) && !o.$slots.default,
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
}, bo = St.extend({
  name: "badge",
  style: uo,
  classes: co
}), po = {
  name: "BaseBadge",
  extends: Ot,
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
function At(t) {
  "@babel/helpers - typeof";
  return At = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, At(t);
}
function Ce(t, e, n) {
  return (e = fo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function fo(t) {
  var e = mo(t, "string");
  return At(e) == "symbol" ? e : e + "";
}
function mo(t, e) {
  if (At(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (At(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ke = {
  name: "Badge",
  extends: po,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return $t(Ce(Ce({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, go = ["data-p"];
function vo(t, e, n, o, i, a) {
  return s(), c("span", B({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [nt(t.$slots, "default", {}, function() {
    return [ut($(t.value), 1)];
  })], 16, go);
}
Ke.render = vo;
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
function Rt(t) {
  "@babel/helpers - typeof";
  return Rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Rt(t);
}
function bt(t, e, n) {
  return (e = yo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function yo(t) {
  var e = ko(t, "string");
  return Rt(e) == "symbol" ? e : e + "";
}
function ko(t, e) {
  if (Rt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Rt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var _o = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", bt(bt(bt(bt(bt(bt(bt(bt(bt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", bt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, xo = St.extend({
  name: "button",
  style: ho,
  classes: _o
}), wo = {
  name: "BaseButton",
  extends: Ot,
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
function Mt(t) {
  "@babel/helpers - typeof";
  return Mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Mt(t);
}
function et(t, e, n) {
  return (e = $o(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function $o(t) {
  var e = Co(t, "string");
  return Mt(e) == "symbol" ? e : e + "";
}
function Co(t, e) {
  if (Mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Mt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Q = {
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
      return B(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return je(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return $t(et(et(et(et(et(et(et(et(et(et({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return $t(et(et({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return $t(et(et({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Gn,
    Badge: Ke
  },
  directives: {
    ripple: Be
  }
}, So = ["data-p"], Po = ["data-p"];
function Do(t, e, n, o, i, a) {
  var g = Ht("SpinnerIcon"), f = Ht("Badge"), _ = Ne("ripple");
  return t.asChild ? nt(t.$slots, "default", {
    key: 1,
    class: K(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : mt((s(), U(Vt(t.as), B({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: F(function() {
      return [nt(t.$slots, "default", {}, function() {
        return [t.loading ? nt(t.$slots, "loadingicon", B({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), c("span", B({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), U(g, B({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : nt(t.$slots, "icon", B({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), c("span", B({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, So)) : w("", !0)];
        }), t.label ? (s(), c("span", B({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), $(t.label), 17, Po)) : w("", !0), t.badge ? (s(), U(f, {
          key: 3,
          value: t.badge,
          class: K(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : w("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[_]]);
}
Q.render = Do;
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
}, Io = St.extend({
  name: "progressspinner",
  style: zo,
  classes: Eo
}), Lo = {
  name: "BaseProgressSpinner",
  extends: Ot,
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
}, qe = {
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
function Ro(t, e, n, o, i, a) {
  return s(), c("div", B({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), c("svg", B({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [l("circle", B({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, Ao)], 16))], 16);
}
qe.render = Ro;
const Mo = { key: 0 }, jo = /* @__PURE__ */ yt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = I(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, i) => t.state.deleting_at ? (s(), c("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = oe(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = oe(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), c(q, { key: 0 }, [
        l("span", null, [
          i[3] || (i[3] = ut("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), c("span", Mo, ": " + $(t.state.deletion_job.last_error), 1)) : w("", !0)
        ]),
        D(r(Q), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = oe((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), c(q, { key: 1 }, [
        D(r(qe), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : w("", !0);
  }
});
function Et(t) {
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
  for (const [o, i] of Object.entries(t))
    n[o] = To(e[o], i);
  return n;
}
function We(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Et(t) ? t : {}, i = [
    o,
    Et(o.data) ? o.data : null,
    Et(o.payload) ? o.payload : null,
    Et(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), f = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (g && g !== e || !g && f !== `component.${e}`) continue;
    const _ = g || e || f.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: _, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: _ } : {
      event: "component.meta.changed",
      component_id: _,
      meta: Bo(Et(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function Oo(t, e, n) {
  const o = We(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Fo(t, e) {
  const n = We(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function No(t, e, n) {
  if (!t) return null;
  const o = He(`component.${t}`, (i) => {
    const a = Oo(i, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function Uo(t, e, n, o) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function g(b, y) {
    const h = t.value.find((O) => e(O) === b), m = a.get(b), d = y?.job_id || m?.state.deletion_job_id || h?.deletion_job_id, C = m ? m.state.deletion_job_id : h?.deleting_at ? h.deletion_job_id : void 0;
    if ((m || h?.deleting_at) && d === C || d && m?.superseded.has(d)) return;
    const P = {
      deleting_at: m?.state.deleting_at || h?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, V = new Set(m?.superseded);
    for (const O of [m?.state.deletion_job_id, h?.deletion_job_id])
      O && O !== d && V.add(O);
    a.set(b, { state: P, superseded: V }), h && (Object.assign(h, P), h.deletion_job = void 0);
  }
  const f = vt(() => t.value, (b, y = []) => {
    const h = b.filter((m) => !i.has(e(m)));
    for (const m of y)
      i.has(e(m)) || h.some((d) => e(d) === e(m)) || m.deleting_at && o?.(e(m));
    if (h.length !== b.length) {
      t.value = h;
      return;
    }
    for (const m of b) {
      m.deleting_at && m.deletion_job === void 0 && !y.includes(m) && (m.deletion_job = null);
      const d = a.get(e(m));
      if (d) {
        const P = m.deletion_job_id;
        m.deleting_at && P && P !== d.state.deletion_job_id && !d.superseded.has(P) && (d.state.deletion_job_id && d.superseded.add(d.state.deletion_job_id), d.state.deletion_job_id = P), P !== d.state.deletion_job_id && (m.deletion_job = void 0), Object.assign(m, d.state);
      }
      const C = y.find((P) => e(P) === e(m));
      m.deletion_job === void 0 && C?.deletion_job_id === m.deletion_job_id && (m.deletion_job = C?.deletion_job);
    }
  }, { immediate: !0 }), _ = He("@message", (b) => {
    const y = Fo(b);
    if (!y) return;
    const h = t.value.find((m) => e(m) === y.component_id);
    y.event === "component.deleted" ? (h && !i.has(y.component_id) && o?.(y.component_id), i.add(y.component_id), a.delete(y.component_id), t.value = t.value.filter((m) => e(m) !== y.component_id)) : h && g(y.component_id, { job_id: y.deletion_job_id });
  });
  return be(() => {
    f(), typeof _ == "function" && _();
  }), { acceptDeletion: g };
}
var Ye = {
  name: "WindowMaximizeIcon",
  extends: Oe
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
    if (typeof t == "string") return le(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? le(t, e) : void 0;
  }
}
function qo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Wo(t) {
  if (Array.isArray(t)) return le(t);
}
function le(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Yo(t, e, n, o, i, a) {
  return s(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ho(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ye.render = Yo;
var Ze = {
  name: "WindowMinimizeIcon",
  extends: Oe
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
    if (typeof t == "string") return ue(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ue(t, e) : void 0;
  }
}
function Jo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Qo(t) {
  if (Array.isArray(t)) return ue(t);
}
function ue(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function tr(t, e, n, o, i, a) {
  return s(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Zo(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ze.render = tr;
var er = St.extend({
  name: "focustrap-directive"
}), nr = Ln.extend({
  style: er
});
function jt(t) {
  "@babel/helpers - typeof";
  return jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jt(t);
}
function Se(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Pe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Se(Object(n), !0).forEach(function(o) {
      or(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Se(Object(n)).forEach(function(o) {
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
  return jt(e) == "symbol" ? e : e + "";
}
function ar(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ir = nr.extend("focustrap", {
  mounted: function(e, n) {
    var o = n.value || {}, i = o.disabled;
    i || (this.createHiddenFocusableElements(e, n), this.bind(e, n), this.autoElementFocus(e, n)), e.setAttribute("data-pd-focustrap", !0), this.$el = e;
  },
  updated: function(e, n) {
    var o = n.value || {}, i = o.disabled;
    i && this.unbind(e);
  },
  unmounted: function(e) {
    this.unbind(e);
  },
  methods: {
    getComputedSelector: function(e) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(e ?? "");
    },
    bind: function(e, n) {
      var o = this, i = n.value || {}, a = i.onFocusIn, g = i.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(_) {
          if (_.type === "childList" && !e.contains(document.activeElement)) {
            var b = function(h) {
              var m = we(h) ? we(h, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? h : zt(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : zt(h);
              return Te(m) ? m : h.nextSibling && b(h.nextSibling);
            };
            wt(b(_.nextSibling));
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
        value: Pe(Pe({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, g = o.firstFocusableSelector, f = g === void 0 ? "" : g, _ = o.autoFocus, b = _ === void 0 ? !1 : _, y = zt(e, "[autofocus]".concat(this.getComputedSelector(a)));
      b && !y && (y = zt(e, this.getComputedSelector(f))), wt(y);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? zt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      wt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? In(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      wt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, a = i.tabIndex, g = a === void 0 ? 0 : a, f = i.firstFocusableSelector, _ = f === void 0 ? "" : f, b = i.lastFocusableSelector, y = b === void 0 ? "" : b, h = function(P) {
        return An("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(o)
        });
      }, m = h(this.onFirstHiddenElementFocus), d = h(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = _, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = y, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
    }
  }
});
function De() {
  Mn({
    variableName: Fe("scrollbar.width").name
  });
}
function ze() {
  Rn({
    variableName: Fe("scrollbar.width").name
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
    var n = e.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = o.find(function(a) {
      return a === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, i ? "p-dialog-".concat(i) : ""];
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
}, dr = St.extend({
  name: "dialog",
  style: sr,
  classes: ur,
  inlineStyles: lr
}), cr = {
  name: "BaseDialog",
  extends: Ot,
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
}, Lt = {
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
      this.modal && !this.isUnstyled && Un(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), wt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      var e = function(i) {
        return i && i.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && wt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? De() : ze());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && De();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && ze();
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
          var o = Tn(e.container), i = Bn(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), _ = f.left + a, b = f.top + g, y = On(), h = getComputedStyle(e.container), m = parseFloat(h.marginLeft), d = parseFloat(h.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (_ >= e.minX && _ + o < y.width && (e.lastPageX = n.pageX, e.container.style.left = _ - m + "px"), b >= e.minY && b + i < y.height && (e.lastPageY = n.pageY, e.container.style.top = b - d + "px")) : (e.lastPageX = n.pageX, e.container.style.left = _ - m + "px", e.lastPageY = n.pageY, e.container.style.top = b - d + "px");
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
      return $t({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Be,
    focustrap: ir
  },
  components: {
    Button: Q,
    Portal: jn,
    WindowMinimizeIcon: Ze,
    WindowMaximizeIcon: Ye,
    TimesIcon: Xn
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
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ie(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ee(Object(n), !0).forEach(function(o) {
      br(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ee(Object(n)).forEach(function(o) {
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
  return Tt(e) == "symbol" ? e : e + "";
}
function fr(t, e) {
  if (Tt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Tt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var mr = ["data-p"], gr = ["aria-labelledby", "aria-modal", "data-p"], vr = ["id"], hr = ["data-p"];
function yr(t, e, n, o, i, a) {
  var g = Ht("Button"), f = Ht("Portal"), _ = Ne("focustrap");
  return s(), U(f, {
    appendTo: t.appendTo
  }, {
    default: F(function() {
      return [i.containerVisible ? (s(), c("div", B({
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
      }, t.ptm("mask")), [D(Wn, B({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: F(function() {
          return [t.visible ? mt((s(), c("div", B({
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
            maximizeCallback: function(y) {
              return a.maximize(y);
            },
            initDragCallback: a.initDrag
          }) : (s(), c(q, {
            key: 1
          }, [t.showHeader ? (s(), c("div", B({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [nt(t.$slots, "header", {
            class: K(t.cx("title"))
          }, function() {
            return [t.header ? (s(), c("span", B({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), $(t.header), 17, vr)) : w("", !0)];
          }), l("div", B({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? nt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(y) {
              return a.maximize(y);
            }
          }, function() {
            return [D(g, B({
              ref: a.maximizableRef,
              autofocus: i.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: a.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: F(function(b) {
                return [nt(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(Vt(a.maximizeIconComponent), B({
                    class: [b.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : w("", !0), t.closable ? nt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [D(g, B({
              ref: a.closeButtonRef,
              autofocus: i.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: a.close,
              "aria-label": a.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: F(function(b) {
                return [nt(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(Vt(t.closeIcon ? "span" : "TimesIcon"), B({
                    class: [t.closeIcon, b.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : w("", !0)], 16)], 16)) : w("", !0), l("div", B({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, Ie(Ie({}, t.contentProps), t.ptm("content"))), [nt(t.$slots, "default")], 16, hr), t.footer || t.$slots.footer ? (s(), c("div", B({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [nt(t.$slots, "footer", {}, function() {
            return [ut($(t.footer), 1)];
          })], 16)) : w("", !0)], 64))], 16, gr)), [[_, {
            disabled: !t.modal
          }]]) : w("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, mr)) : w("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Lt.render = yr;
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
}, xr = St.extend({
  name: "tag",
  style: kr,
  classes: _r
}), wr = {
  name: "BaseTag",
  extends: Ot,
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
function Bt(t) {
  "@babel/helpers - typeof";
  return Bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Bt(t);
}
function $r(t, e, n) {
  return (e = Cr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Cr(t) {
  var e = Sr(t, "string");
  return Bt(e) == "symbol" ? e : e + "";
}
function Sr(t, e) {
  if (Bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var pe = {
  name: "Tag",
  extends: wr,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return $t($r({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Pr = ["data-p"];
function Dr(t, e, n, o, i, a) {
  return s(), c("span", B({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(Vt(t.$slots.icon), B({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), c("span", B({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : w("", !0), t.value != null || t.$slots.default ? nt(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", B({
      class: t.cx("label")
    }, t.ptm("label")), $(t.value), 17)];
  }) : w("", !0)], 16, Pr);
}
pe.render = Dr;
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
function ht(t, e) {
  const n = zr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, f = 6e4, _ = 60 * f, b = 24 * _, y = 30 * b, h = 365 * b, m = o - n;
  if (g && m < 0) {
    const P = -m;
    return P < f ? "in <1m" : P < _ ? `in ${Math.floor(P / f)}m` : P < b ? `in ${Math.floor(P / _)}h` : `in ${Math.floor(P / b)}d`;
  }
  const d = Math.max(0, m);
  if (d < f) return "just now";
  const C = i ? " ago" : "";
  return d < _ ? `${Math.floor(d / f)}m${C}` : d < b ? `${Math.floor(d / _)}h${C}` : a === "year" ? d < y ? `${Math.floor(d / b)}d${C}` : d < h ? `${Math.floor(d / y)}mo${C}` : `${Math.floor(d / h)}y${C}` : `${Math.floor(d / b)}d${C}`;
}
const Er = "create";
function Ir(t) {
  const [e, n, o, ...i] = (t ?? "").split("/");
  if (e !== Er || !n || o === "" || i.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: Ve(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function de(t) {
  return String(t.description || "").trim();
}
function Ge(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function Xe(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function ce(t) {
  return Ge(t?.component?.create_ui);
}
function Lr(t) {
  return Xe(t?.component?.create_ui);
}
function fe(t) {
  return Ge(t?.component?.manage_ui);
}
function Je(t) {
  return Xe(t?.component?.manage_ui);
}
function Qe(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let Le = 0;
function Ar(t) {
  t && (Le += 1, t.setAttribute("submit-nonce", String(Le)));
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
}, ia = /* @__PURE__ */ yt({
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
      showInstall: i,
      installType: a,
      installForm: g,
      installing: f,
      customSaving: _,
      installError: b,
      customInstallHost: y,
      installSearchInput: h,
      typeSearch: m,
      filteredTypes: d,
      chooseType: C,
      closeInstall: P,
      focusInstallDialog: V,
      onCreate: O
    } = e.flow;
    return (lt, J) => (s(), U(r(Lt), {
      visible: r(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: K(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": J[1] || (J[1] = (R) => {
        R || r(P)();
      }),
      onShow: r(V)
    }, {
      header: F(() => [
        l("span", Rr, [
          D(r(j), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", Mr, [
          l("span", jr, $(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          J[2] || (J[2] = l("span", { class: "kx-modal-head-sub" }, "Configure an automation.", -1))
        ])
      ]),
      footer: F(() => [
        r(b) ? (s(), c("div", aa, $(r(b)), 1)) : w("", !0),
        D(r(Q), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(_),
          onClick: r(P)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), U(r(Q), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(_) ? "Creating…" : "Create",
          loading: r(f) || r(_),
          disabled: r(f) || r(_),
          onClick: r(O)
        }, {
          icon: F(({ class: R }) => [
            D(r(j), {
              icon: "tabler:plus",
              class: K(R),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : w("", !0)
      ]),
      default: F(() => [
        l("div", {
          class: K(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), c("div", Tr, [
            l("div", Br, [
              D(r(j), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              mt(l("input", {
                ref_key: "installSearchInput",
                ref: h,
                "onUpdate:modelValue": J[0] || (J[0] = (R) => Yn(m) ? m.value = R : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [ie, r(m)]
              ])
            ]),
            r(d).length ? (s(), c("div", Fr, [
              (s(!0), c(q, null, st(r(d), (R) => (s(), c("button", {
                key: R.id,
                class: K(["kx-cat-card", r(a)?.id === R.id && "sel"]),
                onClick: (N) => r(C)(R)
              }, [
                l("span", Ur, [
                  D(r(j), {
                    icon: R.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Hr, [
                  l("span", Vr, $(R.title || R.name), 1),
                  r(de)(R) ? (s(), c("span", Kr, $(r(de)(R)), 1)) : w("", !0)
                ]),
                D(r(j), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, Nr))), 128))
            ])) : (s(), c("div", Or, "No setups match “" + $(r(m)) + "”.", 1))
          ])) : w("", !0),
          l("div", qr, [
            r(n) ? (s(), c("div", Wr, "Setup")) : w("", !0),
            l("div", Yr, [
              r(a) ? (s(), c(q, { key: 1 }, [
                r(ce)(r(a)) ? (s(), c("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: y,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), c("div", Xr, [
                  (s(!0), c(q, null, st(r(o), ([R, N]) => (s(), c("label", {
                    key: R,
                    class: "kx-field"
                  }, [
                    l("span", Jr, [
                      ut($(N.title || R) + " ", 1),
                      r(to)(r(a), R) ? (s(), c("span", Qr, "*")) : w("", !0)
                    ]),
                    N.enum ? (s(), U(r(Jn), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(g)[R],
                      options: r(eo)(r(a), R, N),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": N.title || R,
                      "onUpdate:modelValue": (G) => r(g)[R] = G
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : N.type === "boolean" ? mt((s(), c("input", {
                      key: 1,
                      "onUpdate:modelValue": (G) => r(g)[R] = G,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, ta)), [
                      [Ue, r(g)[R]]
                    ]) : N.type === "number" || N.type === "integer" ? mt((s(), c("input", {
                      key: 2,
                      "onUpdate:modelValue": (G) => r(g)[R] = G,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ea)), [
                      [
                        ie,
                        r(g)[R],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : mt((s(), c("input", {
                      key: 3,
                      "onUpdate:modelValue": (G) => r(g)[R] = G,
                      class: "kx-input",
                      type: r(no)(N),
                      placeholder: N.description || ""
                    }, null, 8, na)), [
                      [Zn, r(g)[R]]
                    ]),
                    N.description && !(N.type !== "boolean" && !N.enum) ? (s(), c("span", oa, $(N.description), 1)) : N.description && N.enum ? (s(), c("span", ra, $(N.description), 1)) : w("", !0)
                  ]))), 128))
                ])) : (s(), c("div", Gr, "This automation needs no configuration."))
              ], 64)) : (s(), c("p", Zr, "Select an automation type to configure it."))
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
}, ca = { class: "kx-metrics kx-metrics-detail" }, ba = { class: "kx-metric-k" }, pa = ["title"], fa = /* @__PURE__ */ yt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), c(q, null, [
      t.face.length ? (s(), c("div", sa, [
        (s(!0), c(q, null, st(t.face, (o) => (s(), c("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(j), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : w("", !0),
          l("span", la, $(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, $(o.value), 9, ua)
        ]))), 128))
      ])) : w("", !0),
      t.detail.length ? (s(), c("details", da, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", ca, [
          (s(!0), c(q, null, st(t.detail, (o) => (s(), c("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(j), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : w("", !0),
            l("span", ba, $(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, $(o.value), 9, pa)
          ]))), 128))
        ])
      ])) : w("", !0)
    ], 64));
  }
}), ma = /* @__PURE__ */ new Set(["pause", "resume"]), ga = /* @__PURE__ */ new Set(["reconfigure"]), Ae = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), ae = {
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
function tn(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function va(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Re(t) {
  return { label: va(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function en(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function nn(t) {
  const e = [...en(t)], n = !!fe(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: tn(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function on(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function rn(t) {
  const e = [];
  if (t.runNow) {
    const o = ae[t.runNow] || ae.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (ma.has(o) || o === t.runNow || t.runNow !== "run_now" && Ae.has(o) || ga.has(o) || n.has(o)) continue;
    n.add(o);
    const i = t.runNow === "run_now" && Ae.has(o) ? { ...Re(o), group: "run" } : ae[o] || Re(o);
    e.push({ method: o, ...i, kind: "call", disabled: t.requiresKeys?.includes(o) });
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
}, $a = ["data-testid", "aria-label", "disabled", "onClick"], Ca = { class: "kx-menu-item-body" }, Sa = { class: "kx-menu-item-label" }, Pa = { class: "kx-menu-item-desc" }, an = /* @__PURE__ */ yt({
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
    const n = t, o = e, i = M(!1), a = M(null), g = I(() => ka(n.items));
    function f() {
      i.value = !i.value;
    }
    function _() {
      i.value = !1;
    }
    function b(y) {
      n.disabled || y.disabled || (_(), o("select", y.method));
    }
    return (y, h) => (s(), c("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      D(r(Q), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: K(["kx-menu-trigger", i.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": i.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: F(({ class: m }) => [
          D(r(j), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: K(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      D(so, {
        open: i.value,
        "onUpdate:open": h[0] || (h[0] = (m) => i.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: F(() => [
          l("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), c(q, null, st(g.value, (m, d) => (s(), c(q, {
              key: m.group
            }, [
              m.label ? (s(), c("div", {
                key: 0,
                class: K(["kx-menu-group", d === 0 && "is-first"])
              }, $(m.label), 3)) : d > 0 ? (s(), c("div", wa)) : w("", !0),
              (s(!0), c(q, null, st(m.items, (C) => (s(), c("button", {
                key: C.method,
                type: "button",
                role: "menuitem",
                class: K(["kx-menu-item", [C.danger && "is-danger", C.warn && "is-warn"]]),
                "data-testid": `action-${C.method}`,
                "aria-label": r(_a)(C, t.name),
                disabled: t.disabled || C.disabled || t.busy && C.kind === "call",
                onClick: (P) => b(C)
              }, [
                D(r(j), {
                  icon: C.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Ca, [
                  l("span", Sa, [
                    ut($(C.label) + " ", 1),
                    C.warn ? (s(), U(r(j), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : w("", !0)
                  ]),
                  l("span", Pa, $(C.description), 1)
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
}, Va = /* @__PURE__ */ yt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M([]), a = M([]), g = M([]), f = M(""), _ = M(""), b = M(!1), y = M("");
    let h = 0;
    function m() {
      i.value = [], a.value = [], g.value = [], f.value = "", _.value = "";
    }
    function d(v) {
      return g.value.find((A) => A.type === v?.kind && A.id === v?.id)?.label || "Account unavailable";
    }
    function C(v, A) {
      const E = d(A);
      return v.evidence_status === "inferred" ? `${E} (unverified)` : E;
    }
    function P(v) {
      return v.evidence_status === "absent" ? "Account not recorded" : v.evidence_status === "unresolved" ? "Account unavailable" : C(v, v.evidence?.identity?.principal);
    }
    function V(v) {
      return {
        resolved: "Delivered",
        waiting: "Waiting to retry",
        uncertain: "Needs attention",
        failed: "Failed",
        filtered: "Skipped",
        superseded: "Replaced",
        succeeded: "Accepted",
        pending: "Updating…"
      }[v] || "Outcome unavailable";
    }
    const O = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function lt(v) {
      return v.workflow_run ? O[v.workflow_run.status] : V(v.state);
    }
    function J(v) {
      return v.state === "failed" || v.workflow_run?.status === "failed";
    }
    function R(v) {
      if (typeof v == "string")
        try {
          const A = new URL(v);
          if (A.protocol === "https:" || A.protocol === "http:") return A.href;
        } catch {
          return;
        }
    }
    const N = I(() => [
      ...i.value.map((v) => ({
        key: tt(v),
        at: v.round_at,
        state: v.state,
        account: P(v),
        role: "Run by",
        authorizer: v.evidence?.identity?.authorized_by ? C(v, v.evidence.identity.authorized_by) : void 0,
        error: dt(v.error),
        workflowRun: v.workflow_run,
        sourceLink: R(v.source_url)
      })),
      ...a.value.map((v) => ({
        key: `${v.generation}:${v.request_id}`,
        at: v.created_at,
        state: v.state,
        account: v.initiation ? d({ kind: "user", id: v.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((v, A) => A.at.localeCompare(v.at) || v.key.localeCompare(A.key))), G = I(() => {
      if (y.value || b.value && !i.value.length) return null;
      const v = [...i.value].sort((A, E) => E.round_at.localeCompare(A.round_at))[0];
      return {
        latest: v ? lt(v) : null,
        failed: i.value.filter(J).length,
        more: !!f.value
      };
    });
    vt(G, (v) => o("summary", v), { immediate: !0 });
    function tt(v) {
      return JSON.stringify([v.drive_key, v.round_token, v.source_port, v.item_key, v.identity_key]);
    }
    function dt(v) {
      return it(v, typeof v == "string" ? v : "");
    }
    async function X(v, A, E = "") {
      const { data: W } = await gt.get(
        "/api/v1/automations/" + encodeURIComponent(v) + "/history",
        { params: { kind: A, page_size: 25, ...E ? { page_token: E } : {} } }
      );
      if (!W.success || W.kind !== A || !Array.isArray(W.entries)) throw new Error(W.error?.message || "Could not read execution history");
      if (W.next_page_token && W.next_page_token === E) throw new Error("History page repeats its cursor");
      return W;
    }
    async function ot(v, A) {
      const E = /* @__PURE__ */ new Map();
      function W(Y) {
        Y && (Y.kind === "user" || Y.kind === "group") && E.set(Y.kind + ":" + Y.id, { type: Y.kind, id: Y.id });
      }
      for (const Y of v)
        W(Y.evidence?.identity?.principal), W(Y.evidence?.identity?.authorized_by);
      for (const Y of A)
        Y.initiation && W({ kind: "user", id: Y.initiation.actor_id });
      return lo([...E.values()]);
    }
    function u(v) {
      m(), y.value = it(v, "Could not read execution history"), o("error", { message: y.value, error: v });
    }
    async function L() {
      const v = ++h, A = n.root;
      if (m(), y.value = "", b.value = !1, !!A) {
        b.value = !0;
        try {
          const [E, W] = await Promise.all([X(A, "deliveries"), X(A, "controls")]), Y = await ot(E.entries, W.entries);
          if (v !== h) return;
          i.value = E.entries, a.value = W.entries, g.value = Y, f.value = E.next_page_token || "", _.value = W.next_page_token || "";
        } catch (E) {
          v === h && u(E);
        } finally {
          v === h && (b.value = !1);
        }
      }
    }
    async function T() {
      if (b.value || !f.value && !_.value) return;
      const v = h, A = n.root;
      b.value = !0, y.value = "";
      try {
        const [E, W] = await Promise.all([
          f.value ? X(A, "deliveries", f.value) : null,
          _.value ? X(A, "controls", _.value) : null
        ]), Y = [...i.value, ...E?.entries || []], H = [...a.value, ...W?.entries || []], z = await ot(Y, H);
        if (v !== h) return;
        i.value = Y, a.value = H, g.value = z, f.value = E?.next_page_token || "", _.value = W?.next_page_token || "";
      } catch (E) {
        v === h && u(E);
      } finally {
        v === h && (b.value = !1);
      }
    }
    return vt(() => n.root, () => {
      L();
    }, { immediate: !0 }), be(() => {
      h += 1;
    }), (v, A) => (s(), c("section", Da, [
      A[3] || (A[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      b.value ? (s(), c("p", za, "Loading history…")) : w("", !0),
      y.value ? (s(), c("p", Ea, $(y.value), 1)) : (s(), c(q, { key: 2 }, [
        !b.value && !N.value.length ? (s(), c("p", Ia, "No history yet.")) : w("", !0),
        (s(!0), c(q, null, st(N.value, (E) => (s(), c("article", {
          key: E.key,
          class: "kx-history-entry"
        }, [
          l("div", La, [
            l("time", {
              class: "kx-history-meta",
              datetime: E.at
            }, $(r(ht)(E.at, { future: !0 })), 9, Aa),
            l("span", Ra, $(V(E.state)), 1)
          ]),
          l("dl", Ma, [
            l("dt", ja, $(E.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": E.role
            }, $(E.account), 9, Ta),
            E.authorizer ? (s(), c(q, { key: 0 }, [
              A[0] || (A[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", Ba, $(E.authorizer), 1)
            ], 64)) : w("", !0),
            E.workflowRun ? (s(), c(q, { key: 1 }, [
              A[1] || (A[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", Oa, $(O[E.workflowRun.status]), 1)
            ], 64)) : w("", !0),
            E.sourceLink ? (s(), c(q, { key: 2 }, [
              A[2] || (A[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Fa, [
                l("a", {
                  href: E.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Na)
              ])
            ], 64)) : w("", !0)
          ]),
          E.error ? (s(), c("p", Ua, $(E.error), 1)) : w("", !0),
          E.workflowRun?.error ? (s(), c("p", Ha, $(E.workflowRun.error), 1)) : w("", !0)
        ]))), 128)),
        f.value || _.value ? (s(), U(r(Q), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: b.value,
          onClick: T
        }, null, 8, ["disabled"])) : w("", !0)
      ], 64))
    ]));
  }
});
function Ct(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Nt(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ka(t) {
  return Ct(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function qa(t) {
  if (!Ct(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Nt(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!Ct(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Wa(t) {
  if (!Ct(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(qa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!Ct(e) || e.state !== "awaiting_adoption" || !Nt(e.unresolved) || !Nt(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || Ct(n) && Nt(n.count) && (n.last_error === void 0 || Ka(n.last_error));
}
const sn = {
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
function Me(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ya(t) {
  const e = Wt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in sn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Ut)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !Ut(i) && i.phase === "pending" && !Me(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !Ut(i) && i.source_kind !== "reconcile");
  return o.length && o.every(Me) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function Za(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = Wt(t);
  for (const o of n) {
    const i = sn[o.phase || ""];
    if (i) return i;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function Ga(t) {
  const e = Wt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = It(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const a = e.reduce((g, f) => g + (f.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function It(t) {
  const e = Wt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Ut(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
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
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? ht(n, { future: !0 }) || n : t.type === "text" ? ti(n) : n;
}
function ln(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function ni(t) {
  return ln(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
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
function un(t) {
  return /reason/i.test(t);
}
function ai(t, e) {
  return un(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && ln(e);
}
function ii(t, e) {
  const n = Qa(t.label || Ja(t.key));
  if (un(t.key)) {
    const { text: a, title: g } = ri(String(e));
    return { label: n, value: a, title: g, icon: t.icon };
  }
  const { text: o, title: i } = ni(ei(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function qt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const a of t) {
    if (!a?.key || Xa.has(a.key) || a.role === "subtitle") continue;
    const g = o[a.key];
    g == null || g === "" || a.hidden || a.hide_zero && g === 0 || ai(a, g) === n && i.push(ii(a, g));
  }
  return i;
}
function me(t) {
  return String(t?.status || "").toLowerCase();
}
function si(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function dn(t) {
  const e = me(t);
  return e === "completed" || e === "failed";
}
function ge(t) {
  const e = me(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !si(t.last_error);
}
function cn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? ge(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function bn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = Ya(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = me(t);
  return ge(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function pn(t) {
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
function fn(t, e) {
  const n = (t || []).find((i) => i?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function mn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, i, a;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await gt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Wa(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), i = f.delivery_failures, f.legacy_adoption) {
      const { state: _, unresolved: b, dependency_blocked: y } = f.legacy_adoption;
      a = { state: _, unresolved: b, dependency_blocked: y };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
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
}, Li = { class: "kx-dgrid is-three" }, Ai = { class: "kx-dfact" }, Ri = { class: "kx-dfact-v" }, Mi = { class: "kx-dfact" }, ji = { class: "kx-dfact-v" }, Ti = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v" }, Oi = {
  key: 0,
  class: "kx-dsub"
}, Fi = /* @__PURE__ */ yt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {}
  },
  emits: ["close", "action", "recover", "changed"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M("overview"), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], g = I(() => n.automation.title || n.automation.id), f = I(() => n.automation.icon || n.type?.icon || "tabler:bolt"), _ = I(() => n.type?.title || "Automation"), b = I(() => n.automation.public_state), y = I(() => nn(n.type)), h = I(() => rn(y.value)), m = I(() => y.value.declared.includes("status")), d = M(null);
    let C = 0;
    async function P(H) {
      const z = ++C;
      if (!H || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const S = await mn(H);
      z === C && n.automation.id === H && (d.value = S);
    }
    vt(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([H]) => {
      P(H).catch((z) => se.handleError("other", { message: String(z) }));
    }, { immediate: !0 });
    const V = I(() => bn(b.value, m.value, d.value, n.automation.availability)), O = I(() => V.value.kind === "off"), lt = I(() => dn(b.value)), J = I(() => (y.value.declared.includes("pause") || y.value.declared.includes("resume")) && !lt.value), R = I(() => ge(b.value)), N = I(() => on(y.value.declared)), G = I(() => {
      if (n.automation.availability) return cn(b.value, n.automation.availability)?.text || "";
      const H = Za(d.value);
      if (H) return H;
      const z = typeof b.value?.last_error == "string" ? b.value.last_error.trim() : "";
      return R.value ? z : "";
    }), tt = I(() => fn(n.type?.public_state_schema?.fields, b.value)), dt = I(() => {
      const H = n.type?.public_state_schema?.fields;
      return [...qt(H, b.value, !1), ...qt(H, b.value, !0)];
    }), X = I(() => {
      const H = b.value, z = [];
      tt.value && z.push({ label: "When", value: tt.value });
      const S = Ga(d.value);
      !d.value?.legacy_adoption && H?.next_run_at && !S.some((pt) => pt.label === "Next run") && z.push({ label: "Next run", value: ht(H.next_run_at, { future: !0 }) });
      for (const pt of S)
        z.push({ label: pt.label, value: pt.time ? ht(pt.value, { future: !0 }) : pt.value });
      return z;
    }), ot = I(() => {
      const H = d.value?.drives.flatMap((S) => typeof S.last_round_at == "string" ? [S.last_round_at] : []) || [], z = d.value?.delivery_failures?.last_error?.at;
      return z && H.push(z), H.sort().at(-1) || b.value?.last_run_at;
    }), u = I(() => d.value?.delivery_failures), L = M(null);
    vt(() => n.automation.id, () => {
      L.value = null;
    });
    const T = I(() => L.value ? L.value.latest || b.value?.status || "—" : u.value?.count ? "Failed delivery" : b.value?.status || "—"), v = I(() => L.value ? `${L.value.failed}${L.value.more ? "+" : ""}` : String(u.value?.count ?? 0)), A = I(() => {
      const H = u.value?.last_error;
      return H ? `${H.code}: ${H.message}` : b.value?.last_error;
    }), E = I(() => fe(n.type)), W = I(() => Qe(n.automation, n.type)), Y = I(() => ({ location: Je(n.type) }));
    return vt(() => n.automation.id, () => {
      i.value = "overview";
    }), (H, z) => (s(), c(q, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: z[0] || (z[0] = (S) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", ui, [
          l("span", di, [
            D(r(j), {
              icon: f.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", ci, [
            l("div", {
              class: "kx-drawer-name",
              title: g.value
            }, $(g.value), 9, bi),
            l("div", pi, $(_.value), 1)
          ]),
          D(r(pe), {
            severity: r(pn)(V.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: F(() => [
              V.value.kind === "live" ? (s(), U(r(j), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : w("", !0),
              ut(" " + $(V.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          l("div", fi, [
            J.value ? (s(), U(r(Q), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${O.value ? "Resume" : "Pause"} ${g.value}`,
              title: O.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: z[1] || (z[1] = (S) => !t.automation.deleting_at && o("action", O.value ? "resume" : "pause"))
            }, {
              icon: F(({ class: S }) => [
                D(r(j), {
                  icon: O.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: K(S)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : w("", !0),
            D(an, {
              items: h.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: z[2] || (z[2] = (S) => !t.automation.deleting_at && o("action", S))
            }, null, 8, ["items", "name", "disabled"]),
            D(r(Q), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: z[3] || (z[3] = (S) => o("close"))
            }, {
              icon: F(({ class: S }) => [
                D(r(j), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: K(S)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        l("nav", mi, [
          (s(), c(q, null, st(a, (S) => l("button", {
            key: S.id,
            type: "button",
            role: "tab",
            class: K(["kx-tab", i.value === S.id && "is-active"]),
            "aria-selected": i.value === S.id,
            "data-testid": `drawer-tab-${S.id}`,
            onClick: (pt) => i.value = S.id
          }, [
            D(r(j), {
              icon: S.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            ut(" " + $(S.label), 1)
          ], 10, gi)), 64))
        ]),
        l("div", vi, [
          i.value === "overview" ? (s(), c("section", hi, [
            G.value ? (s(), c("div", yi, [
              l("div", ki, [
                D(r(j), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, $(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", _i, $(G.value), 1),
              N.value ? (s(), U(r(Q), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[4] || (z[4] = (S) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: F(({ class: S }) => [
                  D(r(j), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: K(S)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : w("", !0)
            ])) : w("", !0),
            l("div", xi, [
              (s(!0), c(q, null, st(X.value, (S) => (s(), c("div", {
                key: S.label,
                class: "kx-dfact"
              }, [
                l("span", wi, $(S.label), 1),
                l("strong", $i, $(S.value), 1)
              ]))), 128))
            ]),
            dt.value.length ? (s(), c("div", Ci, [
              z[10] || (z[10] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", Si, [
                (s(!0), c(q, null, st(dt.value, (S) => (s(), c("span", {
                  key: S.label,
                  class: "kx-metric"
                }, [
                  S.icon ? (s(), U(r(j), {
                    key: 0,
                    icon: S.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : w("", !0),
                  l("span", Pi, $(S.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: S.title
                  }, $(S.value), 9, Di)
                ]))), 128))
              ])
            ])) : w("", !0)
          ])) : i.value === "config" ? (s(), c("section", zi, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Kt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: z[5] || (z[5] = (S) => o("changed"))
            }, null, 8, ["attrs"])) : w("", !0),
            E.value && !t.automation.deleting_at ? (s(), U(Kt, {
              key: 1,
              class: "kx-manage-host",
              tag: E.value,
              config: W.value,
              meta: Y.value,
              onChange: z[6] || (z[6] = (S) => o("changed")),
              onClose: z[7] || (z[7] = (S) => i.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (s(), c("div", Ei, "This automation type declares no settings view."))
          ])) : (s(), c("section", Ii, [
            l("div", Li, [
              l("div", Ai, [
                z[11] || (z[11] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                l("strong", Ri, $(ot.value ? r(ht)(ot.value, { future: !0 }) : "Never"), 1)
              ]),
              l("div", Mi, [
                z[12] || (z[12] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                l("strong", ji, $(T.value), 1)
              ]),
              l("div", Ti, [
                z[13] || (z[13] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                l("strong", Bi, $(v.value), 1)
              ])
            ]),
            typeof A.value == "string" && A.value.trim() ? (s(), c("div", Oi, [
              z[14] || (z[14] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: K(["kx-dmsg", R.value || u.value?.count ? "is-err" : "is-ok"])
              }, $(A.value), 3)
            ])) : w("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Va, {
              key: 1,
              root: t.automation.id,
              onSummary: z[8] || (z[8] = (S) => L.value = S),
              onError: z[9] || (z[9] = (S) => r(se).handleError("other", { message: S.message }))
            }, null, 8, ["root"])) : w("", !0)
          ]))
        ])
      ], 8, li)
    ], 64));
  }
});
function Ni(t) {
  const e = M(!1), n = M(null), o = M({}), i = M(!1), a = M(!1), g = M(""), f = M(null), _ = M(null);
  let b = null;
  const y = M(""), h = I(() => t.types.value.filter(
    (u) => u.installable !== !1 && Object.entries(t.inputPreset.value).every(([L, T]) => {
      const v = u.inputs?.properties?.[L];
      return !!v && (!v.enum || typeof T == "string" && v.enum.includes(T));
    })
  )), m = I(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = I(() => n.value ? oo(n.value).filter(([u]) => !(u in t.inputPreset.value)) : []), C = I(() => {
    const u = y.value.trim().toLowerCase();
    return u ? h.value.filter(
      (L) => (L.title || "").toLowerCase().includes(u) || (L.name || "").toLowerCase().includes(u) || de(L).toLowerCase().includes(u)
    ) : h.value;
  });
  function P(u) {
    tt(), y.value = "", n.value = u || null, o.value = u ? { ...$e(u), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, re(J);
  }
  function V(u) {
    tt(), n.value = u, o.value = { ...$e(u), ...t.inputPreset.value }, g.value = "", re(J);
  }
  function O() {
    tt(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function lt() {
    !m.value || n.value || re(() => _.value?.focus({ preventScroll: !0 }));
  }
  async function J() {
    const u = n.value, L = ce(u);
    if (!(!L || !u || !f.value))
      try {
        if (await Qn(L, { timeoutMs: 8e3 }), n.value?.id !== u.id || !f.value) return;
        const T = document.createElement(L);
        T.setAttribute("type-id", u.id), T.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && T.setAttribute("parent-id", t.effectiveParentId.value), T.setAttribute("embedded", "true"), T.addEventListener("automation-installed", G), T.addEventListener("submit-state", R), f.value.innerHTML = "", f.value.appendChild(T), b = T;
      } catch (T) {
        const v = Lr(u);
        g.value = `Failed to load setup UI (${L}${v ? ` at ${v}` : ""}): ` + (T instanceof Error ? T.message : String(T));
      }
  }
  function R(u) {
    a.value = !!u.detail?.saving;
  }
  function N() {
    ce(n.value) ? Ar(b) : ot();
  }
  async function G(u) {
    const L = u.detail;
    if (L?.success === !1) {
      g.value = L?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: L?.id });
      return;
    }
    O(), await t.reload();
  }
  function tt() {
    b && (b.removeEventListener("automation-installed", G), b.removeEventListener("submit-state", R), b.remove(), b = null), f.value && (f.value.innerHTML = "");
  }
  function dt() {
    const u = t.preferredTypeId.value;
    return u ? h.value.find((L) => L.id === u) : void 0;
  }
  function X() {
    P(dt());
  }
  async function ot() {
    const u = n.value;
    if (!u) return;
    const L = ro(u, o.value);
    if (L) {
      g.value = L;
      return;
    }
    i.value = !0, g.value = "";
    try {
      const { data: T } = await gt.post("/api/v1/automations", {
        type: u.id,
        input: ao(u, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (T?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: T.id });
          return;
        }
        O(), await t.reload();
      } else
        g.value = it({ response: { data: T } }, "install failed");
    } catch (T) {
      g.value = it(T, "install failed");
    } finally {
      i.value = !1;
    }
  }
  return {
    showTypeCatalog: m,
    installFields: d,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: i,
    customSaving: a,
    installError: g,
    customInstallHost: f,
    installSearchInput: _,
    typeSearch: y,
    filteredTypes: C,
    openInstall: P,
    openPreferredInstall: X,
    chooseType: V,
    closeInstall: O,
    focusInstallDialog: lt,
    onCreate: N,
    unmountCustomInstallUi: tt
  };
}
function Ui({ automations: t, types: e, query: n, drawerId: o }) {
  const i = I(() => {
    const u = {};
    for (const L of e.value) u[L.id] = L;
    return u;
  }), a = I(() => {
    const u = n.value.trim().toLowerCase();
    return u ? t.value.filter(
      (L) => (L.title || "").toLowerCase().includes(u) || (L.description || "").toLowerCase().includes(u) || (L.type || "").toLowerCase().includes(u)
    ) : t.value;
  });
  function g(u) {
    return u.title || u.id;
  }
  function f(u) {
    return u.type ? i.value[u.type] : void 0;
  }
  function _(u) {
    return u.icon ? u.icon : f(u)?.icon || "tabler:bolt";
  }
  function b(u) {
    return en(f(u));
  }
  function y(u, L) {
    return b(u).has(L);
  }
  function h(u) {
    return tn(b(u));
  }
  function m(u) {
    return rn(nn(f(u)));
  }
  function d(u) {
    return on(b(u));
  }
  function C(u) {
    return fe(f(u));
  }
  function P(u) {
    return Je(f(u));
  }
  function V(u) {
    return u ? Qe(u, f(u)) : {};
  }
  function O(u) {
    return u.public_state;
  }
  function lt(u) {
    return qt(f(u)?.public_state_schema?.fields, O(u), !1);
  }
  function J(u) {
    return qt(f(u)?.public_state_schema?.fields, O(u), !0);
  }
  function R(u) {
    return dn(O(u));
  }
  function N(u) {
    return cn(O(u), u.availability);
  }
  function G(u) {
    return bn(O(u), y(u, "status"), u.drive_status, u.availability);
  }
  function tt(u) {
    return G(u).kind === "off";
  }
  function dt(u) {
    return fn(f(u)?.public_state_schema?.fields, O(u));
  }
  const X = I(() => t.value.find((u) => u.id === o.value) || null), ot = I(() => X.value ? f(X.value) : void 0);
  return {
    typeById: i,
    filtered: a,
    pretty: g,
    typeFor: f,
    iconFor: _,
    declaredActions: b,
    hasAction: y,
    runNowFor: h,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: C,
    manageLocation: P,
    manageConfig: V,
    statusFor: O,
    metrics: lt,
    detailMetrics: J,
    isTerminal: R,
    rowMessage: N,
    statusOf: G,
    isPaused: tt,
    subtitleLine: dt,
    drawerAutomation: X,
    drawerType: ot
  };
}
function Hi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function g(h, m) {
    const d = m.meta, C = t.value.find((P) => P.id === h);
    C && (C.public_state = { ...C.public_state || {}, ...d }, typeof d.title == "string" && (C.title = d.title), typeof d.comment == "string" && (C.description = d.comment), f(h).catch((P) => se.handleError("other", { message: String(P) })));
  }
  async function f(h) {
    if (!t.value.some((P) => P.id === h && P.drive_status)) return;
    const m = Symbol(h);
    a.set(h, m);
    const d = await mn(h);
    if (a.get(h) !== m) return;
    a.delete(h);
    const C = t.value.find((P) => P.id === h);
    C && (C.drive_status = d);
  }
  function _(h) {
    const m = {};
    for (const d of e(h)?.public_state_schema?.fields || [])
      d?.key && d.type && (m[d.key] = d.type);
    return m;
  }
  function b() {
    i++, o.clear(), a.clear();
    for (const h of n.values()) h();
    n.clear();
  }
  function y() {
    const h = new Set(t.value.map((d) => d.id).filter(Boolean));
    for (const [d, C] of n)
      h.has(d) || (C(), n.delete(d), a.delete(d));
    const m = i;
    for (const d of h) {
      if (n.has(d) || o.has(d)) continue;
      o.add(d);
      const C = t.value.find((V) => V.id === d), P = No(d, (V) => g(d, V), C ? _(C) : void 0);
      if (o.delete(d), !!P) {
        if (m !== i || !t.value.some((V) => V.id === d)) {
          P();
          continue;
        }
        n.set(d, P);
      }
    }
  }
  return { syncRealtimeSubscriptions: y, clearRealtimeSubscriptions: b, refreshDriveStatus: f };
}
function Vi() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Ki({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: a }) {
  async function g() {
    try {
      const { data: y } = await gt.get("/api/v1/automations/types");
      e.value = y?.success ? y.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const f = Vi();
  async function _() {
    const y = f();
    n.value = !0, o.value = "";
    try {
      const { data: h } = await gt.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!h?.success) throw new Error(it(h?.error, "failed to load automations"));
      if (!y()) return;
      t.value = h.automations || [], a();
    } catch (h) {
      if (!y()) return;
      a(), o.value = it(h, "failed to load automations");
    } finally {
      y() && (n.value = !1);
    }
  }
  async function b() {
    await g(), await _();
  }
  return { fetchTypes: g, fetchAutomations: _, reload: b };
}
function qi(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await gt.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), _ = URL.createObjectURL(f), b = document.createElement("a");
      b.href = _, b.download = `${g}.automation.json`, document.body.appendChild(b), b.click(), b.remove(), URL.revokeObjectURL(_);
    } catch (a) {
      e.value = it(a, "Automation export failed.");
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
}, Rs = /* @__PURE__ */ yt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), i = M(!1), a = M(""), g = M(""), f = M(""), _ = /* @__PURE__ */ new Map(), b = M(""), y = M(""), h = Ui({ automations: n, types: o, query: g, drawerId: y }), {
      filtered: m,
      pretty: d,
      typeFor: C,
      iconFor: P,
      hasAction: V,
      actionItemsFor: O,
      recoverFor: lt,
      manageTag: J,
      manageLocation: R,
      manageConfig: N,
      metrics: G,
      detailMetrics: tt,
      isTerminal: dt,
      rowMessage: X,
      statusOf: ot,
      isPaused: u,
      subtitleLine: L,
      drawerAutomation: T,
      drawerType: v
    } = h, A = Hi(n, C), { syncRealtimeSubscriptions: E, clearRealtimeSubscriptions: W, refreshDriveStatus: Y } = A, H = qi(b, a, d), { exportAutomation: z } = H, S = Hn(), pt = Vn(), Pt = I(() => S.value?.mode === "create"), Yt = I(() => S.value?.mode === "component"), gn = io(S), ve = I(() => String(S.value?.componentId || "").trim()), Zt = I(() => Ir(S.value?.route)), he = I(() => Zt.value?.typeId || String(S.value?.typeId || "").trim()), vn = I(() => ve.value || gn.value), hn = Ki({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => ve.value || void 0,
      syncRealtimeSubscriptions: E
    }), { fetchAutomations: kt, reload: Gt } = hn, _t = Ni({
      types: o,
      createMode: Pt,
      componentMode: Yt,
      effectiveParentId: vn,
      preferredTypeId: he,
      inputPreset: I(() => Zt.value?.input ?? Ve(S.value?.input)),
      emitHost: (k, x) => pt(k, x),
      reload: () => Gt()
    });
    vt([Zt, () => o.value.some((k) => k.id === he.value)], ([k, x]) => {
      k && x && _t.openPreferredInstall();
    }, { immediate: !0 });
    const ct = M(null), Ft = M({}), Dt = M(!1), xt = M(""), rt = M(null), ft = M(null);
    function yn(k) {
      ft.value = k;
    }
    function ye() {
      ft.value = null;
    }
    function kn(k) {
      const x = k?.id || "";
      return {
        resource_id: x,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(x)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(x)}`,
        title: k ? d(k) : ""
      };
    }
    function ke(k, x) {
      if (!k.deleting_at)
        switch (x) {
          case "reconfigure":
            Dn(k);
            break;
          case "share":
            yn(k);
            break;
          case "export":
            z(k);
            break;
          case "delete":
            Jt(k);
            break;
          default:
            Xt(k, x);
        }
    }
    function _e(k) {
      if (k.deleting_at) return;
      const x = lt(k);
      x && Xt(k, x);
    }
    function _n(k) {
      y.value = k.id, kt();
    }
    function xn() {
      y.value = "";
    }
    function wn(k) {
      const x = T.value;
      x && ke(x, k);
    }
    function $n() {
      const k = T.value;
      k && _e(k);
    }
    async function Xt(k, x) {
      if (k.deleting_at || f.value) return;
      f.value = k.id, a.value = "";
      const p = C(k)?.controls?.some((at) => at.name === x) === !0, Z = `${k.id}:${x}`, xe = p ? _.get(Z) || crypto.randomUUID() : "";
      p && _.set(Z, xe);
      try {
        const { data: at } = await gt.post(
          `/api/v1/automations/${k.id}/actions/${x}`,
          p ? { request_id: xe } : {}
        );
        if (!at?.success) {
          a.value = it({ response: { data: at } }, `${x} failed`);
          return;
        }
        if (p && at.result?.state === "succeeded" && _.delete(Z), at.result && typeof at.result == "object") {
          const { success: ee, ...En } = at.result;
          k.public_state = { ...k.public_state || {}, ...En };
        }
        if (k.drive_status?.drives?.length)
          await Y(k.id);
        else if (x === "pause" || x === "resume") {
          const ee = typeof at.result?.paused == "boolean" ? at.result.paused : x === "pause";
          k.public_state = {
            ...k.public_state || {},
            enabled: !ee,
            status: at.result?.status || (ee ? "paused" : "active")
          };
        }
      } catch (at) {
        a.value = it(at, `${x} failed`);
      } finally {
        f.value = "";
      }
    }
    async function Cn(k) {
      await Xt(k, u(k) ? "resume" : "pause");
    }
    function Jt(k) {
      ct.value = k, xt.value = "";
      const x = C(k), p = {};
      for (const Z of x?.delete_options || []) p[Z.key] = !!Z.default;
      Ft.value = p;
    }
    function Qt(k) {
      return k ? C(k)?.delete_options || [] : [];
    }
    function Sn(k) {
      rt.value = null, Jt(k);
    }
    async function Pn() {
      const k = ct.value;
      if (k) {
        Dt.value = !0, xt.value = "";
        try {
          const p = Qt(k).length ? { options: { ...Ft.value } } : {}, { data: Z } = await gt.delete(`/api/v1/automations/${k.id}`, { data: p });
          Z?.success ? (zn(k.id, Z), ct.value = null, await kt()) : xt.value = it({ response: { data: Z } }, "failed to delete automation");
        } catch (x) {
          xt.value = it(x, "failed to delete automation");
        } finally {
          Dt.value = !1;
        }
      }
    }
    function Dn(k) {
      J(k) && (rt.value = k);
    }
    async function te(k = !0) {
      rt.value = null, k && await Gt();
    }
    Kn(async () => {
      try {
        await Gt(), Pt.value && _t.openPreferredInstall();
      } catch (k) {
        a.value = it(k, "host API unavailable");
      }
    }), be(() => {
      _t.unmountCustomInstallUi(), W();
    });
    const { acceptDeletion: zn } = Uo(n, (k) => k.id, void 0, kt);
    return (k, x) => (s(), c("div", Wi, [
      Pt.value ? w("", !0) : (s(), c("header", Yi, [
        Yt.value ? w("", !0) : (s(), c(q, { key: 0 }, [
          l("div", Zi, [
            D(r(j), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          x[10] || (x[10] = l("div", { class: "kx-head-text" }, [
            l("h1", { class: "kx-head-title" }, "Automations"),
            l("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        l("div", Gi, [
          l("span", Xi, $(n.value.length) + " automation" + $(n.value.length !== 1 ? "s" : ""), 1),
          l("div", Ji, [
            D(r(j), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            mt(l("input", {
              "onUpdate:modelValue": x[0] || (x[0] = (p) => g.value = p),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [ie, g.value]
            ])
          ]),
          D(r(Q), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: x[1] || (x[1] = (p) => r(_t).openPreferredInstall())
          }, {
            icon: F(({ class: p }) => [
              D(r(j), {
                icon: "tabler:plus",
                class: K(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !Pt.value && a.value ? (s(), c("div", Qi, $(a.value), 1)) : w("", !0),
      Pt.value ? w("", !0) : (s(), c("div", ts, [
        i.value && !n.value.length ? (s(), c("div", es, [
          D(r(j), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          x[11] || (x[11] = ut(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (s(), c("div", as, [
          (s(!0), c(q, null, st(r(m), (p) => (s(), c("div", {
            key: p.id,
            class: K(["kx-row", y.value === p.id && "is-open"])
          }, [
            l("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(d)(p)} details`,
              onClick: (Z) => !p.deleting_at && _n(p),
              disabled: !!p.deleting_at
            }, [
              l("span", ss, [
                D(r(j), {
                  icon: r(P)(p),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", ls, [
                l("span", {
                  class: "kx-name",
                  title: r(d)(p)
                }, $(r(d)(p)), 9, us),
                l("span", ds, [
                  l("span", null, $(r(C)(p)?.title || "Automation"), 1),
                  r(L)(p) ? (s(), c("span", cs, " · " + $(r(L)(p)), 1)) : w("", !0),
                  r(It)(p.drive_status).last ? (s(), c("span", bs, " · last ran " + $(r(ht)(r(It)(p.drive_status).last, { future: !0 })), 1)) : w("", !0),
                  r(It)(p.drive_status).next ? (s(), c("span", ps, " · next " + $(r(ht)(r(It)(p.drive_status).next, { future: !0 })), 1)) : w("", !0)
                ])
              ])
            ], 8, is),
            D(r(pe), {
              severity: r(pn)(r(ot)(p).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: F(() => [
                r(ot)(p).kind === "live" ? (s(), U(r(j), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : w("", !0),
                ut(" " + $(r(ot)(p).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            l("div", fs, [
              (r(V)(p, "pause") || r(V)(p, "resume")) && !r(dt)(p) ? (s(), U(r(Q), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!p.deleting_at || f.value === p.id,
                "aria-label": `${r(u)(p) ? "Resume" : "Pause"} ${r(d)(p)}`,
                title: r(u)(p) ? "Resume" : "Pause",
                onClick: (Z) => Cn(p)
              }, {
                icon: F(({ class: Z }) => [
                  D(r(j), {
                    icon: r(u)(p) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: K(Z)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : w("", !0),
              D(an, {
                items: r(O)(p),
                name: r(d)(p),
                busy: !!p.deleting_at || f.value === p.id,
                onSelect: (Z) => ke(p, Z)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            p.deleting_at || r(X)(p) || r(tt)(p).length || r(G)(p).length ? (s(), c("div", ms, [
              D(jo, {
                state: p,
                onRetry: (Z) => Jt(p)
              }, null, 8, ["state", "onRetry"]),
              r(X)(p) ? (s(), c("div", {
                key: 0,
                class: K(["kx-rowmsg", `kx-rowmsg-${r(X)(p)?.tone}`])
              }, [
                D(r(j), {
                  icon: r(X)(p)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", {
                  class: "kx-rowmsg-txt",
                  title: r(X)(p)?.text
                }, $(r(X)(p)?.text), 9, gs),
                r(X)(p)?.tone === "error" && r(lt)(p) ? (s(), U(r(Q), {
                  key: 0,
                  type: "button",
                  severity: "danger",
                  text: "",
                  size: "small",
                  class: "kx-recover",
                  "data-testid": "row-recover",
                  "aria-label": `Recover ${r(d)(p)}`,
                  disabled: !!p.deleting_at || f.value === p.id,
                  label: "Recover",
                  onClick: (Z) => _e(p)
                }, {
                  icon: F(({ class: Z }) => [
                    D(r(j), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: K(Z)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : w("", !0)
              ], 2)) : w("", !0),
              D(fa, {
                face: r(G)(p),
                detail: r(tt)(p)
              }, null, 8, ["face", "detail"])
            ])) : w("", !0)
          ], 2))), 128))
        ])) : (s(), c("div", rs, [...x[14] || (x[14] = [
          l("div", { class: "kx-empty-title" }, "No matches", -1),
          l("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (s(), c("div", ns, [
          l("div", os, [
            D(r(j), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          x[12] || (x[12] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          x[13] || (x[13] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1)),
          D(r(Q), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: x[2] || (x[2] = (p) => r(_t).openPreferredInstall())
          }, {
            icon: F(({ class: p }) => [
              D(r(j), {
                icon: "tabler:plus",
                class: K(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ])),
      r(T) ? (s(), U(Fi, {
        key: 3,
        automation: r(T),
        type: r(v),
        onClose: xn,
        onAction: wn,
        onRecover: $n,
        onChanged: r(kt)
      }, null, 8, ["automation", "type", "onChanged"])) : w("", !0),
      D(ia, {
        flow: r(_t),
        "component-mode": Yt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      rt.value ? (s(), U(r(Lt), {
        key: 4,
        visible: !!rt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(d)(rt.value),
        "onUpdate:visible": x[6] || (x[6] = (p) => {
          p || te(!1);
        })
      }, {
        header: F(() => [
          l("span", vs, [
            D(r(j), {
              icon: r(P)(rt.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", hs, [
            l("span", ys, $(r(d)(rt.value)), 1),
            l("span", ks, $(r(C)(rt.value)?.title || "Automation"), 1)
          ])
        ]),
        footer: F(() => [
          D(r(Q), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: x[5] || (x[5] = (p) => Sn(rt.value))
          }, {
            icon: F(({ class: p }) => [
              D(r(j), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: K(p)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: F(() => [
          l("div", _s, [
            D(Kt, {
              class: "kx-manage-host",
              tag: r(J)(rt.value),
              config: r(N)(rt.value),
              meta: { location: r(R)(rt.value) },
              onCreated: x[3] || (x[3] = (p) => te(!0)),
              onClose: x[4] || (x[4] = (p) => te(!0)),
              onChange: r(kt)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : w("", !0),
      ft.value ? (s(), U(r(Lt), {
        key: 5,
        visible: !!ft.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(d)(ft.value)}`,
        "onUpdate:visible": x[7] || (x[7] = (p) => {
          p || ye();
        })
      }, {
        header: F(() => [
          l("span", xs, [
            D(r(j), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", ws, [
            l("span", $s, "Share " + $(r(d)(ft.value)), 1),
            l("span", Cs, $(r(C)(ft.value)?.title || "Automation"), 1)
          ])
        ]),
        default: F(() => [
          l("div", Ss, [
            D(Kt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: kn(ft.value),
              onClose: ye,
              onChange: r(kt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : w("", !0),
      ct.value ? (s(), U(r(Lt), {
        key: 6,
        visible: !!ct.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": x[9] || (x[9] = (p) => {
          p || (ct.value = null);
        })
      }, {
        footer: F(() => [
          D(r(Q), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Dt.value,
            onClick: x[8] || (x[8] = (p) => ct.value = null)
          }, null, 8, ["disabled"]),
          D(r(Q), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Dt.value,
            disabled: Dt.value,
            onClick: Pn
          }, {
            icon: F(({ class: p }) => [
              D(r(j), {
                icon: "tabler:trash",
                class: K(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: F(() => [
          l("div", Ps, [
            l("p", null, [
              x[15] || (x[15] = ut(" Delete ", -1)),
              l("strong", null, $(r(d)(ct.value)), 1),
              x[16] || (x[16] = ut("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            Qt(ct.value).length ? (s(), c("div", Ds, [
              (s(!0), c(q, null, st(Qt(ct.value), (p) => (s(), c("label", {
                key: p.key,
                class: "kx-delopt"
              }, [
                mt(l("input", {
                  "onUpdate:modelValue": (Z) => Ft.value[p.key] = Z,
                  type: "checkbox"
                }, null, 8, zs), [
                  [Ue, Ft.value[p.key]]
                ]),
                l("span", Es, [
                  l("span", Is, $(p.title || p.key), 1),
                  p.description ? (s(), c("span", Ls, $(p.description), 1)) : w("", !0)
                ])
              ]))), 128))
            ])) : w("", !0),
            xt.value ? (s(), c("div", As, $(xt.value), 1)) : w("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : w("", !0)
    ]));
  }
}), Vs = {
  rootComponent: Rs,
  plugins: [qn]
};
export {
  Vs as mountConfig
};
//# sourceMappingURL=lazy-mount-DqMUGxNf.js.map
