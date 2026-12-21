import { B as Ct, b as Be, s as Fe, c as Ft, f as wt, R as Ne, d as Ue, L as Rn, e as xt, v as Dt, g as Mn, U as jn, I as Se, h as Tn, r as He, i as On, j as Bn, k as Fn, C as Nn, m as Un, S as Hn, _ as Vn, x as re, n as Kn, u as qn, a as Wn, o as Yn, P as Zn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as c, mergeProps as B, renderSlot as et, createTextVNode as Q, toDisplayString as C, resolveComponent as Vt, resolveDirective as Ve, withDirectives as st, createBlock as U, resolveDynamicComponent as Kt, withCtx as N, createCommentVNode as $, normalizeClass as q, createElementVNode as l, defineComponent as yt, computed as A, withModifiers as ae, Fragment as K, createVNode as D, unref as r, watch as vt, onBeforeUnmount as me, Transition as Gn, isRef as Xn, vModelText as ue, renderList as ut, vModelCheckbox as Ke, vModelDynamic as Jn, ref as j, nextTick as ie } from "vue";
import { s as Qn, a as to, b as eo } from "./index-BSqkwqpC.js";
import { on as qe, api as mt, host as de, loadByTagName as no } from "@wippy-fe/proxy";
import { Icon as T } from "@iconify/vue";
import { e as lt, _ as qt } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { i as We, a as oo, e as ro, b as ao, f as io, d as Pe, v as so, c as lo, u as uo } from "./install-form-6s2z0ljk.js";
import { _ as co } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { r as bo } from "./principals-Bury5BH3.js";
var po = `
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
`, fo = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Fe(n.value) && String(n.value).length === 1,
      "p-badge-dot": Be(n.value) && !o.$slots.default,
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
}, mo = Ct.extend({
  name: "badge",
  style: po,
  classes: fo
}), go = {
  name: "BaseBadge",
  extends: Ft,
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
  style: mo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Rt(t) {
  "@babel/helpers - typeof";
  return Rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Rt(t);
}
function ze(t, e, n) {
  return (e = vo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vo(t) {
  var e = ho(t, "string");
  return Rt(e) == "symbol" ? e : e + "";
}
function ho(t, e) {
  if (Rt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Rt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ye = {
  name: "Badge",
  extends: go,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return wt(ze(ze({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, yo = ["data-p"];
function ko(t, e, n, o, i, a) {
  return s(), c("span", B({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [et(t.$slots, "default", {}, function() {
    return [Q(C(t.value), 1)];
  })], 16, yo);
}
Ye.render = ko;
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
function Mt(t) {
  "@babel/helpers - typeof";
  return Mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Mt(t);
}
function pt(t, e, n) {
  return (e = xo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function xo(t) {
  var e = wo(t, "string");
  return Mt(e) == "symbol" ? e : e + "";
}
function wo(t, e) {
  if (Mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Mt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var $o = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", pt(pt(pt(pt(pt(pt(pt(pt(pt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", pt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, Co = Ct.extend({
  name: "button",
  style: _o,
  classes: $o
}), So = {
  name: "BaseButton",
  extends: Ft,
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
  style: Co,
  provide: function() {
    return {
      $pcButton: this,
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
function tt(t, e, n) {
  return (e = Po(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Po(t) {
  var e = zo(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function zo(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var X = {
  name: "Button",
  extends: So,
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
      return Be(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return wt(tt(tt(tt(tt(tt(tt(tt(tt(tt(tt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return wt(tt(tt({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return wt(tt(tt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Qn,
    Badge: Ye
  },
  directives: {
    ripple: Ne
  }
}, Do = ["data-p"], Ao = ["data-p"];
function Eo(t, e, n, o, i, a) {
  var g = Vt("SpinnerIcon"), p = Vt("Badge"), _ = Ve("ripple");
  return t.asChild ? et(t.$slots, "default", {
    key: 1,
    class: q(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : st((s(), U(Kt(t.as), B({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: N(function() {
      return [et(t.$slots, "default", {}, function() {
        return [t.loading ? et(t.$slots, "loadingicon", B({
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
        }) : et(t.$slots, "icon", B({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), c("span", B({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, Do)) : $("", !0)];
        }), t.label ? (s(), c("span", B({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), C(t.label), 17, Ao)) : $("", !0), t.badge ? (s(), U(p, {
          key: 3,
          value: t.badge,
          class: q(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : $("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[_]]);
}
X.render = Eo;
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
`, Io = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Ro = Ct.extend({
  name: "progressspinner",
  style: Lo,
  classes: Io
}), Mo = {
  name: "BaseProgressSpinner",
  extends: Ft,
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
  style: Ro,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ze = {
  name: "ProgressSpinner",
  extends: Mo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, jo = ["fill", "stroke-width"];
function To(t, e, n, o, i, a) {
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
  }, t.ptm("circle")), null, 16, jo)], 16))], 16);
}
Ze.render = To;
const Oo = { key: 0 }, Bo = /* @__PURE__ */ yt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = A(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, i) => t.state.deleting_at ? (s(), c("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = ae(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = ae(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), c(K, { key: 0 }, [
        l("span", null, [
          i[3] || (i[3] = Q("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), c("span", Oo, ": " + C(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        D(r(X), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = ae((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), c(K, { key: 1 }, [
        D(r(Ze), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), At = "data-kx-cut-title";
function Fo(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function se(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Fo(t))
    t.hasAttribute(At) || t.setAttribute(At, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(At)) {
    const o = t.getAttribute(At) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(At);
  }
}
const Wt = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => se(t, n.text)), n.observer.observe(t)), se(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), se(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
function Et(t) {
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
  for (const [o, i] of Object.entries(t))
    n[o] = No(e[o], i);
  return n;
}
function Ge(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Et(t) ? t : {}, i = [
    o,
    Et(o.data) ? o.data : null,
    Et(o.payload) ? o.payload : null,
    Et(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), p = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!p.startsWith("component.") || p === "component.")) continue;
    } else if (g && g !== e || !g && p !== `component.${e}`) continue;
    const _ = g || e || p.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: _, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: _ } : {
      event: "component.meta.changed",
      component_id: _,
      meta: Uo(Et(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function Ho(t, e, n) {
  const o = Ge(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Vo(t, e) {
  const n = Ge(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Ko(t, e, n) {
  if (!t) return null;
  const o = qe(`component.${t}`, (i) => {
    const a = Ho(i, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function qo(t, e, n, o) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function g(b, y) {
    const v = t.value.find((F) => e(F) === b), m = a.get(b), d = y?.job_id || m?.state.deletion_job_id || v?.deletion_job_id, S = m ? m.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((m || v?.deleting_at) && d === S || d && m?.superseded.has(d)) return;
    const z = {
      deleting_at: m?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, V = new Set(m?.superseded);
    for (const F of [m?.state.deletion_job_id, v?.deletion_job_id])
      F && F !== d && V.add(F);
    a.set(b, { state: z, superseded: V }), v && (Object.assign(v, z), v.deletion_job = void 0);
  }
  const p = vt(() => t.value, (b, y = []) => {
    const v = b.filter((m) => !i.has(e(m)));
    for (const m of y)
      i.has(e(m)) || v.some((d) => e(d) === e(m)) || m.deleting_at && o?.(e(m));
    if (v.length !== b.length) {
      t.value = v;
      return;
    }
    for (const m of b) {
      m.deleting_at && m.deletion_job === void 0 && !y.includes(m) && (m.deletion_job = null);
      const d = a.get(e(m));
      if (d) {
        const z = m.deletion_job_id;
        m.deleting_at && z && z !== d.state.deletion_job_id && !d.superseded.has(z) && (d.state.deletion_job_id && d.superseded.add(d.state.deletion_job_id), d.state.deletion_job_id = z), z !== d.state.deletion_job_id && (m.deletion_job = void 0), Object.assign(m, d.state);
      }
      const S = y.find((z) => e(z) === e(m));
      m.deletion_job === void 0 && S?.deletion_job_id === m.deletion_job_id && (m.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), _ = qe("@message", (b) => {
    const y = Vo(b);
    if (!y) return;
    const v = t.value.find((m) => e(m) === y.component_id);
    y.event === "component.deleted" ? (v && !i.has(y.component_id) && o?.(y.component_id), i.add(y.component_id), a.delete(y.component_id), t.value = t.value.filter((m) => e(m) !== y.component_id)) : v && g(y.component_id, { job_id: y.deletion_job_id });
  });
  return me(() => {
    p(), typeof _ == "function" && _();
  }), { acceptDeletion: g };
}
var Xe = {
  name: "WindowMaximizeIcon",
  extends: Ue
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
    if (typeof t == "string") return ce(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ce(t, e) : void 0;
  }
}
function Go(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Xo(t) {
  if (Array.isArray(t)) return ce(t);
}
function ce(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Jo(t, e, n, o, i, a) {
  return s(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Wo(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = Jo;
var Je = {
  name: "WindowMinimizeIcon",
  extends: Ue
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
    if (typeof t == "string") return be(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? be(t, e) : void 0;
  }
}
function nr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function or(t) {
  if (Array.isArray(t)) return be(t);
}
function be(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function rr(t, e, n, o, i, a) {
  return s(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Qo(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Je.render = rr;
var ar = Ct.extend({
  name: "focustrap-directive"
}), ir = Mn.extend({
  style: ar
});
function Tt(t) {
  "@babel/helpers - typeof";
  return Tt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Tt(t);
}
function De(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ae(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? De(Object(n), !0).forEach(function(o) {
      sr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : De(Object(n)).forEach(function(o) {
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
  return Tt(e) == "symbol" ? e : e + "";
}
function ur(t, e) {
  if (Tt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Tt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var dr = ir.extend("focustrap", {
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
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(p) {
        p.forEach(function(_) {
          if (_.type === "childList" && !e.contains(document.activeElement)) {
            var b = function(v) {
              var m = Se(v) ? Se(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : Dt(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Dt(v);
              return Fe(m) ? m : v.nextSibling && b(v.nextSibling);
            };
            xt(b(_.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(p) {
        return a && a(p);
      }, e.$_pfocustrap_focusoutlistener = function(p) {
        return g && g(p);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: Ae(Ae({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, g = o.firstFocusableSelector, p = g === void 0 ? "" : g, _ = o.autoFocus, b = _ === void 0 ? !1 : _, y = Dt(e, "[autofocus]".concat(this.getComputedSelector(a)));
      b && !y && (y = Dt(e, this.getComputedSelector(p))), xt(y);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Dt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      xt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Rn(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      xt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, a = i.tabIndex, g = a === void 0 ? 0 : a, p = i.firstFocusableSelector, _ = p === void 0 ? "" : p, b = i.lastFocusableSelector, y = b === void 0 ? "" : b, v = function(z) {
        return jn("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: z?.bind(o)
        });
      }, m = v(this.onFirstHiddenElementFocus), d = v(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = _, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = y, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
    }
  }
});
function Ee() {
  On({
    variableName: He("scrollbar.width").name
  });
}
function Le() {
  Tn({
    variableName: He("scrollbar.width").name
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
}, fr = Ct.extend({
  name: "dialog",
  style: cr,
  classes: pr,
  inlineStyles: br
}), mr = {
  name: "BaseDialog",
  extends: Ft,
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
}, It = {
  name: "Dialog",
  extends: mr,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && re.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && re.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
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
      this.autoZIndex && re.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && xt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Ee() : Le());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ee();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Le();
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
          var o = Fn(e.container), i = Nn(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, p = e.container.getBoundingClientRect(), _ = p.left + a, b = p.top + g, y = Un(), v = getComputedStyle(e.container), m = parseFloat(v.marginLeft), d = parseFloat(v.marginTop);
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
      return wt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Ne,
    focustrap: dr
  },
  components: {
    Button: X,
    Portal: Bn,
    WindowMinimizeIcon: Je,
    WindowMaximizeIcon: Xe,
    TimesIcon: to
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
function Ie(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Re(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ie(Object(n), !0).forEach(function(o) {
      gr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ie(Object(n)).forEach(function(o) {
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
  return Ot(e) == "symbol" ? e : e + "";
}
function hr(t, e) {
  if (Ot(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ot(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var yr = ["data-p"], kr = ["aria-labelledby", "aria-modal", "data-p"], _r = ["id"], xr = ["data-p"];
function wr(t, e, n, o, i, a) {
  var g = Vt("Button"), p = Vt("Portal"), _ = Ve("focustrap");
  return s(), U(p, {
    appendTo: t.appendTo
  }, {
    default: N(function() {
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
      }, t.ptm("mask")), [D(Gn, B({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: N(function() {
          return [t.visible ? st((s(), c("div", B({
            key: 0,
            ref: a.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": a.dataP
          }, t.ptmi("root")), [t.$slots.container ? et(t.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(y) {
              return a.maximize(y);
            },
            initDragCallback: a.initDrag
          }) : (s(), c(K, {
            key: 1
          }, [t.showHeader ? (s(), c("div", B({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [et(t.$slots, "header", {
            class: q(t.cx("title"))
          }, function() {
            return [t.header ? (s(), c("span", B({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), C(t.header), 17, _r)) : $("", !0)];
          }), l("div", B({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? et(t.$slots, "maximizebutton", {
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
              icon: N(function(b) {
                return [et(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(Kt(a.maximizeIconComponent), B({
                    class: [b.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? et(t.$slots, "closebutton", {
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
              icon: N(function(b) {
                return [et(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(Kt(t.closeIcon ? "span" : "TimesIcon"), B({
                    class: [t.closeIcon, b.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), l("div", B({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, Re(Re({}, t.contentProps), t.ptm("content"))), [et(t.$slots, "default")], 16, xr), t.footer || t.$slots.footer ? (s(), c("div", B({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [et(t.$slots, "footer", {}, function() {
            return [Q(C(t.footer), 1)];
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
It.render = wr;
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
}, Sr = Ct.extend({
  name: "tag",
  style: $r,
  classes: Cr
}), Pr = {
  name: "BaseTag",
  extends: Ft,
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
function Bt(t) {
  "@babel/helpers - typeof";
  return Bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Bt(t);
}
function zr(t, e, n) {
  return (e = Dr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Dr(t) {
  var e = Ar(t, "string");
  return Bt(e) == "symbol" ? e : e + "";
}
function Ar(t, e) {
  if (Bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ge = {
  name: "Tag",
  extends: Pr,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return wt(zr({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Er = ["data-p"];
function Lr(t, e, n, o, i, a) {
  return s(), c("span", B({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(Kt(t.$slots.icon), B({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), c("span", B({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : $("", !0), t.value != null || t.$slots.default ? et(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", B({
      class: t.cx("label")
    }, t.ptm("label")), C(t.value), 17)];
  }) : $("", !0)], 16, Er);
}
ge.render = Lr;
function Ir(t) {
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
  const n = Ir(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, p = 6e4, _ = 60 * p, b = 24 * _, y = 30 * b, v = 365 * b, m = o - n;
  if (g && m < 0) {
    const z = -m;
    return z < p ? "in <1m" : z < _ ? `in ${Math.floor(z / p)}m` : z < b ? `in ${Math.floor(z / _)}h` : `in ${Math.floor(z / b)}d`;
  }
  const d = Math.max(0, m);
  if (d < p) return "just now";
  const S = i ? " ago" : "";
  return d < _ ? `${Math.floor(d / p)}m${S}` : d < b ? `${Math.floor(d / _)}h${S}` : a === "year" ? d < y ? `${Math.floor(d / b)}d${S}` : d < v ? `${Math.floor(d / y)}mo${S}` : `${Math.floor(d / v)}y${S}` : `${Math.floor(d / b)}d${S}`;
}
const Rr = "create";
function Mr(t) {
  const [e, n, o, ...i] = (t ?? "").split("/");
  if (e !== Rr || !n || o === "" || i.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: We(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function pe(t) {
  return String(t.description || "").trim();
}
function Qe(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function tn(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function fe(t) {
  return Qe(t?.component?.create_ui);
}
function jr(t) {
  return tn(t?.component?.create_ui);
}
function ve(t) {
  return Qe(t?.component?.manage_ui);
}
function en(t) {
  return tn(t?.component?.manage_ui);
}
function nn(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let Me = 0;
function Tr(t) {
  t && (Me += 1, t.setAttribute("submit-nonce", String(Me)));
}
const Or = { class: "kx-modal-head-icon" }, Br = { class: "kx-modal-head-text" }, Fr = { class: "kx-modal-head-title" }, Nr = { class: "kx-modal-head-sub" }, Ur = {
  key: 0,
  class: "kx-2p-l"
}, Hr = { class: "kx-cat-search" }, Vr = {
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
}, ca = /* @__PURE__ */ yt({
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
      installing: p,
      customSaving: _,
      installError: b,
      customInstallHost: y,
      installSearchInput: v,
      typeSearch: m,
      filteredTypes: d,
      chooseType: S,
      closeInstall: z,
      focusInstallDialog: V,
      onCreate: F
    } = e.flow;
    return (nt, Z) => (s(), U(r(It), {
      visible: r(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: q(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Z[1] || (Z[1] = (R) => {
        R || r(z)();
      }),
      onShow: r(V)
    }, {
      header: N(() => [
        l("span", Or, [
          D(r(T), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", Br, [
          l("span", Fr, C(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          st((s(), c("span", Nr, [...Z[2] || (Z[2] = [
            Q("Configure an automation.", -1)
          ])])), [
            [r(Wt)]
          ])
        ])
      ]),
      footer: N(() => [
        r(b) ? (s(), c("div", da, C(r(b)), 1)) : $("", !0),
        D(r(X), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(p) || r(_),
          onClick: r(z)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), U(r(X), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(p) || r(_) ? "Creating…" : "Create",
          loading: r(p) || r(_),
          disabled: r(p) || r(_),
          onClick: r(F)
        }, {
          icon: N(({ class: R }) => [
            D(r(T), {
              icon: "tabler:plus",
              class: q(R),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: N(() => [
        l("div", {
          class: q(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), c("div", Ur, [
            l("div", Hr, [
              D(r(T), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              st(l("input", {
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": Z[0] || (Z[0] = (R) => Xn(m) ? m.value = R : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [ue, r(m)]
              ])
            ]),
            r(d).length ? (s(), c("div", Kr, [
              (s(!0), c(K, null, ut(r(d), (R) => (s(), c("button", {
                key: R.id,
                class: q(["kx-cat-card", r(a)?.id === R.id && "sel"]),
                onClick: (H) => r(S)(R)
              }, [
                l("span", Wr, [
                  D(r(T), {
                    icon: R.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Yr, [
                  l("span", Zr, C(R.title || R.name), 1),
                  r(pe)(R) ? st((s(), c("span", Gr, [
                    Q(C(r(pe)(R)), 1)
                  ])), [
                    [r(Wt)]
                  ]) : $("", !0)
                ]),
                D(r(T), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, qr))), 128))
            ])) : (s(), c("div", Vr, "No setups match “" + C(r(m)) + "”.", 1))
          ])) : $("", !0),
          l("div", Xr, [
            r(n) ? (s(), c("div", Jr, "Setup")) : $("", !0),
            l("div", Qr, [
              r(a) ? (s(), c(K, { key: 1 }, [
                r(fe)(r(a)) ? (s(), c("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: y,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), c("div", na, [
                  (s(!0), c(K, null, ut(r(o), ([R, H]) => (s(), c("label", {
                    key: R,
                    class: "kx-field"
                  }, [
                    l("span", oa, [
                      Q(C(H.title || R) + " ", 1),
                      r(oo)(r(a), R) ? (s(), c("span", ra, "*")) : $("", !0)
                    ]),
                    H.enum ? (s(), U(r(eo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(g)[R],
                      options: r(ro)(r(a), R, H),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": H.title || R,
                      "onUpdate:modelValue": (Y) => r(g)[R] = Y
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : H.type === "boolean" ? st((s(), c("input", {
                      key: 1,
                      "onUpdate:modelValue": (Y) => r(g)[R] = Y,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, aa)), [
                      [Ke, r(g)[R]]
                    ]) : H.type === "number" || H.type === "integer" ? st((s(), c("input", {
                      key: 2,
                      "onUpdate:modelValue": (Y) => r(g)[R] = Y,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ia)), [
                      [
                        ue,
                        r(g)[R],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : st((s(), c("input", {
                      key: 3,
                      "onUpdate:modelValue": (Y) => r(g)[R] = Y,
                      class: "kx-input",
                      type: r(ao)(H),
                      placeholder: H.description || ""
                    }, null, 8, sa)), [
                      [Jn, r(g)[R]]
                    ]),
                    H.description && !(H.type !== "boolean" && !H.enum) ? (s(), c("span", la, C(H.description), 1)) : H.description && H.enum ? (s(), c("span", ua, C(H.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (s(), c("div", ea, "This automation needs no configuration."))
              ], 64)) : (s(), c("p", ta, "Select an automation type to configure it."))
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
}, ga = { class: "kx-metrics kx-metrics-detail" }, va = { class: "kx-metric-k" }, ha = ["title"], ya = /* @__PURE__ */ yt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), c(K, null, [
      t.face.length ? (s(), c("div", ba, [
        (s(!0), c(K, null, ut(t.face, (o) => (s(), c("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(T), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          l("span", pa, C(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, C(o.value), 9, fa)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (s(), c("details", ma, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", ga, [
          (s(!0), c(K, null, ut(t.detail, (o) => (s(), c("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(T), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            l("span", va, C(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, C(o.value), 9, ha)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), ka = /* @__PURE__ */ new Set(["pause", "resume"]), _a = /* @__PURE__ */ new Set(["reconfigure"]), je = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), le = {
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
function on(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function xa(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Te(t) {
  return { label: xa(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function rn(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function an(t) {
  const e = [...rn(t)], n = !!ve(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: on(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function sn(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function ln(t) {
  const e = [];
  if (t.runNow) {
    const o = le[t.runNow] || le.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (ka.has(o) || o === t.runNow || t.runNow !== "run_now" && je.has(o) || _a.has(o) || n.has(o)) continue;
    n.add(o);
    const i = t.runNow === "run_now" && je.has(o) ? { ...Te(o), group: "run" } : le[o] || Te(o);
    e.push({ method: o, ...i, kind: "call", disabled: t.requiresKeys?.includes(o) });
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
}, Da = ["data-testid", "aria-label", "disabled", "onClick"], Aa = { class: "kx-menu-item-body" }, Ea = { class: "kx-menu-item-label" }, La = { class: "kx-menu-item-desc" }, un = /* @__PURE__ */ yt({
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
    const n = t, o = e, i = j(!1), a = j(null), g = A(() => Ca(n.items));
    function p() {
      i.value = !i.value;
    }
    function _() {
      i.value = !1;
    }
    function b(y) {
      n.disabled || y.disabled || (_(), o("select", y.method));
    }
    return (y, v) => (s(), c("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      D(r(X), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: q(["kx-menu-trigger", i.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": i.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: p
      }, {
        icon: N(({ class: m }) => [
          D(r(T), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: q(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      D(co, {
        open: i.value,
        "onUpdate:open": v[0] || (v[0] = (m) => i.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: N(() => [
          l("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), c(K, null, ut(g.value, (m, d) => (s(), c(K, {
              key: m.group
            }, [
              m.label ? (s(), c("div", {
                key: 0,
                class: q(["kx-menu-group", d === 0 && "is-first"])
              }, C(m.label), 3)) : d > 0 ? (s(), c("div", za)) : $("", !0),
              (s(!0), c(K, null, ut(m.items, (S) => (s(), c("button", {
                key: S.method,
                type: "button",
                role: "menuitem",
                class: q(["kx-menu-item", [S.danger && "is-danger", S.warn && "is-warn"]]),
                "data-testid": `action-${S.method}`,
                "aria-label": r(Sa)(S, t.name),
                disabled: t.disabled || S.disabled || t.busy && S.kind === "call",
                onClick: (z) => b(S)
              }, [
                D(r(T), {
                  icon: S.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", Aa, [
                  l("span", Ea, [
                    Q(C(S.label) + " ", 1),
                    S.warn ? (s(), U(r(T), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", La, C(S.description), 1)
                ])
              ], 10, Da))), 128))
            ], 64))), 128))
          ], 8, Pa)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), Ia = {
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
}, Za = /* @__PURE__ */ yt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = j([]), a = j([]), g = j([]), p = j(""), _ = j(""), b = j(!1), y = j("");
    let v = 0;
    function m() {
      i.value = [], a.value = [], g.value = [], p.value = "", _.value = "";
    }
    function d(h) {
      return g.value.find((M) => M.type === h?.kind && M.id === h?.id)?.label || "Account unavailable";
    }
    function S(h, M) {
      const E = d(M);
      return h.evidence_status === "inferred" ? `${E} (unverified)` : E;
    }
    function z(h) {
      return h.evidence_status === "absent" ? "Account not recorded" : h.evidence_status === "unresolved" ? "Account unavailable" : S(h, h.evidence?.identity?.principal);
    }
    const V = {
      resolved: "Delivered",
      waiting: "Waiting to retry",
      retrying: "Retrying",
      uncertain: "Needs attention",
      parked: "Access needed",
      dead: "Failed"
    }, F = {
      pending: "Updating…",
      succeeded: "Accepted",
      failed: "Failed",
      superseded: "Replaced"
    };
    function nt(h, M) {
      return h[M] || "Outcome unavailable";
    }
    const Z = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function R(h) {
      return h.workflow_run ? Z[h.workflow_run.status] : nt(V, h.state);
    }
    function H(h) {
      return h.state === "dead" || h.workflow_run?.status === "failed";
    }
    function Y(h) {
      if (typeof h == "string")
        try {
          const M = new URL(h);
          if (M.protocol === "https:" || M.protocol === "http:") return M.href;
        } catch {
          return;
        }
    }
    const J = A(() => [
      ...i.value.map((h) => ({
        key: G(h),
        at: h.round_at,
        outcome: nt(V, h.state),
        account: z(h),
        role: "Run by",
        authorizer: h.evidence?.identity?.authorized_by ? S(h, h.evidence.identity.authorized_by) : void 0,
        error: at(h.error),
        workflowRun: h.workflow_run,
        sourceLink: Y(h.source_url)
      })),
      ...a.value.map((h) => ({
        key: `${h.generation}:${h.request_id}`,
        at: h.created_at,
        outcome: nt(F, h.state),
        account: h.initiation ? d({ kind: "user", id: h.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((h, M) => M.at.localeCompare(h.at) || h.key.localeCompare(M.key))), ct = A(() => {
      if (y.value || b.value && !i.value.length) return null;
      const h = [...i.value].sort((M, E) => E.round_at.localeCompare(M.round_at))[0];
      return {
        latest: h ? R(h) : null,
        failed: i.value.filter(H).length,
        more: !!p.value
      };
    });
    vt(ct, (h) => o("summary", h), { immediate: !0 });
    function G(h) {
      return JSON.stringify([h.drive_key, h.round_token, h.source_port, h.item_key, h.identity_key]);
    }
    function at(h) {
      return lt(h, typeof h == "string" ? h : "");
    }
    async function u(h, M, E = "") {
      const { data: L } = await mt.get(
        "/api/v1/automations/" + encodeURIComponent(h) + "/history",
        { params: { kind: M, page_size: 25, ...E ? { page_token: E } : {} } }
      );
      if (!L.success || L.kind !== M || !Array.isArray(L.entries)) throw new Error(L.error?.message || "Could not read execution history");
      if (L.next_page_token && L.next_page_token === E) throw new Error("History page repeats its cursor");
      return L;
    }
    async function I(h, M) {
      const E = /* @__PURE__ */ new Map();
      function L(x) {
        x && (x.kind === "user" || x.kind === "group") && E.set(x.kind + ":" + x.id, { type: x.kind, id: x.id });
      }
      for (const x of h)
        L(x.evidence?.identity?.principal), L(x.evidence?.identity?.authorized_by);
      for (const x of M)
        x.initiation && L({ kind: "user", id: x.initiation.actor_id });
      return bo([...E.values()]);
    }
    function O(h) {
      m(), y.value = lt(h, "Could not read execution history"), o("error", { message: y.value, error: h });
    }
    async function it() {
      const h = ++v, M = n.root;
      if (m(), y.value = "", b.value = !1, !!M) {
        b.value = !0;
        try {
          const [E, L] = await Promise.all([u(M, "deliveries"), u(M, "controls")]), x = await I(E.entries, L.entries);
          if (h !== v) return;
          i.value = E.entries, a.value = L.entries, g.value = x, p.value = E.next_page_token || "", _.value = L.next_page_token || "";
        } catch (E) {
          h === v && O(E);
        } finally {
          h === v && (b.value = !1);
        }
      }
    }
    async function gt() {
      if (b.value || !p.value && !_.value) return;
      const h = v, M = n.root;
      b.value = !0, y.value = "";
      try {
        const [E, L] = await Promise.all([
          p.value ? u(M, "deliveries", p.value) : null,
          _.value ? u(M, "controls", _.value) : null
        ]), x = [...i.value, ...E?.entries || []], P = [...a.value, ...L?.entries || []], dt = await I(x, P);
        if (h !== v) return;
        i.value = x, a.value = P, g.value = dt, p.value = E?.next_page_token || "", _.value = L?.next_page_token || "";
      } catch (E) {
        h === v && O(E);
      } finally {
        h === v && (b.value = !1);
      }
    }
    return vt(() => n.root, () => {
      it();
    }, { immediate: !0 }), me(() => {
      v += 1;
    }), (h, M) => (s(), c("section", Ia, [
      M[3] || (M[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      b.value ? (s(), c("p", Ra, "Loading history…")) : $("", !0),
      y.value ? (s(), c("p", Ma, C(y.value), 1)) : (s(), c(K, { key: 2 }, [
        !b.value && !J.value.length ? (s(), c("p", ja, "No history yet.")) : $("", !0),
        (s(!0), c(K, null, ut(J.value, (E) => (s(), c("article", {
          key: E.key,
          class: "kx-history-entry"
        }, [
          l("div", Ta, [
            l("time", {
              class: "kx-history-meta",
              datetime: E.at
            }, C(r(ht)(E.at, { future: !0 })), 9, Oa),
            l("span", Ba, C(E.outcome), 1)
          ]),
          l("dl", Fa, [
            l("dt", Na, C(E.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": E.role
            }, C(E.account), 9, Ua),
            E.authorizer ? (s(), c(K, { key: 0 }, [
              M[0] || (M[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", Ha, C(E.authorizer), 1)
            ], 64)) : $("", !0),
            E.workflowRun ? (s(), c(K, { key: 1 }, [
              M[1] || (M[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", Va, C(Z[E.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            E.sourceLink ? (s(), c(K, { key: 2 }, [
              M[2] || (M[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Ka, [
                l("a", {
                  href: E.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, qa)
              ])
            ], 64)) : $("", !0)
          ]),
          E.error ? (s(), c("p", Wa, C(E.error), 1)) : $("", !0),
          E.workflowRun?.error ? (s(), c("p", Ya, C(E.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        p.value || _.value ? (s(), U(r(X), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: b.value,
          onClick: gt
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function $t(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ut(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ga(t) {
  return $t(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Xa(t) {
  if (!$t(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Ut(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!$t(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Ja(t) {
  if (!$t(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Xa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!$t(e) || e.state !== "awaiting_adoption" || !Ut(e.unresolved) || !Ut(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || $t(n) && Ut(n.count) && (n.last_error === void 0 || Ga(n.last_error));
}
const dn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Zt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Ht(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function Oe(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Qa(t) {
  const e = Zt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in dn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Ht)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !Ht(i) && i.phase === "pending" && !Oe(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !Ht(i) && i.source_kind !== "reconcile");
  return o.length && o.every(Oe) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function ti(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = Zt(t);
  for (const o of n) {
    const i = dn[o.phase || ""];
    if (i) return i;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function ei(t) {
  const e = Zt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = Lt(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const a = e.reduce((g, p) => g + (p.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function Lt(t) {
  const e = Zt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Ht(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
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
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? ht(n, { future: !0 }) || n : t.type === "text" ? ai(n) : n;
}
function cn(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function si(t) {
  return cn(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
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
function bn(t) {
  return /reason/i.test(t);
}
function di(t, e) {
  return bn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && cn(e);
}
function ci(t, e) {
  const n = ri(t.label || oi(t.key));
  if (bn(t.key)) {
    const { text: a, title: g } = ui(String(e));
    return { label: n, value: a, title: g, icon: t.icon };
  }
  const { text: o, title: i } = si(ii(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function Yt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const a of t) {
    if (!a?.key || ni.has(a.key) || a.role === "subtitle") continue;
    const g = o[a.key];
    g == null || g === "" || a.hidden || a.hide_zero && g === 0 || di(a, g) === n && i.push(ci(a, g));
  }
  return i;
}
function he(t) {
  return String(t?.status || "").toLowerCase();
}
function bi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function pn(t) {
  const e = he(t);
  return e === "completed" || e === "failed";
}
function ye(t) {
  const e = he(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !bi(t.last_error);
}
function fn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? ye(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function mn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = Qa(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = he(t);
  return ye(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function gn(t) {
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
function vn(t, e) {
  const n = (t || []).find((i) => i?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function hn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, i, a;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: p } = await mt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Ja(p)) throw new Error("Invalid automation status response");
    if (e.push(...p.drives), i = p.delivery_failures, p.legacy_adoption) {
      const { state: _, unresolved: b, dependency_blocked: y } = p.legacy_adoption;
      a = { state: _, unresolved: b, dependency_blocked: y };
    }
    if (o = p.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
}
const pi = ["aria-label"], fi = { class: "kx-drawer-head" }, mi = { class: "kx-ficon" }, gi = { class: "kx-drawer-id" }, vi = ["title"], hi = { class: "kx-drawer-sub" }, yi = { class: "kx-drawer-controls" }, ki = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, _i = ["aria-selected", "data-testid", "onClick"], xi = { class: "kx-drawer-body" }, wi = {
  key: 0,
  class: "kx-dsec"
}, $i = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, Ci = { class: "kx-errcard-head" }, Si = { class: "kx-errcard-cause" }, Pi = { class: "kx-dgrid" }, zi = { class: "kx-dfact-k" }, Di = { class: "kx-dfact-v" }, Ai = {
  key: 1,
  class: "kx-dsub"
}, Ei = { class: "kx-metrics" }, Li = { class: "kx-metric-k" }, Ii = ["title"], Ri = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Mi = {
  key: 2,
  class: "kx-dnote"
}, ji = {
  key: 2,
  class: "kx-dsec"
}, Ti = { class: "kx-dgrid is-three" }, Oi = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v" }, Fi = { class: "kx-dfact" }, Ni = { class: "kx-dfact-v" }, Ui = { class: "kx-dfact" }, Hi = { class: "kx-dfact-v" }, Vi = {
  key: 0,
  class: "kx-dsub"
}, Ki = /* @__PURE__ */ yt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {}
  },
  emits: ["close", "action", "recover", "changed"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = j("overview"), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], g = A(() => n.automation.title || n.automation.id), p = A(() => n.automation.icon || n.type?.icon || "tabler:bolt"), _ = A(() => n.type?.title || "Automation"), b = A(() => n.automation.public_state), y = A(() => an(n.type)), v = A(() => ln(y.value)), m = A(() => y.value.declared.includes("status")), d = j(null);
    let S = 0;
    async function z(L) {
      const x = ++S;
      if (!L || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const P = await hn(L);
      x === S && n.automation.id === L && (d.value = P);
    }
    vt(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([L]) => {
      z(L).catch((x) => de.handleError("other", { message: String(x) }));
    }, { immediate: !0 });
    const V = A(() => mn(b.value, m.value, d.value, n.automation.availability)), F = A(() => V.value.kind === "off"), nt = A(() => pn(b.value)), Z = A(() => (y.value.declared.includes("pause") || y.value.declared.includes("resume")) && !nt.value), R = A(() => ye(b.value)), H = A(() => sn(y.value.declared)), Y = A(() => {
      if (n.automation.availability) return fn(b.value, n.automation.availability)?.text || "";
      const L = ti(d.value);
      if (L) return L;
      const x = typeof b.value?.last_error == "string" ? b.value.last_error.trim() : "";
      return R.value ? x : "";
    }), J = A(() => vn(n.type?.public_state_schema?.fields, b.value)), ct = A(() => {
      const L = n.type?.public_state_schema?.fields;
      return [...Yt(L, b.value, !1), ...Yt(L, b.value, !0)];
    }), G = A(() => {
      const L = b.value, x = [];
      J.value && x.push({ label: "When", value: J.value });
      const P = ei(d.value);
      !d.value?.legacy_adoption && L?.next_run_at && !P.some((dt) => dt.label === "Next run") && x.push({ label: "Next run", value: ht(L.next_run_at, { future: !0 }) });
      for (const dt of P)
        x.push({ label: dt.label, value: dt.time ? ht(dt.value, { future: !0 }) : dt.value });
      return x;
    }), at = A(() => {
      const L = d.value?.drives.flatMap((P) => typeof P.last_round_at == "string" ? [P.last_round_at] : []) || [], x = d.value?.delivery_failures?.last_error?.at;
      return x && L.push(x), L.sort().at(-1) || b.value?.last_run_at;
    }), u = A(() => d.value?.delivery_failures), I = j(null);
    vt(() => n.automation.id, () => {
      I.value = null;
    });
    const O = A(() => I.value ? I.value.latest || b.value?.status || "—" : u.value?.count ? "Failed delivery" : b.value?.status || "—"), it = A(() => I.value ? `${I.value.failed}${I.value.more ? "+" : ""}` : String(u.value?.count ?? 0)), gt = A(() => {
      const L = u.value?.last_error;
      return L ? `${L.code}: ${L.message}` : b.value?.last_error;
    }), h = A(() => ve(n.type)), M = A(() => nn(n.automation, n.type)), E = A(() => ({ location: en(n.type) }));
    return vt(() => n.automation.id, () => {
      i.value = "overview";
    }), (L, x) => (s(), c(K, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: x[0] || (x[0] = (P) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", fi, [
          l("span", mi, [
            D(r(T), {
              icon: p.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("div", gi, [
            l("div", {
              class: "kx-drawer-name",
              title: g.value
            }, C(g.value), 9, vi),
            l("div", hi, C(_.value), 1)
          ]),
          D(r(ge), {
            severity: r(gn)(V.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: N(() => [
              V.value.kind === "live" ? (s(), U(r(T), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : $("", !0),
              Q(" " + C(V.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          l("div", yi, [
            Z.value ? (s(), U(r(X), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${F.value ? "Resume" : "Pause"} ${g.value}`,
              title: F.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: x[1] || (x[1] = (P) => !t.automation.deleting_at && o("action", F.value ? "resume" : "pause"))
            }, {
              icon: N(({ class: P }) => [
                D(r(T), {
                  icon: F.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: q(P)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : $("", !0),
            D(un, {
              items: v.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: x[2] || (x[2] = (P) => !t.automation.deleting_at && o("action", P))
            }, null, 8, ["items", "name", "disabled"]),
            D(r(X), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: x[3] || (x[3] = (P) => o("close"))
            }, {
              icon: N(({ class: P }) => [
                D(r(T), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: q(P)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        l("nav", ki, [
          (s(), c(K, null, ut(a, (P) => l("button", {
            key: P.id,
            type: "button",
            role: "tab",
            class: q(["kx-drawer-tab", i.value === P.id && "is-active"]),
            "aria-selected": i.value === P.id,
            "data-testid": `drawer-tab-${P.id}`,
            onClick: (dt) => i.value = P.id
          }, [
            D(r(T), {
              icon: P.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Q(" " + C(P.label), 1)
          ], 10, _i)), 64))
        ]),
        l("div", xi, [
          i.value === "overview" ? (s(), c("section", wi, [
            Y.value ? (s(), c("div", $i, [
              l("div", Ci, [
                D(r(T), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, C(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", Si, C(Y.value), 1),
              H.value ? (s(), U(r(X), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: x[4] || (x[4] = (P) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: N(({ class: P }) => [
                  D(r(T), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: q(P)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", Pi, [
              (s(!0), c(K, null, ut(G.value, (P) => (s(), c("div", {
                key: P.label,
                class: "kx-dfact"
              }, [
                l("span", zi, C(P.label), 1),
                l("strong", Di, C(P.value), 1)
              ]))), 128))
            ]),
            ct.value.length ? (s(), c("div", Ai, [
              x[10] || (x[10] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", Ei, [
                (s(!0), c(K, null, ut(ct.value, (P) => (s(), c("span", {
                  key: P.label,
                  class: "kx-metric"
                }, [
                  P.icon ? (s(), U(r(T), {
                    key: 0,
                    icon: P.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", Li, C(P.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: P.title
                  }, C(P.value), 9, Ii)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : i.value === "config" ? (s(), c("section", Ri, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(qt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: x[5] || (x[5] = (P) => o("changed"))
            }, null, 8, ["attrs"])) : $("", !0),
            h.value && !t.automation.deleting_at ? (s(), U(qt, {
              key: 1,
              class: "kx-manage-host",
              tag: h.value,
              config: M.value,
              meta: E.value,
              onChange: x[6] || (x[6] = (P) => o("changed")),
              onClose: x[7] || (x[7] = (P) => i.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (s(), c("div", Mi, "This automation type declares no settings view."))
          ])) : (s(), c("section", ji, [
            l("div", Ti, [
              l("div", Oi, [
                x[11] || (x[11] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                l("strong", Bi, C(at.value ? r(ht)(at.value, { future: !0 }) : "Never"), 1)
              ]),
              l("div", Fi, [
                x[12] || (x[12] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                l("strong", Ni, C(O.value), 1)
              ]),
              l("div", Ui, [
                x[13] || (x[13] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                l("strong", Hi, C(it.value), 1)
              ])
            ]),
            typeof gt.value == "string" && gt.value.trim() ? (s(), c("div", Vi, [
              x[14] || (x[14] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: q(["kx-dmsg", R.value || u.value?.count ? "is-err" : "is-ok"])
              }, C(gt.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Za, {
              key: 1,
              root: t.automation.id,
              onSummary: x[8] || (x[8] = (P) => I.value = P),
              onError: x[9] || (x[9] = (P) => r(de).handleError("other", { message: P.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ])
      ], 8, pi)
    ], 64));
  }
});
function qi(t) {
  const e = j(!1), n = j(null), o = j({}), i = j(!1), a = j(!1), g = j(""), p = j(null), _ = j(null);
  let b = null;
  const y = j(""), v = A(() => t.types.value.filter(
    (u) => u.installable !== !1 && Object.entries(t.inputPreset.value).every(([I, O]) => {
      const it = u.inputs?.properties?.[I];
      return !!it && (!it.enum || typeof O == "string" && it.enum.includes(O));
    })
  )), m = A(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = A(() => n.value ? io(n.value).filter(([u]) => !(u in t.inputPreset.value)) : []), S = A(() => {
    const u = y.value.trim().toLowerCase();
    return u ? v.value.filter(
      (I) => (I.title || "").toLowerCase().includes(u) || (I.name || "").toLowerCase().includes(u) || pe(I).toLowerCase().includes(u)
    ) : v.value;
  });
  function z(u) {
    J(), y.value = "", n.value = u || null, o.value = u ? { ...Pe(u), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, ie(Z);
  }
  function V(u) {
    J(), n.value = u, o.value = { ...Pe(u), ...t.inputPreset.value }, g.value = "", ie(Z);
  }
  function F() {
    J(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function nt() {
    !m.value || n.value || ie(() => _.value?.focus({ preventScroll: !0 }));
  }
  async function Z() {
    const u = n.value, I = fe(u);
    if (!(!I || !u || !p.value))
      try {
        if (await no(I, { timeoutMs: 8e3 }), n.value?.id !== u.id || !p.value) return;
        const O = document.createElement(I);
        O.setAttribute("type-id", u.id), O.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && O.setAttribute("parent-id", t.effectiveParentId.value), O.setAttribute("embedded", "true"), O.addEventListener("automation-installed", Y), O.addEventListener("submit-state", R), p.value.innerHTML = "", p.value.appendChild(O), b = O;
      } catch (O) {
        const it = jr(u);
        g.value = `Failed to load setup UI (${I}${it ? ` at ${it}` : ""}): ` + (O instanceof Error ? O.message : String(O));
      }
  }
  function R(u) {
    a.value = !!u.detail?.saving;
  }
  function H() {
    fe(n.value) ? Tr(b) : at();
  }
  async function Y(u) {
    const I = u.detail;
    if (I?.success === !1) {
      g.value = I?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: I?.id });
      return;
    }
    F(), await t.reload();
  }
  function J() {
    b && (b.removeEventListener("automation-installed", Y), b.removeEventListener("submit-state", R), b.remove(), b = null), p.value && (p.value.innerHTML = "");
  }
  function ct() {
    const u = t.preferredTypeId.value;
    return u ? v.value.find((I) => I.id === u) : void 0;
  }
  function G() {
    z(ct());
  }
  async function at() {
    const u = n.value;
    if (!u) return;
    const I = so(u, o.value);
    if (I) {
      g.value = I;
      return;
    }
    i.value = !0, g.value = "";
    try {
      const { data: O } = await mt.post("/api/v1/automations", {
        type: u.id,
        input: lo(u, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (O?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: O.id });
          return;
        }
        F(), await t.reload();
      } else
        g.value = lt({ response: { data: O } }, "install failed");
    } catch (O) {
      g.value = lt(O, "install failed");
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
    customInstallHost: p,
    installSearchInput: _,
    typeSearch: y,
    filteredTypes: S,
    openInstall: z,
    openPreferredInstall: G,
    chooseType: V,
    closeInstall: F,
    focusInstallDialog: nt,
    onCreate: H,
    unmountCustomInstallUi: J
  };
}
function Wi({ automations: t, types: e, query: n, drawerId: o }) {
  const i = A(() => {
    const u = {};
    for (const I of e.value) u[I.id] = I;
    return u;
  }), a = A(() => {
    const u = n.value.trim().toLowerCase();
    return u ? t.value.filter(
      (I) => (I.title || "").toLowerCase().includes(u) || (I.description || "").toLowerCase().includes(u) || (I.type || "").toLowerCase().includes(u)
    ) : t.value;
  });
  function g(u) {
    return u.title || u.id;
  }
  function p(u) {
    return u.type ? i.value[u.type] : void 0;
  }
  function _(u) {
    return u.icon ? u.icon : p(u)?.icon || "tabler:bolt";
  }
  function b(u) {
    return rn(p(u));
  }
  function y(u, I) {
    return b(u).has(I);
  }
  function v(u) {
    return on(b(u));
  }
  function m(u) {
    return ln(an(p(u)));
  }
  function d(u) {
    return sn(b(u));
  }
  function S(u) {
    return ve(p(u));
  }
  function z(u) {
    return en(p(u));
  }
  function V(u) {
    return u ? nn(u, p(u)) : {};
  }
  function F(u) {
    return u.public_state;
  }
  function nt(u) {
    return Yt(p(u)?.public_state_schema?.fields, F(u), !1);
  }
  function Z(u) {
    return Yt(p(u)?.public_state_schema?.fields, F(u), !0);
  }
  function R(u) {
    return pn(F(u));
  }
  function H(u) {
    return fn(F(u), u.availability);
  }
  function Y(u) {
    return mn(F(u), y(u, "status"), u.drive_status, u.availability);
  }
  function J(u) {
    return Y(u).kind === "off";
  }
  function ct(u) {
    return vn(p(u)?.public_state_schema?.fields, F(u));
  }
  const G = A(() => t.value.find((u) => u.id === o.value) || null), at = A(() => G.value ? p(G.value) : void 0);
  return {
    typeById: i,
    filtered: a,
    pretty: g,
    typeFor: p,
    iconFor: _,
    declaredActions: b,
    hasAction: y,
    runNowFor: v,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: S,
    manageLocation: z,
    manageConfig: V,
    statusFor: F,
    metrics: nt,
    detailMetrics: Z,
    isTerminal: R,
    rowMessage: H,
    statusOf: Y,
    isPaused: J,
    subtitleLine: ct,
    drawerAutomation: G,
    drawerType: at
  };
}
function Yi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function g(v, m) {
    const d = m.meta, S = t.value.find((z) => z.id === v);
    S && (S.public_state = { ...S.public_state || {}, ...d }, typeof d.title == "string" && (S.title = d.title), typeof d.comment == "string" && (S.description = d.comment), p(v).catch((z) => de.handleError("other", { message: String(z) })));
  }
  async function p(v) {
    if (!t.value.some((z) => z.id === v && z.drive_status)) return;
    const m = Symbol(v);
    a.set(v, m);
    const d = await hn(v);
    if (a.get(v) !== m) return;
    a.delete(v);
    const S = t.value.find((z) => z.id === v);
    S && (S.drive_status = d);
  }
  function _(v) {
    const m = {};
    for (const d of e(v)?.public_state_schema?.fields || [])
      d?.key && d.type && (m[d.key] = d.type);
    return m;
  }
  function b() {
    i++, o.clear(), a.clear();
    for (const v of n.values()) v();
    n.clear();
  }
  function y() {
    const v = new Set(t.value.map((d) => d.id).filter(Boolean));
    for (const [d, S] of n)
      v.has(d) || (S(), n.delete(d), a.delete(d));
    const m = i;
    for (const d of v) {
      if (n.has(d) || o.has(d)) continue;
      o.add(d);
      const S = t.value.find((V) => V.id === d), z = Ko(d, (V) => g(d, V), S ? _(S) : void 0);
      if (o.delete(d), !!z) {
        if (m !== i || !t.value.some((V) => V.id === d)) {
          z();
          continue;
        }
        n.set(d, z);
      }
    }
  }
  return { syncRealtimeSubscriptions: y, clearRealtimeSubscriptions: b, refreshDriveStatus: p };
}
function Zi() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Gi({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: a }) {
  async function g() {
    try {
      const { data: y } = await mt.get("/api/v1/automations/types");
      e.value = y?.success ? y.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const p = Zi();
  async function _() {
    const y = p();
    n.value = !0, o.value = "";
    try {
      const { data: v } = await mt.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!v?.success) throw new Error(lt(v?.error, "failed to load automations"));
      if (!y()) return;
      t.value = v.automations || [], a();
    } catch (v) {
      if (!y()) return;
      a(), o.value = lt(v, "failed to load automations");
    } finally {
      y() && (n.value = !1);
    }
  }
  async function b() {
    await g(), await _();
  }
  return { fetchTypes: g, fetchAutomations: _, reload: b };
}
function Xi(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await mt.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", p = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), _ = URL.createObjectURL(p), b = document.createElement("a");
      b.href = _, b.download = `${g}.automation.json`, document.body.appendChild(b), b.click(), b.remove(), URL.revokeObjectURL(_);
    } catch (a) {
      e.value = lt(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Ji = { class: "kx" }, Qi = {
  key: 0,
  class: "kx-head"
}, ts = { class: "kx-head-icon" }, es = { class: "kx-head-actions" }, ns = { class: "kx-count-muted" }, os = { class: "kx-search kx-search-bar" }, rs = {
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
}, cs = ["aria-label", "onClick", "disabled"], bs = { class: "kx-ficon" }, ps = { class: "kx-id" }, fs = ["title"], ms = { class: "kx-sub" }, gs = { key: 0 }, vs = { key: 1 }, hs = { key: 2 }, ys = { class: "kx-actions" }, ks = {
  key: 0,
  class: "kx-rowfoot"
}, _s = ["title"], xs = { class: "kx-modal-head-icon" }, ws = { class: "kx-modal-head-text" }, $s = { class: "kx-modal-head-title" }, Cs = { class: "kx-modal-head-sub" }, Ss = { class: "kx-modal-body" }, Ps = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, Ds = { class: "kx-modal-head-title" }, As = { class: "kx-modal-head-sub" }, Es = { class: "kx-modal-body" }, Ls = { class: "kx-modal-body" }, Is = {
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
}, Bs = /* @__PURE__ */ yt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = j([]), o = j([]), i = j(!1), a = j(""), g = j(""), p = j(""), _ = /* @__PURE__ */ new Map(), b = j(""), y = j(""), v = Wi({ automations: n, types: o, query: g, drawerId: y }), {
      filtered: m,
      pretty: d,
      typeFor: S,
      iconFor: z,
      hasAction: V,
      actionItemsFor: F,
      recoverFor: nt,
      manageTag: Z,
      manageLocation: R,
      manageConfig: H,
      metrics: Y,
      detailMetrics: J,
      isTerminal: ct,
      rowMessage: G,
      statusOf: at,
      isPaused: u,
      subtitleLine: I,
      drawerAutomation: O,
      drawerType: it
    } = v, gt = Yi(n, S), { syncRealtimeSubscriptions: h, clearRealtimeSubscriptions: M, refreshDriveStatus: E } = gt, L = Xi(b, a, d), { exportAutomation: x } = L, P = qn(), dt = Wn(), St = A(() => P.value?.mode === "create"), Gt = A(() => P.value?.mode === "component"), yn = uo(P), ke = A(() => String(P.value?.componentId || "").trim()), Xt = A(() => Mr(P.value?.route)), _e = A(() => Xt.value?.typeId || String(P.value?.typeId || "").trim()), kn = A(() => ke.value || yn.value), _n = Gi({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => ke.value || void 0,
      syncRealtimeSubscriptions: h
    }), { fetchAutomations: kt, reload: Jt } = _n, Pt = qi({
      types: o,
      createMode: St,
      componentMode: Gt,
      effectiveParentId: kn,
      preferredTypeId: _e,
      inputPreset: A(() => Xt.value?.input ?? We(P.value?.input)),
      emitHost: (k, w) => dt(k, w),
      reload: () => Jt()
    });
    vt([Xt, () => o.value.some((k) => k.id === _e.value)], ([k, w]) => {
      k && w && Pt.openPreferredInstall();
    }, { immediate: !0 });
    const bt = j(null), Nt = j({}), zt = j(!1), _t = j(""), ot = j(null), ft = j(null);
    function xn(k) {
      ft.value = k;
    }
    function xe() {
      ft.value = null;
    }
    function wn(k) {
      const w = k?.id || "";
      return {
        resource_id: w,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(w)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(w)}`,
        title: k ? d(k) : ""
      };
    }
    function we(k, w) {
      if (!k.deleting_at)
        switch (w) {
          case "reconfigure":
            En(k);
            break;
          case "share":
            xn(k);
            break;
          case "export":
            x(k);
            break;
          case "delete":
            te(k);
            break;
          default:
            Qt(k, w);
        }
    }
    function $e(k) {
      if (k.deleting_at) return;
      const w = nt(k);
      w && Qt(k, w);
    }
    function $n(k) {
      y.value = k.id, kt();
    }
    function Cn() {
      y.value = "";
    }
    function Sn(k) {
      const w = O.value;
      w && we(w, k);
    }
    function Pn() {
      const k = O.value;
      k && $e(k);
    }
    async function Qt(k, w) {
      if (k.deleting_at || p.value) return;
      p.value = k.id, a.value = "";
      const f = S(k)?.controls?.some((rt) => rt.name === w) === !0, W = `${k.id}:${w}`, Ce = f ? _.get(W) || crypto.randomUUID() : "";
      f && _.set(W, Ce);
      try {
        const { data: rt } = await mt.post(
          `/api/v1/automations/${k.id}/actions/${w}`,
          f ? { request_id: Ce } : {}
        );
        if (!rt?.success) {
          a.value = lt({ response: { data: rt } }, `${w} failed`);
          return;
        }
        if (f && rt.result?.state === "succeeded" && _.delete(W), rt.result && typeof rt.result == "object") {
          const { success: oe, ...In } = rt.result;
          k.public_state = { ...k.public_state || {}, ...In };
        }
        if (k.drive_status?.drives?.length)
          await E(k.id);
        else if (w === "pause" || w === "resume") {
          const oe = typeof rt.result?.paused == "boolean" ? rt.result.paused : w === "pause";
          k.public_state = {
            ...k.public_state || {},
            enabled: !oe,
            status: rt.result?.status || (oe ? "paused" : "active")
          };
        }
      } catch (rt) {
        a.value = lt(rt, `${w} failed`);
      } finally {
        p.value = "";
      }
    }
    async function zn(k) {
      await Qt(k, u(k) ? "resume" : "pause");
    }
    function te(k) {
      bt.value = k, _t.value = "";
      const w = S(k), f = {};
      for (const W of w?.delete_options || []) f[W.key] = !!W.default;
      Nt.value = f;
    }
    function ee(k) {
      return k ? S(k)?.delete_options || [] : [];
    }
    function Dn(k) {
      ot.value = null, te(k);
    }
    async function An() {
      const k = bt.value;
      if (k) {
        zt.value = !0, _t.value = "";
        try {
          const f = ee(k).length ? { options: { ...Nt.value } } : {}, { data: W } = await mt.delete(`/api/v1/automations/${k.id}`, { data: f });
          W?.success ? (Ln(k.id, W), bt.value = null, await kt()) : _t.value = lt({ response: { data: W } }, "failed to delete automation");
        } catch (w) {
          _t.value = lt(w, "failed to delete automation");
        } finally {
          zt.value = !1;
        }
      }
    }
    function En(k) {
      Z(k) && (ot.value = k);
    }
    async function ne(k = !0) {
      ot.value = null, k && await Jt();
    }
    Yn(async () => {
      try {
        await Jt(), St.value && Pt.openPreferredInstall();
      } catch (k) {
        a.value = lt(k, "host API unavailable");
      }
    }), me(() => {
      Pt.unmountCustomInstallUi(), M();
    });
    const { acceptDeletion: Ln } = qo(n, (k) => k.id, void 0, kt);
    return (k, w) => (s(), c("div", Ji, [
      St.value ? $("", !0) : (s(), c("header", Qi, [
        Gt.value ? $("", !0) : (s(), c(K, { key: 0 }, [
          l("div", ts, [
            D(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[9] || (w[9] = l("div", { class: "kx-head-text" }, [
            l("h1", { class: "kx-head-title" }, "Automations"),
            l("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        l("div", es, [
          l("span", ns, C(n.value.length) + " automation" + C(n.value.length !== 1 ? "s" : ""), 1),
          l("div", os, [
            D(r(T), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            st(l("input", {
              "onUpdate:modelValue": w[0] || (w[0] = (f) => g.value = f),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [ue, g.value]
            ])
          ]),
          D(r(X), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: w[1] || (w[1] = (f) => r(Pt).openPreferredInstall())
          }, {
            icon: N(({ class: f }) => [
              D(r(T), {
                icon: "tabler:plus",
                class: q(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !St.value && a.value ? (s(), c("div", rs, C(a.value), 1)) : $("", !0),
      St.value ? $("", !0) : (s(), c("div", as, [
        i.value && !n.value.length ? (s(), c("div", is, [
          D(r(T), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          w[10] || (w[10] = Q(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (s(), c("div", ds, [
          (s(!0), c(K, null, ut(r(m), (f) => (s(), c("div", {
            key: f.id,
            class: q(["kx-row", y.value === f.id && "is-open"])
          }, [
            l("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(d)(f)} details`,
              onClick: (W) => !f.deleting_at && $n(f),
              disabled: !!f.deleting_at
            }, [
              l("span", bs, [
                D(r(T), {
                  icon: r(z)(f),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              l("span", ps, [
                l("span", {
                  class: "kx-name",
                  title: r(d)(f)
                }, C(r(d)(f)), 9, fs),
                l("span", ms, [
                  l("span", null, C(r(S)(f)?.title || "Automation"), 1),
                  r(I)(f) ? (s(), c("span", gs, " · " + C(r(I)(f)), 1)) : $("", !0),
                  r(Lt)(f.drive_status).last ? (s(), c("span", vs, " · last ran " + C(r(ht)(r(Lt)(f.drive_status).last, { future: !0 })), 1)) : $("", !0),
                  r(Lt)(f.drive_status).next ? (s(), c("span", hs, " · next " + C(r(ht)(r(Lt)(f.drive_status).next, { future: !0 })), 1)) : $("", !0)
                ])
              ])
            ], 8, cs),
            D(r(ge), {
              severity: r(gn)(r(at)(f).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: N(() => [
                r(at)(f).kind === "live" ? (s(), U(r(T), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                Q(" " + C(r(at)(f).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            l("div", ys, [
              (r(V)(f, "pause") || r(V)(f, "resume")) && !r(ct)(f) ? (s(), U(r(X), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!f.deleting_at || p.value === f.id,
                "aria-label": `${r(u)(f) ? "Resume" : "Pause"} ${r(d)(f)}`,
                title: r(u)(f) ? "Resume" : "Pause",
                onClick: (W) => zn(f)
              }, {
                icon: N(({ class: W }) => [
                  D(r(T), {
                    icon: r(u)(f) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: q(W)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : $("", !0),
              D(un, {
                items: r(F)(f),
                name: r(d)(f),
                busy: !!f.deleting_at || p.value === f.id,
                onSelect: (W) => we(f, W)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            f.deleting_at || r(G)(f) || r(J)(f).length || r(Y)(f).length ? (s(), c("div", ks, [
              D(Bo, {
                state: f,
                onRetry: (W) => te(f)
              }, null, 8, ["state", "onRetry"]),
              r(G)(f) ? (s(), c("div", {
                key: 0,
                class: q(["kx-rowmsg", `kx-rowmsg-${r(G)(f)?.tone}`])
              }, [
                D(r(T), {
                  icon: r(G)(f)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", {
                  class: "kx-rowmsg-txt",
                  title: r(G)(f)?.text
                }, C(r(G)(f)?.text), 9, _s),
                r(G)(f)?.tone === "error" && r(nt)(f) ? (s(), U(r(X), {
                  key: 0,
                  type: "button",
                  severity: "danger",
                  text: "",
                  size: "small",
                  class: "kx-recover",
                  "data-testid": "row-recover",
                  "aria-label": `Recover ${r(d)(f)}`,
                  disabled: !!f.deleting_at || p.value === f.id,
                  label: "Recover",
                  onClick: (W) => $e(f)
                }, {
                  icon: N(({ class: W }) => [
                    D(r(T), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: q(W)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
              ], 2)) : $("", !0),
              D(ya, {
                face: r(Y)(f),
                detail: r(J)(f)
              }, null, 8, ["face", "detail"])
            ])) : $("", !0)
          ], 2))), 128))
        ])) : (s(), c("div", us, [...w[13] || (w[13] = [
          l("div", { class: "kx-empty-title" }, "No matches", -1),
          l("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (s(), c("div", ss, [
          l("div", ls, [
            D(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          w[11] || (w[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          w[12] || (w[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ])),
      r(O) ? (s(), U(Ki, {
        key: 3,
        automation: r(O),
        type: r(it),
        onClose: Cn,
        onAction: Sn,
        onRecover: Pn,
        onChanged: r(kt)
      }, null, 8, ["automation", "type", "onChanged"])) : $("", !0),
      D(ca, {
        flow: r(Pt),
        "component-mode": Gt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      ot.value ? (s(), U(r(It), {
        key: 4,
        visible: !!ot.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(d)(ot.value),
        "onUpdate:visible": w[5] || (w[5] = (f) => {
          f || ne(!1);
        })
      }, {
        header: N(() => [
          l("span", xs, [
            D(r(T), {
              icon: r(z)(ot.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          l("span", ws, [
            l("span", $s, C(r(d)(ot.value)), 1),
            st((s(), c("span", Cs, [
              Q(C(r(S)(ot.value)?.title || "Automation"), 1)
            ])), [
              [r(Wt)]
            ])
          ])
        ]),
        footer: N(() => [
          D(r(X), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: w[4] || (w[4] = (f) => Dn(ot.value))
          }, {
            icon: N(({ class: f }) => [
              D(r(T), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: q(f)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: N(() => [
          l("div", Ss, [
            D(qt, {
              class: "kx-manage-host",
              tag: r(Z)(ot.value),
              config: r(H)(ot.value),
              meta: { location: r(R)(ot.value) },
              onCreated: w[2] || (w[2] = (f) => ne(!0)),
              onClose: w[3] || (w[3] = (f) => ne(!0)),
              onChange: r(kt)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      ft.value ? (s(), U(r(It), {
        key: 5,
        visible: !!ft.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(d)(ft.value)}`,
        "onUpdate:visible": w[6] || (w[6] = (f) => {
          f || xe();
        })
      }, {
        header: N(() => [
          l("span", Ps, [
            D(r(T), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", zs, [
            l("span", Ds, "Share " + C(r(d)(ft.value)), 1),
            st((s(), c("span", As, [
              Q(C(r(S)(ft.value)?.title || "Automation"), 1)
            ])), [
              [r(Wt)]
            ])
          ])
        ]),
        default: N(() => [
          l("div", Es, [
            D(qt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: wn(ft.value),
              onClose: xe,
              onChange: r(kt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      bt.value ? (s(), U(r(It), {
        key: 6,
        visible: !!bt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": w[8] || (w[8] = (f) => {
          f || (bt.value = null);
        })
      }, {
        footer: N(() => [
          D(r(X), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: zt.value,
            onClick: w[7] || (w[7] = (f) => bt.value = null)
          }, null, 8, ["disabled"]),
          D(r(X), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: zt.value,
            disabled: zt.value,
            onClick: An
          }, {
            icon: N(({ class: f }) => [
              D(r(T), {
                icon: "tabler:trash",
                class: q(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: N(() => [
          l("div", Ls, [
            l("p", null, [
              w[14] || (w[14] = Q(" Delete ", -1)),
              l("strong", null, C(r(d)(bt.value)), 1),
              w[15] || (w[15] = Q("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            ee(bt.value).length ? (s(), c("div", Is, [
              (s(!0), c(K, null, ut(ee(bt.value), (f) => (s(), c("label", {
                key: f.key,
                class: "kx-delopt"
              }, [
                st(l("input", {
                  "onUpdate:modelValue": (W) => Nt.value[f.key] = W,
                  type: "checkbox"
                }, null, 8, Rs), [
                  [Ke, Nt.value[f.key]]
                ]),
                l("span", Ms, [
                  l("span", js, C(f.title || f.key), 1),
                  f.description ? (s(), c("span", Ts, C(f.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            _t.value ? (s(), c("div", Os, C(_t.value), 1)) : $("", !0)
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
//# sourceMappingURL=lazy-mount-0Drb3qyM.js.map
