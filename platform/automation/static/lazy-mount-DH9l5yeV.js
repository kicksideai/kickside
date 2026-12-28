import { B as Mt, b as un, s as dn, c as Jt, f as It, R as cn, d as bn, L as vo, e as Rt, v as Ut, g as mo, U as go, I as We, h as ho, r as pn, i as yo, j as ko, k as _o, C as xo, m as wo, S as $o, _ as Co, x as we, n as So, u as Po, a as Ao, o as zo, P as Eo } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as u, mergeProps as V, renderSlot as pt, createTextVNode as tt, toDisplayString as x, resolveComponent as le, resolveDirective as fn, withDirectives as it, createBlock as H, resolveDynamicComponent as ue, withCtx as K, createCommentVNode as $, normalizeClass as U, createElementVNode as l, defineComponent as Et, computed as A, withModifiers as re, Fragment as q, createVNode as P, unref as r, watch as At, onBeforeUnmount as be, Transition as Do, isRef as Lo, vModelText as Se, renderList as dt, vModelCheckbox as vn, vModelDynamic as Ro, ref as T, onMounted as mn, nextTick as ae } from "vue";
import { s as Io, a as To, b as Mo } from "./index-BSqkwqpC.js";
import { on as gn, api as St, host as Pe, loadByTagName as jo } from "@wippy-fe/proxy";
import { Icon as O } from "@iconify/vue";
import { e as ft, _ as Ae } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as hn } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { i as yn, a as Oo, e as Fo, b as Bo, f as No, d as qe, v as Uo, c as Ho, u as Vo } from "./install-form-6s2z0ljk.js";
import { r as Ko } from "./principals-Bury5BH3.js";
var Wo = `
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
`, qo = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": dn(n.value) && String(n.value).length === 1,
      "p-badge-dot": un(n.value) && !o.$slots.default,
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
}, Go = Mt.extend({
  name: "badge",
  style: Wo,
  classes: qo
}), Yo = {
  name: "BaseBadge",
  extends: Jt,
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
  style: Go,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Kt(t) {
  "@babel/helpers - typeof";
  return Kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Kt(t);
}
function Ge(t, e, n) {
  return (e = Zo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Zo(t) {
  var e = Xo(t, "string");
  return Kt(e) == "symbol" ? e : e + "";
}
function Xo(t, e) {
  if (Kt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var kn = {
  name: "Badge",
  extends: Yo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(Ge(Ge({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Jo = ["data-p"];
function Qo(t, e, n, o, a, i) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [pt(t.$slots, "default", {}, function() {
    return [tt(x(t.value), 1)];
  })], 16, Jo);
}
kn.render = Qo;
var tr = `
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
function Wt(t) {
  "@babel/helpers - typeof";
  return Wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Wt(t);
}
function yt(t, e, n) {
  return (e = er(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function er(t) {
  var e = nr(t, "string");
  return Wt(e) == "symbol" ? e : e + "";
}
function nr(t, e) {
  if (Wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var or = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", yt(yt(yt(yt(yt(yt(yt(yt(yt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", yt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, rr = Mt.extend({
  name: "button",
  style: tr,
  classes: or
}), ar = {
  name: "BaseButton",
  extends: Jt,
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
  style: rr,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function qt(t) {
  "@babel/helpers - typeof";
  return qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, qt(t);
}
function bt(t, e, n) {
  return (e = ir(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ir(t) {
  var e = sr(t, "string");
  return qt(e) == "symbol" ? e : e + "";
}
function sr(t, e) {
  if (qt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Z = {
  name: "Button",
  extends: ar,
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
      return V(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return un(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return It(bt(bt(bt(bt(bt(bt(bt(bt(bt(bt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return It(bt(bt({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return It(bt(bt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Io,
    Badge: kn
  },
  directives: {
    ripple: cn
  }
}, lr = ["data-p"], ur = ["data-p"];
function dr(t, e, n, o, a, i) {
  var c = le("SpinnerIcon"), f = le("Badge"), m = fn("ripple");
  return t.asChild ? pt(t.$slots, "default", {
    key: 1,
    class: U(t.cx("root")),
    a11yAttrs: i.a11yAttrs
  }) : it((s(), H(ue(t.as), V({
    key: 0,
    class: t.cx("root"),
    "data-p": i.dataP
  }, i.attrs), {
    default: K(function() {
      return [pt(t.$slots, "default", {}, function() {
        return [t.loading ? pt(t.$slots, "loadingicon", V({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), u("span", V({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), H(c, V({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : pt(t.$slots, "icon", V({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), u("span", V({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": i.dataIconP
          }, t.ptm("icon")), null, 16, lr)) : $("", !0)];
        }), t.label ? (s(), u("span", V({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": i.dataLabelP
        }), x(t.label), 17, ur)) : $("", !0), t.badge ? (s(), H(f, {
          key: 3,
          value: t.badge,
          class: U(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : $("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[m]]);
}
Z.render = dr;
var cr = `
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
`, br = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, pr = Mt.extend({
  name: "progressspinner",
  style: cr,
  classes: br
}), fr = {
  name: "BaseProgressSpinner",
  extends: Jt,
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
  style: pr,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, _n = {
  name: "ProgressSpinner",
  extends: fr,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, vr = ["fill", "stroke-width"];
function mr(t, e, n, o, a, i) {
  return s(), u("div", V({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), u("svg", V({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: i.svgStyle
  }, t.ptm("spin")), [l("circle", V({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, vr)], 16))], 16);
}
_n.render = mr;
const gr = { key: 0 }, hr = /* @__PURE__ */ Et({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = A(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, a) => t.state.deleting_at ? (s(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: a[1] || (a[1] = re(() => {
      }, ["stop"])),
      onKeydown: a[2] || (a[2] = re(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), u(q, { key: 0 }, [
        l("span", null, [
          a[3] || (a[3] = tt("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), u("span", gr, ": " + x(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        P(r(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: a[0] || (a[0] = re((i) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), u(q, { key: 1 }, [
        P(r(_n), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        a[4] || (a[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), Ht = "data-kx-cut-title";
function yr(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function $e(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && yr(t))
    t.hasAttribute(Ht) || t.setAttribute(Ht, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Ht)) {
    const o = t.getAttribute(Ht) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Ht);
  }
}
const Ct = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => $e(t, n.text)), n.observer.observe(t)), $e(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), $e(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
function Vt(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function kr(t, e) {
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
function _r(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, a] of Object.entries(t))
    n[o] = kr(e[o], a);
  return n;
}
function xn(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Vt(t) ? t : {}, a = [
    o,
    Vt(o.data) ? o.data : null,
    Vt(o.payload) ? o.payload : null,
    Vt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const i of a) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const c = String(i.component_id || ""), f = String(o.topic || i.topic || "");
    if (e === void 0) {
      if (!c && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (c && c !== e || !c && f !== `component.${e}`) continue;
    const m = c || e || f.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: m, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: m } : {
      event: "component.meta.changed",
      component_id: m,
      meta: _r(Vt(i.meta) ? i.meta : {}, n),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function xr(t, e, n) {
  const o = xn(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function wr(t, e) {
  const n = xn(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function $r(t, e, n) {
  if (!t) return null;
  const o = gn(`component.${t}`, (a) => {
    const i = xr(a, t, n);
    i && e(i);
  });
  return typeof o == "function" ? o : null;
}
function Cr(t, e, n, o) {
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function c(d, w) {
    const v = t.value.find((G) => e(G) === d), p = i.get(d), k = w?.job_id || p?.state.deletion_job_id || v?.deletion_job_id, S = p ? p.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((p || v?.deleting_at) && k === S || k && p?.superseded.has(k)) return;
    const E = {
      deleting_at: p?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, J = new Set(p?.superseded);
    for (const G of [p?.state.deletion_job_id, v?.deletion_job_id])
      G && G !== k && J.add(G);
    i.set(d, { state: E, superseded: J }), v && (Object.assign(v, E), v.deletion_job = void 0);
  }
  const f = At(() => t.value, (d, w = []) => {
    const v = d.filter((p) => !a.has(e(p)));
    for (const p of w)
      a.has(e(p)) || v.some((k) => e(k) === e(p)) || p.deleting_at && o?.(e(p));
    if (v.length !== d.length) {
      t.value = v;
      return;
    }
    for (const p of d) {
      p.deleting_at && p.deletion_job === void 0 && !w.includes(p) && (p.deletion_job = null);
      const k = i.get(e(p));
      if (k) {
        const E = p.deletion_job_id;
        p.deleting_at && E && E !== k.state.deletion_job_id && !k.superseded.has(E) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = E), E !== k.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, k.state);
      }
      const S = w.find((E) => e(E) === e(p));
      p.deletion_job === void 0 && S?.deletion_job_id === p.deletion_job_id && (p.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), m = gn("@message", (d) => {
    const w = wr(d);
    if (!w) return;
    const v = t.value.find((p) => e(p) === w.component_id);
    w.event === "component.deleted" ? (v && !a.has(w.component_id) && o?.(w.component_id), a.add(w.component_id), i.delete(w.component_id), t.value = t.value.filter((p) => e(p) !== w.component_id)) : v && c(w.component_id, { job_id: w.deletion_job_id });
  });
  return be(() => {
    f(), typeof m == "function" && m();
  }), { acceptDeletion: c };
}
var wn = {
  name: "WindowMaximizeIcon",
  extends: bn
};
function Sr(t) {
  return Er(t) || zr(t) || Ar(t) || Pr();
}
function Pr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ar(t, e) {
  if (t) {
    if (typeof t == "string") return ze(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ze(t, e) : void 0;
  }
}
function zr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Er(t) {
  if (Array.isArray(t)) return ze(t);
}
function ze(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Dr(t, e, n, o, a, i) {
  return s(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Sr(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
wn.render = Dr;
var $n = {
  name: "WindowMinimizeIcon",
  extends: bn
};
function Lr(t) {
  return Mr(t) || Tr(t) || Ir(t) || Rr();
}
function Rr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ir(t, e) {
  if (t) {
    if (typeof t == "string") return Ee(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(t, e) : void 0;
  }
}
function Tr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Mr(t) {
  if (Array.isArray(t)) return Ee(t);
}
function Ee(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function jr(t, e, n, o, a, i) {
  return s(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Lr(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
$n.render = jr;
var Or = Mt.extend({
  name: "focustrap-directive"
}), Fr = mo.extend({
  style: Or
});
function Gt(t) {
  "@babel/helpers - typeof";
  return Gt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Gt(t);
}
function Ye(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ze(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ye(Object(n), !0).forEach(function(o) {
      Br(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ye(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Br(t, e, n) {
  return (e = Nr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Nr(t) {
  var e = Ur(t, "string");
  return Gt(e) == "symbol" ? e : e + "";
}
function Ur(t, e) {
  if (Gt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Gt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Hr = Fr.extend("focustrap", {
  mounted: function(e, n) {
    var o = n.value || {}, a = o.disabled;
    a || (this.createHiddenFocusableElements(e, n), this.bind(e, n), this.autoElementFocus(e, n)), e.setAttribute("data-pd-focustrap", !0), this.$el = e;
  },
  updated: function(e, n) {
    var o = n.value || {}, a = o.disabled;
    a && this.unbind(e);
  },
  unmounted: function(e) {
    this.unbind(e);
  },
  methods: {
    getComputedSelector: function(e) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(e ?? "");
    },
    bind: function(e, n) {
      var o = this, a = n.value || {}, i = a.onFocusIn, c = a.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(m) {
          if (m.type === "childList" && !e.contains(document.activeElement)) {
            var d = function(v) {
              var p = We(v) ? We(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : Ut(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Ut(v);
              return dn(p) ? p : v.nextSibling && d(v.nextSibling);
            };
            Rt(d(m.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(f) {
        return i && i(f);
      }, e.$_pfocustrap_focusoutlistener = function(f) {
        return c && c(f);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: Ze(Ze({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, a = o.autoFocusSelector, i = a === void 0 ? "" : a, c = o.firstFocusableSelector, f = c === void 0 ? "" : c, m = o.autoFocus, d = m === void 0 ? !1 : m, w = Ut(e, "[autofocus]".concat(this.getComputedSelector(i)));
      d && !w && (w = Ut(e, this.getComputedSelector(f))), Rt(w);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? Ut(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Rt(i);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? vo(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Rt(i);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, a = n.value || {}, i = a.tabIndex, c = i === void 0 ? 0 : i, f = a.firstFocusableSelector, m = f === void 0 ? "" : f, d = a.lastFocusableSelector, w = d === void 0 ? "" : d, v = function(E) {
        return go("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: c,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(o)
        });
      }, p = v(this.onFirstHiddenElementFocus), k = v(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = k, p.$_pfocustrap_focusableselector = m, p.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = p, k.$_pfocustrap_focusableselector = w, k.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(p), e.append(k);
    }
  }
});
function Xe() {
  yo({
    variableName: pn("scrollbar.width").name
  });
}
function Je() {
  ho({
    variableName: pn("scrollbar.width").name
  });
}
var Vr = `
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
`, Kr = {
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
}, Wr = {
  mask: function(e) {
    var n = e.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], a = o.find(function(i) {
      return i === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, a ? "p-dialog-".concat(a) : ""];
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
}, qr = Mt.extend({
  name: "dialog",
  style: Vr,
  classes: Wr,
  inlineStyles: Kr
}), Gr = {
  name: "BaseDialog",
  extends: Jt,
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
  style: qr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, de = {
  name: "Dialog",
  extends: Gr,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: A(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && we.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && we.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && So(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Rt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && we.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(e) {
      this.maskMouseDownTarget = e.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var e = function(a) {
        return a && a.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Rt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Xe() : Je());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Xe();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Je();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Co(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && $o(document.body, {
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
          var o = _o(e.container), a = xo(e.container), i = n.pageX - e.lastPageX, c = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), m = f.left + i, d = f.top + c, w = wo(), v = getComputedStyle(e.container), p = parseFloat(v.marginLeft), k = parseFloat(v.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (m >= e.minX && m + o < w.width && (e.lastPageX = n.pageX, e.container.style.left = m - p + "px"), d >= e.minY && d + a < w.height && (e.lastPageY = n.pageY, e.container.style.top = d - k + "px")) : (e.lastPageX = n.pageX, e.container.style.left = m - p + "px", e.lastPageY = n.pageY, e.container.style.top = d - k + "px");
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
      return It({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: cn,
    focustrap: Hr
  },
  components: {
    Button: Z,
    Portal: ko,
    WindowMinimizeIcon: $n,
    WindowMaximizeIcon: wn,
    TimesIcon: To
  }
};
function Yt(t) {
  "@babel/helpers - typeof";
  return Yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Yt(t);
}
function Qe(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function tn(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Qe(Object(n), !0).forEach(function(o) {
      Yr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Qe(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Yr(t, e, n) {
  return (e = Zr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Zr(t) {
  var e = Xr(t, "string");
  return Yt(e) == "symbol" ? e : e + "";
}
function Xr(t, e) {
  if (Yt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Jr = ["data-p"], Qr = ["aria-labelledby", "aria-modal", "data-p"], ta = ["id"], ea = ["data-p"];
function na(t, e, n, o, a, i) {
  var c = le("Button"), f = le("Portal"), m = fn("focustrap");
  return s(), H(f, {
    appendTo: t.appendTo
  }, {
    default: K(function() {
      return [a.containerVisible ? (s(), u("div", V({
        key: 0,
        ref: i.maskRef,
        class: t.cx("mask"),
        style: t.sx("mask", !0, {
          position: t.position,
          modal: t.modal
        }),
        onMousedown: e[1] || (e[1] = function() {
          return i.onMaskMouseDown && i.onMaskMouseDown.apply(i, arguments);
        }),
        onMouseup: e[2] || (e[2] = function() {
          return i.onMaskMouseUp && i.onMaskMouseUp.apply(i, arguments);
        }),
        "data-p": i.dataP
      }, t.ptm("mask")), [P(Do, V({
        name: "p-dialog",
        onEnter: i.onEnter,
        onAfterEnter: i.onAfterEnter,
        onBeforeLeave: i.onBeforeLeave,
        onLeave: i.onLeave,
        onAfterLeave: i.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: K(function() {
          return [t.visible ? it((s(), u("div", V({
            key: 0,
            ref: i.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": i.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": i.dataP
          }, t.ptmi("root")), [t.$slots.container ? pt(t.$slots, "container", {
            key: 0,
            closeCallback: i.close,
            maximizeCallback: function(w) {
              return i.maximize(w);
            },
            initDragCallback: i.initDrag
          }) : (s(), u(q, {
            key: 1
          }, [t.showHeader ? (s(), u("div", V({
            key: 0,
            ref: i.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return i.initDrag && i.initDrag.apply(i, arguments);
            })
          }, t.ptm("header")), [pt(t.$slots, "header", {
            class: U(t.cx("title"))
          }, function() {
            return [t.header ? (s(), u("span", V({
              key: 0,
              id: i.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), x(t.header), 17, ta)) : $("", !0)];
          }), l("div", V({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? pt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: a.maximized,
            maximizeCallback: function(w) {
              return i.maximize(w);
            }
          }, function() {
            return [P(c, V({
              ref: i.maximizableRef,
              autofocus: a.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: i.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: K(function(d) {
                return [pt(t.$slots, "maximizeicon", {
                  maximized: a.maximized
                }, function() {
                  return [(s(), H(ue(i.maximizeIconComponent), V({
                    class: [d.class, a.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? pt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: i.close
          }, function() {
            return [P(c, V({
              ref: i.closeButtonRef,
              autofocus: a.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: i.close,
              "aria-label": i.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: K(function(d) {
                return [pt(t.$slots, "closeicon", {}, function() {
                  return [(s(), H(ue(t.closeIcon ? "span" : "TimesIcon"), V({
                    class: [t.closeIcon, d.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), l("div", V({
            ref: i.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": i.dataP
          }, tn(tn({}, t.contentProps), t.ptm("content"))), [pt(t.$slots, "default")], 16, ea), t.footer || t.$slots.footer ? (s(), u("div", V({
            key: 1,
            ref: i.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [pt(t.$slots, "footer", {}, function() {
            return [tt(x(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, Qr)), [[m, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Jr)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
de.render = na;
var oa = `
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
`, ra = {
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
}, aa = Mt.extend({
  name: "tag",
  style: oa,
  classes: ra
}), ia = {
  name: "BaseTag",
  extends: Jt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: aa,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function Zt(t) {
  "@babel/helpers - typeof";
  return Zt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Zt(t);
}
function sa(t, e, n) {
  return (e = la(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function la(t) {
  var e = ua(t, "string");
  return Zt(e) == "symbol" ? e : e + "";
}
function ua(t, e) {
  if (Zt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Zt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Re = {
  name: "Tag",
  extends: ia,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(sa({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, da = ["data-p"];
function ca(t, e, n, o, a, i) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), H(ue(t.$slots.icon), V({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), u("span", V({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : $("", !0), t.value != null || t.$slots.default ? pt(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", V({
      class: t.cx("label")
    }, t.ptm("label")), x(t.value), 17)];
  }) : $("", !0)], 16, da);
}
Re.render = ca;
function ba(t) {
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
function Pt(t, e) {
  const n = ba(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), a = e?.suffix ?? !0, i = e?.maxUnit ?? "day", c = e?.future ?? !1, f = 6e4, m = 60 * f, d = 24 * m, w = 30 * d, v = 365 * d, p = o - n;
  if (c && p < 0) {
    const E = -p;
    return E < f ? "in <1m" : E < m ? `in ${Math.floor(E / f)}m` : E < d ? `in ${Math.floor(E / m)}h` : `in ${Math.floor(E / d)}d`;
  }
  const k = Math.max(0, p);
  if (k < f) return "just now";
  const S = a ? " ago" : "";
  return k < m ? `${Math.floor(k / f)}m${S}` : k < d ? `${Math.floor(k / m)}h${S}` : i === "year" ? k < w ? `${Math.floor(k / d)}d${S}` : k < v ? `${Math.floor(k / w)}mo${S}` : `${Math.floor(k / v)}y${S}` : `${Math.floor(k / d)}d${S}`;
}
const pa = "create";
function fa(t) {
  const [e, n, o, ...a] = (t ?? "").split("/");
  if (e !== pa || !n || o === "" || a.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: yn(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function De(t) {
  return String(t.description || "").trim();
}
function Cn(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function Sn(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function Le(t) {
  return Cn(t?.component?.create_ui);
}
function va(t) {
  return Sn(t?.component?.create_ui);
}
function Ie(t) {
  return Cn(t?.component?.manage_ui);
}
function Pn(t) {
  return Sn(t?.component?.manage_ui);
}
function An(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let en = 0;
function ma(t) {
  t && (en += 1, t.setAttribute("submit-nonce", String(en)));
}
const ga = { class: "kx-modal-head-icon" }, ha = { class: "kx-modal-head-text" }, ya = { class: "kx-modal-head-title" }, ka = { class: "kx-modal-head-sub" }, _a = {
  key: 0,
  class: "kx-2p-l"
}, xa = { class: "kx-cat-search" }, wa = {
  key: 0,
  class: "kx-cat-empty"
}, $a = {
  key: 1,
  class: "kx-cat"
}, Ca = ["onClick"], Sa = { class: "kx-cat-ico" }, Pa = { class: "kx-cat-text" }, Aa = { class: "kx-cat-name" }, za = {
  key: 0,
  class: "kx-cat-desc"
}, Ea = { class: "kx-2p-r" }, Da = {
  key: 0,
  class: "kx-2p-r-head"
}, La = { class: "kx-2p-r-body" }, Ra = {
  key: 0,
  class: "kx-2p-r-note"
}, Ia = {
  key: 1,
  class: "kx-2p-r-note"
}, Ta = {
  key: 2,
  class: "kx-form"
}, Ma = { class: "kx-field-lbl" }, ja = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, Oa = ["onUpdate:modelValue"], Fa = ["onUpdate:modelValue"], Ba = ["onUpdate:modelValue", "type", "placeholder"], Na = {
  key: 4,
  class: "kx-field-hint"
}, Ua = {
  key: 5,
  class: "kx-field-hint"
}, Ha = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, Va = /* @__PURE__ */ Et({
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
      showInstall: a,
      installType: i,
      installForm: c,
      installing: f,
      customSaving: m,
      installError: d,
      customInstallHost: w,
      installSearchInput: v,
      typeSearch: p,
      filteredTypes: k,
      chooseType: S,
      closeInstall: E,
      focusInstallDialog: J,
      onCreate: G
    } = e.flow;
    return (X, Q) => (s(), H(r(de), {
      visible: r(a),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: U(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Q[1] || (Q[1] = (j) => {
        j || r(E)();
      }),
      onShow: r(J)
    }, {
      header: K(() => [
        l("span", ga, [
          P(r(O), {
            icon: r(i) && r(i).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", ha, [
          l("span", ya, x(r(i) ? r(i).title || r(i).name : "Add an automation"), 1),
          it((s(), u("span", ka, [...Q[2] || (Q[2] = [
            tt("Configure an automation.", -1)
          ])])), [
            [r(Ct)]
          ])
        ])
      ]),
      footer: K(() => [
        r(d) ? (s(), u("div", Ha, x(r(d)), 1)) : $("", !0),
        P(r(Z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(m),
          onClick: r(E)
        }, null, 8, ["disabled", "onClick"]),
        r(i) ? (s(), H(r(Z), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(m) ? "Creating…" : "Create",
          loading: r(f) || r(m),
          disabled: r(f) || r(m),
          onClick: r(G)
        }, {
          icon: K(({ class: j }) => [
            P(r(O), {
              icon: "tabler:plus",
              class: U(j),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: K(() => [
        l("div", {
          class: U(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), u("div", _a, [
            l("div", xa, [
              P(r(O), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              it(l("input", {
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": Q[0] || (Q[0] = (j) => Lo(p) ? p.value = j : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [Se, r(p)]
              ])
            ]),
            r(k).length ? (s(), u("div", $a, [
              (s(!0), u(q, null, dt(r(k), (j) => (s(), u("button", {
                key: j.id,
                class: U(["kx-cat-card", r(i)?.id === j.id && "sel"]),
                onClick: (W) => r(S)(j)
              }, [
                l("span", Sa, [
                  P(r(O), {
                    icon: j.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Pa, [
                  l("span", Aa, x(j.title || j.name), 1),
                  r(De)(j) ? it((s(), u("span", za, [
                    tt(x(r(De)(j)), 1)
                  ])), [
                    [r(Ct)]
                  ]) : $("", !0)
                ]),
                P(r(O), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, Ca))), 128))
            ])) : (s(), u("div", wa, "No setups match “" + x(r(p)) + "”.", 1))
          ])) : $("", !0),
          l("div", Ea, [
            r(n) ? (s(), u("div", Da, "Setup")) : $("", !0),
            l("div", La, [
              r(i) ? (s(), u(q, { key: 1 }, [
                r(Le)(r(i)) ? (s(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: w,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), u("div", Ta, [
                  (s(!0), u(q, null, dt(r(o), ([j, W]) => (s(), u("label", {
                    key: j,
                    class: "kx-field"
                  }, [
                    l("span", Ma, [
                      tt(x(W.title || j) + " ", 1),
                      r(Oo)(r(i), j) ? (s(), u("span", ja, "*")) : $("", !0)
                    ]),
                    W.enum ? (s(), H(r(Mo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(c)[j],
                      options: r(Fo)(r(i), j, W),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": W.title || j,
                      "onUpdate:modelValue": (et) => r(c)[j] = et
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : W.type === "boolean" ? it((s(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, Oa)), [
                      [vn, r(c)[j]]
                    ]) : W.type === "number" || W.type === "integer" ? it((s(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, Fa)), [
                      [
                        Se,
                        r(c)[j],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : it((s(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-input",
                      type: r(Bo)(W),
                      placeholder: W.description || ""
                    }, null, 8, Ba)), [
                      [Ro, r(c)[j]]
                    ]),
                    W.description && !(W.type !== "boolean" && !W.enum) ? (s(), u("span", Na, x(W.description), 1)) : W.description && W.enum ? (s(), u("span", Ua, x(W.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (s(), u("div", Ia, "This automation needs no configuration."))
              ], 64)) : (s(), u("p", Ra, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), Ka = {
  key: 0,
  class: "kx-metrics"
}, Wa = { class: "kx-metric-k" }, qa = ["title"], Ga = {
  key: 1,
  class: "kx-metric-details"
}, Ya = { class: "kx-metrics kx-metrics-detail" }, Za = { class: "kx-metric-k" }, Xa = ["title"], Ja = /* @__PURE__ */ Et({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), u(q, null, [
      t.face.length ? (s(), u("div", Ka, [
        (s(!0), u(q, null, dt(t.face, (o) => (s(), u("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), H(r(O), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          l("span", Wa, x(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, x(o.value), 9, qa)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (s(), u("details", Ga, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", Ya, [
          (s(!0), u(q, null, dt(t.detail, (o) => (s(), u("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), H(r(O), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            l("span", Za, x(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, x(o.value), 9, Xa)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), Qa = /* @__PURE__ */ new Set(["pause", "resume"]), ti = /* @__PURE__ */ new Set(["reconfigure"]), nn = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), Ce = {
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
function zn(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function ei(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function on(t) {
  return { label: ei(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function En(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function Dn(t) {
  const e = [...En(t)], n = !!Ie(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: zn(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function Ln(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function Rn(t) {
  const e = [];
  if (t.runNow) {
    const o = Ce[t.runNow] || Ce.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (Qa.has(o) || o === t.runNow || t.runNow !== "run_now" && nn.has(o) || ti.has(o) || n.has(o)) continue;
    n.add(o);
    const a = t.runNow === "run_now" && nn.has(o) ? { ...on(o), group: "run" } : Ce[o] || on(o);
    e.push({ method: o, ...a, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const ni = ["run", "recovery", "edit", "delete"], oi = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function ri(t) {
  return ni.map((e) => ({ group: e, label: oi[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function ai(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const ii = ["aria-label"], si = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, li = ["data-testid", "aria-label", "disabled", "onClick"], ui = { class: "kx-menu-item-body" }, di = { class: "kx-menu-item-label" }, ci = { class: "kx-menu-item-desc" }, In = /* @__PURE__ */ Et({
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
    const n = t, o = e, a = T(!1), i = T(null), c = A(() => ri(n.items));
    function f() {
      a.value = !a.value;
    }
    function m() {
      a.value = !1;
    }
    function d(w) {
      n.disabled || w.disabled || (m(), o("select", w.method));
    }
    return (w, v) => (s(), u("span", {
      ref_key: "trigger",
      ref: i,
      class: "kx-menu"
    }, [
      P(r(Z), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: U(["kx-menu-trigger", a.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": a.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: K(({ class: p }) => [
          P(r(O), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: U(p)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      P(hn, {
        open: a.value,
        "onUpdate:open": v[0] || (v[0] = (p) => a.value = p),
        anchor: i.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: K(() => [
          l("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), u(q, null, dt(c.value, (p, k) => (s(), u(q, {
              key: p.group
            }, [
              p.label ? (s(), u("div", {
                key: 0,
                class: U(["kx-menu-group", k === 0 && "is-first"])
              }, x(p.label), 3)) : k > 0 ? (s(), u("div", si)) : $("", !0),
              (s(!0), u(q, null, dt(p.items, (S) => (s(), u("button", {
                key: S.method,
                type: "button",
                role: "menuitem",
                class: U(["kx-menu-item", [S.danger && "is-danger", S.warn && "is-warn"]]),
                "data-testid": `action-${S.method}`,
                "aria-label": r(ai)(S, t.name),
                disabled: t.disabled || S.disabled || t.busy && S.kind === "call",
                onClick: (E) => d(S)
              }, [
                P(r(O), {
                  icon: S.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", ui, [
                  l("span", di, [
                    tt(x(S.label) + " ", 1),
                    S.warn ? (s(), H(r(O), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", ci, x(S.description), 1)
                ])
              ], 10, li))), 128))
            ], 64))), 128))
          ], 8, ii)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), bi = {
  "aria-label": "History",
  class: "kx-history"
}, pi = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, fi = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, vi = {
  key: 0,
  class: "kx-dnote"
}, mi = { class: "kx-history-head" }, gi = ["datetime"], hi = {
  key: 0,
  class: "kx-history-actions"
}, yi = { class: "kx-history-state" }, ki = { class: "kx-history-kv" }, _i = { class: "kx-dfact-k" }, xi = ["aria-label"], wi = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, $i = { class: "kx-history-v" }, Ci = { class: "kx-history-v" }, Si = ["href"], Pi = {
  key: 0,
  class: "kx-dmsg is-err"
}, Ai = {
  key: 1,
  class: "kx-dmsg is-err"
}, zi = /* @__PURE__ */ Et({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = T([]), i = T([]), c = T([]), f = T(""), m = T(""), d = T(!1), w = T("");
    let v = 0;
    function p() {
      a.value = [], i.value = [], c.value = [], f.value = "", m.value = "";
    }
    function k(y) {
      return c.value.find((R) => R.type === y?.kind && R.id === y?.id)?.label || "Account unavailable";
    }
    function S(y, R) {
      const I = k(R);
      return y.evidence_status === "inferred" ? `${I} (unverified)` : I;
    }
    function E(y) {
      return y.evidence_status === "absent" ? "Account not recorded" : y.evidence_status === "unresolved" ? "Account unavailable" : S(y, y.evidence?.identity?.principal);
    }
    const J = {
      resolved: "Delivered",
      waiting: "Waiting to retry",
      retrying: "Retrying",
      uncertain: "Needs attention",
      parked: "Access needed",
      dead: "Failed"
    }, G = {
      pending: "Updating…",
      succeeded: "Accepted",
      failed: "Failed",
      superseded: "Replaced"
    };
    function X(y, R) {
      return y[R] || "Outcome unavailable";
    }
    const Q = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function j(y) {
      return y.workflow_run ? Q[y.workflow_run.status] : X(J, y.state);
    }
    function W(y) {
      return y.state === "dead" || y.workflow_run?.status === "failed";
    }
    function et(y) {
      if (typeof y == "string")
        try {
          const R = new URL(y);
          if (R.protocol === "https:" || R.protocol === "http:") return R.href;
        } catch {
          return;
        }
    }
    const Y = A(() => [
      ...a.value.map((y) => ({
        key: st(y),
        at: y.round_at,
        outcome: X(J, y.state),
        account: E(y),
        role: "Run by",
        authorizer: y.evidence?.identity?.authorized_by ? S(y, y.evidence.identity.authorized_by) : void 0,
        error: lt(y.error),
        recover: y.awaiting_action ? { drive: y.drive_key, item: y.item_key } : void 0,
        workflowRun: y.workflow_run,
        sourceLink: et(y.source_url)
      })),
      ...i.value.map((y) => ({
        key: `${y.generation}:${y.request_id}`,
        at: y.created_at,
        outcome: X(G, y.state),
        account: y.initiation ? k({ kind: "user", id: y.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((y, R) => R.at.localeCompare(y.at) || y.key.localeCompare(R.key))), kt = A(() => {
      if (w.value || d.value && !a.value.length) return null;
      const y = [...a.value].sort((R, I) => I.round_at.localeCompare(R.round_at))[0];
      return {
        latest: y ? j(y) : null,
        failed: a.value.filter(W).length,
        more: !!f.value
      };
    });
    At(kt, (y) => o("summary", y), { immediate: !0 });
    function st(y) {
      return JSON.stringify([y.drive_key, y.round_token, y.source_port, y.item_key, y.identity_key]);
    }
    function lt(y) {
      return ft(y, typeof y == "string" ? y : "");
    }
    async function D(y, R, I = "") {
      const { data: b } = await St.get(
        "/api/v1/automations/" + encodeURIComponent(y) + "/history",
        { params: { kind: R, page_size: 25, ...I ? { page_token: I } : {} } }
      );
      if (!b.success || b.kind !== R || !Array.isArray(b.entries)) throw new Error(b.error?.message || "Could not read execution history");
      if (b.next_page_token && b.next_page_token === I) throw new Error("History page repeats its cursor");
      return b;
    }
    async function M(y, R) {
      const I = /* @__PURE__ */ new Map();
      function b(N) {
        N && (N.kind === "user" || N.kind === "group") && I.set(N.kind + ":" + N.id, { type: N.kind, id: N.id });
      }
      for (const N of y)
        b(N.evidence?.identity?.principal), b(N.evidence?.identity?.authorized_by);
      for (const N of R)
        N.initiation && b({ kind: "user", id: N.initiation.actor_id });
      return Ko([...I.values()]);
    }
    function F(y) {
      p(), w.value = ft(y, "Could not read execution history"), o("error", { message: w.value, error: y });
    }
    async function ut() {
      const y = ++v, R = n.root;
      if (p(), w.value = "", d.value = !1, !!R) {
        d.value = !0;
        try {
          const [I, b] = await Promise.all([D(R, "deliveries"), D(R, "controls")]), N = await M(I.entries, b.entries);
          if (y !== v) return;
          a.value = I.entries, i.value = b.entries, c.value = N, f.value = I.next_page_token || "", m.value = b.next_page_token || "";
        } catch (I) {
          y === v && F(I);
        } finally {
          y === v && (d.value = !1);
        }
      }
    }
    async function ht(y, R) {
      if (!d.value) {
        d.value = !0, w.value = "";
        try {
          await St.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: y, drive_key: R.drive, keys: [R.item], request_id: crypto.randomUUID() }
          );
        } catch (I) {
          F(I);
          return;
        } finally {
          d.value = !1;
        }
        await ut();
      }
    }
    async function _t() {
      if (d.value || !f.value && !m.value) return;
      const y = v, R = n.root;
      d.value = !0, w.value = "";
      try {
        const [I, b] = await Promise.all([
          f.value ? D(R, "deliveries", f.value) : null,
          m.value ? D(R, "controls", m.value) : null
        ]), N = [...a.value, ...I?.entries || []], rt = [...i.value, ...b?.entries || []], at = await M(N, rt);
        if (y !== v) return;
        a.value = N, i.value = rt, c.value = at, f.value = I?.next_page_token || "", m.value = b?.next_page_token || "";
      } catch (I) {
        y === v && F(I);
      } finally {
        y === v && (d.value = !1);
      }
    }
    return At(() => n.root, () => {
      ut();
    }, { immediate: !0 }), be(() => {
      v += 1;
    }), (y, R) => (s(), u("section", bi, [
      R[3] || (R[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      d.value ? (s(), u("p", pi, "Loading history…")) : $("", !0),
      w.value ? (s(), u("p", fi, x(w.value), 1)) : (s(), u(q, { key: 2 }, [
        !d.value && !Y.value.length ? (s(), u("p", vi, "No history yet.")) : $("", !0),
        (s(!0), u(q, null, dt(Y.value, (I) => (s(), u("article", {
          key: I.key,
          class: "kx-history-entry"
        }, [
          l("div", mi, [
            l("time", {
              class: "kx-history-meta",
              datetime: I.at
            }, x(r(Pt)(I.at, { future: !0 })), 9, gi),
            I.recover ? (s(), u("span", hi, [
              P(r(Z), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: d.value,
                "aria-label": "Replay this run",
                onClick: (b) => ht("replay", I.recover)
              }, null, 8, ["disabled", "onClick"]),
              P(r(Z), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: d.value,
                "aria-label": "Discard this run",
                onClick: (b) => ht("discard", I.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : $("", !0),
            l("span", yi, x(I.outcome), 1)
          ]),
          l("dl", ki, [
            l("dt", _i, x(I.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": I.role
            }, x(I.account), 9, xi),
            I.authorizer ? (s(), u(q, { key: 0 }, [
              R[0] || (R[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", wi, x(I.authorizer), 1)
            ], 64)) : $("", !0),
            I.workflowRun ? (s(), u(q, { key: 1 }, [
              R[1] || (R[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", $i, x(Q[I.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            I.sourceLink ? (s(), u(q, { key: 2 }, [
              R[2] || (R[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Ci, [
                l("a", {
                  href: I.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Si)
              ])
            ], 64)) : $("", !0)
          ]),
          I.error ? (s(), u("p", Pi, x(I.error), 1)) : $("", !0),
          I.workflowRun?.error ? (s(), u("p", Ai, x(I.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        f.value || m.value ? (s(), H(r(Z), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: d.value,
          onClick: _t
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function Tt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ie(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ei(t) {
  return Tt(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Di(t) {
  if (!Tt(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !ie(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!Tt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Li(t) {
  if (!Tt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Di) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!Tt(e) || e.state !== "awaiting_adoption" || !ie(e.unresolved) || !ie(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || Tt(n) && ie(n.count) && (n.last_error === void 0 || Ei(n.last_error));
}
const Tn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function pe(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function se(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function rn(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ri(t) {
  const e = pe(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((a) => (a.phase || "") in Tn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(se)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((a) => a.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((a) => a.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((a) => !se(a) && a.phase === "pending" && !rn(a))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((a) => !se(a) && a.source_kind !== "reconcile");
  return o.length && o.every(rn) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function Mn(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = pe(t);
  for (const o of n) {
    const a = Tn[o.phase || ""];
    if (a) return a;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function Ii(t) {
  const e = pe(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const a = fe(t).next;
  a && n.push({ label: "Next run", value: a, time: !0 });
  const i = e.reduce((c, f) => c + (f.unresolved_count || 0), 0);
  return i > 0 && n.push({ label: "Waiting to retry", value: `${i} ${i === 1 ? "item" : "items"}` }), n;
}
function fe(t) {
  const e = pe(t), n = e.map((a) => a.last_run_at).filter((a) => typeof a == "string" && !!a).sort().at(-1), o = e.filter((a) => !se(a)).map((a) => a.next_run_at).filter((a) => typeof a == "string" && !!a).sort()[0];
  return { last: n, next: o };
}
const Ti = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function Mi(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ji(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function Oi(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Fi(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? Pt(n, { future: !0 }) || n : t.type === "text" ? Oi(n) : n;
}
function jn(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function Bi(t) {
  return jn(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const Ni = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function Ui(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of Ni)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function On(t) {
  return /reason/i.test(t);
}
function Hi(t, e) {
  return On(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && jn(e);
}
function Vi(t, e) {
  const n = ji(t.label || Mi(t.key));
  if (On(t.key)) {
    const { text: i, title: c } = Ui(String(e));
    return { label: n, value: i, title: c, icon: t.icon };
  }
  const { text: o, title: a } = Bi(Fi(t, e));
  return { label: n, value: o, title: a, icon: t.icon };
}
function ce(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const a = [];
  for (const i of t) {
    if (!i?.key || Ti.has(i.key) || i.role === "subtitle") continue;
    const c = o[i.key];
    c == null || c === "" || i.hidden || i.hide_zero && c === 0 || Hi(i, c) === n && a.push(Vi(i, c));
  }
  return a;
}
function Te(t) {
  return String(t?.status || "").toLowerCase();
}
function Ki(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function Fn(t) {
  const e = Te(t);
  return e === "completed" || e === "failed";
}
function Me(t) {
  const e = Te(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !Ki(t.last_error);
}
function Bn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? Me(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function Nn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const a = Ri(n);
  if (a) return a;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const i = Te(t);
  return Me(t) ? { kind: "warn", label: i === "failed" ? "Failed" : "Failing" } : i === "completed" ? { kind: "done", label: "Completed" } : i === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : i === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function Un(t) {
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
function Hn(t, e) {
  const n = (t || []).find((a) => a?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function Vn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, a, i;
  do {
    const c = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await St.get(`/api/v1/automations/${encodeURIComponent(t)}/status${c}`);
    if (!Li(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), a = f.delivery_failures, f.legacy_adoption) {
      const { state: m, unresolved: d, dependency_blocked: w } = f.legacy_adoption;
      i = { state: m, unresolved: d, dependency_blocked: w };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: a, legacy_adoption: i };
}
const Wi = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "event", label: "Event" },
  { id: "sync", label: "Syncs" },
  { id: "channel", label: "Channels" }
], an = [
  { id: "all", label: "All statuses" },
  { id: "active", label: "Active" },
  { id: "failing", label: "Failing" },
  { id: "paused", label: "Paused" }
], sn = [
  { key: "failing", label: "Needs Attention", showKindChip: !0 },
  { key: "scheduled", label: "Scheduled", showKindChip: !1 },
  { key: "event", label: "Event-Driven & Webhooks", showKindChip: !1 },
  { key: "sync", label: "Data Syncs", showKindChip: !1 },
  { key: "channel", label: "Channel Bots", showKindChip: !1 },
  { key: "other", label: "Automations", showKindChip: !1 }
];
function nt(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Xt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ln(t) {
  const e = nt(t);
  if (e && !/^(?:javascript|data|vbscript):/i.test(e) && (e.startsWith("/") || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(e)))
    return e;
}
function Kn(t, e) {
  const n = nt(e?.category).toLowerCase();
  if (n === "data" || n === "sync" || n === "syncs") return "sync";
  if (n === "connections" || n === "channel" || n === "channels") return "channel";
  if (n === "scheduled" || n === "recurring" || n === "schedule") return "scheduled";
  if (n === "event" || n === "events" || n === "webhook" || n === "webhooks") return "event";
  const o = `${nt(e?.id)} ${nt(e?.title)} ${nt(t.type)}`;
  if (/\bsync\b|data[\s_-]?sync/i.test(o)) return "sync";
  if (/channel|responder/i.test(o)) return "channel";
  if (/recurring|schedule|cron/i.test(o)) return "scheduled";
  if (/webhook|event[\s_-]?trigger/i.test(o)) return "event";
  const a = t.drive_status?.drives || [];
  if (a.some((f) => f.source_kind === "collection")) return "sync";
  if (a.some((f) => f.source_kind === "event")) return "event";
  if (a.some((f) => f.source_kind === "timer")) return "scheduled";
  const i = Xt(t.public_state) ? t.public_state : void 0, c = nt(i?.schedule_type).toLowerCase();
  return c === "trigger" ? "event" : c === "cron" || c === "interval" || c === "ticker" || i?.next_run_at ? "scheduled" : "other";
}
function qi(t) {
  return t === "warn" ? "failing" : t === "off" ? "paused" : "active";
}
function Wn(t, e) {
  if (e === "off") return "muted";
  switch (t) {
    case "sync":
      return "info";
    case "event":
      return "success";
    case "channel":
      return "help";
    case "scheduled":
    case "other":
    default:
      return "primary";
  }
}
function qn(t, e) {
  const n = Xt(t.public_state) ? t.public_state : void 0;
  if (!n) return null;
  const o = Xt(n.flow_summary) ? n.flow_summary : void 0;
  if (o) {
    const f = nt(o.source_label || o.source), m = nt(o.target_label || o.target);
    if (f && m)
      return {
        source: f,
        target: m,
        targetPath: ln(o.target_path || o.target_url)
      };
  }
  const a = nt(n.source_label) || nt(n.source_name) || nt(n.channel) || e.trim(), i = nt(n.agent), c = nt(n.target_label) || nt(n.target_name) || nt(n.destination) || nt(n.sink_label) || (i ? `Agent: ${i}` : "");
  return !a || !c ? null : {
    source: a,
    target: c,
    targetPath: ln(n.target_path || n.target_url)
  };
}
function Gi(t) {
  const n = (Xt(t) ? nt(t.status || t.state) : nt(t)).toLowerCase();
  return n === "ok" || n === "success" || n === "succeeded" || n === "completed" || n === "resolved" ? "ok" : n === "err" || n === "error" || n === "failed" || n === "dead" ? "err" : n === "warn" || n === "warning" || n === "skipped" || n === "retrying" ? "warn" : n === "live" || n === "running" || n === "syncing" ? "live" : n === "idle" || n === "paused" || n === "none" ? "idle" : null;
}
function Yi(t, e) {
  const n = Xt(t.public_state) ? t.public_state : void 0, o = n?.recent_runs;
  if (Array.isArray(o) && o.length > 0) {
    const f = o.slice(-5).map(Gi).filter((m) => m !== null);
    if (f.length > 0) {
      const m = f.filter((v) => v === "ok").length, d = f.includes("live"), w = nt(n?.recent_runs_label) || (d ? e.label : e.kind === "off" ? "Paused" : `${m}/${f.length} ok`);
      return { dots: f, label: w };
    }
  }
  const i = !!(fe(t.drive_status).last || n?.last_run_at), c = e.kind === "warn" || (t.drive_status?.delivery_failures?.count || 0) > 0;
  return e.kind === "live" ? { dots: ["ok", "ok", "ok", "ok", "live"], label: e.label } : c ? {
    dots: i ? ["ok", "ok", "ok", "ok", "err"] : ["idle", "idle", "idle", "idle", "err"],
    label: e.label
  } : e.kind === "off" ? {
    dots: i ? ["ok", "ok", "ok", "idle", "idle"] : ["idle", "idle", "idle", "idle", "idle"],
    label: "Paused"
  } : e.kind === "done" ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Completed" } : e.kind === "on" && i ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Healthy" } : null;
}
function Gn(t) {
  const e = nt(t?.category).toLowerCase();
  if (e === "data") return "Data Sync module";
  if (e === "connections") return "Channels module";
  const n = nt(t?.title);
  return n ? `${n} module` : "Automation module";
}
function Zi(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const a of sn) o.set(a.key, []);
  for (const a of t) {
    const c = e(a).kind === "warn" ? "failing" : n(a);
    (o.get(c) || o.get("other")).push(a);
  }
  return sn.map((a) => ({ ...a, items: o.get(a.key) || [] })).filter((a) => a.items.length > 0);
}
const Xi = ["aria-label"], Ji = { class: "kx-drawer-head" }, Qi = { class: "kx-drawer-head-top" }, ts = { class: "kx-drawer-id" }, es = { class: "kx-drawer-name" }, ns = { class: "kx-drawer-sub" }, os = { class: "kx-drawer-controls" }, rs = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, as = ["aria-selected", "data-testid", "onClick"], is = { class: "kx-drawer-body" }, ss = {
  key: 0,
  class: "kx-dsec"
}, ls = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, us = { class: "kx-errcard-head" }, ds = { class: "kx-errcard-cause" }, cs = {
  key: 1,
  class: "kx-drawer-flow"
}, bs = { class: "kx-flow-chip" }, ps = {
  key: 1,
  class: "kx-flow-target"
}, fs = { class: "kx-dgrid" }, vs = { class: "kx-dfact-k" }, ms = { class: "kx-dfact-v" }, gs = {
  key: 2,
  class: "kx-dsub"
}, hs = { class: "kx-metrics" }, ys = { class: "kx-metric-k" }, ks = ["title"], _s = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, xs = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-config-error-card"
}, ws = { class: "kx-errcard-head" }, $s = { class: "kx-errcard-cause" }, Cs = { class: "kx-mod-card" }, Ss = { class: "kx-mod-card-bar" }, Ps = { class: "kx-mod-card-title" }, As = { class: "kx-mod-card-source" }, zs = { class: "kx-mod-card-inner" }, Es = {
  key: 1,
  class: "kx-dnote"
}, Ds = {
  key: 1,
  class: "kx-mod-card",
  "data-testid": "drawer-execution-identity"
}, Ls = { class: "kx-mod-card-inner" }, Rs = {
  key: 2,
  class: "kx-dsec"
}, Is = { class: "kx-dgrid is-three" }, Ts = { class: "kx-dfact" }, Ms = { class: "kx-dfact-v" }, js = { class: "kx-dfact" }, Os = { class: "kx-dfact-v" }, Fs = { class: "kx-dfact" }, Bs = { class: "kx-dfact-v" }, Ns = {
  key: 0,
  class: "kx-dsub"
}, Us = { class: "kx-drawer-foot" }, Hs = { class: "kx-drawer-foot-right" }, Vs = /* @__PURE__ */ Et({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {},
    initialTab: { default: "overview" },
    tabNonce: { default: 0 },
    busy: { type: Boolean, default: !1 },
    modalOpen: { type: Boolean, default: !1 }
  },
  emits: ["close", "action", "recover", "changed", "navigate"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = T(n.initialTab), i = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], c = A(() => n.automation.title || n.automation.id), f = A(() => n.automation.icon || n.type?.icon || "tabler:bolt"), m = A(() => n.type?.title || "Automation"), d = A(() => n.automation.public_state), w = A(() => Dn(n.type)), v = A(() => Rn(w.value)), p = A(() => w.value.runNow), k = A(() => w.value.declared.includes("status")), S = T(null);
    let E = 0;
    async function J(B) {
      const z = ++E;
      if (!B || !n.automation.drive_status || n.automation.availability) {
        S.value = null;
        return;
      }
      S.value = n.automation.drive_status;
      const L = await Vn(B);
      z === E && n.automation.id === B && (S.value = L);
    }
    At(
      () => [n.automation.id, n.automation.drive_status, n.automation.availability],
      ([B]) => {
        J(B).catch((z) => Pe.handleError("other", { message: String(z) }));
      },
      { immediate: !0 }
    );
    const G = A(() => Nn(d.value, k.value, S.value, n.automation.availability)), X = A(() => G.value.kind === "off"), Q = A(() => Fn(d.value)), j = A(() => (w.value.declared.includes("pause") || w.value.declared.includes("resume")) && !Q.value), W = A(() => !!p.value && !Q.value), et = A(() => Me(d.value)), Y = A(() => Ln(w.value.declared)), kt = A(() => Wn(Kn(n.automation, n.type), G.value.kind)), st = A(() => {
      if (n.automation.availability) return Bn(d.value, n.automation.availability)?.text || "";
      const B = Mn(S.value);
      if (B) return B;
      const z = typeof d.value?.last_error == "string" ? d.value.last_error.trim() : "";
      return et.value ? z : "";
    }), lt = A(() => Hn(n.type?.public_state_schema?.fields, d.value)), D = A(() => qn(n.automation, lt.value)), M = A(() => Gn(n.type)), F = A(() => {
      const B = [m.value];
      lt.value && B.push(lt.value);
      const z = fe(S.value || n.automation.drive_status);
      return z.last && B.push(`Last ran ${Pt(z.last, { future: !0 })}`), B.join(" · ");
    }), ut = A(() => {
      const B = n.type?.public_state_schema?.fields;
      return [...ce(B, d.value, !1), ...ce(B, d.value, !0)];
    }), ht = A(() => {
      const B = d.value, z = [];
      lt.value && z.push({ label: "When", value: lt.value });
      const L = Ii(S.value);
      !S.value?.legacy_adoption && B?.next_run_at && !L.some((mt) => mt.label === "Next run") && z.push({ label: "Next run", value: Pt(B.next_run_at, { future: !0 }) });
      for (const mt of L)
        z.push({ label: mt.label, value: mt.time ? Pt(mt.value, { future: !0 }) : mt.value });
      return z;
    }), _t = A(() => {
      const B = S.value?.drives.flatMap((L) => typeof L.last_round_at == "string" ? [L.last_round_at] : []) || [], z = S.value?.delivery_failures?.last_error?.at;
      return z && B.push(z), B.sort().at(-1) || d.value?.last_run_at;
    }), y = A(() => S.value?.delivery_failures), R = T(null);
    At(() => n.automation.id, () => {
      R.value = null;
    });
    const I = A(() => R.value ? R.value.latest || d.value?.status || "—" : y.value?.count ? "Failed delivery" : d.value?.status || "—"), b = A(() => R.value ? `${R.value.failed}${R.value.more ? "+" : ""}` : String(y.value?.count ?? 0)), N = A(() => {
      const B = y.value?.last_error;
      return B ? `${B.code}: ${B.message}` : d.value?.last_error;
    }), rt = A(() => Ie(n.type)), at = A(() => An(n.automation, n.type)), vt = A(() => ({ location: Pn(n.type) })), jt = A(
      () => !n.automation.deleting_at && !n.automation.availability && ((n.automation.access_level || 0) & 8) !== 0
    );
    function ve() {
      o("changed");
    }
    function xt() {
      a.value = "overview";
    }
    function Ot(B) {
      if (!n.automation.deleting_at) {
        if (B === "reconfigure") {
          a.value = "config";
          return;
        }
        o("action", B);
      }
    }
    function zt() {
      D.value?.targetPath && o("navigate", D.value.targetPath);
    }
    const me = A(() => n.automation.id), ge = A(() => ({ root: me.value }));
    At(
      () => [n.automation.id, n.initialTab, n.tabNonce],
      ([B, z, L], [mt, wt, te]) => {
        (B !== mt || z !== wt || L !== te) && (a.value = z);
      }
    );
    function Qt(B) {
      B.key !== "Escape" || B.defaultPrevented || n.modalOpen || o("close");
    }
    return mn(() => {
      window.addEventListener("keydown", Qt);
    }), be(() => {
      window.removeEventListener("keydown", Qt);
    }), (B, z) => (s(), u(q, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: z[0] || (z[0] = (L) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": c.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", Ji, [
          l("div", Qi, [
            l("span", {
              class: U(["kx-ficon", `kx-ficon--${kt.value}`])
            }, [
              P(r(O), {
                icon: f.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            l("div", ts, [
              it((s(), u("div", es, [
                tt(x(c.value), 1)
              ])), [
                [r(Ct)]
              ]),
              it((s(), u("div", ns, [
                tt(x(F.value), 1)
              ])), [
                [r(Ct)]
              ])
            ]),
            P(r(Z), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: z[1] || (z[1] = (L) => o("close"))
            }, {
              icon: K(({ class: L }) => [
                P(r(O), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: U(L)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ]),
          l("div", os, [
            P(r(Re), {
              severity: r(Un)(G.value.kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: K(() => [
                G.value.kind === "live" ? (s(), H(r(O), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                tt(" " + x(G.value.label), 1)
              ]),
              _: 1
            }, 8, ["severity"]),
            W.value ? (s(), H(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "drawer-run-now",
              "aria-label": `Run ${c.value} now`,
              disabled: !!t.automation.deleting_at || t.busy,
              label: "Run now",
              onClick: z[2] || (z[2] = (L) => !t.automation.deleting_at && o("action", p.value))
            }, {
              icon: K(({ class: L }) => [
                P(r(O), {
                  icon: "tabler:player-play-filled",
                  "aria-hidden": "true",
                  class: U(L)
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["aria-label", "disabled"])) : $("", !0),
            j.value ? (s(), H(r(Z), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${X.value ? "Resume" : "Pause"} ${c.value}`,
              title: X.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at || t.busy,
              label: X.value ? "Resume" : "Pause",
              onClick: z[3] || (z[3] = (L) => !t.automation.deleting_at && o("action", X.value ? "resume" : "pause"))
            }, {
              icon: K(({ class: L }) => [
                P(r(O), {
                  icon: X.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: U(L)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled", "label"])) : $("", !0),
            P(In, {
              items: v.value,
              name: c.value,
              disabled: !!t.automation.deleting_at,
              onSelect: Ot
            }, null, 8, ["items", "name", "disabled"])
          ])
        ]),
        l("nav", rs, [
          (s(), u(q, null, dt(i, (L) => l("button", {
            key: L.id,
            type: "button",
            role: "tab",
            class: U(["kx-drawer-tab", a.value === L.id && "is-active"]),
            "aria-selected": a.value === L.id,
            "data-testid": `drawer-tab-${L.id}`,
            onClick: (mt) => a.value = L.id
          }, [
            P(r(O), {
              icon: L.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            tt(" " + x(L.label), 1)
          ], 10, as)), 64))
        ]),
        l("div", is, [
          a.value === "overview" ? (s(), u("section", ss, [
            st.value ? (s(), u("div", ls, [
              l("div", us, [
                P(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", ds, x(st.value), 1),
              Y.value ? (s(), H(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[4] || (z[4] = (L) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: L }) => [
                  P(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: U(L)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            D.value ? (s(), u("div", cs, [
              l("span", bs, x(D.value.source), 1),
              z[11] || (z[11] = l("span", {
                class: "kx-flow-arrow",
                "aria-hidden": "true"
              }, "→", -1)),
              D.value.targetPath ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-flow-target is-link",
                onClick: zt
              }, [
                tt(x(D.value.target) + " ", 1),
                P(r(O), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])) : (s(), u("span", ps, x(D.value.target), 1))
            ])) : $("", !0),
            l("div", fs, [
              (s(!0), u(q, null, dt(ht.value, (L) => (s(), u("div", {
                key: L.label,
                class: "kx-dfact"
              }, [
                l("span", vs, x(L.label), 1),
                it((s(), u("strong", ms, [
                  tt(x(L.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ]))), 128))
            ]),
            ut.value.length ? (s(), u("div", gs, [
              z[12] || (z[12] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", hs, [
                (s(!0), u(q, null, dt(ut.value, (L) => (s(), u("span", {
                  key: L.label,
                  class: "kx-metric"
                }, [
                  L.icon ? (s(), H(r(O), {
                    key: 0,
                    icon: L.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", ys, x(L.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: L.title
                  }, x(L.value), 9, ks)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : a.value === "config" ? (s(), u("section", _s, [
            st.value ? (s(), u("div", xs, [
              l("div", ws, [
                P(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", $s, x(st.value), 1),
              Y.value ? (s(), H(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[5] || (z[5] = (L) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: L }) => [
                  P(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: U(L)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", Cs, [
              l("div", Ss, [
                l("span", Ps, x(m.value) + " Settings", 1),
                l("span", As, x(M.value), 1)
              ]),
              l("div", zs, [
                rt.value && !t.automation.deleting_at ? (s(), H(Ae, {
                  key: 0,
                  class: "kx-manage-host",
                  tag: rt.value,
                  config: at.value,
                  meta: vt.value,
                  onChange: ve,
                  onClose: xt
                }, null, 8, ["tag", "config", "meta"])) : (s(), u("div", Es, "This automation type declares no settings view."))
              ])
            ]),
            jt.value ? (s(), u("div", Ds, [
              z[13] || (z[13] = l("div", { class: "kx-mod-card-bar" }, [
                l("span", { class: "kx-mod-card-title" }, "Execution Identity"),
                l("span", { class: "kx-mod-card-source" }, "Security")
              ], -1)),
              l("div", Ls, [
                P(Ae, {
                  tag: "wc-execution-identity-editor",
                  attrs: ge.value,
                  onChange: z[6] || (z[6] = (L) => o("changed"))
                }, null, 8, ["attrs"])
              ])
            ])) : $("", !0)
          ])) : (s(), u("section", Rs, [
            l("div", Is, [
              l("div", Ts, [
                z[14] || (z[14] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                it((s(), u("strong", Ms, [
                  tt(x(_t.value ? r(Pt)(_t.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(Ct)]
                ])
              ]),
              l("div", js, [
                z[15] || (z[15] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                it((s(), u("strong", Os, [
                  tt(x(I.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ]),
              l("div", Fs, [
                z[16] || (z[16] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                it((s(), u("strong", Bs, [
                  tt(x(b.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ])
            ]),
            typeof N.value == "string" && N.value.trim() ? (s(), u("div", Ns, [
              z[17] || (z[17] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: U(["kx-dmsg", et.value || y.value?.count ? "is-err" : "is-ok"])
              }, x(N.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), H(zi, {
              key: 1,
              root: t.automation.id,
              onSummary: z[7] || (z[7] = (L) => R.value = L),
              onError: z[8] || (z[8] = (L) => r(Pe).handleError("other", { message: L.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ]),
        l("footer", Us, [
          P(r(Z), {
            type: "button",
            severity: "danger",
            outlined: "",
            size: "small",
            "data-testid": "drawer-delete",
            label: "Delete",
            disabled: !!t.automation.deleting_at,
            onClick: z[9] || (z[9] = (L) => !t.automation.deleting_at && o("action", "delete"))
          }, {
            icon: K(({ class: L }) => [
              P(r(O), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: U(L)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          l("div", Hs, [
            P(r(Z), {
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              label: "Close",
              onClick: z[10] || (z[10] = (L) => o("close"))
            })
          ])
        ])
      ], 8, Xi)
    ], 64));
  }
});
function Ks(t) {
  const e = T(!1), n = T(null), o = T({}), a = T(!1), i = T(!1), c = T(""), f = T(null), m = T(null);
  let d = null;
  const w = T(""), v = A(() => t.types.value.filter(
    (D) => D.installable !== !1 && Object.entries(t.inputPreset.value).every(([M, F]) => {
      const ut = D.inputs?.properties?.[M];
      return !!ut && (!ut.enum || typeof F == "string" && ut.enum.includes(F));
    })
  )), p = A(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), k = A(() => n.value ? No(n.value).filter(([D]) => !(D in t.inputPreset.value)) : []), S = A(() => {
    const D = w.value.trim().toLowerCase();
    return D ? v.value.filter(
      (M) => (M.title || "").toLowerCase().includes(D) || (M.name || "").toLowerCase().includes(D) || De(M).toLowerCase().includes(D)
    ) : v.value;
  });
  function E(D) {
    Y(), w.value = "", n.value = D || null, o.value = D ? { ...qe(D), ...t.inputPreset.value } : {}, c.value = "", e.value = !0, ae(Q);
  }
  function J(D) {
    Y(), n.value = D, o.value = { ...qe(D), ...t.inputPreset.value }, c.value = "", ae(Q);
  }
  function G() {
    Y(), e.value = !1, n.value = null, o.value = {}, c.value = "", i.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function X() {
    !p.value || n.value || ae(() => m.value?.focus({ preventScroll: !0 }));
  }
  async function Q() {
    const D = n.value, M = Le(D);
    if (!(!M || !D || !f.value))
      try {
        if (await jo(M, { timeoutMs: 8e3 }), n.value?.id !== D.id || !f.value) return;
        const F = document.createElement(M);
        F.setAttribute("type-id", D.id), F.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && F.setAttribute("parent-id", t.effectiveParentId.value), F.setAttribute("embedded", "true"), F.addEventListener("automation-installed", et), F.addEventListener("submit-state", j), f.value.innerHTML = "", f.value.appendChild(F), d = F;
      } catch (F) {
        const ut = va(D);
        c.value = `Failed to load setup UI (${M}${ut ? ` at ${ut}` : ""}): ` + (F instanceof Error ? F.message : String(F));
      }
  }
  function j(D) {
    i.value = !!D.detail?.saving;
  }
  function W() {
    Le(n.value) ? ma(d) : lt();
  }
  async function et(D) {
    const M = D.detail;
    if (M?.success === !1) {
      c.value = M?.error || "Could not create the automation.", i.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: M?.id });
      return;
    }
    G(), await t.reload();
  }
  function Y() {
    d && (d.removeEventListener("automation-installed", et), d.removeEventListener("submit-state", j), d.remove(), d = null), f.value && (f.value.innerHTML = "");
  }
  function kt() {
    const D = t.preferredTypeId.value;
    return D ? v.value.find((M) => M.id === D) : void 0;
  }
  function st() {
    E(kt());
  }
  async function lt() {
    const D = n.value;
    if (!D) return;
    const M = Uo(D, o.value);
    if (M) {
      c.value = M;
      return;
    }
    a.value = !0, c.value = "";
    try {
      const { data: F } = await St.post("/api/v1/automations", {
        type: D.id,
        input: Ho(D, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (F?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: F.id });
          return;
        }
        G(), await t.reload();
      } else
        c.value = ft({ response: { data: F } }, "install failed");
    } catch (F) {
      c.value = ft(F, "install failed");
    } finally {
      a.value = !1;
    }
  }
  return {
    showTypeCatalog: p,
    installFields: k,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: a,
    customSaving: i,
    installError: c,
    customInstallHost: f,
    installSearchInput: m,
    typeSearch: w,
    filteredTypes: S,
    openInstall: E,
    openPreferredInstall: st,
    chooseType: J,
    closeInstall: G,
    focusInstallDialog: X,
    onCreate: W,
    unmountCustomInstallUi: Y
  };
}
function Ws({
  automations: t,
  types: e,
  query: n,
  categoryFilter: o,
  statusFilter: a,
  drawerId: i
}) {
  const c = A(() => {
    const b = {};
    for (const N of e.value) b[N.id] = N;
    return b;
  });
  function f(b) {
    return b.title || b.id;
  }
  function m(b) {
    return b.type ? c.value[b.type] : void 0;
  }
  function d(b) {
    return b.icon ? b.icon : m(b)?.icon || "tabler:bolt";
  }
  function w(b) {
    return En(m(b));
  }
  function v(b, N) {
    return w(b).has(N);
  }
  function p(b) {
    return zn(w(b));
  }
  function k(b) {
    return Rn(Dn(m(b)));
  }
  function S(b) {
    return Ln(w(b));
  }
  function E(b) {
    return Ie(m(b));
  }
  function J(b) {
    return Pn(m(b));
  }
  function G(b) {
    return b ? An(b, m(b)) : {};
  }
  function X(b) {
    return b.public_state;
  }
  function Q(b) {
    return ce(m(b)?.public_state_schema?.fields, X(b), !1);
  }
  function j(b) {
    return ce(m(b)?.public_state_schema?.fields, X(b), !0);
  }
  function W(b) {
    return Fn(X(b));
  }
  function et(b) {
    return Bn(X(b), b.availability);
  }
  function Y(b) {
    return Nn(X(b), v(b, "status"), b.drive_status, b.availability);
  }
  function kt(b) {
    return Y(b).kind === "off";
  }
  function st(b) {
    return Hn(m(b)?.public_state_schema?.fields, X(b));
  }
  function lt(b) {
    return Kn(b, m(b));
  }
  function D(b) {
    return Wn(lt(b), Y(b).kind);
  }
  function M(b) {
    return qn(b, st(b));
  }
  function F(b) {
    return Yi(b, Y(b));
  }
  function ut(b) {
    return Gn(m(b));
  }
  const ht = A(() => {
    const b = n.value.trim().toLowerCase(), N = o?.value || "all", rt = a?.value || "all";
    return t.value.filter((at) => {
      if (N !== "all" && lt(at) !== N || rt !== "all" && qi(Y(at).kind) !== rt) return !1;
      if (!b) return !0;
      const vt = M(at);
      return [
        at.title || "",
        at.description || "",
        at.type || "",
        m(at)?.title || "",
        st(at),
        vt?.source || "",
        vt?.target || ""
      ].join(" ").toLowerCase().includes(b);
    });
  }), _t = A(
    () => Zi(ht.value, Y, lt)
  ), y = A(
    () => t.value.filter((b) => !b.deleting_at && Y(b).kind === "warn")
  ), R = A(() => t.value.find((b) => b.id === i.value) || null), I = A(() => R.value ? m(R.value) : void 0);
  return {
    typeById: c,
    filtered: ht,
    groups: _t,
    failingAutomations: y,
    pretty: f,
    typeFor: m,
    iconFor: d,
    declaredActions: w,
    hasAction: v,
    runNowFor: p,
    actionItemsFor: k,
    recoverFor: S,
    manageTag: E,
    manageLocation: J,
    manageConfig: G,
    statusFor: X,
    metrics: Q,
    detailMetrics: j,
    isTerminal: W,
    rowMessage: et,
    statusOf: Y,
    isPaused: kt,
    subtitleLine: st,
    categoryFor: lt,
    toneFor: D,
    flowFor: M,
    healthFor: F,
    moduleSourceFor: ut,
    drawerAutomation: R,
    drawerType: I
  };
}
function qs(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let a = 0;
  const i = /* @__PURE__ */ new Map();
  function c(v, p) {
    const k = p.meta, S = t.value.find((E) => E.id === v);
    S && (S.public_state = { ...S.public_state || {}, ...k }, typeof k.title == "string" && (S.title = k.title), typeof k.comment == "string" && (S.description = k.comment), f(v).catch((E) => Pe.handleError("other", { message: String(E) })));
  }
  async function f(v) {
    if (!t.value.some((E) => E.id === v && E.drive_status)) return;
    const p = Symbol(v);
    i.set(v, p);
    const k = await Vn(v);
    if (i.get(v) !== p) return;
    i.delete(v);
    const S = t.value.find((E) => E.id === v);
    S && (S.drive_status = k);
  }
  function m(v) {
    const p = {};
    for (const k of e(v)?.public_state_schema?.fields || [])
      k?.key && k.type && (p[k.key] = k.type);
    return p;
  }
  function d() {
    a++, o.clear(), i.clear();
    for (const v of n.values()) v();
    n.clear();
  }
  function w() {
    const v = new Set(t.value.map((k) => k.id).filter(Boolean));
    for (const [k, S] of n)
      v.has(k) || (S(), n.delete(k), i.delete(k));
    const p = a;
    for (const k of v) {
      if (n.has(k) || o.has(k)) continue;
      o.add(k);
      const S = t.value.find((J) => J.id === k), E = $r(k, (J) => c(k, J), S ? m(S) : void 0);
      if (o.delete(k), !!E) {
        if (p !== a || !t.value.some((J) => J.id === k)) {
          E();
          continue;
        }
        n.set(k, E);
      }
    }
  }
  return { syncRealtimeSubscriptions: w, clearRealtimeSubscriptions: d, refreshDriveStatus: f };
}
function Gs() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Ys({ automations: t, types: e, loading: n, error: o, parentId: a, syncRealtimeSubscriptions: i }) {
  let c = "";
  async function f() {
    c = "";
    try {
      const { data: v } = await St.get("/api/v1/automations/types");
      if (!v?.success) throw new Error(ft({ response: { data: v } }, "failed to load automation types"));
      e.value = v.types || [];
    } catch (v) {
      e.value = [], v?.response?.status !== 404 && (c = ft(v, "failed to load automation types"), o.value = c);
    }
  }
  const m = Gs();
  async function d() {
    const v = m();
    n.value = !0, o.value = "";
    try {
      const { data: p } = await St.get("/api/v1/automations", { params: { class: "automation", parent_id: a() } });
      if (!p?.success) throw new Error(ft(p?.error, "failed to load automations"));
      if (!v()) return;
      t.value = p.automations || [], i();
    } catch (p) {
      if (!v()) return;
      i(), o.value = ft(p, "failed to load automations");
    } finally {
      v() && (n.value = !1);
    }
  }
  async function w() {
    await f(), await d(), !o.value && c && (o.value = c);
  }
  return { fetchTypes: f, fetchAutomations: d, reload: w };
}
function Zs(t, e, n) {
  async function o(a) {
    t.value = a.id, e.value = "";
    try {
      const { data: i } = await St.get(`/api/v1/automations/${encodeURIComponent(a.id)}/export`);
      if (!i?.success || !i.artifact)
        throw new Error(i?.error?.message || i?.error || "Automation export failed.");
      const c = n(a).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(i.artifact, null, 2)}
`], { type: "application/json" }), m = URL.createObjectURL(f), d = document.createElement("a");
      d.href = m, d.download = `${c}.automation.json`, document.body.appendChild(d), d.click(), d.remove(), URL.revokeObjectURL(m);
    } catch (i) {
      e.value = ft(i, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Xs = {
  key: 0,
  class: "kx-head kx-topbar"
}, Js = {
  key: 0,
  class: "kx-tb-brand"
}, Qs = { class: "kx-head-icon" }, tl = {
  class: "kx-tb-count",
  "data-testid": "automations-count"
}, el = {
  key: 1,
  class: "kx-seg",
  role: "tablist",
  "aria-label": "Filter automations by category"
}, nl = ["aria-selected", "data-testid", "onClick"], ol = { class: "kx-tb-filters" }, rl = { class: "kx-search kx-search-bar" }, al = ["aria-expanded"], il = {
  class: "kx-menu-panel kx-status-menu",
  role: "listbox",
  "aria-label": "Status filter"
}, sl = ["aria-selected", "data-testid", "onClick"], ll = { class: "kx-head-actions" }, ul = {
  key: 1,
  class: "kx-err kx-page-err"
}, dl = {
  key: 0,
  class: "kx-attn-banner",
  "data-testid": "needs-attention-banner"
}, cl = { class: "kx-attn-left" }, bl = { class: "kx-attn-ico" }, pl = { class: "kx-attn-txt" }, fl = { class: "kx-attn-actions" }, vl = {
  key: 1,
  class: "kx-loading"
}, ml = {
  key: 2,
  class: "kx-empty"
}, gl = { class: "kx-empty-ico" }, hl = {
  key: 3,
  class: "kx-empty"
}, yl = {
  key: 4,
  class: "kx-groups"
}, kl = ["data-testid"], _l = ["aria-expanded", "onClick"], xl = { class: "kx-group-title" }, wl = { class: "kx-group-count" }, $l = {
  key: 0,
  class: "kx-group-rows"
}, Cl = ["aria-label", "disabled", "onClick"], Sl = { class: "kx-id" }, Pl = { class: "kx-title-line" }, Al = ["title"], zl = {
  key: 0,
  class: "kx-kind-badge"
}, El = {
  key: 0,
  class: "kx-flow-pill"
}, Dl = { class: "kx-flow-chip" }, Ll = ["href", "onClick"], Rl = {
  key: 1,
  class: "kx-flow-target"
}, Il = {
  key: 1,
  class: "kx-sub"
}, Tl = { key: 0 }, Ml = { class: "kx-health" }, jl = {
  key: 0,
  class: "kx-spark-line"
}, Ol = {
  class: "kx-spark-dots",
  title: "Recent runs",
  "aria-hidden": "true"
}, Fl = { class: "kx-spark-rate" }, Bl = {
  key: 1,
  class: "kx-timing"
}, Nl = { class: "kx-controls" }, Ul = { class: "kx-status-slot" }, Hl = { class: "kx-actions" }, Vl = {
  key: 0,
  class: "kx-rowfoot"
}, Kl = ["title"], Wl = { class: "kx-modal-head-icon" }, ql = { class: "kx-modal-head-text" }, Gl = { class: "kx-modal-head-title" }, Yl = { class: "kx-modal-head-sub" }, Zl = { class: "kx-modal-body" }, Xl = { class: "kx-modal-body" }, Jl = {
  key: 0,
  class: "kx-delopts"
}, Ql = ["onUpdate:modelValue"], tu = { class: "kx-delopt-copy" }, eu = { class: "kx-delopt-t" }, nu = {
  key: 0,
  class: "kx-delopt-d"
}, ou = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, ru = /* @__PURE__ */ Et({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = T([]), o = T([]), a = T(!1), i = T(""), c = T(""), f = T("all"), m = T("all"), d = T(!1), w = T(null), v = T({}), p = T(""), k = /* @__PURE__ */ new Map(), S = T(""), E = T(""), J = T("overview"), G = T(0), X = T(!1);
    let Q = null;
    function j(g) {
      X.value = g.matches;
    }
    const W = T(null), et = T(!1);
    function Y() {
      const g = W.value;
      if (!g) {
        et.value = !1;
        return;
      }
      et.value = g.scrollHeight - g.clientHeight - g.scrollTop > 4;
    }
    const kt = Ws({
      automations: n,
      types: o,
      query: c,
      categoryFilter: f,
      statusFilter: m,
      drawerId: E
    }), {
      filtered: st,
      groups: lt,
      failingAutomations: D,
      pretty: M,
      typeFor: F,
      iconFor: ut,
      hasAction: ht,
      runNowFor: _t,
      actionItemsFor: y,
      recoverFor: R,
      metrics: I,
      detailMetrics: b,
      isTerminal: N,
      rowMessage: rt,
      statusOf: at,
      isPaused: vt,
      subtitleLine: jt,
      toneFor: ve,
      flowFor: xt,
      healthFor: Ot,
      drawerAutomation: zt,
      drawerType: me
    } = kt, ge = qs(n, F), { syncRealtimeSubscriptions: Qt, clearRealtimeSubscriptions: B, refreshDriveStatus: z } = ge, L = Zs(S, i, M), { exportAutomation: mt } = L, wt = Po(), te = Ao(), Ft = A(() => wt.value?.mode === "create"), ee = A(() => wt.value?.mode === "component"), Yn = Vo(wt), je = A(() => String(wt.value?.componentId || "").trim()), he = A(() => fa(wt.value?.route)), Oe = A(() => he.value?.typeId || String(wt.value?.typeId || "").trim()), Zn = A(() => je.value || Yn.value), Xn = Ys({
      automations: n,
      types: o,
      loading: a,
      error: i,
      parentId: () => je.value || void 0,
      syncRealtimeSubscriptions: Qt
    }), { fetchAutomations: Bt, reload: Fe } = Xn, Dt = Ks({
      types: o,
      createMode: Ft,
      componentMode: ee,
      effectiveParentId: Zn,
      preferredTypeId: Oe,
      inputPreset: A(() => he.value?.input ?? yn(wt.value?.input)),
      emitHost: (g, _) => te(g, _),
      reload: () => Fe()
    });
    At([he, () => o.value.some((g) => g.id === Oe.value)], ([g, _]) => {
      g && _ && Dt.openPreferredInstall();
    }, { immediate: !0 });
    const gt = T(null), ne = T({}), Nt = T(!1), Lt = T(""), $t = T(null);
    function Jn(g) {
      $t.value = g;
    }
    function Be() {
      $t.value = null;
    }
    function Qn(g) {
      const _ = g?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: g ? M(g) : ""
      };
    }
    const to = A(
      () => an.find((g) => g.id === m.value)?.label || "All statuses"
    );
    function eo(g) {
      m.value = g, d.value = !1;
    }
    function no(g) {
      v.value = { ...v.value, [g]: !v.value[g] };
    }
    function Ne(g) {
      g && te("navigate", { path: g });
    }
    const ye = A(() => D.value[0] || null), oo = A(() => {
      const g = ye.value;
      if (!g) return "";
      const _ = rt(g)?.text || Mn(g.drive_status);
      return _ ? `${M(g)} — ${_}` : M(g);
    });
    function ro() {
      return c.value.trim().length > 0 || f.value !== "all" || m.value !== "all";
    }
    function ao() {
      c.value = "", f.value = "all", m.value = "all";
    }
    function Ue(g) {
      const _ = fe(g.drive_status), C = [];
      return _.last && C.push(`last ran ${Pt(_.last, { future: !0 })}`), _.next && C.push(`next ${Pt(_.next, { future: !0 })}`), C.join(" · ");
    }
    function He(g, _) {
      if (!g.deleting_at)
        switch (_) {
          case "reconfigure":
            ke(g, "config");
            break;
          case "share":
            Jn(g);
            break;
          case "export":
            mt(g);
            break;
          case "delete":
            Ke(g);
            break;
          default:
            oe(g, _);
        }
    }
    function Ve(g) {
      if (g.deleting_at) return;
      const _ = R(g);
      _ && oe(g, _);
    }
    function ke(g, _ = "overview") {
      J.value = _, G.value += 1, E.value = g.id, Bt();
    }
    function io() {
      E.value = "";
    }
    function so(g) {
      const _ = zt.value;
      _ && He(_, g);
    }
    function lo() {
      const g = zt.value;
      g && Ve(g);
    }
    async function oe(g, _) {
      if (g.deleting_at || p.value) return;
      p.value = g.id, i.value = "";
      const C = F(g)?.controls?.some((ct) => ct.name === _) === !0, h = `${g.id}:${_}`, ot = C ? k.get(h) || crypto.randomUUID() : "";
      C && k.set(h, ot);
      try {
        const { data: ct } = await St.post(
          `/api/v1/automations/${encodeURIComponent(g.id)}/actions/${encodeURIComponent(_)}`,
          C ? { request_id: ot } : {}
        );
        if (!ct?.success) {
          i.value = ft({ response: { data: ct } }, `${_} failed`);
          return;
        }
        if (C && ct.result?.state === "succeeded" && k.delete(h), ct.result && typeof ct.result == "object") {
          const { success: xe, ...fo } = ct.result;
          g.public_state = { ...g.public_state || {}, ...fo };
        }
        if (g.drive_status?.drives?.length)
          await z(g.id);
        else if (_ === "pause" || _ === "resume") {
          const xe = typeof ct.result?.paused == "boolean" ? ct.result.paused : _ === "pause";
          g.public_state = {
            ...g.public_state || {},
            enabled: !xe,
            status: ct.result?.status || (xe ? "paused" : "active")
          };
        }
      } catch (ct) {
        i.value = ft(ct, `${_} failed`);
      } finally {
        p.value = "";
      }
    }
    async function uo(g) {
      await oe(g, vt(g) ? "resume" : "pause");
    }
    async function co(g) {
      const _ = _t(g);
      _ && await oe(g, _);
    }
    function Ke(g) {
      gt.value = g, Lt.value = "";
      const _ = F(g), C = {};
      for (const h of _?.delete_options || []) C[h.key] = !!h.default;
      ne.value = C;
    }
    function _e(g) {
      return g ? F(g)?.delete_options || [] : [];
    }
    async function bo() {
      const g = gt.value;
      if (g) {
        Nt.value = !0, Lt.value = "";
        try {
          const C = _e(g).length ? { options: { ...ne.value } } : {}, { data: h } = await St.delete(`/api/v1/automations/${encodeURIComponent(g.id)}`, { data: C });
          h?.success ? (E.value === g.id && (E.value = ""), po(g.id, h), gt.value = null, await Bt()) : Lt.value = ft({ response: { data: h } }, "failed to delete automation");
        } catch (_) {
          Lt.value = ft(_, "failed to delete automation");
        } finally {
          Nt.value = !1;
        }
      }
    }
    At(st, () => {
      ae(Y);
    }), mn(() => {
      typeof window < "u" && typeof window.matchMedia == "function" && (Q = window.matchMedia("(max-width: 760px)"), j(Q), Q.addEventListener?.("change", j)), Y(), window.addEventListener("resize", Y);
    }), zo(async () => {
      try {
        await Fe(), Ft.value && Dt.openPreferredInstall();
      } catch (g) {
        i.value = ft(g, "host API unavailable");
      }
    }), be(() => {
      Q?.removeEventListener?.("change", j), window.removeEventListener("resize", Y), Dt.unmountCustomInstallUi(), B();
    });
    const { acceptDeletion: po } = Cr(n, (g) => g.id, void 0, Bt);
    return (g, _) => (s(), u("div", {
      class: U(["kx", { "has-more-below": et.value }])
    }, [
      Ft.value ? $("", !0) : (s(), u("header", Xs, [
        ee.value ? $("", !0) : (s(), u("div", Js, [
          l("div", Qs, [
            P(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[8] || (_[8] = l("h1", { class: "kx-head-title" }, "Automations", -1)),
          l("span", tl, x(r(st).length), 1)
        ])),
        ee.value ? $("", !0) : (s(), u("div", el, [
          (s(!0), u(q, null, dt(r(Wi), (C) => (s(), u("button", {
            key: C.id,
            type: "button",
            role: "tab",
            class: U(["kx-seg-btn", { "is-active": f.value === C.id }]),
            "aria-selected": f.value === C.id,
            "data-testid": `cat-tab-${C.id}`,
            onClick: (h) => f.value = C.id
          }, x(C.label), 11, nl))), 128))
        ])),
        _[9] || (_[9] = l("div", { class: "kx-tb-spacer" }, null, -1)),
        l("div", ol, [
          l("div", rl, [
            P(r(O), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            it(l("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (C) => c.value = C),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…",
              "aria-label": "Search automations"
            }, null, 512), [
              [Se, c.value]
            ])
          ]),
          l("span", {
            ref_key: "statusTrigger",
            ref: w,
            class: "kx-status-filter"
          }, [
            l("button", {
              type: "button",
              class: U(["kx-select-btn", { "is-active": d.value || m.value !== "all" }]),
              "aria-haspopup": "listbox",
              "aria-expanded": d.value,
              "aria-label": "Filter by status",
              "data-testid": "status-filter-trigger",
              onClick: _[1] || (_[1] = (C) => d.value = !d.value)
            }, [
              l("span", null, x(to.value), 1),
              P(r(O), {
                icon: "tabler:chevron-down",
                class: "kx-select-chev",
                "aria-hidden": "true"
              })
            ], 10, al),
            P(hn, {
              open: d.value,
              "onUpdate:open": _[2] || (_[2] = (C) => d.value = C),
              anchor: w.value,
              align: "right",
              width: 164,
              gap: 6
            }, {
              default: K(() => [
                l("div", il, [
                  (s(!0), u(q, null, dt(r(an), (C) => (s(), u("button", {
                    key: C.id,
                    type: "button",
                    role: "option",
                    class: U(["kx-status-opt", { "is-selected": m.value === C.id }]),
                    "aria-selected": m.value === C.id,
                    "data-testid": `status-opt-${C.id}`,
                    onClick: (h) => eo(C.id)
                  }, [
                    l("span", null, x(C.label), 1),
                    m.value === C.id ? (s(), H(r(O), {
                      key: 0,
                      icon: "tabler:check",
                      class: "kx-status-opt-check",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ], 10, sl))), 128))
                ])
              ]),
              _: 1
            }, 8, ["open", "anchor"])
          ], 512)
        ]),
        l("div", ll, [
          P(r(Z), {
            type: "button",
            "data-testid": "automations-add",
            class: "kx-add-btn",
            label: X.value ? "Add" : "Add automation",
            "aria-label": "Add automation",
            onClick: _[3] || (_[3] = (C) => r(Dt).openPreferredInstall())
          }, {
            icon: K(({ class: C }) => [
              P(r(O), {
                icon: "tabler:plus",
                class: U(C),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label"])
        ])
      ])),
      !Ft.value && i.value ? (s(), u("div", ul, x(i.value), 1)) : $("", !0),
      Ft.value ? $("", !0) : (s(), u("div", {
        key: 2,
        ref_key: "scrollContainer",
        ref: W,
        class: "kx-body",
        onScroll: Y
      }, [
        r(D).length > 0 && m.value !== "paused" ? (s(), u("div", dl, [
          l("div", cl, [
            l("span", bl, [
              P(r(O), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              })
            ]),
            l("div", pl, [
              l("strong", null, x(r(D).length) + " automation" + x(r(D).length === 1 ? "" : "s") + " need" + x(r(D).length === 1 ? "s" : "") + " attention: ", 1),
              l("span", null, x(oo.value), 1)
            ])
          ]),
          l("div", fl, [
            ye.value ? (s(), H(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "attn-inspect",
              label: "Inspect & Fix",
              onClick: _[4] || (_[4] = (C) => ke(ye.value, "config"))
            })) : $("", !0)
          ])
        ])) : $("", !0),
        a.value && !n.value.length ? (s(), u("div", vl, [
          P(r(O), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[10] || (_[10] = tt(" Loading… ", -1))
        ])) : n.value.length ? r(st).length ? (s(), u("div", yl, [
          (s(!0), u(q, null, dt(r(lt), (C) => (s(), u("section", {
            key: C.key,
            class: "kx-group",
            "data-testid": `group-${C.key}`
          }, [
            l("button", {
              type: "button",
              class: "kx-group-head",
              "aria-expanded": !v.value[C.key],
              onClick: (h) => no(C.key)
            }, [
              P(r(O), {
                icon: v.value[C.key] ? "tabler:chevron-right" : "tabler:chevron-down",
                class: "kx-group-chev",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              l("span", xl, x(C.label), 1),
              l("span", wl, x(C.items.length), 1),
              _[15] || (_[15] = l("span", {
                class: "kx-group-line",
                "aria-hidden": "true"
              }, null, -1))
            ], 8, _l),
            v.value[C.key] ? $("", !0) : (s(), u("div", $l, [
              (s(!0), u(q, null, dt(C.items, (h) => (s(), u("div", {
                key: h.id,
                class: U(["kx-row", { "is-open": E.value === h.id, "is-failing": r(at)(h).kind === "warn" }])
              }, [
                l("button", {
                  type: "button",
                  class: "kx-open",
                  "aria-label": `Open ${r(M)(h)} details`,
                  disabled: !!h.deleting_at,
                  onClick: (ot) => !h.deleting_at && ke(h, "overview")
                }, [
                  l("span", {
                    class: U(["kx-ficon", `kx-ficon--${r(ve)(h)}`])
                  }, [
                    P(r(O), {
                      icon: r(ut)(h),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 2),
                  l("span", Sl, [
                    l("span", Pl, [
                      l("span", {
                        class: "kx-name",
                        title: r(M)(h)
                      }, x(r(M)(h)), 9, Al),
                      C.showKindChip ? (s(), u("span", zl, x(r(F)(h)?.title || "Automation"), 1)) : $("", !0)
                    ]),
                    r(xt)(h) ? (s(), u("span", El, [
                      l("span", Dl, x(r(xt)(h).source), 1),
                      _[16] || (_[16] = l("span", {
                        class: "kx-flow-arrow",
                        "aria-hidden": "true"
                      }, "→", -1)),
                      r(xt)(h).targetPath ? (s(), u("a", {
                        key: 0,
                        class: "kx-flow-target is-link",
                        href: r(xt)(h).targetPath,
                        onClick: re((ot) => Ne(r(xt)(h).targetPath), ["stop", "prevent"])
                      }, [
                        tt(x(r(xt)(h).target) + " ", 1),
                        P(r(O), {
                          icon: "tabler:arrow-up-right",
                          "aria-hidden": "true"
                        })
                      ], 8, Ll)) : (s(), u("span", Rl, x(r(xt)(h).target), 1))
                    ])) : (s(), u("span", Il, [
                      l("span", null, x(r(F)(h)?.title || "Automation"), 1),
                      r(jt)(h) ? (s(), u("span", Tl, " · " + x(r(jt)(h)), 1)) : $("", !0)
                    ]))
                  ])
                ], 8, Cl),
                l("div", Ml, [
                  r(Ot)(h) ? (s(), u("div", jl, [
                    l("span", Ol, [
                      (s(!0), u(q, null, dt(r(Ot)(h).dots, (ot, ct) => (s(), u("span", {
                        key: ct,
                        class: U(["kx-spark-dot", `kx-spark-dot--${ot}`])
                      }, null, 2))), 128))
                    ]),
                    l("span", Fl, x(r(Ot)(h).label), 1)
                  ])) : $("", !0),
                  Ue(h) ? (s(), u("div", Bl, x(Ue(h)), 1)) : $("", !0)
                ]),
                l("div", Nl, [
                  l("div", Ul, [
                    P(r(Re), {
                      severity: r(Un)(r(at)(h).kind),
                      class: "kx-badge kx-tag-sm"
                    }, {
                      default: K(() => [
                        r(at)(h).kind === "live" ? (s(), H(r(O), {
                          key: 0,
                          icon: "tabler:loader-2",
                          class: "spin",
                          "aria-hidden": "true"
                        })) : $("", !0),
                        tt(" " + x(r(at)(h).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ]),
                  l("div", Hl, [
                    r(_t)(h) && !r(vt)(h) && !r(N)(h) ? (s(), H(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      class: "kx-run-btn",
                      "data-testid": "row-run-now",
                      disabled: !!h.deleting_at || p.value === h.id,
                      "aria-label": `Run ${r(M)(h)} now`,
                      title: "Run now",
                      label: "Run",
                      onClick: (ot) => co(h)
                    }, {
                      icon: K(({ class: ot }) => [
                        P(r(O), {
                          icon: "tabler:player-play-filled",
                          "aria-hidden": "true",
                          class: U(ot)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["disabled", "aria-label", "onClick"])) : $("", !0),
                    (r(ht)(h, "pause") || r(ht)(h, "resume")) && !r(N)(h) ? (s(), H(r(Z), {
                      key: 1,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      disabled: !!h.deleting_at || p.value === h.id,
                      "aria-label": `${r(vt)(h) ? "Resume" : "Pause"} ${r(M)(h)}`,
                      title: r(vt)(h) ? "Resume" : "Pause",
                      label: r(vt)(h) ? "Resume" : void 0,
                      onClick: (ot) => uo(h)
                    }, {
                      icon: K(({ class: ot }) => [
                        P(r(O), {
                          icon: r(vt)(h) ? "tabler:player-play-filled" : "tabler:player-pause",
                          "aria-hidden": "true",
                          class: U(ot)
                        }, null, 8, ["icon", "class"])
                      ]),
                      _: 2
                    }, 1032, ["disabled", "aria-label", "title", "label", "onClick"])) : $("", !0),
                    P(In, {
                      items: r(y)(h),
                      name: r(M)(h),
                      busy: !!h.deleting_at || p.value === h.id,
                      onSelect: (ot) => He(h, ot)
                    }, null, 8, ["items", "name", "busy", "onSelect"])
                  ])
                ]),
                h.deleting_at || r(rt)(h) || r(b)(h).length || r(I)(h).length ? (s(), u("div", Vl, [
                  P(hr, {
                    state: h,
                    onRetry: (ot) => Ke(h)
                  }, null, 8, ["state", "onRetry"]),
                  r(rt)(h) ? (s(), u("div", {
                    key: 0,
                    class: U(["kx-rowmsg", `kx-rowmsg-${r(rt)(h)?.tone}`])
                  }, [
                    P(r(O), {
                      icon: r(rt)(h)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("span", {
                      class: "kx-rowmsg-txt",
                      title: r(rt)(h)?.text
                    }, x(r(rt)(h)?.text), 9, Kl),
                    r(rt)(h)?.tone === "error" && r(R)(h) ? (s(), H(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "danger",
                      outlined: "",
                      size: "small",
                      class: "kx-recover",
                      "data-testid": "row-recover",
                      "aria-label": `Recover ${r(M)(h)}`,
                      disabled: !!h.deleting_at || p.value === h.id,
                      label: "Recover",
                      onClick: (ot) => Ve(h)
                    }, {
                      icon: K(({ class: ot }) => [
                        P(r(O), {
                          icon: "tabler:rotate-clockwise-2",
                          "aria-hidden": "true",
                          class: U(ot)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
                  ], 2)) : $("", !0),
                  P(Ja, {
                    face: r(I)(h),
                    detail: r(b)(h)
                  }, null, 8, ["face", "detail"])
                ])) : $("", !0)
              ], 2))), 128))
            ]))
          ], 8, kl))), 128))
        ])) : (s(), u("div", hl, [
          _[13] || (_[13] = l("div", { class: "kx-empty-title" }, "No matches", -1)),
          _[14] || (_[14] = l("div", { class: "kx-empty-sub" }, "No automations match the current filters.", -1)),
          ro() ? (s(), H(r(Z), {
            key: 0,
            type: "button",
            severity: "secondary",
            outlined: "",
            size: "small",
            label: "Reset filters",
            onClick: ao
          })) : $("", !0)
        ])) : (s(), u("div", ml, [
          l("div", gl, [
            P(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[11] || (_[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[12] || (_[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ], 544)),
      r(zt) ? (s(), H(Vs, {
        key: 3,
        automation: r(zt),
        type: r(me),
        "initial-tab": J.value,
        "tab-nonce": G.value,
        busy: p.value === r(zt).id,
        "modal-open": !!gt.value || !!$t.value || r(Dt).showInstall.value,
        onClose: io,
        onAction: so,
        onRecover: lo,
        onChanged: r(Bt),
        onNavigate: Ne
      }, null, 8, ["automation", "type", "initial-tab", "tab-nonce", "busy", "modal-open", "onChanged"])) : $("", !0),
      P(Va, {
        flow: r(Dt),
        "component-mode": ee.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      $t.value ? (s(), H(r(de), {
        key: 4,
        visible: !!$t.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(M)($t.value)}`,
        "onUpdate:visible": _[5] || (_[5] = (C) => {
          C || Be();
        })
      }, {
        header: K(() => [
          l("span", Wl, [
            P(r(O), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", ql, [
            l("span", Gl, "Share " + x(r(M)($t.value)), 1),
            it((s(), u("span", Yl, [
              tt(x(r(F)($t.value)?.title || "Automation"), 1)
            ])), [
              [r(Ct)]
            ])
          ])
        ]),
        default: K(() => [
          l("div", Zl, [
            P(Ae, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: Qn($t.value),
              onClose: Be,
              onChange: r(Bt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      gt.value ? (s(), H(r(de), {
        key: 5,
        visible: !!gt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": _[7] || (_[7] = (C) => {
          C || (gt.value = null);
        })
      }, {
        footer: K(() => [
          P(r(Z), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Nt.value,
            onClick: _[6] || (_[6] = (C) => gt.value = null)
          }, null, 8, ["disabled"]),
          P(r(Z), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Nt.value,
            disabled: Nt.value,
            onClick: bo
          }, {
            icon: K(({ class: C }) => [
              P(r(O), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: U(C)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: K(() => [
          l("div", Xl, [
            l("p", null, [
              _[17] || (_[17] = tt(" Delete ", -1)),
              l("strong", null, x(r(M)(gt.value)), 1),
              _[18] || (_[18] = tt("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            _e(gt.value).length ? (s(), u("div", Jl, [
              (s(!0), u(q, null, dt(_e(gt.value), (C) => (s(), u("label", {
                key: C.key,
                class: "kx-delopt"
              }, [
                it(l("input", {
                  "onUpdate:modelValue": (h) => ne.value[C.key] = h,
                  type: "checkbox"
                }, null, 8, Ql), [
                  [vn, ne.value[C.key]]
                ]),
                l("span", tu, [
                  l("span", eu, x(C.title || C.key), 1),
                  C.description ? (s(), u("span", nu, x(C.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            Lt.value ? (s(), u("div", ou, x(Lt.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ], 2));
  }
}), fu = {
  rootComponent: ru,
  plugins: [Eo]
};
export {
  fu as mountConfig
};
//# sourceMappingURL=lazy-mount-DH9l5yeV.js.map
