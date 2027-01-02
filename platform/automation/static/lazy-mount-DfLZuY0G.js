import { B as Ot, b as dn, s as cn, c as Qt, f as Mt, R as bn, d as pn, L as vo, e as Tt, v as Ht, g as mo, U as go, I as qe, h as ho, r as fn, i as yo, j as ko, k as _o, C as xo, m as wo, S as $o, _ as Co, x as $e, n as So, u as Po, a as Ao, o as zo, P as Eo } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as u, mergeProps as V, renderSlot as pt, createTextVNode as Q, toDisplayString as x, resolveComponent as se, resolveDirective as vn, withDirectives as at, createBlock as U, resolveDynamicComponent as le, withCtx as W, createCommentVNode as $, normalizeClass as N, createElementVNode as l, defineComponent as Dt, computed as E, withModifiers as oe, Fragment as q, createVNode as z, unref as r, watch as zt, onBeforeUnmount as ce, Transition as Do, isRef as Lo, vModelText as Pe, renderList as st, vModelCheckbox as mn, vModelDynamic as Ro, ref as j, onMounted as gn, nextTick as re } from "vue";
import { s as Io, a as To, b as Mo } from "./index-BSqkwqpC.js";
import { on as hn, api as Pt, host as Ae, loadByTagName as jo } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { e as ft, _ as ze } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as yn } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { i as kn, a as Oo, e as Fo, b as Bo, f as No, d as Ge, v as Uo, c as Ho, u as Vo } from "./install-form-6s2z0ljk.js";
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
      "p-badge-circle": cn(n.value) && String(n.value).length === 1,
      "p-badge-dot": dn(n.value) && !o.$slots.default,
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
}, Go = Ot.extend({
  name: "badge",
  style: Wo,
  classes: qo
}), Yo = {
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
  style: Go,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Wt(t) {
  "@babel/helpers - typeof";
  return Wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Wt(t);
}
function Ye(t, e, n) {
  return (e = Zo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Zo(t) {
  var e = Xo(t, "string");
  return Wt(e) == "symbol" ? e : e + "";
}
function Xo(t, e) {
  if (Wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var _n = {
  name: "Badge",
  extends: Yo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Mt(Ye(Ye({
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
    return [Q(x(t.value), 1)];
  })], 16, Jo);
}
_n.render = Qo;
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
function qt(t) {
  "@babel/helpers - typeof";
  return qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, qt(t);
}
function _t(t, e, n) {
  return (e = er(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function er(t) {
  var e = nr(t, "string");
  return qt(e) == "symbol" ? e : e + "";
}
function nr(t, e) {
  if (qt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var or = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", _t(_t(_t(_t(_t(_t(_t(_t(_t({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", _t({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, rr = Ot.extend({
  name: "button",
  style: tr,
  classes: or
}), ar = {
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
  style: rr,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function Gt(t) {
  "@babel/helpers - typeof";
  return Gt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Gt(t);
}
function bt(t, e, n) {
  return (e = ir(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ir(t) {
  var e = sr(t, "string");
  return Gt(e) == "symbol" ? e : e + "";
}
function sr(t, e) {
  if (Gt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Gt(o) != "object") return o;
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
      return dn(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Mt(bt(bt(bt(bt(bt(bt(bt(bt(bt(bt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Mt(bt(bt({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Mt(bt(bt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Io,
    Badge: _n
  },
  directives: {
    ripple: bn
  }
}, lr = ["data-p"], ur = ["data-p"];
function dr(t, e, n, o, a, i) {
  var b = se("SpinnerIcon"), f = se("Badge"), m = vn("ripple");
  return t.asChild ? pt(t.$slots, "default", {
    key: 1,
    class: N(t.cx("root")),
    a11yAttrs: i.a11yAttrs
  }) : at((s(), U(le(t.as), V({
    key: 0,
    class: t.cx("root"),
    "data-p": i.dataP
  }, i.attrs), {
    default: W(function() {
      return [pt(t.$slots, "default", {}, function() {
        return [t.loading ? pt(t.$slots, "loadingicon", V({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), u("span", V({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), U(b, V({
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
        }), x(t.label), 17, ur)) : $("", !0), t.badge ? (s(), U(f, {
          key: 3,
          value: t.badge,
          class: N(t.badgeClass),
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
}, pr = Ot.extend({
  name: "progressspinner",
  style: cr,
  classes: br
}), fr = {
  name: "BaseProgressSpinner",
  extends: Qt,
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
}, xn = {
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
xn.render = mr;
const gr = { key: 0 }, hr = /* @__PURE__ */ Dt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = E(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, a) => t.state.deleting_at ? (s(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: a[1] || (a[1] = oe(() => {
      }, ["stop"])),
      onKeydown: a[2] || (a[2] = oe(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), u(q, { key: 0 }, [
        l("span", null, [
          a[3] || (a[3] = Q("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), u("span", gr, ": " + x(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        z(r(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: a[0] || (a[0] = oe((i) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), u(q, { key: 1 }, [
        z(r(xn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        a[4] || (a[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), Vt = "data-kx-cut-title";
function yr(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function Ce(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && yr(t))
    t.hasAttribute(Vt) || t.setAttribute(Vt, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Vt)) {
    const o = t.getAttribute(Vt) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Vt);
  }
}
const St = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Ce(t, n.text)), n.observer.observe(t)), Ce(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), Ce(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
function Kt(t) {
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
function wn(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Kt(t) ? t : {}, a = [
    o,
    Kt(o.data) ? o.data : null,
    Kt(o.payload) ? o.payload : null,
    Kt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const i of a) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const b = String(i.component_id || ""), f = String(o.topic || i.topic || "");
    if (e === void 0) {
      if (!b && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (b && b !== e || !b && f !== `component.${e}`) continue;
    const m = b || e || f.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: m, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: m } : {
      event: "component.meta.changed",
      component_id: m,
      meta: _r(Kt(i.meta) ? i.meta : {}, n),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function xr(t, e, n) {
  const o = wn(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function wr(t, e) {
  const n = wn(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function $r(t, e, n) {
  if (!t) return null;
  const o = hn(`component.${t}`, (a) => {
    const i = xr(a, t, n);
    i && e(i);
  });
  return typeof o == "function" ? o : null;
}
function Cr(t, e, n, o) {
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function b(c, w) {
    const v = t.value.find((J) => e(J) === c), p = i.get(c), y = w?.job_id || p?.state.deletion_job_id || v?.deletion_job_id, A = p ? p.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((p || v?.deleting_at) && y === A || y && p?.superseded.has(y)) return;
    const D = {
      deleting_at: p?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: y
    }, G = new Set(p?.superseded);
    for (const J of [p?.state.deletion_job_id, v?.deletion_job_id])
      J && J !== y && G.add(J);
    i.set(c, { state: D, superseded: G }), v && (Object.assign(v, D), v.deletion_job = void 0);
  }
  const f = zt(() => t.value, (c, w = []) => {
    const v = c.filter((p) => !a.has(e(p)));
    for (const p of w)
      a.has(e(p)) || v.some((y) => e(y) === e(p)) || p.deleting_at && o?.(e(p));
    if (v.length !== c.length) {
      t.value = v;
      return;
    }
    for (const p of c) {
      p.deleting_at && p.deletion_job === void 0 && !w.includes(p) && (p.deletion_job = null);
      const y = i.get(e(p));
      if (y) {
        const D = p.deletion_job_id;
        p.deleting_at && D && D !== y.state.deletion_job_id && !y.superseded.has(D) && (y.state.deletion_job_id && y.superseded.add(y.state.deletion_job_id), y.state.deletion_job_id = D), D !== y.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, y.state);
      }
      const A = w.find((D) => e(D) === e(p));
      p.deletion_job === void 0 && A?.deletion_job_id === p.deletion_job_id && (p.deletion_job = A?.deletion_job);
    }
  }, { immediate: !0 }), m = hn("@message", (c) => {
    const w = wr(c);
    if (!w) return;
    const v = t.value.find((p) => e(p) === w.component_id);
    w.event === "component.deleted" ? (v && !a.has(w.component_id) && o?.(w.component_id), a.add(w.component_id), i.delete(w.component_id), t.value = t.value.filter((p) => e(p) !== w.component_id)) : v && b(w.component_id, { job_id: w.deletion_job_id });
  });
  return ce(() => {
    f(), typeof m == "function" && m();
  }), { acceptDeletion: b };
}
var $n = {
  name: "WindowMaximizeIcon",
  extends: pn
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
    if (typeof t == "string") return Ee(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(t, e) : void 0;
  }
}
function zr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Er(t) {
  if (Array.isArray(t)) return Ee(t);
}
function Ee(t, e) {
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
$n.render = Dr;
var Cn = {
  name: "WindowMinimizeIcon",
  extends: pn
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
    if (typeof t == "string") return De(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? De(t, e) : void 0;
  }
}
function Tr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Mr(t) {
  if (Array.isArray(t)) return De(t);
}
function De(t, e) {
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
Cn.render = jr;
var Or = Ot.extend({
  name: "focustrap-directive"
}), Fr = mo.extend({
  style: Or
});
function Yt(t) {
  "@babel/helpers - typeof";
  return Yt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Yt(t);
}
function Ze(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Xe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ze(Object(n), !0).forEach(function(o) {
      Br(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ze(Object(n)).forEach(function(o) {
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
  return Yt(e) == "symbol" ? e : e + "";
}
function Ur(t, e) {
  if (Yt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Yt(o) != "object") return o;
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
      var o = this, a = n.value || {}, i = a.onFocusIn, b = a.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(m) {
          if (m.type === "childList" && !e.contains(document.activeElement)) {
            var c = function(v) {
              var p = qe(v) ? qe(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : Ht(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Ht(v);
              return cn(p) ? p : v.nextSibling && c(v.nextSibling);
            };
            Tt(c(m.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(f) {
        return i && i(f);
      }, e.$_pfocustrap_focusoutlistener = function(f) {
        return b && b(f);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: Xe(Xe({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, a = o.autoFocusSelector, i = a === void 0 ? "" : a, b = o.firstFocusableSelector, f = b === void 0 ? "" : b, m = o.autoFocus, c = m === void 0 ? !1 : m, w = Ht(e, "[autofocus]".concat(this.getComputedSelector(i)));
      c && !w && (w = Ht(e, this.getComputedSelector(f))), Tt(w);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? Ht(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Tt(i);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? vo(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Tt(i);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, a = n.value || {}, i = a.tabIndex, b = i === void 0 ? 0 : i, f = a.firstFocusableSelector, m = f === void 0 ? "" : f, c = a.lastFocusableSelector, w = c === void 0 ? "" : c, v = function(D) {
        return go("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: b,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: D?.bind(o)
        });
      }, p = v(this.onFirstHiddenElementFocus), y = v(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = y, p.$_pfocustrap_focusableselector = m, p.setAttribute("data-pc-section", "firstfocusableelement"), y.$_pfocustrap_firsthiddenfocusableelement = p, y.$_pfocustrap_focusableselector = w, y.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(p), e.append(y);
    }
  }
});
function Je() {
  yo({
    variableName: fn("scrollbar.width").name
  });
}
function Qe() {
  ho({
    variableName: fn("scrollbar.width").name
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
}, qr = Ot.extend({
  name: "dialog",
  style: Vr,
  classes: Wr,
  inlineStyles: Kr
}), Gr = {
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
  style: qr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, ue = {
  name: "Dialog",
  extends: Gr,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && $e.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && $e.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && So(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Tt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && $e.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Tt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Je() : Qe());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Je();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Qe();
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
          var o = _o(e.container), a = xo(e.container), i = n.pageX - e.lastPageX, b = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), m = f.left + i, c = f.top + b, w = wo(), v = getComputedStyle(e.container), p = parseFloat(v.marginLeft), y = parseFloat(v.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (m >= e.minX && m + o < w.width && (e.lastPageX = n.pageX, e.container.style.left = m - p + "px"), c >= e.minY && c + a < w.height && (e.lastPageY = n.pageY, e.container.style.top = c - y + "px")) : (e.lastPageX = n.pageX, e.container.style.left = m - p + "px", e.lastPageY = n.pageY, e.container.style.top = c - y + "px");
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
      return Mt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: bn,
    focustrap: Hr
  },
  components: {
    Button: Z,
    Portal: ko,
    WindowMinimizeIcon: Cn,
    WindowMaximizeIcon: $n,
    TimesIcon: To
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
function tn(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function en(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? tn(Object(n), !0).forEach(function(o) {
      Yr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : tn(Object(n)).forEach(function(o) {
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
  return Zt(e) == "symbol" ? e : e + "";
}
function Xr(t, e) {
  if (Zt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Zt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Jr = ["data-p"], Qr = ["aria-labelledby", "aria-modal", "data-p"], ta = ["id"], ea = ["data-p"];
function na(t, e, n, o, a, i) {
  var b = se("Button"), f = se("Portal"), m = vn("focustrap");
  return s(), U(f, {
    appendTo: t.appendTo
  }, {
    default: W(function() {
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
      }, t.ptm("mask")), [z(Do, V({
        name: "p-dialog",
        onEnter: i.onEnter,
        onAfterEnter: i.onAfterEnter,
        onBeforeLeave: i.onBeforeLeave,
        onLeave: i.onLeave,
        onAfterLeave: i.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: W(function() {
          return [t.visible ? at((s(), u("div", V({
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
            class: N(t.cx("title"))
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
            return [z(b, V({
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
              icon: W(function(c) {
                return [pt(t.$slots, "maximizeicon", {
                  maximized: a.maximized
                }, function() {
                  return [(s(), U(le(i.maximizeIconComponent), V({
                    class: [c.class, a.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? pt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: i.close
          }, function() {
            return [z(b, V({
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
              icon: W(function(c) {
                return [pt(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(le(t.closeIcon ? "span" : "TimesIcon"), V({
                    class: [t.closeIcon, c.class]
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
          }, en(en({}, t.contentProps), t.ptm("content"))), [pt(t.$slots, "default")], 16, ea), t.footer || t.$slots.footer ? (s(), u("div", V({
            key: 1,
            ref: i.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [pt(t.$slots, "footer", {}, function() {
            return [Q(x(t.footer), 1)];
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
ue.render = na;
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
}, aa = Ot.extend({
  name: "tag",
  style: oa,
  classes: ra
}), ia = {
  name: "BaseTag",
  extends: Qt,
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
function Xt(t) {
  "@babel/helpers - typeof";
  return Xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Xt(t);
}
function sa(t, e, n) {
  return (e = la(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function la(t) {
  var e = ua(t, "string");
  return Xt(e) == "symbol" ? e : e + "";
}
function ua(t, e) {
  if (Xt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ie = {
  name: "Tag",
  extends: ia,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Mt(sa({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, da = ["data-p"];
function ca(t, e, n, o, a, i) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(le(t.$slots.icon), V({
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
Ie.render = ca;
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
function At(t, e) {
  const n = ba(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), a = e?.suffix ?? !0, i = e?.maxUnit ?? "day", b = e?.future ?? !1, f = 6e4, m = 60 * f, c = 24 * m, w = 30 * c, v = 365 * c, p = o - n;
  if (b && p < 0) {
    const D = -p;
    return D < f ? "in <1m" : D < m ? `in ${Math.floor(D / f)}m` : D < c ? `in ${Math.floor(D / m)}h` : `in ${Math.floor(D / c)}d`;
  }
  const y = Math.max(0, p);
  if (y < f) return "just now";
  const A = a ? " ago" : "";
  return y < m ? `${Math.floor(y / f)}m${A}` : y < c ? `${Math.floor(y / m)}h${A}` : i === "year" ? y < w ? `${Math.floor(y / c)}d${A}` : y < v ? `${Math.floor(y / w)}mo${A}` : `${Math.floor(y / v)}y${A}` : `${Math.floor(y / c)}d${A}`;
}
const pa = "create";
function fa(t) {
  const [e, n, o, ...a] = (t ?? "").split("/");
  if (e !== pa || !n || o === "" || a.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: kn(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function Le(t) {
  return String(t.description || "").trim();
}
function Sn(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function Pn(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function Re(t) {
  return Sn(t?.component?.create_ui);
}
function va(t) {
  return Pn(t?.component?.create_ui);
}
function Te(t) {
  return Sn(t?.component?.manage_ui);
}
function An(t) {
  return Pn(t?.component?.manage_ui);
}
function zn(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let nn = 0;
function ma(t) {
  t && (nn += 1, t.setAttribute("submit-nonce", String(nn)));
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
}, Va = /* @__PURE__ */ Dt({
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
      installForm: b,
      installing: f,
      customSaving: m,
      installError: c,
      customInstallHost: w,
      installSearchInput: v,
      typeSearch: p,
      filteredTypes: y,
      chooseType: A,
      closeInstall: D,
      focusInstallDialog: G,
      onCreate: J
    } = e.flow;
    return (nt, Y) => (s(), U(r(ue), {
      visible: r(a),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: N(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Y[1] || (Y[1] = (M) => {
        M || r(D)();
      }),
      onShow: r(G)
    }, {
      header: W(() => [
        l("span", ga, [
          z(r(F), {
            icon: r(i) && r(i).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", ha, [
          l("span", ya, x(r(i) ? r(i).title || r(i).name : "Add an automation"), 1),
          at((s(), u("span", ka, [...Y[2] || (Y[2] = [
            Q("Configure an automation.", -1)
          ])])), [
            [r(St)]
          ])
        ])
      ]),
      footer: W(() => [
        r(c) ? (s(), u("div", Ha, x(r(c)), 1)) : $("", !0),
        z(r(Z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(m),
          onClick: r(D)
        }, null, 8, ["disabled", "onClick"]),
        r(i) ? (s(), U(r(Z), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(m) ? "Creating…" : "Create",
          loading: r(f) || r(m),
          disabled: r(f) || r(m),
          onClick: r(J)
        }, {
          icon: W(({ class: M }) => [
            z(r(F), {
              icon: "tabler:plus",
              class: N(M),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: W(() => [
        l("div", {
          class: N(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), u("div", _a, [
            l("div", xa, [
              z(r(F), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              at(l("input", {
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": Y[0] || (Y[0] = (M) => Lo(p) ? p.value = M : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [Pe, r(p)]
              ])
            ]),
            r(y).length ? (s(), u("div", $a, [
              (s(!0), u(q, null, st(r(y), (M) => (s(), u("button", {
                key: M.id,
                class: N(["kx-cat-card", r(i)?.id === M.id && "sel"]),
                onClick: (K) => r(A)(M)
              }, [
                l("span", Sa, [
                  z(r(F), {
                    icon: M.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Pa, [
                  l("span", Aa, x(M.title || M.name), 1),
                  r(Le)(M) ? at((s(), u("span", za, [
                    Q(x(r(Le)(M)), 1)
                  ])), [
                    [r(St)]
                  ]) : $("", !0)
                ]),
                z(r(F), {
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
                r(Re)(r(i)) ? (s(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: w,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), u("div", Ta, [
                  (s(!0), u(q, null, st(r(o), ([M, K]) => (s(), u("label", {
                    key: M,
                    class: "kx-field"
                  }, [
                    l("span", Ma, [
                      Q(x(K.title || M) + " ", 1),
                      r(Oo)(r(i), M) ? (s(), u("span", ja, "*")) : $("", !0)
                    ]),
                    K.enum ? (s(), U(r(Mo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(b)[M],
                      options: r(Fo)(r(i), M, K),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": K.title || M,
                      "onUpdate:modelValue": (et) => r(b)[M] = et
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : K.type === "boolean" ? at((s(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (et) => r(b)[M] = et,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, Oa)), [
                      [mn, r(b)[M]]
                    ]) : K.type === "number" || K.type === "integer" ? at((s(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (et) => r(b)[M] = et,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, Fa)), [
                      [
                        Pe,
                        r(b)[M],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : at((s(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (et) => r(b)[M] = et,
                      class: "kx-input",
                      type: r(Bo)(K),
                      placeholder: K.description || ""
                    }, null, 8, Ba)), [
                      [Ro, r(b)[M]]
                    ]),
                    K.description && !(K.type !== "boolean" && !K.enum) ? (s(), u("span", Na, x(K.description), 1)) : K.description && K.enum ? (s(), u("span", Ua, x(K.description), 1)) : $("", !0)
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
}, Ya = { class: "kx-metrics kx-metrics-detail" }, Za = { class: "kx-metric-k" }, Xa = ["title"], Ja = /* @__PURE__ */ Dt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), u(q, null, [
      t.face.length ? (s(), u("div", Ka, [
        (s(!0), u(q, null, st(t.face, (o) => (s(), u("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(F), {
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
          (s(!0), u(q, null, st(t.detail, (o) => (s(), u("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(F), {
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
}), Qa = /* @__PURE__ */ new Set(["pause", "resume"]), ti = /* @__PURE__ */ new Set(["reconfigure"]), on = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), Se = {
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
function En(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function ei(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function rn(t) {
  return { label: ei(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function Dn(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function Ln(t) {
  const e = [...Dn(t)], n = !!Te(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: En(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function Rn(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function In(t) {
  const e = [];
  if (t.runNow) {
    const o = Se[t.runNow] || Se.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (Qa.has(o) || o === t.runNow || t.runNow !== "run_now" && on.has(o) || ti.has(o) || n.has(o)) continue;
    n.add(o);
    const a = t.runNow === "run_now" && on.has(o) ? { ...rn(o), group: "run" } : Se[o] || rn(o);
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
}, li = ["data-testid", "aria-label", "disabled", "onClick"], ui = { class: "kx-menu-item-body" }, di = { class: "kx-menu-item-label" }, ci = { class: "kx-menu-item-desc" }, Tn = /* @__PURE__ */ Dt({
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
    const n = t, o = e, a = j(!1), i = j(null), b = E(() => ri(n.items));
    function f() {
      a.value = !a.value;
    }
    function m() {
      a.value = !1;
    }
    function c(w) {
      n.disabled || w.disabled || (m(), o("select", w.method));
    }
    return (w, v) => (s(), u("span", {
      ref_key: "trigger",
      ref: i,
      class: "kx-menu"
    }, [
      z(r(Z), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: N(["kx-menu-trigger", a.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": a.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: W(({ class: p }) => [
          z(r(F), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: N(p)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      z(yn, {
        open: a.value,
        "onUpdate:open": v[0] || (v[0] = (p) => a.value = p),
        anchor: i.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: W(() => [
          l("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), u(q, null, st(b.value, (p, y) => (s(), u(q, {
              key: p.group
            }, [
              p.label ? (s(), u("div", {
                key: 0,
                class: N(["kx-menu-group", y === 0 && "is-first"])
              }, x(p.label), 3)) : y > 0 ? (s(), u("div", si)) : $("", !0),
              (s(!0), u(q, null, st(p.items, (A) => (s(), u("button", {
                key: A.method,
                type: "button",
                role: "menuitem",
                class: N(["kx-menu-item", [A.danger && "is-danger", A.warn && "is-warn"]]),
                "data-testid": `action-${A.method}`,
                "aria-label": r(ai)(A, t.name),
                disabled: t.disabled || A.disabled || t.busy && A.kind === "call",
                onClick: (D) => c(A)
              }, [
                z(r(F), {
                  icon: A.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", ui, [
                  l("span", di, [
                    Q(x(A.label) + " ", 1),
                    A.warn ? (s(), U(r(F), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", ci, x(A.description), 1)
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
}, zi = /* @__PURE__ */ Dt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = j([]), i = j([]), b = j([]), f = j(""), m = j(""), c = j(!1), w = j("");
    let v = 0;
    function p() {
      a.value = [], i.value = [], b.value = [], f.value = "", m.value = "";
    }
    function y(k) {
      return b.value.find((I) => I.type === k?.kind && I.id === k?.id)?.label || "Account unavailable";
    }
    function A(k, I) {
      const L = y(I);
      return k.evidence_status === "inferred" ? `${L} (unverified)` : L;
    }
    function D(k) {
      return k.evidence_status === "absent" ? "Account not recorded" : k.evidence_status === "unresolved" ? "Account unavailable" : A(k, k.evidence?.identity?.principal);
    }
    const G = {
      resolved: "Delivered",
      waiting: "Waiting to retry",
      retrying: "Retrying",
      uncertain: "Needs attention",
      parked: "Access needed",
      dead: "Failed"
    }, J = {
      pending: "Updating…",
      succeeded: "Accepted",
      failed: "Failed",
      superseded: "Replaced"
    };
    function nt(k, I) {
      return k[I] || "Outcome unavailable";
    }
    const Y = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function M(k) {
      return k.workflow_run ? Y[k.workflow_run.status] : nt(G, k.state);
    }
    function K(k) {
      return k.state === "dead" || k.workflow_run?.status === "failed";
    }
    function et(k) {
      if (typeof k == "string")
        try {
          const I = new URL(k);
          if (I.protocol === "https:" || I.protocol === "http:") return I.href;
        } catch {
          return;
        }
    }
    const X = E(() => [
      ...a.value.map((k) => ({
        key: dt(k),
        at: k.round_at,
        outcome: nt(G, k.state),
        account: D(k),
        role: "Run by",
        authorizer: k.evidence?.identity?.authorized_by ? A(k, k.evidence.identity.authorized_by) : void 0,
        error: vt(k.error),
        recover: k.awaiting_action ? { drive: k.drive_key, item: k.item_key } : void 0,
        workflowRun: k.workflow_run,
        sourceLink: et(k.source_url)
      })),
      ...i.value.map((k) => ({
        key: `${k.generation}:${k.request_id}`,
        at: k.created_at,
        outcome: nt(J, k.state),
        account: k.initiation ? y({ kind: "user", id: k.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((k, I) => I.at.localeCompare(k.at) || k.key.localeCompare(I.key))), yt = E(() => {
      if (w.value || c.value && !a.value.length) return null;
      const k = [...a.value].sort((I, L) => L.round_at.localeCompare(I.round_at))[0];
      return {
        latest: k ? M(k) : null,
        failed: a.value.filter(K).length,
        more: !!f.value
      };
    });
    zt(yt, (k) => o("summary", k), { immediate: !0 });
    function dt(k) {
      return JSON.stringify([k.drive_key, k.round_token, k.source_port, k.item_key, k.identity_key]);
    }
    function vt(k) {
      return ft(k, typeof k == "string" ? k : "");
    }
    async function R(k, I, L = "") {
      const { data: d } = await Pt.get(
        "/api/v1/automations/" + encodeURIComponent(k) + "/history",
        { params: { kind: I, page_size: 25, ...L ? { page_token: L } : {} } }
      );
      if (!d.success || d.kind !== I || !Array.isArray(d.entries)) throw new Error(d.error?.message || "Could not read execution history");
      if (d.next_page_token && d.next_page_token === L) throw new Error("History page repeats its cursor");
      return d;
    }
    async function T(k, I) {
      const L = /* @__PURE__ */ new Map();
      function d(H) {
        H && (H.kind === "user" || H.kind === "group") && L.set(H.kind + ":" + H.id, { type: H.kind, id: H.id });
      }
      for (const H of k)
        d(H.evidence?.identity?.principal), d(H.evidence?.identity?.authorized_by);
      for (const H of I)
        H.initiation && d({ kind: "user", id: H.initiation.actor_id });
      return Ko([...L.values()]);
    }
    function O(k) {
      p(), w.value = ft(k, "Could not read execution history"), o("error", { message: w.value, error: k });
    }
    async function lt() {
      const k = ++v, I = n.root;
      if (p(), w.value = "", c.value = !1, !!I) {
        c.value = !0;
        try {
          const [L, d] = await Promise.all([R(I, "deliveries"), R(I, "controls")]), H = await T(L.entries, d.entries);
          if (k !== v) return;
          a.value = L.entries, i.value = d.entries, b.value = H, f.value = L.next_page_token || "", m.value = d.next_page_token || "";
        } catch (L) {
          k === v && O(L);
        } finally {
          k === v && (c.value = !1);
        }
      }
    }
    async function kt(k, I) {
      if (!c.value) {
        c.value = !0, w.value = "";
        try {
          await Pt.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: k, drive_key: I.drive, keys: [I.item], request_id: crypto.randomUUID() }
          );
        } catch (L) {
          O(L);
          return;
        } finally {
          c.value = !1;
        }
        await lt();
      }
    }
    async function xt() {
      if (c.value || !f.value && !m.value) return;
      const k = v, I = n.root;
      c.value = !0, w.value = "";
      try {
        const [L, d] = await Promise.all([
          f.value ? R(I, "deliveries", f.value) : null,
          m.value ? R(I, "controls", m.value) : null
        ]), H = [...a.value, ...L?.entries || []], it = [...i.value, ...d?.entries || []], ot = await T(H, it);
        if (k !== v) return;
        a.value = H, i.value = it, b.value = ot, f.value = L?.next_page_token || "", m.value = d?.next_page_token || "";
      } catch (L) {
        k === v && O(L);
      } finally {
        k === v && (c.value = !1);
      }
    }
    return zt(() => n.root, () => {
      lt();
    }, { immediate: !0 }), ce(() => {
      v += 1;
    }), (k, I) => (s(), u("section", bi, [
      I[3] || (I[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      c.value ? (s(), u("p", pi, "Loading history…")) : $("", !0),
      w.value ? (s(), u("p", fi, x(w.value), 1)) : (s(), u(q, { key: 2 }, [
        !c.value && !X.value.length ? (s(), u("p", vi, "No history yet.")) : $("", !0),
        (s(!0), u(q, null, st(X.value, (L) => (s(), u("article", {
          key: L.key,
          class: "kx-history-entry"
        }, [
          l("div", mi, [
            l("time", {
              class: "kx-history-meta",
              datetime: L.at
            }, x(r(At)(L.at, { future: !0 })), 9, gi),
            L.recover ? (s(), u("span", hi, [
              z(r(Z), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: c.value,
                "aria-label": "Replay this run",
                onClick: (d) => kt("replay", L.recover)
              }, null, 8, ["disabled", "onClick"]),
              z(r(Z), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: c.value,
                "aria-label": "Discard this run",
                onClick: (d) => kt("discard", L.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : $("", !0),
            l("span", yi, x(L.outcome), 1)
          ]),
          l("dl", ki, [
            l("dt", _i, x(L.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": L.role
            }, x(L.account), 9, xi),
            L.authorizer ? (s(), u(q, { key: 0 }, [
              I[0] || (I[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", wi, x(L.authorizer), 1)
            ], 64)) : $("", !0),
            L.workflowRun ? (s(), u(q, { key: 1 }, [
              I[1] || (I[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", $i, x(Y[L.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            L.sourceLink ? (s(), u(q, { key: 2 }, [
              I[2] || (I[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Ci, [
                l("a", {
                  href: L.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Si)
              ])
            ], 64)) : $("", !0)
          ]),
          L.error ? (s(), u("p", Pi, x(L.error), 1)) : $("", !0),
          L.workflowRun?.error ? (s(), u("p", Ai, x(L.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        f.value || m.value ? (s(), U(r(Z), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: c.value,
          onClick: xt
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function jt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ae(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ei(t) {
  return jt(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Di(t) {
  if (!jt(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !ae(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!jt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Li(t) {
  if (!jt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Di) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!jt(e) || e.state !== "awaiting_adoption" || !ae(e.unresolved) || !ae(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || jt(n) && ae(n.count) && (n.last_error === void 0 || Ei(n.last_error));
}
const Mn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function be(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function ie(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function an(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ri(t) {
  const e = be(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((a) => (a.phase || "") in Mn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(ie)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((a) => a.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((a) => a.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((a) => !ie(a) && a.phase === "pending" && !an(a))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((a) => !ie(a) && a.source_kind !== "reconcile");
  return o.length && o.every(an) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function jn(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = be(t);
  for (const o of n) {
    const a = Mn[o.phase || ""];
    if (a) return a;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function Ii(t) {
  const e = be(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const a = pe(t).next;
  a && n.push({ label: "Next run", value: a, time: !0 });
  const i = e.reduce((b, f) => b + (f.unresolved_count || 0), 0);
  return i > 0 && n.push({ label: "Waiting to retry", value: `${i} ${i === 1 ? "item" : "items"}` }), n;
}
function pe(t) {
  const e = be(t), n = e.map((a) => a.last_run_at).filter((a) => typeof a == "string" && !!a).sort().at(-1), o = e.filter((a) => !ie(a)).map((a) => a.next_run_at).filter((a) => typeof a == "string" && !!a).sort()[0];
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
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? At(n, { future: !0 }) || n : t.type === "text" ? Oi(n) : n;
}
function On(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function Bi(t) {
  return On(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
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
function Fn(t) {
  return /reason/i.test(t);
}
function Hi(t, e) {
  return Fn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && On(e);
}
function Vi(t, e) {
  const n = ji(t.label || Mi(t.key));
  if (Fn(t.key)) {
    const { text: i, title: b } = Ui(String(e));
    return { label: n, value: i, title: b, icon: t.icon };
  }
  const { text: o, title: a } = Bi(Fi(t, e));
  return { label: n, value: o, title: a, icon: t.icon };
}
function de(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const a = [];
  for (const i of t) {
    if (!i?.key || Ti.has(i.key) || i.role === "subtitle") continue;
    const b = o[i.key];
    b == null || b === "" || i.hidden || i.hide_zero && b === 0 || Hi(i, b) === n && a.push(Vi(i, b));
  }
  return a;
}
function Me(t) {
  return String(t?.status || "").toLowerCase();
}
function Ki(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function Bn(t) {
  const e = Me(t);
  return e === "completed" || e === "failed";
}
function je(t) {
  const e = Me(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !Ki(t.last_error);
}
function Nn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? je(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function Un(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const a = Ri(n);
  if (a) return a;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const i = Me(t);
  return je(t) ? { kind: "warn", label: i === "failed" ? "Failed" : "Failing" } : i === "completed" ? { kind: "done", label: "Completed" } : i === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : i === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function Hn(t) {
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
function Vn(t, e) {
  const n = (t || []).find((a) => a?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function Kn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, a, i;
  do {
    const b = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await Pt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${b}`);
    if (!Li(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), a = f.delivery_failures, f.legacy_adoption) {
      const { state: m, unresolved: c, dependency_blocked: w } = f.legacy_adoption;
      i = { state: m, unresolved: c, dependency_blocked: w };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: a, legacy_adoption: i, complete: !0 };
}
const Wi = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "event", label: "Event" },
  { id: "sync", label: "Syncs" },
  { id: "channel", label: "Channels" }
], sn = [
  { id: "all", label: "All statuses" },
  { id: "active", label: "Active" },
  { id: "failing", label: "Failing" },
  { id: "paused", label: "Paused" }
], ln = [
  { key: "failing", label: "Needs Attention", showKindChip: !0 },
  { key: "scheduled", label: "Scheduled", showKindChip: !1 },
  { key: "event", label: "Event-Driven & Webhooks", showKindChip: !1 },
  { key: "sync", label: "Data Syncs", showKindChip: !1 },
  { key: "channel", label: "Channel Bots", showKindChip: !1 },
  { key: "other", label: "Automations", showKindChip: !1 }
];
function tt(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Jt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function un(t) {
  const e = tt(t);
  if (e && !/^(?:javascript|data|vbscript):/i.test(e) && (e.startsWith("/") || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(e)))
    return e;
}
function Wn(t, e) {
  const n = tt(e?.category).toLowerCase();
  if (n === "data" || n === "sync" || n === "syncs") return "sync";
  if (n === "connections" || n === "channel" || n === "channels") return "channel";
  if (n === "scheduled" || n === "recurring" || n === "schedule") return "scheduled";
  if (n === "event" || n === "events" || n === "webhook" || n === "webhooks") return "event";
  const o = `${tt(e?.id)} ${tt(e?.title)} ${tt(t.type)}`;
  if (/\bsync\b|data[\s_-]?sync/i.test(o)) return "sync";
  if (/channel|responder/i.test(o)) return "channel";
  if (/recurring|schedule|cron/i.test(o)) return "scheduled";
  if (/webhook|event[\s_-]?trigger/i.test(o)) return "event";
  const a = t.drive_status?.drives || [];
  if (a.some((f) => f.source_kind === "collection")) return "sync";
  if (a.some((f) => f.source_kind === "event")) return "event";
  if (a.some((f) => f.source_kind === "timer")) return "scheduled";
  const i = Jt(t.public_state) ? t.public_state : void 0, b = tt(i?.schedule_type).toLowerCase();
  return b === "trigger" ? "event" : b === "cron" || b === "interval" || b === "ticker" || i?.next_run_at ? "scheduled" : "other";
}
function qi(t) {
  return t === "warn" ? "failing" : t === "off" ? "paused" : "active";
}
function qn(t, e) {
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
function Gn(t, e) {
  const n = Jt(t.public_state) ? t.public_state : void 0;
  if (!n) return null;
  const o = Jt(n.flow_summary) ? n.flow_summary : void 0;
  if (o) {
    const f = tt(o.source_label || o.source), m = tt(o.target_label || o.target);
    if (f && m)
      return {
        source: f,
        target: m,
        targetPath: un(o.target_path || o.target_url)
      };
  }
  const a = tt(n.source_label) || tt(n.source_name) || tt(n.channel) || e.trim(), i = tt(n.agent), b = tt(n.target_label) || tt(n.target_name) || tt(n.destination) || tt(n.sink_label) || (i ? `Agent: ${i}` : "");
  return !a || !b ? null : {
    source: a,
    target: b,
    targetPath: un(n.target_path || n.target_url)
  };
}
function Gi(t) {
  const n = (Jt(t) ? tt(t.status || t.state) : tt(t)).toLowerCase();
  return n === "ok" || n === "success" || n === "succeeded" || n === "completed" || n === "resolved" ? "ok" : n === "err" || n === "error" || n === "failed" || n === "dead" ? "err" : n === "warn" || n === "warning" || n === "skipped" || n === "retrying" ? "warn" : n === "live" || n === "running" || n === "syncing" ? "live" : n === "idle" || n === "paused" || n === "none" ? "idle" : null;
}
function Yi(t, e) {
  const n = Jt(t.public_state) ? t.public_state : void 0, o = n?.recent_runs;
  if (Array.isArray(o) && o.length > 0) {
    const f = o.slice(-5).map(Gi).filter((m) => m !== null);
    if (f.length > 0) {
      const m = f.filter((v) => v === "ok").length, c = f.includes("live"), w = tt(n?.recent_runs_label) || (c ? e.label : e.kind === "off" ? "Paused" : `${m}/${f.length} ok`);
      return { dots: f, label: w };
    }
  }
  const i = !!(pe(t.drive_status).last || n?.last_run_at), b = e.kind === "warn" || (t.drive_status?.delivery_failures?.count || 0) > 0;
  return e.kind === "live" ? { dots: ["ok", "ok", "ok", "ok", "live"], label: e.label } : b ? {
    dots: i ? ["ok", "ok", "ok", "ok", "err"] : ["idle", "idle", "idle", "idle", "err"],
    label: e.label
  } : e.kind === "off" ? {
    dots: i ? ["ok", "ok", "ok", "idle", "idle"] : ["idle", "idle", "idle", "idle", "idle"],
    label: "Paused"
  } : e.kind === "done" ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Completed" } : e.kind === "on" && i ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Healthy" } : null;
}
function Yn(t) {
  const e = tt(t?.category).toLowerCase();
  if (e === "data") return "Data Sync module";
  if (e === "connections") return "Channels module";
  const n = tt(t?.title);
  return n ? `${n} module` : "Automation module";
}
function Zi(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const a of ln) o.set(a.key, []);
  for (const a of t) {
    const b = e(a).kind === "warn" ? "failing" : n(a);
    (o.get(b) || o.get("other")).push(a);
  }
  return ln.map((a) => ({ ...a, items: o.get(a.key) || [] })).filter((a) => a.items.length > 0);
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
}, Us = { class: "kx-drawer-foot" }, Hs = { class: "kx-drawer-foot-right" }, Vs = /* @__PURE__ */ Dt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {},
    initialTab: { default: "overview" },
    tabNonce: { default: 0 },
    busy: { type: Boolean, default: !1 },
    modalOpen: { type: Boolean, default: !1 },
    listing: { type: Boolean, default: !1 }
  },
  emits: ["close", "action", "recover", "changed", "navigate"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = j(n.initialTab), i = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], b = E(() => n.automation.title || n.automation.id), f = E(() => n.automation.icon || n.type?.icon || "tabler:bolt"), m = E(() => n.type?.title || "Automation"), c = E(() => n.automation.public_state), w = E(() => Ln(n.type)), v = E(() => In(w.value)), p = E(() => w.value.runNow), y = E(() => w.value.declared.includes("status")), A = j(null);
    let D = 0, G = !1, J = !1;
    async function nt(B) {
      const P = ++D;
      G = !0;
      try {
        const C = await Kn(B);
        P === D && n.automation.id === B && (A.value = C);
      } finally {
        P === D && (G = !1);
      }
    }
    zt(
      () => [n.automation.id, n.automation.drive_status, n.automation.availability, n.listing],
      ([B, P, C, ct], gt) => {
        const $t = B !== gt?.[0];
        if ($t || P !== gt?.[1] || C !== gt?.[2]) {
          const Lt = !!B && !!P && !C;
          A.value = Lt ? P : null, J = Lt && ($t || !P.complete || G), D++, G = !1;
        }
        !J || ct || (J = !1, nt(B).catch((Lt) => Ae.handleError("other", { message: String(Lt) })));
      },
      { immediate: !0 }
    );
    const Y = E(() => Un(c.value, y.value, A.value, n.automation.availability)), M = E(() => Y.value.kind === "off"), K = E(() => Bn(c.value)), et = E(() => (w.value.declared.includes("pause") || w.value.declared.includes("resume")) && !K.value), X = E(() => !!p.value && !K.value), yt = E(() => je(c.value)), dt = E(() => Rn(w.value.declared)), vt = E(() => qn(Wn(n.automation, n.type), Y.value.kind)), R = E(() => {
      if (n.automation.availability) return Nn(c.value, n.automation.availability)?.text || "";
      const B = jn(A.value);
      if (B) return B;
      const P = typeof c.value?.last_error == "string" ? c.value.last_error.trim() : "";
      return yt.value ? P : "";
    }), T = E(() => Vn(n.type?.public_state_schema?.fields, c.value)), O = E(() => Gn(n.automation, T.value)), lt = E(() => Yn(n.type)), kt = E(() => {
      const B = [m.value];
      T.value && B.push(T.value);
      const P = pe(A.value || n.automation.drive_status);
      return P.last && B.push(`Last ran ${At(P.last, { future: !0 })}`), B.join(" · ");
    }), xt = E(() => {
      const B = n.type?.public_state_schema?.fields;
      return [...de(B, c.value, !1), ...de(B, c.value, !0)];
    }), k = E(() => {
      const B = c.value, P = [];
      T.value && P.push({ label: "When", value: T.value });
      const C = Ii(A.value);
      !A.value?.legacy_adoption && B?.next_run_at && !C.some((ct) => ct.label === "Next run") && P.push({ label: "Next run", value: At(B.next_run_at, { future: !0 }) });
      for (const ct of C)
        P.push({ label: ct.label, value: ct.time ? At(ct.value, { future: !0 }) : ct.value });
      return P;
    }), I = E(() => {
      const B = A.value?.drives.flatMap((C) => typeof C.last_round_at == "string" ? [C.last_round_at] : []) || [], P = A.value?.delivery_failures?.last_error?.at;
      return P && B.push(P), B.sort().at(-1) || c.value?.last_run_at;
    }), L = E(() => A.value?.delivery_failures), d = j(null);
    zt(() => n.automation.id, () => {
      d.value = null;
    });
    const H = E(() => d.value ? d.value.latest || c.value?.status || "—" : L.value?.count ? "Failed delivery" : c.value?.status || "—"), it = E(() => d.value ? `${d.value.failed}${d.value.more ? "+" : ""}` : String(L.value?.count ?? 0)), ot = E(() => {
      const B = L.value?.last_error;
      return B ? `${B.code}: ${B.message}` : c.value?.last_error;
    }), mt = E(() => Te(n.type)), Ft = E(() => zn(n.automation, n.type)), fe = E(() => ({ location: An(n.type) })), wt = E(
      () => !n.automation.deleting_at && !n.automation.availability && ((n.automation.access_level || 0) & 8) !== 0
    );
    function Bt() {
      o("changed");
    }
    function Et() {
      a.value = "overview";
    }
    function ve(B) {
      if (!n.automation.deleting_at) {
        if (B === "reconfigure") {
          a.value = "config";
          return;
        }
        o("action", B);
      }
    }
    function me() {
      O.value?.targetPath && o("navigate", O.value.targetPath);
    }
    const ge = E(() => n.automation.id), he = E(() => ({ root: ge.value }));
    zt(
      () => [n.automation.id, n.initialTab, n.tabNonce],
      ([B, P, C], [ct, gt, $t]) => {
        (B !== ct || P !== gt || C !== $t) && (a.value = P);
      }
    );
    function te(B) {
      B.key !== "Escape" || B.defaultPrevented || n.modalOpen || o("close");
    }
    return gn(() => {
      window.addEventListener("keydown", te);
    }), ce(() => {
      window.removeEventListener("keydown", te);
    }), (B, P) => (s(), u(q, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: P[0] || (P[0] = (C) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": b.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", Ji, [
          l("div", Qi, [
            l("span", {
              class: N(["kx-ficon", `kx-ficon--${vt.value}`])
            }, [
              z(r(F), {
                icon: f.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            l("div", ts, [
              at((s(), u("div", es, [
                Q(x(b.value), 1)
              ])), [
                [r(St)]
              ]),
              at((s(), u("div", ns, [
                Q(x(kt.value), 1)
              ])), [
                [r(St)]
              ])
            ]),
            z(r(Z), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: P[1] || (P[1] = (C) => o("close"))
            }, {
              icon: W(({ class: C }) => [
                z(r(F), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: N(C)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ]),
          l("div", os, [
            z(r(Ie), {
              severity: r(Hn)(Y.value.kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: W(() => [
                Y.value.kind === "live" ? (s(), U(r(F), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                Q(" " + x(Y.value.label), 1)
              ]),
              _: 1
            }, 8, ["severity"]),
            X.value ? (s(), U(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "drawer-run-now",
              "aria-label": `Run ${b.value} now`,
              disabled: !!t.automation.deleting_at || t.busy,
              label: "Run now",
              onClick: P[2] || (P[2] = (C) => !t.automation.deleting_at && o("action", p.value))
            }, {
              icon: W(({ class: C }) => [
                z(r(F), {
                  icon: "tabler:player-play-filled",
                  "aria-hidden": "true",
                  class: N(C)
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["aria-label", "disabled"])) : $("", !0),
            et.value ? (s(), U(r(Z), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${M.value ? "Resume" : "Pause"} ${b.value}`,
              title: M.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at || t.busy,
              label: M.value ? "Resume" : "Pause",
              onClick: P[3] || (P[3] = (C) => !t.automation.deleting_at && o("action", M.value ? "resume" : "pause"))
            }, {
              icon: W(({ class: C }) => [
                z(r(F), {
                  icon: M.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: N(C)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled", "label"])) : $("", !0),
            z(Tn, {
              items: v.value,
              name: b.value,
              disabled: !!t.automation.deleting_at,
              onSelect: ve
            }, null, 8, ["items", "name", "disabled"])
          ])
        ]),
        l("nav", rs, [
          (s(), u(q, null, st(i, (C) => l("button", {
            key: C.id,
            type: "button",
            role: "tab",
            class: N(["kx-drawer-tab", a.value === C.id && "is-active"]),
            "aria-selected": a.value === C.id,
            "data-testid": `drawer-tab-${C.id}`,
            onClick: (ct) => a.value = C.id
          }, [
            z(r(F), {
              icon: C.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Q(" " + x(C.label), 1)
          ], 10, as)), 64))
        ]),
        l("div", is, [
          a.value === "overview" ? (s(), u("section", ss, [
            R.value ? (s(), u("div", ls, [
              l("div", us, [
                z(r(F), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", ds, x(R.value), 1),
              dt.value ? (s(), U(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${b.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: P[4] || (P[4] = (C) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: W(({ class: C }) => [
                  z(r(F), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(C)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            O.value ? (s(), u("div", cs, [
              l("span", bs, x(O.value.source), 1),
              P[11] || (P[11] = l("span", {
                class: "kx-flow-arrow",
                "aria-hidden": "true"
              }, "→", -1)),
              O.value.targetPath ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-flow-target is-link",
                onClick: me
              }, [
                Q(x(O.value.target) + " ", 1),
                z(r(F), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])) : (s(), u("span", ps, x(O.value.target), 1))
            ])) : $("", !0),
            l("div", fs, [
              (s(!0), u(q, null, st(k.value, (C) => (s(), u("div", {
                key: C.label,
                class: "kx-dfact"
              }, [
                l("span", vs, x(C.label), 1),
                at((s(), u("strong", ms, [
                  Q(x(C.value), 1)
                ])), [
                  [r(St)]
                ])
              ]))), 128))
            ]),
            xt.value.length ? (s(), u("div", gs, [
              P[12] || (P[12] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", hs, [
                (s(!0), u(q, null, st(xt.value, (C) => (s(), u("span", {
                  key: C.label,
                  class: "kx-metric"
                }, [
                  C.icon ? (s(), U(r(F), {
                    key: 0,
                    icon: C.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", ys, x(C.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: C.title
                  }, x(C.value), 9, ks)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : a.value === "config" ? (s(), u("section", _s, [
            R.value ? (s(), u("div", xs, [
              l("div", ws, [
                z(r(F), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", $s, x(R.value), 1),
              dt.value ? (s(), U(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${b.value}`,
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: P[5] || (P[5] = (C) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: W(({ class: C }) => [
                  z(r(F), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(C)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", Cs, [
              l("div", Ss, [
                l("span", Ps, x(m.value) + " Settings", 1),
                l("span", As, x(lt.value), 1)
              ]),
              l("div", zs, [
                mt.value && !t.automation.deleting_at ? (s(), U(ze, {
                  key: 0,
                  class: "kx-manage-host",
                  tag: mt.value,
                  config: Ft.value,
                  meta: fe.value,
                  onChange: Bt,
                  onClose: Et
                }, null, 8, ["tag", "config", "meta"])) : (s(), u("div", Es, "This automation type declares no settings view."))
              ])
            ]),
            wt.value ? (s(), u("div", Ds, [
              P[13] || (P[13] = l("div", { class: "kx-mod-card-bar" }, [
                l("span", { class: "kx-mod-card-title" }, "Execution Identity"),
                l("span", { class: "kx-mod-card-source" }, "Security")
              ], -1)),
              l("div", Ls, [
                z(ze, {
                  tag: "wc-execution-identity-editor",
                  attrs: he.value,
                  onChange: P[6] || (P[6] = (C) => o("changed"))
                }, null, 8, ["attrs"])
              ])
            ])) : $("", !0)
          ])) : (s(), u("section", Rs, [
            l("div", Is, [
              l("div", Ts, [
                P[14] || (P[14] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                at((s(), u("strong", Ms, [
                  Q(x(I.value ? r(At)(I.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(St)]
                ])
              ]),
              l("div", js, [
                P[15] || (P[15] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                at((s(), u("strong", Os, [
                  Q(x(H.value), 1)
                ])), [
                  [r(St)]
                ])
              ]),
              l("div", Fs, [
                P[16] || (P[16] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                at((s(), u("strong", Bs, [
                  Q(x(it.value), 1)
                ])), [
                  [r(St)]
                ])
              ])
            ]),
            typeof ot.value == "string" && ot.value.trim() ? (s(), u("div", Ns, [
              P[17] || (P[17] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: N(["kx-dmsg", yt.value || L.value?.count ? "is-err" : "is-ok"])
              }, x(ot.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(zi, {
              key: 1,
              root: t.automation.id,
              onSummary: P[7] || (P[7] = (C) => d.value = C),
              onError: P[8] || (P[8] = (C) => r(Ae).handleError("other", { message: C.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ]),
        l("footer", Us, [
          z(r(Z), {
            type: "button",
            severity: "danger",
            outlined: "",
            size: "small",
            "data-testid": "drawer-delete",
            label: "Delete",
            disabled: !!t.automation.deleting_at,
            onClick: P[9] || (P[9] = (C) => !t.automation.deleting_at && o("action", "delete"))
          }, {
            icon: W(({ class: C }) => [
              z(r(F), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(C)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          l("div", Hs, [
            z(r(Z), {
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              label: "Close",
              onClick: P[10] || (P[10] = (C) => o("close"))
            })
          ])
        ])
      ], 8, Xi)
    ], 64));
  }
});
function Ks(t) {
  const e = j(!1), n = j(null), o = j({}), a = j(!1), i = j(!1), b = j(""), f = j(null), m = j(null);
  let c = null;
  const w = j(""), v = E(() => t.types.value.filter(
    (R) => R.installable !== !1 && Object.entries(t.inputPreset.value).every(([T, O]) => {
      const lt = R.inputs?.properties?.[T];
      return !!lt && (!lt.enum || typeof O == "string" && lt.enum.includes(O));
    })
  )), p = E(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), y = E(() => n.value ? No(n.value).filter(([R]) => !(R in t.inputPreset.value)) : []), A = E(() => {
    const R = w.value.trim().toLowerCase();
    return R ? v.value.filter(
      (T) => (T.title || "").toLowerCase().includes(R) || (T.name || "").toLowerCase().includes(R) || Le(T).toLowerCase().includes(R)
    ) : v.value;
  });
  function D(R) {
    X(), w.value = "", n.value = R || null, o.value = R ? { ...Ge(R), ...t.inputPreset.value } : {}, b.value = "", e.value = !0, re(Y);
  }
  function G(R) {
    X(), n.value = R, o.value = { ...Ge(R), ...t.inputPreset.value }, b.value = "", re(Y);
  }
  function J() {
    X(), e.value = !1, n.value = null, o.value = {}, b.value = "", i.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function nt() {
    !p.value || n.value || re(() => m.value?.focus({ preventScroll: !0 }));
  }
  async function Y() {
    const R = n.value, T = Re(R);
    if (!(!T || !R || !f.value))
      try {
        if (await jo(T, { timeoutMs: 8e3 }), n.value?.id !== R.id || !f.value) return;
        const O = document.createElement(T);
        O.setAttribute("type-id", R.id), O.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && O.setAttribute("parent-id", t.effectiveParentId.value), O.setAttribute("embedded", "true"), O.addEventListener("automation-installed", et), O.addEventListener("submit-state", M), f.value.innerHTML = "", f.value.appendChild(O), c = O;
      } catch (O) {
        const lt = va(R);
        b.value = `Failed to load setup UI (${T}${lt ? ` at ${lt}` : ""}): ` + (O instanceof Error ? O.message : String(O));
      }
  }
  function M(R) {
    i.value = !!R.detail?.saving;
  }
  function K() {
    Re(n.value) ? ma(c) : vt();
  }
  async function et(R) {
    const T = R.detail;
    if (T?.success === !1) {
      b.value = T?.error || "Could not create the automation.", i.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: T?.id });
      return;
    }
    J(), await t.reload();
  }
  function X() {
    c && (c.removeEventListener("automation-installed", et), c.removeEventListener("submit-state", M), c.remove(), c = null), f.value && (f.value.innerHTML = "");
  }
  function yt() {
    const R = t.preferredTypeId.value;
    return R ? v.value.find((T) => T.id === R) : void 0;
  }
  function dt() {
    D(yt());
  }
  async function vt() {
    const R = n.value;
    if (!R) return;
    const T = Uo(R, o.value);
    if (T) {
      b.value = T;
      return;
    }
    a.value = !0, b.value = "";
    try {
      const { data: O } = await Pt.post("/api/v1/automations", {
        type: R.id,
        input: Ho(R, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (O?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: O.id });
          return;
        }
        J(), await t.reload();
      } else
        b.value = ft({ response: { data: O } }, "install failed");
    } catch (O) {
      b.value = ft(O, "install failed");
    } finally {
      a.value = !1;
    }
  }
  return {
    showTypeCatalog: p,
    installFields: y,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: a,
    customSaving: i,
    installError: b,
    customInstallHost: f,
    installSearchInput: m,
    typeSearch: w,
    filteredTypes: A,
    openInstall: D,
    openPreferredInstall: dt,
    chooseType: G,
    closeInstall: J,
    focusInstallDialog: nt,
    onCreate: K,
    unmountCustomInstallUi: X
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
  const b = E(() => {
    const d = {};
    for (const H of e.value) d[H.id] = H;
    return d;
  });
  function f(d) {
    return d.title || d.id;
  }
  function m(d) {
    return d.type ? b.value[d.type] : void 0;
  }
  function c(d) {
    return d.icon ? d.icon : m(d)?.icon || "tabler:bolt";
  }
  function w(d) {
    return Dn(m(d));
  }
  function v(d, H) {
    return w(d).has(H);
  }
  function p(d) {
    return En(w(d));
  }
  function y(d) {
    return In(Ln(m(d)));
  }
  function A(d) {
    return Rn(w(d));
  }
  function D(d) {
    return Te(m(d));
  }
  function G(d) {
    return An(m(d));
  }
  function J(d) {
    return d ? zn(d, m(d)) : {};
  }
  function nt(d) {
    return d.public_state;
  }
  function Y(d) {
    return de(m(d)?.public_state_schema?.fields, nt(d), !1);
  }
  function M(d) {
    return de(m(d)?.public_state_schema?.fields, nt(d), !0);
  }
  function K(d) {
    return Bn(nt(d));
  }
  function et(d) {
    return Nn(nt(d), d.availability);
  }
  function X(d) {
    return Un(nt(d), v(d, "status"), d.drive_status, d.availability);
  }
  function yt(d) {
    return X(d).kind === "off";
  }
  function dt(d) {
    return Vn(m(d)?.public_state_schema?.fields, nt(d));
  }
  function vt(d) {
    return Wn(d, m(d));
  }
  function R(d) {
    return qn(vt(d), X(d).kind);
  }
  function T(d) {
    return Gn(d, dt(d));
  }
  function O(d) {
    return Yi(d, X(d));
  }
  function lt(d) {
    return Yn(m(d));
  }
  const kt = E(() => {
    const d = n.value.trim().toLowerCase(), H = o?.value || "all", it = a?.value || "all";
    return t.value.filter((ot) => {
      if (H !== "all" && vt(ot) !== H || it !== "all" && qi(X(ot).kind) !== it) return !1;
      if (!d) return !0;
      const mt = T(ot);
      return [
        ot.title || "",
        ot.description || "",
        ot.type || "",
        m(ot)?.title || "",
        dt(ot),
        mt?.source || "",
        mt?.target || ""
      ].join(" ").toLowerCase().includes(d);
    });
  }), xt = E(
    () => Zi(kt.value, X, vt)
  ), k = E(
    () => t.value.filter((d) => !d.deleting_at && X(d).kind === "warn")
  ), I = E(() => t.value.find((d) => d.id === i.value) || null), L = E(() => I.value ? m(I.value) : void 0);
  return {
    typeById: b,
    filtered: kt,
    groups: xt,
    failingAutomations: k,
    pretty: f,
    typeFor: m,
    iconFor: c,
    declaredActions: w,
    hasAction: v,
    runNowFor: p,
    actionItemsFor: y,
    recoverFor: A,
    manageTag: D,
    manageLocation: G,
    manageConfig: J,
    statusFor: nt,
    metrics: Y,
    detailMetrics: M,
    isTerminal: K,
    rowMessage: et,
    statusOf: X,
    isPaused: yt,
    subtitleLine: dt,
    categoryFor: vt,
    toneFor: R,
    flowFor: T,
    healthFor: O,
    moduleSourceFor: lt,
    drawerAutomation: I,
    drawerType: L
  };
}
function qs(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let a = 0;
  const i = /* @__PURE__ */ new Map();
  function b(v, p) {
    const y = p.meta, A = t.value.find((D) => D.id === v);
    A && (A.public_state = { ...A.public_state || {}, ...y }, typeof y.title == "string" && (A.title = y.title), typeof y.comment == "string" && (A.description = y.comment), f(v).catch((D) => Ae.handleError("other", { message: String(D) })));
  }
  async function f(v) {
    if (!t.value.some((D) => D.id === v && D.drive_status)) return;
    const p = Symbol(v);
    i.set(v, p);
    const y = await Kn(v);
    if (i.get(v) !== p) return;
    i.delete(v);
    const A = t.value.find((D) => D.id === v);
    A && (A.drive_status = y);
  }
  function m(v) {
    const p = {};
    for (const y of e(v)?.public_state_schema?.fields || [])
      y?.key && y.type && (p[y.key] = y.type);
    return p;
  }
  function c() {
    a++, o.clear(), i.clear();
    for (const v of n.values()) v();
    n.clear();
  }
  function w() {
    const v = new Set(t.value.map((y) => y.id).filter(Boolean));
    for (const [y, A] of n)
      v.has(y) || (A(), n.delete(y), i.delete(y));
    const p = a;
    for (const y of v) {
      if (n.has(y) || o.has(y)) continue;
      o.add(y);
      const A = t.value.find((G) => G.id === y), D = $r(y, (G) => b(y, G), A ? m(A) : void 0);
      if (o.delete(y), !!D) {
        if (p !== a || !t.value.some((G) => G.id === y)) {
          D();
          continue;
        }
        n.set(y, D);
      }
    }
  }
  return { syncRealtimeSubscriptions: w, clearRealtimeSubscriptions: c, refreshDriveStatus: f };
}
function Gs() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Ys({ automations: t, types: e, loading: n, error: o, parentId: a, syncRealtimeSubscriptions: i }) {
  let b = "";
  async function f() {
    b = "";
    try {
      const { data: v } = await Pt.get("/api/v1/automations/types");
      if (!v?.success) throw new Error(ft({ response: { data: v } }, "failed to load automation types"));
      e.value = v.types || [];
    } catch (v) {
      e.value = [], v?.response?.status !== 404 && (b = ft(v, "failed to load automation types"), o.value = b);
    }
  }
  const m = Gs();
  async function c() {
    const v = m();
    n.value = !0, o.value = "";
    try {
      const { data: p } = await Pt.get("/api/v1/automations", { params: { class: "automation", parent_id: a() } });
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
    await f(), await c(), !o.value && b && (o.value = b);
  }
  return { fetchTypes: f, fetchAutomations: c, reload: w };
}
function Zs(t, e, n) {
  async function o(a) {
    t.value = a.id, e.value = "";
    try {
      const { data: i } = await Pt.get(`/api/v1/automations/${encodeURIComponent(a.id)}/export`);
      if (!i?.success || !i.artifact)
        throw new Error(i?.error?.message || i?.error || "Automation export failed.");
      const b = n(a).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(i.artifact, null, 2)}
`], { type: "application/json" }), m = URL.createObjectURL(f), c = document.createElement("a");
      c.href = m, c.download = `${b}.automation.json`, document.body.appendChild(c), c.click(), c.remove(), URL.revokeObjectURL(m);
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
}, ru = /* @__PURE__ */ Dt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = j([]), o = j([]), a = j(!1), i = j(""), b = j(""), f = j("all"), m = j("all"), c = j(!1), w = j(null), v = j({}), p = j(""), y = /* @__PURE__ */ new Map(), A = j(""), D = j(""), G = j("overview"), J = j(0), nt = j(!1);
    let Y = null;
    function M(g) {
      nt.value = g.matches;
    }
    const K = j(null), et = j(!1);
    function X() {
      const g = K.value;
      if (!g) {
        et.value = !1;
        return;
      }
      et.value = g.scrollHeight - g.clientHeight - g.scrollTop > 4;
    }
    const yt = Ws({
      automations: n,
      types: o,
      query: b,
      categoryFilter: f,
      statusFilter: m,
      drawerId: D
    }), {
      filtered: dt,
      groups: vt,
      failingAutomations: R,
      pretty: T,
      typeFor: O,
      iconFor: lt,
      hasAction: kt,
      runNowFor: xt,
      actionItemsFor: k,
      recoverFor: I,
      metrics: L,
      detailMetrics: d,
      isTerminal: H,
      rowMessage: it,
      statusOf: ot,
      isPaused: mt,
      subtitleLine: Ft,
      toneFor: fe,
      flowFor: wt,
      healthFor: Bt,
      drawerAutomation: Et,
      drawerType: ve
    } = yt, me = qs(n, O), { syncRealtimeSubscriptions: ge, clearRealtimeSubscriptions: he, refreshDriveStatus: te } = me, B = Zs(A, i, T), { exportAutomation: P } = B, C = Po(), ct = Ao(), gt = E(() => C.value?.mode === "create"), $t = E(() => C.value?.mode === "component"), Lt = Vo(C), Oe = E(() => String(C.value?.componentId || "").trim()), ye = E(() => fa(C.value?.route)), Fe = E(() => ye.value?.typeId || String(C.value?.typeId || "").trim()), Zn = E(() => Oe.value || Lt.value), Xn = Ys({
      automations: n,
      types: o,
      loading: a,
      error: i,
      parentId: () => Oe.value || void 0,
      syncRealtimeSubscriptions: ge
    }), { fetchAutomations: Nt, reload: Be } = Xn, Rt = Ks({
      types: o,
      createMode: gt,
      componentMode: $t,
      effectiveParentId: Zn,
      preferredTypeId: Fe,
      inputPreset: E(() => ye.value?.input ?? kn(C.value?.input)),
      emitHost: (g, _) => ct(g, _),
      reload: () => Be()
    });
    zt([ye, () => o.value.some((g) => g.id === Fe.value)], ([g, _]) => {
      g && _ && Rt.openPreferredInstall();
    }, { immediate: !0 });
    const ht = j(null), ee = j({}), Ut = j(!1), It = j(""), Ct = j(null);
    function Jn(g) {
      Ct.value = g;
    }
    function Ne() {
      Ct.value = null;
    }
    function Qn(g) {
      const _ = g?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: g ? T(g) : ""
      };
    }
    const to = E(
      () => sn.find((g) => g.id === m.value)?.label || "All statuses"
    );
    function eo(g) {
      m.value = g, c.value = !1;
    }
    function no(g) {
      v.value = { ...v.value, [g]: !v.value[g] };
    }
    function Ue(g) {
      g && ct("navigate", { path: g });
    }
    const ke = E(() => R.value[0] || null), oo = E(() => {
      const g = ke.value;
      if (!g) return "";
      const _ = it(g)?.text || jn(g.drive_status);
      return _ ? `${T(g)} — ${_}` : T(g);
    });
    function ro() {
      return b.value.trim().length > 0 || f.value !== "all" || m.value !== "all";
    }
    function ao() {
      b.value = "", f.value = "all", m.value = "all";
    }
    function He(g) {
      const _ = pe(g.drive_status), S = [];
      return _.last && S.push(`last ran ${At(_.last, { future: !0 })}`), _.next && S.push(`next ${At(_.next, { future: !0 })}`), S.join(" · ");
    }
    function Ve(g, _) {
      if (!g.deleting_at)
        switch (_) {
          case "reconfigure":
            _e(g, "config");
            break;
          case "share":
            Jn(g);
            break;
          case "export":
            P(g);
            break;
          case "delete":
            We(g);
            break;
          default:
            ne(g, _);
        }
    }
    function Ke(g) {
      if (g.deleting_at) return;
      const _ = I(g);
      _ && ne(g, _);
    }
    function _e(g, _ = "overview") {
      G.value = _, J.value += 1, D.value = g.id, Nt();
    }
    function io() {
      D.value = "";
    }
    function so(g) {
      const _ = Et.value;
      _ && Ve(_, g);
    }
    function lo() {
      const g = Et.value;
      g && Ke(g);
    }
    async function ne(g, _) {
      if (g.deleting_at || p.value) return;
      p.value = g.id, i.value = "";
      const S = O(g)?.controls?.some((ut) => ut.name === _) === !0, h = `${g.id}:${_}`, rt = S ? y.get(h) || crypto.randomUUID() : "";
      S && y.set(h, rt);
      try {
        const { data: ut } = await Pt.post(
          `/api/v1/automations/${encodeURIComponent(g.id)}/actions/${encodeURIComponent(_)}`,
          S ? { request_id: rt } : {}
        );
        if (!ut?.success) {
          i.value = ft({ response: { data: ut } }, `${_} failed`);
          return;
        }
        if (S && ut.result?.state === "succeeded" && y.delete(h), ut.result && typeof ut.result == "object") {
          const { success: we, ...fo } = ut.result;
          g.public_state = { ...g.public_state || {}, ...fo };
        }
        if (g.drive_status?.drives?.length)
          await te(g.id);
        else if (_ === "pause" || _ === "resume") {
          const we = typeof ut.result?.paused == "boolean" ? ut.result.paused : _ === "pause";
          g.public_state = {
            ...g.public_state || {},
            enabled: !we,
            status: ut.result?.status || (we ? "paused" : "active")
          };
        }
      } catch (ut) {
        i.value = ft(ut, `${_} failed`);
      } finally {
        p.value = "";
      }
    }
    async function uo(g) {
      await ne(g, mt(g) ? "resume" : "pause");
    }
    async function co(g) {
      const _ = xt(g);
      _ && await ne(g, _);
    }
    function We(g) {
      ht.value = g, It.value = "";
      const _ = O(g), S = {};
      for (const h of _?.delete_options || []) S[h.key] = !!h.default;
      ee.value = S;
    }
    function xe(g) {
      return g ? O(g)?.delete_options || [] : [];
    }
    async function bo() {
      const g = ht.value;
      if (g) {
        Ut.value = !0, It.value = "";
        try {
          const S = xe(g).length ? { options: { ...ee.value } } : {}, { data: h } = await Pt.delete(`/api/v1/automations/${encodeURIComponent(g.id)}`, { data: S });
          h?.success ? (D.value === g.id && (D.value = ""), po(g.id, h), ht.value = null, await Nt()) : It.value = ft({ response: { data: h } }, "failed to delete automation");
        } catch (_) {
          It.value = ft(_, "failed to delete automation");
        } finally {
          Ut.value = !1;
        }
      }
    }
    zt(dt, () => {
      re(X);
    }), gn(() => {
      typeof window < "u" && typeof window.matchMedia == "function" && (Y = window.matchMedia("(max-width: 760px)"), M(Y), Y.addEventListener?.("change", M)), X(), window.addEventListener("resize", X);
    }), zo(async () => {
      try {
        await Be(), gt.value && Rt.openPreferredInstall();
      } catch (g) {
        i.value = ft(g, "host API unavailable");
      }
    }), ce(() => {
      Y?.removeEventListener?.("change", M), window.removeEventListener("resize", X), Rt.unmountCustomInstallUi(), he();
    });
    const { acceptDeletion: po } = Cr(n, (g) => g.id, void 0, Nt);
    return (g, _) => (s(), u("div", {
      class: N(["kx", { "has-more-below": et.value }])
    }, [
      gt.value ? $("", !0) : (s(), u("header", Xs, [
        $t.value ? $("", !0) : (s(), u("div", Js, [
          l("div", Qs, [
            z(r(F), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[8] || (_[8] = l("h1", { class: "kx-head-title" }, "Automations", -1)),
          l("span", tl, x(r(dt).length), 1)
        ])),
        $t.value ? $("", !0) : (s(), u("div", el, [
          (s(!0), u(q, null, st(r(Wi), (S) => (s(), u("button", {
            key: S.id,
            type: "button",
            role: "tab",
            class: N(["kx-seg-btn", { "is-active": f.value === S.id }]),
            "aria-selected": f.value === S.id,
            "data-testid": `cat-tab-${S.id}`,
            onClick: (h) => f.value = S.id
          }, x(S.label), 11, nl))), 128))
        ])),
        _[9] || (_[9] = l("div", { class: "kx-tb-spacer" }, null, -1)),
        l("div", ol, [
          l("div", rl, [
            z(r(F), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            at(l("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (S) => b.value = S),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…",
              "aria-label": "Search automations"
            }, null, 512), [
              [Pe, b.value]
            ])
          ]),
          l("span", {
            ref_key: "statusTrigger",
            ref: w,
            class: "kx-status-filter"
          }, [
            l("button", {
              type: "button",
              class: N(["kx-select-btn", { "is-active": c.value || m.value !== "all" }]),
              "aria-haspopup": "listbox",
              "aria-expanded": c.value,
              "aria-label": "Filter by status",
              "data-testid": "status-filter-trigger",
              onClick: _[1] || (_[1] = (S) => c.value = !c.value)
            }, [
              l("span", null, x(to.value), 1),
              z(r(F), {
                icon: "tabler:chevron-down",
                class: "kx-select-chev",
                "aria-hidden": "true"
              })
            ], 10, al),
            z(yn, {
              open: c.value,
              "onUpdate:open": _[2] || (_[2] = (S) => c.value = S),
              anchor: w.value,
              align: "right",
              width: 164,
              gap: 6
            }, {
              default: W(() => [
                l("div", il, [
                  (s(!0), u(q, null, st(r(sn), (S) => (s(), u("button", {
                    key: S.id,
                    type: "button",
                    role: "option",
                    class: N(["kx-status-opt", { "is-selected": m.value === S.id }]),
                    "aria-selected": m.value === S.id,
                    "data-testid": `status-opt-${S.id}`,
                    onClick: (h) => eo(S.id)
                  }, [
                    l("span", null, x(S.label), 1),
                    m.value === S.id ? (s(), U(r(F), {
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
          z(r(Z), {
            type: "button",
            "data-testid": "automations-add",
            class: "kx-add-btn",
            label: nt.value ? "Add" : "Add automation",
            "aria-label": "Add automation",
            onClick: _[3] || (_[3] = (S) => r(Rt).openPreferredInstall())
          }, {
            icon: W(({ class: S }) => [
              z(r(F), {
                icon: "tabler:plus",
                class: N(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label"])
        ])
      ])),
      !gt.value && i.value ? (s(), u("div", ul, x(i.value), 1)) : $("", !0),
      gt.value ? $("", !0) : (s(), u("div", {
        key: 2,
        ref_key: "scrollContainer",
        ref: K,
        class: "kx-body",
        onScroll: X
      }, [
        r(R).length > 0 && m.value !== "paused" ? (s(), u("div", dl, [
          l("div", cl, [
            l("span", bl, [
              z(r(F), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              })
            ]),
            l("div", pl, [
              l("strong", null, x(r(R).length) + " automation" + x(r(R).length === 1 ? "" : "s") + " need" + x(r(R).length === 1 ? "s" : "") + " attention: ", 1),
              l("span", null, x(oo.value), 1)
            ])
          ]),
          l("div", fl, [
            ke.value ? (s(), U(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "attn-inspect",
              label: "Inspect & Fix",
              onClick: _[4] || (_[4] = (S) => _e(ke.value, "config"))
            })) : $("", !0)
          ])
        ])) : $("", !0),
        a.value && !n.value.length ? (s(), u("div", vl, [
          z(r(F), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[10] || (_[10] = Q(" Loading… ", -1))
        ])) : n.value.length ? r(dt).length ? (s(), u("div", yl, [
          (s(!0), u(q, null, st(r(vt), (S) => (s(), u("section", {
            key: S.key,
            class: "kx-group",
            "data-testid": `group-${S.key}`
          }, [
            l("button", {
              type: "button",
              class: "kx-group-head",
              "aria-expanded": !v.value[S.key],
              onClick: (h) => no(S.key)
            }, [
              z(r(F), {
                icon: v.value[S.key] ? "tabler:chevron-right" : "tabler:chevron-down",
                class: "kx-group-chev",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              l("span", xl, x(S.label), 1),
              l("span", wl, x(S.items.length), 1),
              _[15] || (_[15] = l("span", {
                class: "kx-group-line",
                "aria-hidden": "true"
              }, null, -1))
            ], 8, _l),
            v.value[S.key] ? $("", !0) : (s(), u("div", $l, [
              (s(!0), u(q, null, st(S.items, (h) => (s(), u("div", {
                key: h.id,
                class: N(["kx-row", { "is-open": D.value === h.id, "is-failing": r(ot)(h).kind === "warn" }])
              }, [
                l("button", {
                  type: "button",
                  class: "kx-open",
                  "aria-label": `Open ${r(T)(h)} details`,
                  disabled: !!h.deleting_at,
                  onClick: (rt) => !h.deleting_at && _e(h, "overview")
                }, [
                  l("span", {
                    class: N(["kx-ficon", `kx-ficon--${r(fe)(h)}`])
                  }, [
                    z(r(F), {
                      icon: r(lt)(h),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 2),
                  l("span", Sl, [
                    l("span", Pl, [
                      l("span", {
                        class: "kx-name",
                        title: r(T)(h)
                      }, x(r(T)(h)), 9, Al),
                      S.showKindChip ? (s(), u("span", zl, x(r(O)(h)?.title || "Automation"), 1)) : $("", !0)
                    ]),
                    r(wt)(h) ? (s(), u("span", El, [
                      l("span", Dl, x(r(wt)(h).source), 1),
                      _[16] || (_[16] = l("span", {
                        class: "kx-flow-arrow",
                        "aria-hidden": "true"
                      }, "→", -1)),
                      r(wt)(h).targetPath ? (s(), u("a", {
                        key: 0,
                        class: "kx-flow-target is-link",
                        href: r(wt)(h).targetPath,
                        onClick: oe((rt) => Ue(r(wt)(h).targetPath), ["stop", "prevent"])
                      }, [
                        Q(x(r(wt)(h).target) + " ", 1),
                        z(r(F), {
                          icon: "tabler:arrow-up-right",
                          "aria-hidden": "true"
                        })
                      ], 8, Ll)) : (s(), u("span", Rl, x(r(wt)(h).target), 1))
                    ])) : (s(), u("span", Il, [
                      l("span", null, x(r(O)(h)?.title || "Automation"), 1),
                      r(Ft)(h) ? (s(), u("span", Tl, " · " + x(r(Ft)(h)), 1)) : $("", !0)
                    ]))
                  ])
                ], 8, Cl),
                l("div", Ml, [
                  r(Bt)(h) ? (s(), u("div", jl, [
                    l("span", Ol, [
                      (s(!0), u(q, null, st(r(Bt)(h).dots, (rt, ut) => (s(), u("span", {
                        key: ut,
                        class: N(["kx-spark-dot", `kx-spark-dot--${rt}`])
                      }, null, 2))), 128))
                    ]),
                    l("span", Fl, x(r(Bt)(h).label), 1)
                  ])) : $("", !0),
                  He(h) ? (s(), u("div", Bl, x(He(h)), 1)) : $("", !0)
                ]),
                l("div", Nl, [
                  l("div", Ul, [
                    z(r(Ie), {
                      severity: r(Hn)(r(ot)(h).kind),
                      class: "kx-badge kx-tag-sm"
                    }, {
                      default: W(() => [
                        r(ot)(h).kind === "live" ? (s(), U(r(F), {
                          key: 0,
                          icon: "tabler:loader-2",
                          class: "spin",
                          "aria-hidden": "true"
                        })) : $("", !0),
                        Q(" " + x(r(ot)(h).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ]),
                  l("div", Hl, [
                    r(xt)(h) && !r(mt)(h) && !r(H)(h) ? (s(), U(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      class: "kx-run-btn",
                      "data-testid": "row-run-now",
                      disabled: !!h.deleting_at || p.value === h.id,
                      "aria-label": `Run ${r(T)(h)} now`,
                      title: "Run now",
                      label: "Run",
                      onClick: (rt) => co(h)
                    }, {
                      icon: W(({ class: rt }) => [
                        z(r(F), {
                          icon: "tabler:player-play-filled",
                          "aria-hidden": "true",
                          class: N(rt)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["disabled", "aria-label", "onClick"])) : $("", !0),
                    (r(kt)(h, "pause") || r(kt)(h, "resume")) && !r(H)(h) ? (s(), U(r(Z), {
                      key: 1,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      disabled: !!h.deleting_at || p.value === h.id,
                      "aria-label": `${r(mt)(h) ? "Resume" : "Pause"} ${r(T)(h)}`,
                      title: r(mt)(h) ? "Resume" : "Pause",
                      label: r(mt)(h) ? "Resume" : void 0,
                      onClick: (rt) => uo(h)
                    }, {
                      icon: W(({ class: rt }) => [
                        z(r(F), {
                          icon: r(mt)(h) ? "tabler:player-play-filled" : "tabler:player-pause",
                          "aria-hidden": "true",
                          class: N(rt)
                        }, null, 8, ["icon", "class"])
                      ]),
                      _: 2
                    }, 1032, ["disabled", "aria-label", "title", "label", "onClick"])) : $("", !0),
                    z(Tn, {
                      items: r(k)(h),
                      name: r(T)(h),
                      busy: !!h.deleting_at || p.value === h.id,
                      onSelect: (rt) => Ve(h, rt)
                    }, null, 8, ["items", "name", "busy", "onSelect"])
                  ])
                ]),
                h.deleting_at || r(it)(h) || r(d)(h).length || r(L)(h).length ? (s(), u("div", Vl, [
                  z(hr, {
                    state: h,
                    onRetry: (rt) => We(h)
                  }, null, 8, ["state", "onRetry"]),
                  r(it)(h) ? (s(), u("div", {
                    key: 0,
                    class: N(["kx-rowmsg", `kx-rowmsg-${r(it)(h)?.tone}`])
                  }, [
                    z(r(F), {
                      icon: r(it)(h)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("span", {
                      class: "kx-rowmsg-txt",
                      title: r(it)(h)?.text
                    }, x(r(it)(h)?.text), 9, Kl),
                    r(it)(h)?.tone === "error" && r(I)(h) ? (s(), U(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "danger",
                      outlined: "",
                      size: "small",
                      class: "kx-recover",
                      "data-testid": "row-recover",
                      "aria-label": `Recover ${r(T)(h)}`,
                      disabled: !!h.deleting_at || p.value === h.id,
                      label: "Recover",
                      onClick: (rt) => Ke(h)
                    }, {
                      icon: W(({ class: rt }) => [
                        z(r(F), {
                          icon: "tabler:rotate-clockwise-2",
                          "aria-hidden": "true",
                          class: N(rt)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
                  ], 2)) : $("", !0),
                  z(Ja, {
                    face: r(L)(h),
                    detail: r(d)(h)
                  }, null, 8, ["face", "detail"])
                ])) : $("", !0)
              ], 2))), 128))
            ]))
          ], 8, kl))), 128))
        ])) : (s(), u("div", hl, [
          _[13] || (_[13] = l("div", { class: "kx-empty-title" }, "No matches", -1)),
          _[14] || (_[14] = l("div", { class: "kx-empty-sub" }, "No automations match the current filters.", -1)),
          ro() ? (s(), U(r(Z), {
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
            z(r(F), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[11] || (_[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[12] || (_[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ], 544)),
      r(Et) ? (s(), U(Vs, {
        key: 3,
        automation: r(Et),
        listing: a.value,
        type: r(ve),
        "initial-tab": G.value,
        "tab-nonce": J.value,
        busy: p.value === r(Et).id,
        "modal-open": !!ht.value || !!Ct.value || r(Rt).showInstall.value,
        onClose: io,
        onAction: so,
        onRecover: lo,
        onChanged: r(Nt),
        onNavigate: Ue
      }, null, 8, ["automation", "listing", "type", "initial-tab", "tab-nonce", "busy", "modal-open", "onChanged"])) : $("", !0),
      z(Va, {
        flow: r(Rt),
        "component-mode": $t.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      Ct.value ? (s(), U(r(ue), {
        key: 4,
        visible: !!Ct.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(T)(Ct.value)}`,
        "onUpdate:visible": _[5] || (_[5] = (S) => {
          S || Ne();
        })
      }, {
        header: W(() => [
          l("span", Wl, [
            z(r(F), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", ql, [
            l("span", Gl, "Share " + x(r(T)(Ct.value)), 1),
            at((s(), u("span", Yl, [
              Q(x(r(O)(Ct.value)?.title || "Automation"), 1)
            ])), [
              [r(St)]
            ])
          ])
        ]),
        default: W(() => [
          l("div", Zl, [
            z(ze, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: Qn(Ct.value),
              onClose: Ne,
              onChange: r(Nt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      ht.value ? (s(), U(r(ue), {
        key: 5,
        visible: !!ht.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": _[7] || (_[7] = (S) => {
          S || (ht.value = null);
        })
      }, {
        footer: W(() => [
          z(r(Z), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Ut.value,
            onClick: _[6] || (_[6] = (S) => ht.value = null)
          }, null, 8, ["disabled"]),
          z(r(Z), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Ut.value,
            disabled: Ut.value,
            onClick: bo
          }, {
            icon: W(({ class: S }) => [
              z(r(F), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(S)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: W(() => [
          l("div", Xl, [
            l("p", null, [
              _[17] || (_[17] = Q(" Delete ", -1)),
              l("strong", null, x(r(T)(ht.value)), 1),
              _[18] || (_[18] = Q("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            xe(ht.value).length ? (s(), u("div", Jl, [
              (s(!0), u(q, null, st(xe(ht.value), (S) => (s(), u("label", {
                key: S.key,
                class: "kx-delopt"
              }, [
                at(l("input", {
                  "onUpdate:modelValue": (h) => ee.value[S.key] = h,
                  type: "checkbox"
                }, null, 8, Ql), [
                  [mn, ee.value[S.key]]
                ]),
                l("span", tu, [
                  l("span", eu, x(S.title || S.key), 1),
                  S.description ? (s(), u("span", nu, x(S.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            It.value ? (s(), u("div", ou, x(It.value), 1)) : $("", !0)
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
//# sourceMappingURL=lazy-mount-DfLZuY0G.js.map
