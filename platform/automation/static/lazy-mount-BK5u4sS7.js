import { B as St, b as je, s as Te, c as Bt, f as $t, R as Oe, d as Be, L as In, e as wt, v as zt, g as Ln, U as An, I as we, h as Rn, r as Fe, i as Mn, j as jn, k as Tn, C as On, m as Bn, S as Fn, _ as Un, x as ne, n as Nn, u as Hn, a as Vn, o as Kn, P as qn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as c, mergeProps as O, renderSlot as Q, createTextVNode as lt, toDisplayString as P, resolveComponent as Ht, resolveDirective as Ue, withDirectives as mt, createBlock as U, resolveDynamicComponent as Vt, withCtx as F, createCommentVNode as C, normalizeClass as K, createElementVNode as l, defineComponent as ht, computed as I, withModifiers as oe, Fragment as V, createVNode as E, unref as a, watch as vt, onBeforeUnmount as be, Transition as Wn, isRef as Yn, vModelText as ie, renderList as st, vModelCheckbox as Ne, vModelDynamic as Zn, ref as M, nextTick as re } from "vue";
import { s as Gn, a as Xn, b as Jn } from "./index-BSqkwqpC.js";
import { on as He, api as bt, host as se, loadByTagName as Qn } from "@wippy-fe/proxy";
import { Icon as T } from "@iconify/vue";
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
function vo(t, e, n, o, i, r) {
  return s(), c("span", O({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [Q(t.$slots, "default", {}, function() {
    return [lt(P(t.value), 1)];
  })], 16, go);
}
Ke.render = vo;
var yo = `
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
  return (e = ho(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ho(t) {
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
}, xo = St.extend({
  name: "button",
  style: yo,
  classes: _o
}), wo = {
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
function J(t, e, n) {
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
var Z = {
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
      return O(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return $t(J(J(J(J(J(J(J(J(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return $t(J(J({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return $t(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Gn,
    Badge: Ke
  },
  directives: {
    ripple: Oe
  }
}, So = ["data-p"], Po = ["data-p"];
function Do(t, e, n, o, i, r) {
  var g = Ht("SpinnerIcon"), p = Ht("Badge"), $ = Ue("ripple");
  return t.asChild ? Q(t.$slots, "default", {
    key: 1,
    class: K(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : mt((s(), U(Vt(t.as), O({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: F(function() {
      return [Q(t.$slots, "default", {}, function() {
        return [t.loading ? Q(t.$slots, "loadingicon", O({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), c("span", O({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), U(g, O({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : Q(t.$slots, "icon", O({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), c("span", O({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, So)) : C("", !0)];
        }), t.label ? (s(), c("span", O({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), P(t.label), 17, Po)) : C("", !0), t.badge ? (s(), U(p, {
          key: 3,
          value: t.badge,
          class: K(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : C("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[$]]);
}
Z.render = Do;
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
function Ro(t, e, n, o, i, r) {
  return s(), c("div", O({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), c("svg", O({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, t.ptm("spin")), [l("circle", O({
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
const Mo = { key: 0 }, jo = /* @__PURE__ */ ht({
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
      n.value ? (s(), c(V, { key: 0 }, [
        l("span", null, [
          i[3] || (i[3] = lt("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), c("span", Mo, ": " + P(t.state.deletion_job.last_error), 1)) : C("", !0)
        ]),
        E(a(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = oe((r) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), c(V, { key: 1 }, [
        E(a(qe), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : C("", !0);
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
function Oo(t, e) {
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
  for (const r of i) {
    if (r.event !== "component.meta.changed" && r.event !== "component.deleting" && r.event !== "component.deleted") continue;
    const g = String(r.component_id || ""), p = String(o.topic || r.topic || "");
    if (e === void 0) {
      if (!g && (!p.startsWith("component.") || p === "component.")) continue;
    } else if (g && g !== e || !g && p !== `component.${e}`) continue;
    const $ = g || e || p.slice(10);
    return r.event === "component.deleting" && typeof r.deletion_job_id == "string" && r.deletion_job_id ? { event: r.event, component_id: $, deletion_job_id: r.deletion_job_id } : r.event !== "component.meta.changed" ? { event: r.event, component_id: $ } : {
      event: "component.meta.changed",
      component_id: $,
      meta: Oo(Et(r.meta) ? r.meta : {}, n),
      deleted: Array.isArray(r.deleted) ? r.deleted.map(String) : []
    };
  }
  return null;
}
function Bo(t, e, n) {
  const o = We(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Fo(t, e) {
  const n = We(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Uo(t, e, n) {
  if (!t) return null;
  const o = He(`component.${t}`, (i) => {
    const r = Bo(i, t, n);
    r && e(r);
  });
  return typeof o == "function" ? o : null;
}
function No(t, e, n, o) {
  const i = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
  function g(b, h) {
    const y = t.value.find((B) => e(B) === b), m = r.get(b), d = h?.job_id || m?.state.deletion_job_id || y?.deletion_job_id, D = m ? m.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((m || y?.deleting_at) && d === D || d && m?.superseded.has(d)) return;
    const z = {
      deleting_at: m?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, H = new Set(m?.superseded);
    for (const B of [m?.state.deletion_job_id, y?.deletion_job_id])
      B && B !== d && H.add(B);
    r.set(b, { state: z, superseded: H }), y && (Object.assign(y, z), y.deletion_job = void 0);
  }
  const p = vt(() => t.value, (b, h = []) => {
    const y = b.filter((m) => !i.has(e(m)));
    for (const m of h)
      i.has(e(m)) || y.some((d) => e(d) === e(m)) || m.deleting_at && o?.(e(m));
    if (y.length !== b.length) {
      t.value = y;
      return;
    }
    for (const m of b) {
      m.deleting_at && m.deletion_job === void 0 && !h.includes(m) && (m.deletion_job = null);
      const d = r.get(e(m));
      if (d) {
        const z = m.deletion_job_id;
        m.deleting_at && z && z !== d.state.deletion_job_id && !d.superseded.has(z) && (d.state.deletion_job_id && d.superseded.add(d.state.deletion_job_id), d.state.deletion_job_id = z), z !== d.state.deletion_job_id && (m.deletion_job = void 0), Object.assign(m, d.state);
      }
      const D = h.find((z) => e(z) === e(m));
      m.deletion_job === void 0 && D?.deletion_job_id === m.deletion_job_id && (m.deletion_job = D?.deletion_job);
    }
  }, { immediate: !0 }), $ = He("@message", (b) => {
    const h = Fo(b);
    if (!h) return;
    const y = t.value.find((m) => e(m) === h.component_id);
    h.event === "component.deleted" ? (y && !i.has(h.component_id) && o?.(h.component_id), i.add(h.component_id), r.delete(h.component_id), t.value = t.value.filter((m) => e(m) !== h.component_id)) : y && g(h.component_id, { job_id: h.deletion_job_id });
  });
  return be(() => {
    p(), typeof $ == "function" && $();
  }), { acceptDeletion: g };
}
var Ye = {
  name: "WindowMaximizeIcon",
  extends: Be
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
function Yo(t, e, n, o, i, r) {
  return s(), c("svg", O({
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
  extends: Be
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
function tr(t, e, n, o, i, r) {
  return s(), c("svg", O({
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
      var o = this, i = n.value || {}, r = i.onFocusIn, g = i.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(p) {
        p.forEach(function($) {
          if ($.type === "childList" && !e.contains(document.activeElement)) {
            var b = function(y) {
              var m = we(y) ? we(y, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? y : zt(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : zt(y);
              return Te(m) ? m : y.nextSibling && b(y.nextSibling);
            };
            wt(b($.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(p) {
        return r && r(p);
      }, e.$_pfocustrap_focusoutlistener = function(p) {
        return g && g(p);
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
      var o = n.value || {}, i = o.autoFocusSelector, r = i === void 0 ? "" : i, g = o.firstFocusableSelector, p = g === void 0 ? "" : g, $ = o.autoFocus, b = $ === void 0 ? !1 : $, h = zt(e, "[autofocus]".concat(this.getComputedSelector(r)));
      b && !h && (h = zt(e, this.getComputedSelector(p))), wt(h);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, r = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? zt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      wt(r);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, r = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? In(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      wt(r);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, r = i.tabIndex, g = r === void 0 ? 0 : r, p = i.firstFocusableSelector, $ = p === void 0 ? "" : p, b = i.lastFocusableSelector, h = b === void 0 ? "" : b, y = function(z) {
        return An("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: z?.bind(o)
        });
      }, m = y(this.onFirstHiddenElementFocus), d = y(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = $, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = h, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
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
    var n = e.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], i = o.find(function(r) {
      return r === n.position;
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
      this.modal && !this.isUnstyled && Nn(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Un(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
          var o = Tn(e.container), i = On(e.container), r = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, p = e.container.getBoundingClientRect(), $ = p.left + r, b = p.top + g, h = Bn(), y = getComputedStyle(e.container), m = parseFloat(y.marginLeft), d = parseFloat(y.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? ($ >= e.minX && $ + o < h.width && (e.lastPageX = n.pageX, e.container.style.left = $ - m + "px"), b >= e.minY && b + i < h.height && (e.lastPageY = n.pageY, e.container.style.top = b - d + "px")) : (e.lastPageX = n.pageX, e.container.style.left = $ - m + "px", e.lastPageY = n.pageY, e.container.style.top = b - d + "px");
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
    ripple: Oe,
    focustrap: ir
  },
  components: {
    Button: Z,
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
var mr = ["data-p"], gr = ["aria-labelledby", "aria-modal", "data-p"], vr = ["id"], yr = ["data-p"];
function hr(t, e, n, o, i, r) {
  var g = Ht("Button"), p = Ht("Portal"), $ = Ue("focustrap");
  return s(), U(p, {
    appendTo: t.appendTo
  }, {
    default: F(function() {
      return [i.containerVisible ? (s(), c("div", O({
        key: 0,
        ref: r.maskRef,
        class: t.cx("mask"),
        style: t.sx("mask", !0, {
          position: t.position,
          modal: t.modal
        }),
        onMousedown: e[1] || (e[1] = function() {
          return r.onMaskMouseDown && r.onMaskMouseDown.apply(r, arguments);
        }),
        onMouseup: e[2] || (e[2] = function() {
          return r.onMaskMouseUp && r.onMaskMouseUp.apply(r, arguments);
        }),
        "data-p": r.dataP
      }, t.ptm("mask")), [E(Wn, O({
        name: "p-dialog",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: F(function() {
          return [t.visible ? mt((s(), c("div", O({
            key: 0,
            ref: r.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": r.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": r.dataP
          }, t.ptmi("root")), [t.$slots.container ? Q(t.$slots, "container", {
            key: 0,
            closeCallback: r.close,
            maximizeCallback: function(h) {
              return r.maximize(h);
            },
            initDragCallback: r.initDrag
          }) : (s(), c(V, {
            key: 1
          }, [t.showHeader ? (s(), c("div", O({
            key: 0,
            ref: r.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return r.initDrag && r.initDrag.apply(r, arguments);
            })
          }, t.ptm("header")), [Q(t.$slots, "header", {
            class: K(t.cx("title"))
          }, function() {
            return [t.header ? (s(), c("span", O({
              key: 0,
              id: r.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), P(t.header), 17, vr)) : C("", !0)];
          }), l("div", O({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? Q(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(h) {
              return r.maximize(h);
            }
          }, function() {
            return [E(g, O({
              ref: r.maximizableRef,
              autofocus: i.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: r.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: F(function(b) {
                return [Q(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(Vt(r.maximizeIconComponent), O({
                    class: [b.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : C("", !0), t.closable ? Q(t.$slots, "closebutton", {
            key: 1,
            closeCallback: r.close
          }, function() {
            return [E(g, O({
              ref: r.closeButtonRef,
              autofocus: i.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: r.close,
              "aria-label": r.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: F(function(b) {
                return [Q(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(Vt(t.closeIcon ? "span" : "TimesIcon"), O({
                    class: [t.closeIcon, b.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : C("", !0)], 16)], 16)) : C("", !0), l("div", O({
            ref: r.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": r.dataP
          }, Ie(Ie({}, t.contentProps), t.ptm("content"))), [Q(t.$slots, "default")], 16, yr), t.footer || t.$slots.footer ? (s(), c("div", O({
            key: 1,
            ref: r.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [Q(t.$slots, "footer", {}, function() {
            return [lt(P(t.footer), 1)];
          })], 16)) : C("", !0)], 64))], 16, gr)), [[$, {
            disabled: !t.modal
          }]]) : C("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, mr)) : C("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Lt.render = hr;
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
  extends: Bt,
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
function Ot(t) {
  "@babel/helpers - typeof";
  return Ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ot(t);
}
function $r(t, e, n) {
  return (e = Cr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Cr(t) {
  var e = Sr(t, "string");
  return Ot(e) == "symbol" ? e : e + "";
}
function Sr(t, e) {
  if (Ot(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ot(o) != "object") return o;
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
function Dr(t, e, n, o, i, r) {
  return s(), c("span", O({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(Vt(t.$slots.icon), O({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), c("span", O({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : C("", !0), t.value != null || t.$slots.default ? Q(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", O({
      class: t.cx("label")
    }, t.ptm("label")), P(t.value), 17)];
  }) : C("", !0)], 16, Pr);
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
function yt(t, e) {
  const n = zr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, r = e?.maxUnit ?? "day", g = e?.future ?? !1, p = 6e4, $ = 60 * p, b = 24 * $, h = 30 * b, y = 365 * b, m = o - n;
  if (g && m < 0) {
    const z = -m;
    return z < p ? "in <1m" : z < $ ? `in ${Math.floor(z / p)}m` : z < b ? `in ${Math.floor(z / $)}h` : `in ${Math.floor(z / b)}d`;
  }
  const d = Math.max(0, m);
  if (d < p) return "just now";
  const D = i ? " ago" : "";
  return d < $ ? `${Math.floor(d / p)}m${D}` : d < b ? `${Math.floor(d / $)}h${D}` : r === "year" ? d < h ? `${Math.floor(d / b)}d${D}` : d < y ? `${Math.floor(d / h)}mo${D}` : `${Math.floor(d / y)}y${D}` : `${Math.floor(d / b)}d${D}`;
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
}, Or = { class: "kx-cat-search" }, Br = {
  key: 0,
  class: "kx-cat-empty"
}, Fr = {
  key: 1,
  class: "kx-cat"
}, Ur = ["onClick"], Nr = { class: "kx-cat-ico" }, Hr = { class: "kx-cat-text" }, Vr = { class: "kx-cat-name" }, Kr = {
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
}, ia = /* @__PURE__ */ ht({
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
      installType: r,
      installForm: g,
      installing: p,
      customSaving: $,
      installError: b,
      customInstallHost: h,
      installSearchInput: y,
      typeSearch: m,
      filteredTypes: d,
      chooseType: D,
      closeInstall: z,
      focusInstallDialog: H,
      onCreate: B
    } = e.flow;
    return (tt, Y) => (s(), U(a(Lt), {
      visible: a(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: K(["kx-modal kx-modal-2p", { "kx-modal-solo": !a(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Y[1] || (Y[1] = (R) => {
        R || a(z)();
      }),
      onShow: a(H)
    }, {
      header: F(() => [
        l("span", Rr, [
          E(a(T), {
            icon: a(r) && a(r).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", Mr, [
          l("span", jr, P(a(r) ? a(r).title || a(r).name : "Add an automation"), 1),
          Y[2] || (Y[2] = l("span", { class: "kx-modal-head-sub" }, "Configure an automation.", -1))
        ])
      ]),
      footer: F(() => [
        a(b) ? (s(), c("div", aa, P(a(b)), 1)) : C("", !0),
        E(a(Z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: a(p) || a($),
          onClick: a(z)
        }, null, 8, ["disabled", "onClick"]),
        a(r) ? (s(), U(a(Z), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: a(p) || a($) ? "Creating…" : "Create",
          loading: a(p) || a($),
          disabled: a(p) || a($),
          onClick: a(B)
        }, {
          icon: F(({ class: R }) => [
            E(a(T), {
              icon: "tabler:plus",
              class: K(R),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : C("", !0)
      ]),
      default: F(() => [
        l("div", {
          class: K(["kx-2p", { "kx-2p-solo": !a(n) }])
        }, [
          a(n) ? (s(), c("div", Tr, [
            l("div", Or, [
              E(a(T), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              mt(l("input", {
                ref_key: "installSearchInput",
                ref: y,
                "onUpdate:modelValue": Y[0] || (Y[0] = (R) => Yn(m) ? m.value = R : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [ie, a(m)]
              ])
            ]),
            a(d).length ? (s(), c("div", Fr, [
              (s(!0), c(V, null, st(a(d), (R) => (s(), c("button", {
                key: R.id,
                class: K(["kx-cat-card", a(r)?.id === R.id && "sel"]),
                onClick: (N) => a(D)(R)
              }, [
                l("span", Nr, [
                  E(a(T), {
                    icon: R.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Hr, [
                  l("span", Vr, P(R.title || R.name), 1),
                  a(de)(R) ? (s(), c("span", Kr, P(a(de)(R)), 1)) : C("", !0)
                ]),
                E(a(T), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, Ur))), 128))
            ])) : (s(), c("div", Br, "No setups match “" + P(a(m)) + "”.", 1))
          ])) : C("", !0),
          l("div", qr, [
            a(n) ? (s(), c("div", Wr, "Setup")) : C("", !0),
            l("div", Yr, [
              a(r) ? (s(), c(V, { key: 1 }, [
                a(ce)(a(r)) ? (s(), c("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: h,
                  class: "kx-custom-host"
                }, null, 512)) : a(o).length ? (s(), c("div", Xr, [
                  (s(!0), c(V, null, st(a(o), ([R, N]) => (s(), c("label", {
                    key: R,
                    class: "kx-field"
                  }, [
                    l("span", Jr, [
                      lt(P(N.title || R) + " ", 1),
                      a(to)(a(r), R) ? (s(), c("span", Qr, "*")) : C("", !0)
                    ]),
                    N.enum ? (s(), U(a(Jn), {
                      key: 0,
                      class: "kx-select",
                      "model-value": a(g)[R],
                      options: a(eo)(a(r), R, N),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": N.title || R,
                      "onUpdate:modelValue": (W) => a(g)[R] = W
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : N.type === "boolean" ? mt((s(), c("input", {
                      key: 1,
                      "onUpdate:modelValue": (W) => a(g)[R] = W,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, ta)), [
                      [Ne, a(g)[R]]
                    ]) : N.type === "number" || N.type === "integer" ? mt((s(), c("input", {
                      key: 2,
                      "onUpdate:modelValue": (W) => a(g)[R] = W,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ea)), [
                      [
                        ie,
                        a(g)[R],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : mt((s(), c("input", {
                      key: 3,
                      "onUpdate:modelValue": (W) => a(g)[R] = W,
                      class: "kx-input",
                      type: a(no)(N),
                      placeholder: N.description || ""
                    }, null, 8, na)), [
                      [Zn, a(g)[R]]
                    ]),
                    N.description && !(N.type !== "boolean" && !N.enum) ? (s(), c("span", oa, P(N.description), 1)) : N.description && N.enum ? (s(), c("span", ra, P(N.description), 1)) : C("", !0)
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
}, ca = { class: "kx-metrics kx-metrics-detail" }, ba = { class: "kx-metric-k" }, pa = ["title"], fa = /* @__PURE__ */ ht({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), c(V, null, [
      t.face.length ? (s(), c("div", sa, [
        (s(!0), c(V, null, st(t.face, (o) => (s(), c("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(a(T), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : C("", !0),
          l("span", la, P(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, P(o.value), 9, ua)
        ]))), 128))
      ])) : C("", !0),
      t.detail.length ? (s(), c("details", da, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", ca, [
          (s(!0), c(V, null, st(t.detail, (o) => (s(), c("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(a(T), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : C("", !0),
            l("span", ba, P(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, P(o.value), 9, pa)
          ]))), 128))
        ])
      ])) : C("", !0)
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
const ya = ["run", "recovery", "edit", "delete"], ha = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function ka(t) {
  return ya.map((e) => ({ group: e, label: ha[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function _a(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const xa = ["aria-label"], wa = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, $a = ["data-testid", "aria-label", "disabled", "onClick"], Ca = { class: "kx-menu-item-body" }, Sa = { class: "kx-menu-item-label" }, Pa = { class: "kx-menu-item-desc" }, an = /* @__PURE__ */ ht({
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
    const n = t, o = e, i = M(!1), r = M(null), g = I(() => ka(n.items));
    function p() {
      i.value = !i.value;
    }
    function $() {
      i.value = !1;
    }
    function b(h) {
      n.disabled || h.disabled || ($(), o("select", h.method));
    }
    return (h, y) => (s(), c("span", {
      ref_key: "trigger",
      ref: r,
      class: "kx-menu"
    }, [
      E(a(Z), {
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
        onClick: p
      }, {
        icon: F(({ class: m }) => [
          E(a(T), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: K(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      E(so, {
        open: i.value,
        "onUpdate:open": y[0] || (y[0] = (m) => i.value = m),
        anchor: r.value,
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
            (s(!0), c(V, null, st(g.value, (m, d) => (s(), c(V, {
              key: m.group
            }, [
              m.label ? (s(), c("div", {
                key: 0,
                class: K(["kx-menu-group", d === 0 && "is-first"])
              }, P(m.label), 3)) : d > 0 ? (s(), c("div", wa)) : C("", !0),
              (s(!0), c(V, null, st(m.items, (D) => (s(), c("button", {
                key: D.method,
                type: "button",
                role: "menuitem",
                class: K(["kx-menu-item", [D.danger && "is-danger", D.warn && "is-warn"]]),
                "data-testid": `action-${D.method}`,
                "aria-label": a(_a)(D, t.name),
                disabled: t.disabled || D.disabled || t.busy && D.kind === "call",
                onClick: (z) => b(D)
              }, [
                E(a(T), {
                  icon: D.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Ca, [
                  l("span", Sa, [
                    lt(P(D.label) + " ", 1),
                    D.warn ? (s(), U(a(T), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : C("", !0)
                  ]),
                  l("span", Pa, P(D.description), 1)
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
}, La = { class: "kx-history-head" }, Aa = ["datetime"], Ra = {
  key: 0,
  class: "kx-history-actions"
}, Ma = { class: "kx-history-state" }, ja = { class: "kx-history-kv" }, Ta = { class: "kx-dfact-k" }, Oa = ["aria-label"], Ba = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Fa = { class: "kx-history-v" }, Ua = { class: "kx-history-v" }, Na = ["href"], Ha = {
  key: 0,
  class: "kx-dmsg is-err"
}, Va = {
  key: 1,
  class: "kx-dmsg is-err"
}, Ka = /* @__PURE__ */ ht({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M([]), r = M([]), g = M([]), p = M(""), $ = M(""), b = M(!1), h = M("");
    let y = 0;
    function m() {
      i.value = [], r.value = [], g.value = [], p.value = "", $.value = "";
    }
    function d(v) {
      return g.value.find((L) => L.type === v?.kind && L.id === v?.id)?.label || "Account unavailable";
    }
    function D(v, L) {
      const _ = d(L);
      return v.evidence_status === "inferred" ? `${_} (unverified)` : _;
    }
    function z(v) {
      return v.evidence_status === "absent" ? "Account not recorded" : v.evidence_status === "unresolved" ? "Account unavailable" : D(v, v.evidence?.identity?.principal);
    }
    const H = {
      resolved: "Delivered",
      waiting: "Waiting to retry",
      retrying: "Retrying",
      uncertain: "Needs attention",
      parked: "Access needed",
      dead: "Failed"
    }, B = {
      pending: "Updating…",
      succeeded: "Accepted",
      failed: "Failed",
      superseded: "Replaced"
    };
    function tt(v, L) {
      return v[L] || "Outcome unavailable";
    }
    const Y = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function R(v) {
      return v.in_flight ? "Running" : v.workflow_run ? Y[v.workflow_run.status] : tt(H, v.state);
    }
    function N(v) {
      return v.state === "dead" || v.workflow_run?.status === "failed";
    }
    function W(v) {
      if (typeof v == "string")
        try {
          const L = new URL(v);
          if (L.protocol === "https:" || L.protocol === "http:") return L.href;
        } catch {
          return;
        }
    }
    const X = I(() => [
      ...i.value.map((v) => ({
        key: G(v),
        at: v.round_at,
        outcome: v.in_flight ? "Running" : tt(H, v.state),
        account: z(v),
        role: "Run by",
        authorizer: v.evidence?.identity?.authorized_by ? D(v, v.evidence.identity.authorized_by) : void 0,
        error: v.in_flight ? "" : rt(v.error),
        recover: v.awaiting_action ? { drive: v.drive_key, item: v.item_key } : void 0,
        workflowRun: v.workflow_run,
        sourceLink: W(v.source_url)
      })),
      ...r.value.map((v) => ({
        key: `${v.generation}:${v.request_id}`,
        at: v.created_at,
        outcome: tt(B, v.state),
        account: v.initiation ? d({ kind: "user", id: v.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((v, L) => L.at.localeCompare(v.at) || v.key.localeCompare(L.key))), ut = I(() => {
      if (h.value || b.value && !i.value.length) return null;
      const v = [...i.value].sort((L, _) => _.round_at.localeCompare(L.round_at))[0];
      return {
        latest: v ? R(v) : null,
        failed: i.value.filter(N).length,
        more: !!p.value
      };
    });
    vt(ut, (v) => o("summary", v), { immediate: !0 });
    function G(v) {
      return JSON.stringify([v.drive_key, v.round_token, v.source_port, v.item_key, v.identity_key]);
    }
    function rt(v) {
      return it(v, typeof v == "string" ? v : "");
    }
    async function u(v, L, _ = "") {
      const { data: x } = await bt.get(
        "/api/v1/automations/" + encodeURIComponent(v) + "/history",
        { params: { kind: L, page_size: 25, ..._ ? { page_token: _ } : {} } }
      );
      if (!x.success || x.kind !== L || !Array.isArray(x.entries)) throw new Error(x.error?.message || "Could not read execution history");
      if (x.next_page_token && x.next_page_token === _) throw new Error("History page repeats its cursor");
      return x;
    }
    async function A(v, L) {
      const _ = /* @__PURE__ */ new Map();
      function x(k) {
        k && (k.kind === "user" || k.kind === "group") && _.set(k.kind + ":" + k.id, { type: k.kind, id: k.id });
      }
      for (const k of v)
        x(k.evidence?.identity?.principal), x(k.evidence?.identity?.authorized_by);
      for (const k of L)
        k.initiation && x({ kind: "user", id: k.initiation.actor_id });
      return lo([..._.values()]);
    }
    function j(v) {
      m(), h.value = it(v, "Could not read execution history"), o("error", { message: h.value, error: v });
    }
    async function et() {
      const v = ++y, L = n.root;
      if (m(), h.value = "", b.value = !1, !!L) {
        b.value = !0;
        try {
          const [_, x] = await Promise.all([u(L, "deliveries"), u(L, "controls")]), k = await A(_.entries, x.entries);
          if (v !== y) return;
          i.value = _.entries, r.value = x.entries, g.value = k, p.value = _.next_page_token || "", $.value = x.next_page_token || "";
        } catch (_) {
          v === y && j(_);
        } finally {
          v === y && (b.value = !1);
        }
      }
    }
    async function pt(v, L) {
      if (!b.value) {
        b.value = !0, h.value = "";
        try {
          await bt.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: v, drive_key: L.drive, keys: [L.item], request_id: crypto.randomUUID() }
          );
        } catch (_) {
          j(_);
          return;
        } finally {
          b.value = !1;
        }
        await et();
      }
    }
    async function kt() {
      if (b.value || !p.value && !$.value) return;
      const v = y, L = n.root;
      b.value = !0, h.value = "";
      try {
        const [_, x] = await Promise.all([
          p.value ? u(L, "deliveries", p.value) : null,
          $.value ? u(L, "controls", $.value) : null
        ]), k = [...i.value, ..._?.entries || []], at = [...r.value, ...x?.entries || []], gt = await A(k, at);
        if (v !== y) return;
        i.value = k, r.value = at, g.value = gt, p.value = _?.next_page_token || "", $.value = x?.next_page_token || "";
      } catch (_) {
        v === y && j(_);
      } finally {
        v === y && (b.value = !1);
      }
    }
    return vt(() => n.root, () => {
      et();
    }, { immediate: !0 }), be(() => {
      y += 1;
    }), (v, L) => (s(), c("section", Da, [
      L[3] || (L[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      b.value ? (s(), c("p", za, "Loading history…")) : C("", !0),
      h.value ? (s(), c("p", Ea, P(h.value), 1)) : (s(), c(V, { key: 2 }, [
        !b.value && !X.value.length ? (s(), c("p", Ia, "No history yet.")) : C("", !0),
        (s(!0), c(V, null, st(X.value, (_) => (s(), c("article", {
          key: _.key,
          class: "kx-history-entry"
        }, [
          l("div", La, [
            l("time", {
              class: "kx-history-meta",
              datetime: _.at
            }, P(a(yt)(_.at, { future: !0 })), 9, Aa),
            _.recover ? (s(), c("span", Ra, [
              E(a(Z), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: b.value,
                "aria-label": "Replay this run",
                onClick: (x) => pt("replay", _.recover)
              }, null, 8, ["disabled", "onClick"]),
              E(a(Z), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: b.value,
                "aria-label": "Discard this run",
                onClick: (x) => pt("discard", _.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : C("", !0),
            l("span", Ma, P(_.outcome), 1)
          ]),
          l("dl", ja, [
            l("dt", Ta, P(_.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": _.role
            }, P(_.account), 9, Oa),
            _.authorizer ? (s(), c(V, { key: 0 }, [
              L[0] || (L[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", Ba, P(_.authorizer), 1)
            ], 64)) : C("", !0),
            _.workflowRun ? (s(), c(V, { key: 1 }, [
              L[1] || (L[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", Fa, P(Y[_.workflowRun.status]), 1)
            ], 64)) : C("", !0),
            _.sourceLink ? (s(), c(V, { key: 2 }, [
              L[2] || (L[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Ua, [
                l("a", {
                  href: _.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Na)
              ])
            ], 64)) : C("", !0)
          ]),
          _.error ? (s(), c("p", Ha, P(_.error), 1)) : C("", !0),
          _.workflowRun?.error ? (s(), c("p", Va, P(_.workflowRun.error), 1)) : C("", !0)
        ]))), 128)),
        p.value || $.value ? (s(), U(a(Z), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: b.value,
          onClick: kt
        }, null, 8, ["disabled"])) : C("", !0)
      ], 64))
    ]));
  }
});
function Ct(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ut(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function qa(t) {
  return Ct(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Wa(t) {
  if (!Ct(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Ut(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!Ct(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Ya(t) {
  if (!Ct(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Wa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!Ct(e) || e.state !== "awaiting_adoption" || !Ut(e.unresolved) || !Ut(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || Ct(n) && Ut(n.count) && (n.last_error === void 0 || qa(n.last_error));
}
const sn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Wt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Nt(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function Me(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Za(t) {
  const e = Wt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in sn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Nt)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !Nt(i) && i.phase === "pending" && !Me(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !Nt(i) && i.source_kind !== "reconcile");
  return o.length && o.every(Me) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function Ga(t) {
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
function Xa(t) {
  const e = Wt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = It(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const r = e.reduce((g, p) => g + (p.unresolved_count || 0), 0);
  return r > 0 && n.push({ label: "Waiting to retry", value: `${r} ${r === 1 ? "item" : "items"}` }), n;
}
function It(t) {
  const e = Wt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Nt(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
  return { last: n, next: o };
}
const Ja = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function Qa(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ti(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function ei(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function ni(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? yt(n, { future: !0 }) || n : t.type === "text" ? ei(n) : n;
}
function ln(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function oi(t) {
  return ln(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const ri = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function ai(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of ri)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function un(t) {
  return /reason/i.test(t);
}
function ii(t, e) {
  return un(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && ln(e);
}
function si(t, e) {
  const n = ti(t.label || Qa(t.key));
  if (un(t.key)) {
    const { text: r, title: g } = ai(String(e));
    return { label: n, value: r, title: g, icon: t.icon };
  }
  const { text: o, title: i } = oi(ni(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function qt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const r of t) {
    if (!r?.key || Ja.has(r.key) || r.role === "subtitle") continue;
    const g = o[r.key];
    g == null || g === "" || r.hidden || r.hide_zero && g === 0 || ii(r, g) === n && i.push(si(r, g));
  }
  return i;
}
function me(t) {
  return String(t?.status || "").toLowerCase();
}
function li(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function dn(t) {
  const e = me(t);
  return e === "completed" || e === "failed";
}
function ge(t) {
  const e = me(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !li(t.last_error);
}
function cn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? ge(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function bn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = Za(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const r = me(t);
  return ge(t) ? { kind: "warn", label: r === "failed" ? "Failed" : "Failing" } : r === "completed" ? { kind: "done", label: "Completed" } : r === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : r === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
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
  let o, i, r;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: p } = await bt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Ya(p)) throw new Error("Invalid automation status response");
    if (e.push(...p.drives), i = p.delivery_failures, p.legacy_adoption) {
      const { state: $, unresolved: b, dependency_blocked: h } = p.legacy_adoption;
      r = { state: $, unresolved: b, dependency_blocked: h };
    }
    if (o = p.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: r };
}
const ui = ["aria-label"], di = { class: "kx-drawer-head" }, ci = { class: "kx-ficon" }, bi = { class: "kx-drawer-id" }, pi = ["title"], fi = { class: "kx-drawer-sub" }, mi = { class: "kx-drawer-controls" }, gi = {
  class: "kx-tabs",
  role: "tablist"
}, vi = ["aria-selected", "data-testid", "onClick"], yi = { class: "kx-drawer-body" }, hi = {
  key: 0,
  class: "kx-dsec"
}, ki = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, _i = { class: "kx-errcard-head" }, xi = { class: "kx-errcard-cause" }, wi = { class: "kx-dgrid" }, $i = { class: "kx-dfact-k" }, Ci = { class: "kx-dfact-v" }, Si = {
  key: 1,
  class: "kx-dsub"
}, Pi = { class: "kx-metrics" }, Di = { class: "kx-metric-k" }, zi = ["title"], Ei = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Ii = {
  key: 2,
  class: "kx-dnote"
}, Li = {
  key: 2,
  class: "kx-dsec"
}, Ai = { class: "kx-dgrid is-three" }, Ri = { class: "kx-dfact" }, Mi = { class: "kx-dfact-v" }, ji = { class: "kx-dfact" }, Ti = { class: "kx-dfact-v" }, Oi = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v" }, Fi = {
  key: 0,
  class: "kx-dsub"
}, Ui = /* @__PURE__ */ ht({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {}
  },
  emits: ["close", "action", "recover", "changed"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M("overview"), r = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], g = I(() => n.automation.title || n.automation.id), p = I(() => n.automation.icon || n.type?.icon || "tabler:bolt"), $ = I(() => n.type?.title || "Automation"), b = I(() => n.automation.public_state), h = I(() => nn(n.type)), y = I(() => rn(h.value)), m = I(() => h.value.declared.includes("status")), d = M(null);
    let D = 0;
    async function z(_) {
      const x = ++D;
      if (!_ || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const k = await mn(_);
      x === D && n.automation.id === _ && (d.value = k);
    }
    vt(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([_]) => {
      z(_).catch((x) => se.handleError("other", { message: String(x) }));
    }, { immediate: !0 });
    const H = I(() => bn(b.value, m.value, d.value, n.automation.availability)), B = I(() => H.value.kind === "off"), tt = I(() => dn(b.value)), Y = I(() => (h.value.declared.includes("pause") || h.value.declared.includes("resume")) && !tt.value), R = I(() => ge(b.value)), N = I(() => on(h.value.declared)), W = I(() => {
      if (n.automation.availability) return cn(b.value, n.automation.availability)?.text || "";
      const _ = Ga(d.value);
      if (_) return _;
      const x = typeof b.value?.last_error == "string" ? b.value.last_error.trim() : "";
      return R.value ? x : "";
    }), X = I(() => fn(n.type?.public_state_schema?.fields, b.value)), ut = I(() => {
      const _ = n.type?.public_state_schema?.fields;
      return [...qt(_, b.value, !1), ...qt(_, b.value, !0)];
    }), G = I(() => {
      const _ = b.value, x = [];
      X.value && x.push({ label: "When", value: X.value });
      const k = Xa(d.value);
      !d.value?.legacy_adoption && _?.next_run_at && !k.some((at) => at.label === "Next run") && x.push({ label: "Next run", value: yt(_.next_run_at, { future: !0 }) });
      for (const at of k)
        x.push({ label: at.label, value: at.time ? yt(at.value, { future: !0 }) : at.value });
      return x;
    }), rt = I(() => {
      const _ = d.value?.drives.flatMap((k) => typeof k.last_round_at == "string" ? [k.last_round_at] : []) || [], x = d.value?.delivery_failures?.last_error?.at;
      return x && _.push(x), _.sort().at(-1) || b.value?.last_run_at;
    }), u = I(() => d.value?.delivery_failures), A = M(null);
    vt(() => n.automation.id, () => {
      A.value = null;
    });
    const j = I(() => A.value ? A.value.latest || b.value?.status || "—" : u.value?.count ? "Failed delivery" : b.value?.status || "—"), et = I(() => A.value ? `${A.value.failed}${A.value.more ? "+" : ""}` : String(u.value?.count ?? 0)), pt = I(() => {
      const _ = u.value?.last_error;
      return _ ? `${_.code}: ${_.message}` : b.value?.last_error;
    }), kt = I(() => fe(n.type)), v = I(() => Qe(n.automation, n.type)), L = I(() => ({ location: Je(n.type) }));
    return vt(() => n.automation.id, () => {
      i.value = "overview";
    }), (_, x) => (s(), c(V, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: x[0] || (x[0] = (k) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", di, [
          l("span", ci, [
            E(a(T), {
              icon: p.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", bi, [
            l("div", {
              class: "kx-drawer-name",
              title: g.value
            }, P(g.value), 9, pi),
            l("div", fi, P($.value), 1)
          ]),
          E(a(pe), {
            severity: a(pn)(H.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: F(() => [
              H.value.kind === "live" ? (s(), U(a(T), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : C("", !0),
              lt(" " + P(H.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          l("div", mi, [
            Y.value ? (s(), U(a(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${B.value ? "Resume" : "Pause"} ${g.value}`,
              title: B.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: x[1] || (x[1] = (k) => !t.automation.deleting_at && o("action", B.value ? "resume" : "pause"))
            }, {
              icon: F(({ class: k }) => [
                E(a(T), {
                  icon: B.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: K(k)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : C("", !0),
            E(an, {
              items: y.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: x[2] || (x[2] = (k) => !t.automation.deleting_at && o("action", k))
            }, null, 8, ["items", "name", "disabled"]),
            E(a(Z), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: x[3] || (x[3] = (k) => o("close"))
            }, {
              icon: F(({ class: k }) => [
                E(a(T), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: K(k)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        l("nav", gi, [
          (s(), c(V, null, st(r, (k) => l("button", {
            key: k.id,
            type: "button",
            role: "tab",
            class: K(["kx-tab", i.value === k.id && "is-active"]),
            "aria-selected": i.value === k.id,
            "data-testid": `drawer-tab-${k.id}`,
            onClick: (at) => i.value = k.id
          }, [
            E(a(T), {
              icon: k.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            lt(" " + P(k.label), 1)
          ], 10, vi)), 64))
        ]),
        l("div", yi, [
          i.value === "overview" ? (s(), c("section", hi, [
            W.value ? (s(), c("div", ki, [
              l("div", _i, [
                E(a(T), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, P(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", xi, P(W.value), 1),
              N.value ? (s(), U(a(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: x[4] || (x[4] = (k) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: F(({ class: k }) => [
                  E(a(T), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: K(k)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : C("", !0)
            ])) : C("", !0),
            l("div", wi, [
              (s(!0), c(V, null, st(G.value, (k) => (s(), c("div", {
                key: k.label,
                class: "kx-dfact"
              }, [
                l("span", $i, P(k.label), 1),
                l("strong", Ci, P(k.value), 1)
              ]))), 128))
            ]),
            ut.value.length ? (s(), c("div", Si, [
              x[10] || (x[10] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", Pi, [
                (s(!0), c(V, null, st(ut.value, (k) => (s(), c("span", {
                  key: k.label,
                  class: "kx-metric"
                }, [
                  k.icon ? (s(), U(a(T), {
                    key: 0,
                    icon: k.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : C("", !0),
                  l("span", Di, P(k.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: k.title
                  }, P(k.value), 9, zi)
                ]))), 128))
              ])
            ])) : C("", !0)
          ])) : i.value === "config" ? (s(), c("section", Ei, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Kt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: x[5] || (x[5] = (k) => o("changed"))
            }, null, 8, ["attrs"])) : C("", !0),
            kt.value && !t.automation.deleting_at ? (s(), U(Kt, {
              key: 1,
              class: "kx-manage-host",
              tag: kt.value,
              config: v.value,
              meta: L.value,
              onChange: x[6] || (x[6] = (k) => o("changed")),
              onClose: x[7] || (x[7] = (k) => i.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (s(), c("div", Ii, "This automation type declares no settings view."))
          ])) : (s(), c("section", Li, [
            l("div", Ai, [
              l("div", Ri, [
                x[11] || (x[11] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                l("strong", Mi, P(rt.value ? a(yt)(rt.value, { future: !0 }) : "Never"), 1)
              ]),
              l("div", ji, [
                x[12] || (x[12] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                l("strong", Ti, P(j.value), 1)
              ]),
              l("div", Oi, [
                x[13] || (x[13] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                l("strong", Bi, P(et.value), 1)
              ])
            ]),
            typeof pt.value == "string" && pt.value.trim() ? (s(), c("div", Fi, [
              x[14] || (x[14] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: K(["kx-dmsg", R.value || u.value?.count ? "is-err" : "is-ok"])
              }, P(pt.value), 3)
            ])) : C("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Ka, {
              key: 1,
              root: t.automation.id,
              onSummary: x[8] || (x[8] = (k) => A.value = k),
              onError: x[9] || (x[9] = (k) => a(se).handleError("other", { message: k.message }))
            }, null, 8, ["root"])) : C("", !0)
          ]))
        ])
      ], 8, ui)
    ], 64));
  }
});
function Ni(t) {
  const e = M(!1), n = M(null), o = M({}), i = M(!1), r = M(!1), g = M(""), p = M(null), $ = M(null);
  let b = null;
  const h = M(""), y = I(() => t.types.value.filter(
    (u) => u.installable !== !1 && Object.entries(t.inputPreset.value).every(([A, j]) => {
      const et = u.inputs?.properties?.[A];
      return !!et && (!et.enum || typeof j == "string" && et.enum.includes(j));
    })
  )), m = I(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = I(() => n.value ? oo(n.value).filter(([u]) => !(u in t.inputPreset.value)) : []), D = I(() => {
    const u = h.value.trim().toLowerCase();
    return u ? y.value.filter(
      (A) => (A.title || "").toLowerCase().includes(u) || (A.name || "").toLowerCase().includes(u) || de(A).toLowerCase().includes(u)
    ) : y.value;
  });
  function z(u) {
    X(), h.value = "", n.value = u || null, o.value = u ? { ...$e(u), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, re(Y);
  }
  function H(u) {
    X(), n.value = u, o.value = { ...$e(u), ...t.inputPreset.value }, g.value = "", re(Y);
  }
  function B() {
    X(), e.value = !1, n.value = null, o.value = {}, g.value = "", r.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function tt() {
    !m.value || n.value || re(() => $.value?.focus({ preventScroll: !0 }));
  }
  async function Y() {
    const u = n.value, A = ce(u);
    if (!(!A || !u || !p.value))
      try {
        if (await Qn(A, { timeoutMs: 8e3 }), n.value?.id !== u.id || !p.value) return;
        const j = document.createElement(A);
        j.setAttribute("type-id", u.id), j.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && j.setAttribute("parent-id", t.effectiveParentId.value), j.setAttribute("embedded", "true"), j.addEventListener("automation-installed", W), j.addEventListener("submit-state", R), p.value.innerHTML = "", p.value.appendChild(j), b = j;
      } catch (j) {
        const et = Lr(u);
        g.value = `Failed to load setup UI (${A}${et ? ` at ${et}` : ""}): ` + (j instanceof Error ? j.message : String(j));
      }
  }
  function R(u) {
    r.value = !!u.detail?.saving;
  }
  function N() {
    ce(n.value) ? Ar(b) : rt();
  }
  async function W(u) {
    const A = u.detail;
    if (A?.success === !1) {
      g.value = A?.error || "Could not create the automation.", r.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: A?.id });
      return;
    }
    B(), await t.reload();
  }
  function X() {
    b && (b.removeEventListener("automation-installed", W), b.removeEventListener("submit-state", R), b.remove(), b = null), p.value && (p.value.innerHTML = "");
  }
  function ut() {
    const u = t.preferredTypeId.value;
    return u ? y.value.find((A) => A.id === u) : void 0;
  }
  function G() {
    z(ut());
  }
  async function rt() {
    const u = n.value;
    if (!u) return;
    const A = ro(u, o.value);
    if (A) {
      g.value = A;
      return;
    }
    i.value = !0, g.value = "";
    try {
      const { data: j } = await bt.post("/api/v1/automations", {
        type: u.id,
        input: ao(u, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (j?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: j.id });
          return;
        }
        B(), await t.reload();
      } else
        g.value = it({ response: { data: j } }, "install failed");
    } catch (j) {
      g.value = it(j, "install failed");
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
    customSaving: r,
    installError: g,
    customInstallHost: p,
    installSearchInput: $,
    typeSearch: h,
    filteredTypes: D,
    openInstall: z,
    openPreferredInstall: G,
    chooseType: H,
    closeInstall: B,
    focusInstallDialog: tt,
    onCreate: N,
    unmountCustomInstallUi: X
  };
}
function Hi({ automations: t, types: e, query: n, drawerId: o }) {
  const i = I(() => {
    const u = {};
    for (const A of e.value) u[A.id] = A;
    return u;
  }), r = I(() => {
    const u = n.value.trim().toLowerCase();
    return u ? t.value.filter(
      (A) => (A.title || "").toLowerCase().includes(u) || (A.description || "").toLowerCase().includes(u) || (A.type || "").toLowerCase().includes(u)
    ) : t.value;
  });
  function g(u) {
    return u.title || u.id;
  }
  function p(u) {
    return u.type ? i.value[u.type] : void 0;
  }
  function $(u) {
    return u.icon ? u.icon : p(u)?.icon || "tabler:bolt";
  }
  function b(u) {
    return en(p(u));
  }
  function h(u, A) {
    return b(u).has(A);
  }
  function y(u) {
    return tn(b(u));
  }
  function m(u) {
    return rn(nn(p(u)));
  }
  function d(u) {
    return on(b(u));
  }
  function D(u) {
    return fe(p(u));
  }
  function z(u) {
    return Je(p(u));
  }
  function H(u) {
    return u ? Qe(u, p(u)) : {};
  }
  function B(u) {
    return u.public_state;
  }
  function tt(u) {
    return qt(p(u)?.public_state_schema?.fields, B(u), !1);
  }
  function Y(u) {
    return qt(p(u)?.public_state_schema?.fields, B(u), !0);
  }
  function R(u) {
    return dn(B(u));
  }
  function N(u) {
    return cn(B(u), u.availability);
  }
  function W(u) {
    return bn(B(u), h(u, "status"), u.drive_status, u.availability);
  }
  function X(u) {
    return W(u).kind === "off";
  }
  function ut(u) {
    return fn(p(u)?.public_state_schema?.fields, B(u));
  }
  const G = I(() => t.value.find((u) => u.id === o.value) || null), rt = I(() => G.value ? p(G.value) : void 0);
  return {
    typeById: i,
    filtered: r,
    pretty: g,
    typeFor: p,
    iconFor: $,
    declaredActions: b,
    hasAction: h,
    runNowFor: y,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: D,
    manageLocation: z,
    manageConfig: H,
    statusFor: B,
    metrics: tt,
    detailMetrics: Y,
    isTerminal: R,
    rowMessage: N,
    statusOf: W,
    isPaused: X,
    subtitleLine: ut,
    drawerAutomation: G,
    drawerType: rt
  };
}
function Vi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const r = /* @__PURE__ */ new Map();
  function g(y, m) {
    const d = m.meta, D = t.value.find((z) => z.id === y);
    D && (D.public_state = { ...D.public_state || {}, ...d }, typeof d.title == "string" && (D.title = d.title), typeof d.comment == "string" && (D.description = d.comment), p(y).catch((z) => se.handleError("other", { message: String(z) })));
  }
  async function p(y) {
    if (!t.value.some((z) => z.id === y && z.drive_status)) return;
    const m = Symbol(y);
    r.set(y, m);
    const d = await mn(y);
    if (r.get(y) !== m) return;
    r.delete(y);
    const D = t.value.find((z) => z.id === y);
    D && (D.drive_status = d);
  }
  function $(y) {
    const m = {};
    for (const d of e(y)?.public_state_schema?.fields || [])
      d?.key && d.type && (m[d.key] = d.type);
    return m;
  }
  function b() {
    i++, o.clear(), r.clear();
    for (const y of n.values()) y();
    n.clear();
  }
  function h() {
    const y = new Set(t.value.map((d) => d.id).filter(Boolean));
    for (const [d, D] of n)
      y.has(d) || (D(), n.delete(d), r.delete(d));
    const m = i;
    for (const d of y) {
      if (n.has(d) || o.has(d)) continue;
      o.add(d);
      const D = t.value.find((H) => H.id === d), z = Uo(d, (H) => g(d, H), D ? $(D) : void 0);
      if (o.delete(d), !!z) {
        if (m !== i || !t.value.some((H) => H.id === d)) {
          z();
          continue;
        }
        n.set(d, z);
      }
    }
  }
  return { syncRealtimeSubscriptions: h, clearRealtimeSubscriptions: b, refreshDriveStatus: p };
}
function Ki() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function qi({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: r }) {
  async function g() {
    try {
      const { data: h } = await bt.get("/api/v1/automations/types");
      e.value = h?.success ? h.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const p = Ki();
  async function $() {
    const h = p();
    n.value = !0, o.value = "";
    try {
      const { data: y } = await bt.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!y?.success) throw new Error(it(y?.error, "failed to load automations"));
      if (!h()) return;
      t.value = y.automations || [], r();
    } catch (y) {
      if (!h()) return;
      r(), o.value = it(y, "failed to load automations");
    } finally {
      h() && (n.value = !1);
    }
  }
  async function b() {
    await g(), await $();
  }
  return { fetchTypes: g, fetchAutomations: $, reload: b };
}
function Wi(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: r } = await bt.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!r?.success || !r.artifact)
        throw new Error(r?.error?.message || r?.error || "Automation export failed.");
      const g = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", p = new Blob([`${JSON.stringify(r.artifact, null, 2)}
`], { type: "application/json" }), $ = URL.createObjectURL(p), b = document.createElement("a");
      b.href = $, b.download = `${g}.automation.json`, document.body.appendChild(b), b.click(), b.remove(), URL.revokeObjectURL($);
    } catch (r) {
      e.value = it(r, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Yi = { class: "kx" }, Zi = {
  key: 0,
  class: "kx-head"
}, Gi = { class: "kx-head-icon" }, Xi = { class: "kx-head-actions" }, Ji = { class: "kx-count" }, Qi = { class: "kx-search" }, ts = {
  key: 1,
  class: "kx-err"
}, es = {
  key: 2,
  class: "kx-body"
}, ns = {
  key: 0,
  class: "kx-loading"
}, os = {
  key: 1,
  class: "kx-empty"
}, rs = { class: "kx-empty-ico" }, as = {
  key: 2,
  class: "kx-empty"
}, is = {
  key: 3,
  class: "kx-list"
}, ss = ["aria-label", "onClick", "disabled"], ls = { class: "kx-ficon" }, us = { class: "kx-id" }, ds = ["title"], cs = { class: "kx-sub" }, bs = { key: 0 }, ps = { key: 1 }, fs = { key: 2 }, ms = { class: "kx-actions" }, gs = {
  key: 0,
  class: "kx-rowfoot"
}, vs = ["title"], ys = { class: "kx-modal-head-icon" }, hs = { class: "kx-modal-head-text" }, ks = { class: "kx-modal-head-title" }, _s = { class: "kx-modal-head-sub" }, xs = { class: "kx-modal-body" }, ws = { class: "kx-modal-head-icon" }, $s = { class: "kx-modal-head-text" }, Cs = { class: "kx-modal-head-title" }, Ss = { class: "kx-modal-head-sub" }, Ps = { class: "kx-modal-body" }, Ds = { class: "kx-modal-body" }, zs = {
  key: 0,
  class: "kx-delopts"
}, Es = ["onUpdate:modelValue"], Is = { class: "kx-delopt-copy" }, Ls = { class: "kx-delopt-t" }, As = {
  key: 0,
  class: "kx-delopt-d"
}, Rs = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, Ms = /* @__PURE__ */ ht({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), i = M(!1), r = M(""), g = M(""), p = M(""), $ = /* @__PURE__ */ new Map(), b = M(""), h = M(""), y = Hi({ automations: n, types: o, query: g, drawerId: h }), {
      filtered: m,
      pretty: d,
      typeFor: D,
      iconFor: z,
      hasAction: H,
      actionItemsFor: B,
      recoverFor: tt,
      manageTag: Y,
      manageLocation: R,
      manageConfig: N,
      metrics: W,
      detailMetrics: X,
      isTerminal: ut,
      rowMessage: G,
      statusOf: rt,
      isPaused: u,
      subtitleLine: A,
      drawerAutomation: j,
      drawerType: et
    } = y, pt = Vi(n, D), { syncRealtimeSubscriptions: kt, clearRealtimeSubscriptions: v, refreshDriveStatus: L } = pt, _ = Wi(b, r, d), { exportAutomation: x } = _, k = Hn(), at = Vn(), gt = I(() => k.value?.mode === "create"), Yt = I(() => k.value?.mode === "component"), gn = io(k), ve = I(() => String(k.value?.componentId || "").trim()), Zt = I(() => Ir(k.value?.route)), ye = I(() => Zt.value?.typeId || String(k.value?.typeId || "").trim()), vn = I(() => ve.value || gn.value), yn = qi({
      automations: n,
      types: o,
      loading: i,
      error: r,
      parentId: () => ve.value || void 0,
      syncRealtimeSubscriptions: kt
    }), { fetchAutomations: _t, reload: Gt } = yn, Pt = Ni({
      types: o,
      createMode: gt,
      componentMode: Yt,
      effectiveParentId: vn,
      preferredTypeId: ye,
      inputPreset: I(() => Zt.value?.input ?? Ve(k.value?.input)),
      emitHost: (w, S) => at(w, S),
      reload: () => Gt()
    });
    vt([Zt, () => o.value.some((w) => w.id === ye.value)], ([w, S]) => {
      w && S && Pt.openPreferredInstall();
    }, { immediate: !0 });
    const dt = M(null), Ft = M({}), Dt = M(!1), xt = M(""), nt = M(null), ft = M(null);
    function hn(w) {
      ft.value = w;
    }
    function he() {
      ft.value = null;
    }
    function kn(w) {
      const S = w?.id || "";
      return {
        resource_id: S,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(S)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(S)}`,
        title: w ? d(w) : ""
      };
    }
    function ke(w, S) {
      if (!w.deleting_at)
        switch (S) {
          case "reconfigure":
            Dn(w);
            break;
          case "share":
            hn(w);
            break;
          case "export":
            x(w);
            break;
          case "delete":
            Jt(w);
            break;
          default:
            Xt(w, S);
        }
    }
    function _e(w) {
      if (w.deleting_at) return;
      const S = tt(w);
      S && Xt(w, S);
    }
    function _n(w) {
      h.value = w.id, _t();
    }
    function xn() {
      h.value = "";
    }
    function wn(w) {
      const S = j.value;
      S && ke(S, w);
    }
    function $n() {
      const w = j.value;
      w && _e(w);
    }
    async function Xt(w, S) {
      if (w.deleting_at || p.value) return;
      p.value = w.id, r.value = "";
      const f = D(w)?.controls?.some((ot) => ot.name === S) === !0, q = `${w.id}:${S}`, xe = f ? $.get(q) || crypto.randomUUID() : "";
      f && $.set(q, xe);
      try {
        const { data: ot } = await bt.post(
          `/api/v1/automations/${w.id}/actions/${S}`,
          f ? { request_id: xe } : {}
        );
        if (!ot?.success) {
          r.value = it({ response: { data: ot } }, `${S} failed`);
          return;
        }
        if (f && ot.result?.state === "succeeded" && $.delete(q), ot.result && typeof ot.result == "object") {
          const { success: ee, ...En } = ot.result;
          w.public_state = { ...w.public_state || {}, ...En };
        }
        if (w.drive_status?.drives?.length)
          await L(w.id);
        else if (S === "pause" || S === "resume") {
          const ee = typeof ot.result?.paused == "boolean" ? ot.result.paused : S === "pause";
          w.public_state = {
            ...w.public_state || {},
            enabled: !ee,
            status: ot.result?.status || (ee ? "paused" : "active")
          };
        }
      } catch (ot) {
        r.value = it(ot, `${S} failed`);
      } finally {
        p.value = "";
      }
    }
    async function Cn(w) {
      await Xt(w, u(w) ? "resume" : "pause");
    }
    function Jt(w) {
      dt.value = w, xt.value = "";
      const S = D(w), f = {};
      for (const q of S?.delete_options || []) f[q.key] = !!q.default;
      Ft.value = f;
    }
    function Qt(w) {
      return w ? D(w)?.delete_options || [] : [];
    }
    function Sn(w) {
      nt.value = null, Jt(w);
    }
    async function Pn() {
      const w = dt.value;
      if (w) {
        Dt.value = !0, xt.value = "";
        try {
          const f = Qt(w).length ? { options: { ...Ft.value } } : {}, { data: q } = await bt.delete(`/api/v1/automations/${w.id}`, { data: f });
          q?.success ? (zn(w.id, q), dt.value = null, await _t()) : xt.value = it({ response: { data: q } }, "failed to delete automation");
        } catch (S) {
          xt.value = it(S, "failed to delete automation");
        } finally {
          Dt.value = !1;
        }
      }
    }
    function Dn(w) {
      Y(w) && (nt.value = w);
    }
    async function te(w = !0) {
      nt.value = null, w && await Gt();
    }
    Kn(async () => {
      try {
        await Gt(), gt.value && Pt.openPreferredInstall();
      } catch (w) {
        r.value = it(w, "host API unavailable");
      }
    }), be(() => {
      Pt.unmountCustomInstallUi(), v();
    });
    const { acceptDeletion: zn } = No(n, (w) => w.id, void 0, _t);
    return (w, S) => (s(), c("div", Yi, [
      gt.value ? C("", !0) : (s(), c("header", Zi, [
        Yt.value ? C("", !0) : (s(), c(V, { key: 0 }, [
          l("div", Gi, [
            E(a(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          S[9] || (S[9] = l("div", { class: "kx-head-text" }, [
            l("h1", { class: "kx-head-title" }, "Automations"),
            l("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        l("div", Xi, [
          l("span", Ji, P(n.value.length) + " automation" + P(n.value.length !== 1 ? "s" : ""), 1),
          l("div", Qi, [
            E(a(T), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            mt(l("input", {
              "onUpdate:modelValue": S[0] || (S[0] = (f) => g.value = f),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [ie, g.value]
            ])
          ]),
          E(a(Z), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: S[1] || (S[1] = (f) => a(Pt).openPreferredInstall())
          }, {
            icon: F(({ class: f }) => [
              E(a(T), {
                icon: "tabler:plus",
                class: K(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !gt.value && r.value ? (s(), c("div", ts, P(r.value), 1)) : C("", !0),
      gt.value ? C("", !0) : (s(), c("div", es, [
        i.value && !n.value.length ? (s(), c("div", ns, [
          E(a(T), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          S[10] || (S[10] = lt(" Loading… ", -1))
        ])) : n.value.length ? a(m).length ? (s(), c("div", is, [
          (s(!0), c(V, null, st(a(m), (f) => (s(), c("div", {
            key: f.id,
            class: K(["kx-row", h.value === f.id && "is-open"])
          }, [
            l("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${a(d)(f)} details`,
              onClick: (q) => !f.deleting_at && _n(f),
              disabled: !!f.deleting_at
            }, [
              l("span", ls, [
                E(a(T), {
                  icon: a(z)(f),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", us, [
                l("span", {
                  class: "kx-name",
                  title: a(d)(f)
                }, P(a(d)(f)), 9, ds),
                l("span", cs, [
                  l("span", null, P(a(D)(f)?.title || "Automation"), 1),
                  a(A)(f) ? (s(), c("span", bs, " · " + P(a(A)(f)), 1)) : C("", !0),
                  a(It)(f.drive_status).last ? (s(), c("span", ps, " · last ran " + P(a(yt)(a(It)(f.drive_status).last, { future: !0 })), 1)) : C("", !0),
                  a(It)(f.drive_status).next ? (s(), c("span", fs, " · next " + P(a(yt)(a(It)(f.drive_status).next, { future: !0 })), 1)) : C("", !0)
                ])
              ])
            ], 8, ss),
            E(a(pe), {
              severity: a(pn)(a(rt)(f).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: F(() => [
                a(rt)(f).kind === "live" ? (s(), U(a(T), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : C("", !0),
                lt(" " + P(a(rt)(f).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            l("div", ms, [
              (a(H)(f, "pause") || a(H)(f, "resume")) && !a(ut)(f) ? (s(), U(a(Z), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!f.deleting_at || p.value === f.id,
                "aria-label": `${a(u)(f) ? "Resume" : "Pause"} ${a(d)(f)}`,
                title: a(u)(f) ? "Resume" : "Pause",
                onClick: (q) => Cn(f)
              }, {
                icon: F(({ class: q }) => [
                  E(a(T), {
                    icon: a(u)(f) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: K(q)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : C("", !0),
              E(an, {
                items: a(B)(f),
                name: a(d)(f),
                busy: !!f.deleting_at || p.value === f.id,
                onSelect: (q) => ke(f, q)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            f.deleting_at || a(G)(f) || a(X)(f).length || a(W)(f).length ? (s(), c("div", gs, [
              E(jo, {
                state: f,
                onRetry: (q) => Jt(f)
              }, null, 8, ["state", "onRetry"]),
              a(G)(f) ? (s(), c("div", {
                key: 0,
                class: K(["kx-rowmsg", `kx-rowmsg-${a(G)(f)?.tone}`])
              }, [
                E(a(T), {
                  icon: a(G)(f)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", {
                  class: "kx-rowmsg-txt",
                  title: a(G)(f)?.text
                }, P(a(G)(f)?.text), 9, vs),
                a(G)(f)?.tone === "error" && a(tt)(f) ? (s(), U(a(Z), {
                  key: 0,
                  type: "button",
                  severity: "danger",
                  text: "",
                  size: "small",
                  class: "kx-recover",
                  "data-testid": "row-recover",
                  "aria-label": `Recover ${a(d)(f)}`,
                  disabled: !!f.deleting_at || p.value === f.id,
                  label: "Recover",
                  onClick: (q) => _e(f)
                }, {
                  icon: F(({ class: q }) => [
                    E(a(T), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: K(q)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : C("", !0)
              ], 2)) : C("", !0),
              E(fa, {
                face: a(W)(f),
                detail: a(X)(f)
              }, null, 8, ["face", "detail"])
            ])) : C("", !0)
          ], 2))), 128))
        ])) : (s(), c("div", as, [...S[13] || (S[13] = [
          l("div", { class: "kx-empty-title" }, "No matches", -1),
          l("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (s(), c("div", os, [
          l("div", rs, [
            E(a(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          S[11] || (S[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          S[12] || (S[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ])),
      a(j) ? (s(), U(Ui, {
        key: 3,
        automation: a(j),
        type: a(et),
        onClose: xn,
        onAction: wn,
        onRecover: $n,
        onChanged: a(_t)
      }, null, 8, ["automation", "type", "onChanged"])) : C("", !0),
      E(ia, {
        flow: a(Pt),
        "component-mode": Yt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      nt.value ? (s(), U(a(Lt), {
        key: 4,
        visible: !!nt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": a(d)(nt.value),
        "onUpdate:visible": S[5] || (S[5] = (f) => {
          f || te(!1);
        })
      }, {
        header: F(() => [
          l("span", ys, [
            E(a(T), {
              icon: a(z)(nt.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", hs, [
            l("span", ks, P(a(d)(nt.value)), 1),
            l("span", _s, P(a(D)(nt.value)?.title || "Automation"), 1)
          ])
        ]),
        footer: F(() => [
          E(a(Z), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: S[4] || (S[4] = (f) => Sn(nt.value))
          }, {
            icon: F(({ class: f }) => [
              E(a(T), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: K(f)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: F(() => [
          l("div", xs, [
            E(Kt, {
              class: "kx-manage-host",
              tag: a(Y)(nt.value),
              config: a(N)(nt.value),
              meta: { location: a(R)(nt.value) },
              onCreated: S[2] || (S[2] = (f) => te(!0)),
              onClose: S[3] || (S[3] = (f) => te(!0)),
              onChange: a(_t)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : C("", !0),
      ft.value ? (s(), U(a(Lt), {
        key: 5,
        visible: !!ft.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${a(d)(ft.value)}`,
        "onUpdate:visible": S[6] || (S[6] = (f) => {
          f || he();
        })
      }, {
        header: F(() => [
          l("span", ws, [
            E(a(T), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", $s, [
            l("span", Cs, "Share " + P(a(d)(ft.value)), 1),
            l("span", Ss, P(a(D)(ft.value)?.title || "Automation"), 1)
          ])
        ]),
        default: F(() => [
          l("div", Ps, [
            E(Kt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: kn(ft.value),
              onClose: he,
              onChange: a(_t)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : C("", !0),
      dt.value ? (s(), U(a(Lt), {
        key: 6,
        visible: !!dt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": S[8] || (S[8] = (f) => {
          f || (dt.value = null);
        })
      }, {
        footer: F(() => [
          E(a(Z), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Dt.value,
            onClick: S[7] || (S[7] = (f) => dt.value = null)
          }, null, 8, ["disabled"]),
          E(a(Z), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Dt.value,
            disabled: Dt.value,
            onClick: Pn
          }, {
            icon: F(({ class: f }) => [
              E(a(T), {
                icon: "tabler:trash",
                class: K(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: F(() => [
          l("div", Ds, [
            l("p", null, [
              S[14] || (S[14] = lt(" Delete ", -1)),
              l("strong", null, P(a(d)(dt.value)), 1),
              S[15] || (S[15] = lt("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            Qt(dt.value).length ? (s(), c("div", zs, [
              (s(!0), c(V, null, st(Qt(dt.value), (f) => (s(), c("label", {
                key: f.key,
                class: "kx-delopt"
              }, [
                mt(l("input", {
                  "onUpdate:modelValue": (q) => Ft.value[f.key] = q,
                  type: "checkbox"
                }, null, 8, Es), [
                  [Ne, Ft.value[f.key]]
                ]),
                l("span", Is, [
                  l("span", Ls, P(f.title || f.key), 1),
                  f.description ? (s(), c("span", As, P(f.description), 1)) : C("", !0)
                ])
              ]))), 128))
            ])) : C("", !0),
            xt.value ? (s(), c("div", Rs, P(xt.value), 1)) : C("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : C("", !0)
    ]));
  }
}), Ks = {
  rootComponent: Ms,
  plugins: [qn]
};
export {
  Ks as mountConfig
};
//# sourceMappingURL=lazy-mount-BK5u4sS7.js.map
