import { B as Pt, b as Be, s as Fe, c as Ut, f as Ct, R as Ue, d as Ne, L as Rn, e as $t, v as At, g as Mn, U as jn, I as Se, h as Tn, r as He, i as On, j as Bn, k as Fn, C as Un, m as Nn, S as Hn, _ as Vn, x as re, n as Kn, u as qn, a as Wn, o as Yn, P as Zn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as l, mergeProps as O, renderSlot as et, createTextVNode as Y, toDisplayString as P, resolveComponent as Kt, resolveDirective as Ve, withDirectives as G, createBlock as U, resolveDynamicComponent as qt, withCtx as F, createCommentVNode as C, normalizeClass as K, createElementVNode as d, defineComponent as kt, computed as E, withModifiers as ae, Fragment as V, createVNode as A, unref as r, watch as yt, onBeforeUnmount as me, Transition as Gn, isRef as Xn, vModelText as ue, renderList as ut, vModelCheckbox as Ke, vModelDynamic as Jn, ref as M, nextTick as ie } from "vue";
import { s as Qn, a as to, b as eo } from "./index-BSqkwqpC.js";
import { on as qe, api as ft, host as de, loadByTagName as no } from "@wippy-fe/proxy";
import { Icon as T } from "@iconify/vue";
import { e as lt, _ as Wt } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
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
}, mo = Pt.extend({
  name: "badge",
  style: po,
  classes: fo
}), go = {
  name: "BaseBadge",
  extends: Ut,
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
function Mt(t) {
  "@babel/helpers - typeof";
  return Mt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Mt(t);
}
function De(t, e, n) {
  return (e = vo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vo(t) {
  var e = yo(t, "string");
  return Mt(e) == "symbol" ? e : e + "";
}
function yo(t, e) {
  if (Mt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Mt(o) != "object") return o;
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
      return Ct(De(De({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ho = ["data-p"];
function ko(t, e, n, o, i, a) {
  return s(), l("span", O({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [et(t.$slots, "default", {}, function() {
    return [Y(P(t.value), 1)];
  })], 16, ho);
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
function jt(t) {
  "@babel/helpers - typeof";
  return jt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, jt(t);
}
function bt(t, e, n) {
  return (e = xo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function xo(t) {
  var e = wo(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function wo(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var $o = {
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
}, Co = Pt.extend({
  name: "button",
  style: _o,
  classes: $o
}), So = {
  name: "BaseButton",
  extends: Ut,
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
function Tt(t) {
  "@babel/helpers - typeof";
  return Tt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Tt(t);
}
function tt(t, e, n) {
  return (e = Po(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Po(t) {
  var e = Do(t, "string");
  return Tt(e) == "symbol" ? e : e + "";
}
function Do(t, e) {
  if (Tt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Tt(o) != "object") return o;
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
      return Be(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Ct(tt(tt(tt(tt(tt(tt(tt(tt(tt(tt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Ct(tt(tt({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Ct(tt(tt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Qn,
    Badge: Ye
  },
  directives: {
    ripple: Ue
  }
}, zo = ["data-p"], Ao = ["data-p"];
function Eo(t, e, n, o, i, a) {
  var g = Kt("SpinnerIcon"), p = Kt("Badge"), $ = Ve("ripple");
  return t.asChild ? et(t.$slots, "default", {
    key: 1,
    class: K(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : G((s(), U(qt(t.as), O({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: F(function() {
      return [et(t.$slots, "default", {}, function() {
        return [t.loading ? et(t.$slots, "loadingicon", O({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), l("span", O({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), U(g, O({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : et(t.$slots, "icon", O({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), l("span", O({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, zo)) : C("", !0)];
        }), t.label ? (s(), l("span", O({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), P(t.label), 17, Ao)) : C("", !0), t.badge ? (s(), U(p, {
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
X.render = Eo;
var Io = `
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
`, Lo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Ro = Pt.extend({
  name: "progressspinner",
  style: Io,
  classes: Lo
}), Mo = {
  name: "BaseProgressSpinner",
  extends: Ut,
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
  return s(), l("div", O({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), l("svg", O({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [d("circle", O({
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
const Oo = { key: 0 }, Bo = /* @__PURE__ */ kt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = E(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, i) => t.state.deleting_at ? (s(), l("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = ae(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = ae(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), l(V, { key: 0 }, [
        d("span", null, [
          i[3] || (i[3] = Y("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), l("span", Oo, ": " + P(t.state.deletion_job.last_error), 1)) : C("", !0)
        ]),
        A(r(X), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = ae((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), l(V, { key: 1 }, [
        A(r(Ze), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = d("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : C("", !0);
  }
}), Et = "data-kx-cut-title";
function Fo(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function se(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Fo(t))
    t.hasAttribute(Et) || t.setAttribute(Et, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Et)) {
    const o = t.getAttribute(Et) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Et);
  }
}
const pt = {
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
function It(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function Uo(t, e) {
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
function No(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, i] of Object.entries(t))
    n[o] = Uo(e[o], i);
  return n;
}
function Ge(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = It(t) ? t : {}, i = [
    o,
    It(o.data) ? o.data : null,
    It(o.payload) ? o.payload : null,
    It(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), p = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!p.startsWith("component.") || p === "component.")) continue;
    } else if (g && g !== e || !g && p !== `component.${e}`) continue;
    const $ = g || e || p.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: $, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: $ } : {
      event: "component.meta.changed",
      component_id: $,
      meta: No(It(a.meta) ? a.meta : {}, n),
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
  function g(b, h) {
    const y = t.value.find((B) => e(B) === b), m = a.get(b), c = h?.job_id || m?.state.deletion_job_id || y?.deletion_job_id, D = m ? m.state.deletion_job_id : y?.deleting_at ? y.deletion_job_id : void 0;
    if ((m || y?.deleting_at) && c === D || c && m?.superseded.has(c)) return;
    const z = {
      deleting_at: m?.state.deleting_at || y?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: c
    }, H = new Set(m?.superseded);
    for (const B of [m?.state.deletion_job_id, y?.deletion_job_id])
      B && B !== c && H.add(B);
    a.set(b, { state: z, superseded: H }), y && (Object.assign(y, z), y.deletion_job = void 0);
  }
  const p = yt(() => t.value, (b, h = []) => {
    const y = b.filter((m) => !i.has(e(m)));
    for (const m of h)
      i.has(e(m)) || y.some((c) => e(c) === e(m)) || m.deleting_at && o?.(e(m));
    if (y.length !== b.length) {
      t.value = y;
      return;
    }
    for (const m of b) {
      m.deleting_at && m.deletion_job === void 0 && !h.includes(m) && (m.deletion_job = null);
      const c = a.get(e(m));
      if (c) {
        const z = m.deletion_job_id;
        m.deleting_at && z && z !== c.state.deletion_job_id && !c.superseded.has(z) && (c.state.deletion_job_id && c.superseded.add(c.state.deletion_job_id), c.state.deletion_job_id = z), z !== c.state.deletion_job_id && (m.deletion_job = void 0), Object.assign(m, c.state);
      }
      const D = h.find((z) => e(z) === e(m));
      m.deletion_job === void 0 && D?.deletion_job_id === m.deletion_job_id && (m.deletion_job = D?.deletion_job);
    }
  }, { immediate: !0 }), $ = qe("@message", (b) => {
    const h = Vo(b);
    if (!h) return;
    const y = t.value.find((m) => e(m) === h.component_id);
    h.event === "component.deleted" ? (y && !i.has(h.component_id) && o?.(h.component_id), i.add(h.component_id), a.delete(h.component_id), t.value = t.value.filter((m) => e(m) !== h.component_id)) : y && g(h.component_id, { job_id: h.deletion_job_id });
  });
  return me(() => {
    p(), typeof $ == "function" && $();
  }), { acceptDeletion: g };
}
var Xe = {
  name: "WindowMaximizeIcon",
  extends: Ne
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
  return s(), l("svg", O({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Wo(e[0] || (e[0] = [d("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = Jo;
var Je = {
  name: "WindowMinimizeIcon",
  extends: Ne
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
  return s(), l("svg", O({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Qo(e[0] || (e[0] = [d("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Je.render = rr;
var ar = Pt.extend({
  name: "focustrap-directive"
}), ir = Mn.extend({
  style: ar
});
function Ot(t) {
  "@babel/helpers - typeof";
  return Ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ot(t);
}
function ze(t, e) {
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
    e % 2 ? ze(Object(n), !0).forEach(function(o) {
      sr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : ze(Object(n)).forEach(function(o) {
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
  return Ot(e) == "symbol" ? e : e + "";
}
function ur(t, e) {
  if (Ot(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ot(o) != "object") return o;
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
        p.forEach(function($) {
          if ($.type === "childList" && !e.contains(document.activeElement)) {
            var b = function(y) {
              var m = Se(y) ? Se(y, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? y : At(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : At(y);
              return Fe(m) ? m : y.nextSibling && b(y.nextSibling);
            };
            $t(b($.nextSibling));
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
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, g = o.firstFocusableSelector, p = g === void 0 ? "" : g, $ = o.autoFocus, b = $ === void 0 ? !1 : $, h = At(e, "[autofocus]".concat(this.getComputedSelector(a)));
      b && !h && (h = At(e, this.getComputedSelector(p))), $t(h);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? At(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      $t(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Rn(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      $t(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, a = i.tabIndex, g = a === void 0 ? 0 : a, p = i.firstFocusableSelector, $ = p === void 0 ? "" : p, b = i.lastFocusableSelector, h = b === void 0 ? "" : b, y = function(z) {
        return jn("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: z?.bind(o)
        });
      }, m = y(this.onFirstHiddenElementFocus), c = y(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = c, m.$_pfocustrap_focusableselector = $, m.setAttribute("data-pc-section", "firstfocusableelement"), c.$_pfocustrap_firsthiddenfocusableelement = m, c.$_pfocustrap_focusableselector = h, c.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(c);
    }
  }
});
function Ee() {
  On({
    variableName: He("scrollbar.width").name
  });
}
function Ie() {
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
}, fr = Pt.extend({
  name: "dialog",
  style: cr,
  classes: pr,
  inlineStyles: br
}), mr = {
  name: "BaseDialog",
  extends: Ut,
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
}, Rt = {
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
      this.$emit("hide"), $t(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && $t(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Ee() : Ie());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ee();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ie();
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
          var o = Fn(e.container), i = Un(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, p = e.container.getBoundingClientRect(), $ = p.left + a, b = p.top + g, h = Nn(), y = getComputedStyle(e.container), m = parseFloat(y.marginLeft), c = parseFloat(y.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? ($ >= e.minX && $ + o < h.width && (e.lastPageX = n.pageX, e.container.style.left = $ - m + "px"), b >= e.minY && b + i < h.height && (e.lastPageY = n.pageY, e.container.style.top = b - c + "px")) : (e.lastPageX = n.pageX, e.container.style.left = $ - m + "px", e.lastPageY = n.pageY, e.container.style.top = b - c + "px");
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
      return Ct({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Ue,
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
function Bt(t) {
  "@babel/helpers - typeof";
  return Bt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Bt(t);
}
function Le(t, e) {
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
    e % 2 ? Le(Object(n), !0).forEach(function(o) {
      gr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Le(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function gr(t, e, n) {
  return (e = vr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vr(t) {
  var e = yr(t, "string");
  return Bt(e) == "symbol" ? e : e + "";
}
function yr(t, e) {
  if (Bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var hr = ["data-p"], kr = ["aria-labelledby", "aria-modal", "data-p"], _r = ["id"], xr = ["data-p"];
function wr(t, e, n, o, i, a) {
  var g = Kt("Button"), p = Kt("Portal"), $ = Ve("focustrap");
  return s(), U(p, {
    appendTo: t.appendTo
  }, {
    default: F(function() {
      return [i.containerVisible ? (s(), l("div", O({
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
      }, t.ptm("mask")), [A(Gn, O({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: F(function() {
          return [t.visible ? G((s(), l("div", O({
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
            maximizeCallback: function(h) {
              return a.maximize(h);
            },
            initDragCallback: a.initDrag
          }) : (s(), l(V, {
            key: 1
          }, [t.showHeader ? (s(), l("div", O({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [et(t.$slots, "header", {
            class: K(t.cx("title"))
          }, function() {
            return [t.header ? (s(), l("span", O({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), P(t.header), 17, _r)) : C("", !0)];
          }), d("div", O({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? et(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(h) {
              return a.maximize(h);
            }
          }, function() {
            return [A(g, O({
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
                return [et(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(qt(a.maximizeIconComponent), O({
                    class: [b.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : C("", !0), t.closable ? et(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [A(g, O({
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
                return [et(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(qt(t.closeIcon ? "span" : "TimesIcon"), O({
                    class: [t.closeIcon, b.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : C("", !0)], 16)], 16)) : C("", !0), d("div", O({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, Re(Re({}, t.contentProps), t.ptm("content"))), [et(t.$slots, "default")], 16, xr), t.footer || t.$slots.footer ? (s(), l("div", O({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [et(t.$slots, "footer", {}, function() {
            return [Y(P(t.footer), 1)];
          })], 16)) : C("", !0)], 64))], 16, kr)), [[$, {
            disabled: !t.modal
          }]]) : C("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, hr)) : C("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Rt.render = wr;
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
}, Sr = Pt.extend({
  name: "tag",
  style: $r,
  classes: Cr
}), Pr = {
  name: "BaseTag",
  extends: Ut,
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
function Ft(t) {
  "@babel/helpers - typeof";
  return Ft = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ft(t);
}
function Dr(t, e, n) {
  return (e = zr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function zr(t) {
  var e = Ar(t, "string");
  return Ft(e) == "symbol" ? e : e + "";
}
function Ar(t, e) {
  if (Ft(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ft(o) != "object") return o;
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
      return Ct(Dr({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Er = ["data-p"];
function Ir(t, e, n, o, i, a) {
  return s(), l("span", O({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(qt(t.$slots.icon), O({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), l("span", O({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : C("", !0), t.value != null || t.$slots.default ? et(t.$slots, "default", {
    key: 2
  }, function() {
    return [d("span", O({
      class: t.cx("label")
    }, t.ptm("label")), P(t.value), 17)];
  }) : C("", !0)], 16, Er);
}
ge.render = Ir;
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
function ht(t, e) {
  const n = Lr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, p = 6e4, $ = 60 * p, b = 24 * $, h = 30 * b, y = 365 * b, m = o - n;
  if (g && m < 0) {
    const z = -m;
    return z < p ? "in <1m" : z < $ ? `in ${Math.floor(z / p)}m` : z < b ? `in ${Math.floor(z / $)}h` : `in ${Math.floor(z / b)}d`;
  }
  const c = Math.max(0, m);
  if (c < p) return "just now";
  const D = i ? " ago" : "";
  return c < $ ? `${Math.floor(c / p)}m${D}` : c < b ? `${Math.floor(c / $)}h${D}` : a === "year" ? c < h ? `${Math.floor(c / b)}d${D}` : c < y ? `${Math.floor(c / h)}mo${D}` : `${Math.floor(c / y)}y${D}` : `${Math.floor(c / b)}d${D}`;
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
const Or = { class: "kx-modal-head-icon" }, Br = { class: "kx-modal-head-text" }, Fr = { class: "kx-modal-head-title" }, Ur = { class: "kx-modal-head-sub" }, Nr = {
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
}, ca = /* @__PURE__ */ kt({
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
      customSaving: $,
      installError: b,
      customInstallHost: h,
      installSearchInput: y,
      typeSearch: m,
      filteredTypes: c,
      chooseType: D,
      closeInstall: z,
      focusInstallDialog: H,
      onCreate: B
    } = e.flow;
    return (nt, Z) => (s(), U(r(Rt), {
      visible: r(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: K(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Z[1] || (Z[1] = (R) => {
        R || r(z)();
      }),
      onShow: r(H)
    }, {
      header: F(() => [
        d("span", Or, [
          A(r(T), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        d("span", Br, [
          d("span", Fr, P(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          G((s(), l("span", Ur, [...Z[2] || (Z[2] = [
            Y("Configure an automation.", -1)
          ])])), [
            [r(pt)]
          ])
        ])
      ]),
      footer: F(() => [
        r(b) ? (s(), l("div", da, P(r(b)), 1)) : C("", !0),
        A(r(X), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(p) || r($),
          onClick: r(z)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), U(r(X), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(p) || r($) ? "Creating…" : "Create",
          loading: r(p) || r($),
          disabled: r(p) || r($),
          onClick: r(B)
        }, {
          icon: F(({ class: R }) => [
            A(r(T), {
              icon: "tabler:plus",
              class: K(R),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : C("", !0)
      ]),
      default: F(() => [
        d("div", {
          class: K(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), l("div", Nr, [
            d("div", Hr, [
              A(r(T), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              G(d("input", {
                ref_key: "installSearchInput",
                ref: y,
                "onUpdate:modelValue": Z[0] || (Z[0] = (R) => Xn(m) ? m.value = R : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [ue, r(m)]
              ])
            ]),
            r(c).length ? (s(), l("div", Kr, [
              (s(!0), l(V, null, ut(r(c), (R) => (s(), l("button", {
                key: R.id,
                class: K(["kx-cat-card", r(a)?.id === R.id && "sel"]),
                onClick: (N) => r(D)(R)
              }, [
                d("span", Wr, [
                  A(r(T), {
                    icon: R.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                d("span", Yr, [
                  d("span", Zr, P(R.title || R.name), 1),
                  r(pe)(R) ? G((s(), l("span", Gr, [
                    Y(P(r(pe)(R)), 1)
                  ])), [
                    [r(pt)]
                  ]) : C("", !0)
                ]),
                A(r(T), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, qr))), 128))
            ])) : (s(), l("div", Vr, "No setups match “" + P(r(m)) + "”.", 1))
          ])) : C("", !0),
          d("div", Xr, [
            r(n) ? (s(), l("div", Jr, "Setup")) : C("", !0),
            d("div", Qr, [
              r(a) ? (s(), l(V, { key: 1 }, [
                r(fe)(r(a)) ? (s(), l("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: h,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), l("div", na, [
                  (s(!0), l(V, null, ut(r(o), ([R, N]) => (s(), l("label", {
                    key: R,
                    class: "kx-field"
                  }, [
                    d("span", oa, [
                      Y(P(N.title || R) + " ", 1),
                      r(oo)(r(a), R) ? (s(), l("span", ra, "*")) : C("", !0)
                    ]),
                    N.enum ? (s(), U(r(eo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(g)[R],
                      options: r(ro)(r(a), R, N),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": N.title || R,
                      "onUpdate:modelValue": (W) => r(g)[R] = W
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : N.type === "boolean" ? G((s(), l("input", {
                      key: 1,
                      "onUpdate:modelValue": (W) => r(g)[R] = W,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, aa)), [
                      [Ke, r(g)[R]]
                    ]) : N.type === "number" || N.type === "integer" ? G((s(), l("input", {
                      key: 2,
                      "onUpdate:modelValue": (W) => r(g)[R] = W,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ia)), [
                      [
                        ue,
                        r(g)[R],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : G((s(), l("input", {
                      key: 3,
                      "onUpdate:modelValue": (W) => r(g)[R] = W,
                      class: "kx-input",
                      type: r(ao)(N),
                      placeholder: N.description || ""
                    }, null, 8, sa)), [
                      [Jn, r(g)[R]]
                    ]),
                    N.description && !(N.type !== "boolean" && !N.enum) ? (s(), l("span", la, P(N.description), 1)) : N.description && N.enum ? (s(), l("span", ua, P(N.description), 1)) : C("", !0)
                  ]))), 128))
                ])) : (s(), l("div", ea, "This automation needs no configuration."))
              ], 64)) : (s(), l("p", ta, "Select an automation type to configure it."))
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
}, ga = { class: "kx-metrics kx-metrics-detail" }, va = { class: "kx-metric-k" }, ya = ["title"], ha = /* @__PURE__ */ kt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), l(V, null, [
      t.face.length ? (s(), l("div", ba, [
        (s(!0), l(V, null, ut(t.face, (o) => (s(), l("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(T), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : C("", !0),
          d("span", pa, P(o.label), 1),
          d("span", {
            class: "kx-metric-v",
            title: o.title
          }, P(o.value), 9, fa)
        ]))), 128))
      ])) : C("", !0),
      t.detail.length ? (s(), l("details", ma, [
        n[0] || (n[0] = d("summary", { class: "kx-metric-more" }, "Details", -1)),
        d("div", ga, [
          (s(!0), l(V, null, ut(t.detail, (o) => (s(), l("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(T), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : C("", !0),
            d("span", va, P(o.label), 1),
            d("span", {
              class: "kx-metric-v",
              title: o.title
            }, P(o.value), 9, ya)
          ]))), 128))
        ])
      ])) : C("", !0)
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
const Pa = ["aria-label"], Da = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, za = ["data-testid", "aria-label", "disabled", "onClick"], Aa = { class: "kx-menu-item-body" }, Ea = { class: "kx-menu-item-label" }, Ia = { class: "kx-menu-item-desc" }, un = /* @__PURE__ */ kt({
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
    const n = t, o = e, i = M(!1), a = M(null), g = E(() => Ca(n.items));
    function p() {
      i.value = !i.value;
    }
    function $() {
      i.value = !1;
    }
    function b(h) {
      n.disabled || h.disabled || ($(), o("select", h.method));
    }
    return (h, y) => (s(), l("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      A(r(X), {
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
          A(r(T), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: K(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      A(co, {
        open: i.value,
        "onUpdate:open": y[0] || (y[0] = (m) => i.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: F(() => [
          d("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), l(V, null, ut(g.value, (m, c) => (s(), l(V, {
              key: m.group
            }, [
              m.label ? (s(), l("div", {
                key: 0,
                class: K(["kx-menu-group", c === 0 && "is-first"])
              }, P(m.label), 3)) : c > 0 ? (s(), l("div", Da)) : C("", !0),
              (s(!0), l(V, null, ut(m.items, (D) => (s(), l("button", {
                key: D.method,
                type: "button",
                role: "menuitem",
                class: K(["kx-menu-item", [D.danger && "is-danger", D.warn && "is-warn"]]),
                "data-testid": `action-${D.method}`,
                "aria-label": r(Sa)(D, t.name),
                disabled: t.disabled || D.disabled || t.busy && D.kind === "call",
                onClick: (z) => b(D)
              }, [
                A(r(T), {
                  icon: D.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                d("span", Aa, [
                  d("span", Ea, [
                    Y(P(D.label) + " ", 1),
                    D.warn ? (s(), U(r(T), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : C("", !0)
                  ]),
                  d("span", Ia, P(D.description), 1)
                ])
              ], 10, za))), 128))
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
}, Ta = { class: "kx-history-head" }, Oa = ["datetime"], Ba = {
  key: 0,
  class: "kx-history-actions"
}, Fa = { class: "kx-history-state" }, Ua = { class: "kx-history-kv" }, Na = { class: "kx-dfact-k" }, Ha = ["aria-label"], Va = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Ka = { class: "kx-history-v" }, qa = { class: "kx-history-v" }, Wa = ["href"], Ya = {
  key: 0,
  class: "kx-dmsg is-err"
}, Za = {
  key: 1,
  class: "kx-dmsg is-err"
}, Ga = /* @__PURE__ */ kt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M([]), a = M([]), g = M([]), p = M(""), $ = M(""), b = M(!1), h = M("");
    let y = 0;
    function m() {
      i.value = [], a.value = [], g.value = [], p.value = "", $.value = "";
    }
    function c(v) {
      return g.value.find((I) => I.type === v?.kind && I.id === v?.id)?.label || "Account unavailable";
    }
    function D(v, I) {
      const _ = c(I);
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
    function nt(v, I) {
      return v[I] || "Outcome unavailable";
    }
    const Z = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function R(v) {
      return v.workflow_run ? Z[v.workflow_run.status] : nt(H, v.state);
    }
    function N(v) {
      return v.state === "dead" || v.workflow_run?.status === "failed";
    }
    function W(v) {
      if (typeof v == "string")
        try {
          const I = new URL(v);
          if (I.protocol === "https:" || I.protocol === "http:") return I.href;
        } catch {
          return;
        }
    }
    const Q = E(() => [
      ...i.value.map((v) => ({
        key: J(v),
        at: v.round_at,
        outcome: nt(H, v.state),
        account: z(v),
        role: "Run by",
        authorizer: v.evidence?.identity?.authorized_by ? D(v, v.evidence.identity.authorized_by) : void 0,
        error: it(v.error),
        recover: v.awaiting_action ? { drive: v.drive_key, item: v.item_key } : void 0,
        workflowRun: v.workflow_run,
        sourceLink: W(v.source_url)
      })),
      ...a.value.map((v) => ({
        key: `${v.generation}:${v.request_id}`,
        at: v.created_at,
        outcome: nt(B, v.state),
        account: v.initiation ? c({ kind: "user", id: v.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((v, I) => I.at.localeCompare(v.at) || v.key.localeCompare(I.key))), dt = E(() => {
      if (h.value || b.value && !i.value.length) return null;
      const v = [...i.value].sort((I, _) => _.round_at.localeCompare(I.round_at))[0];
      return {
        latest: v ? R(v) : null,
        failed: i.value.filter(N).length,
        more: !!p.value
      };
    });
    yt(dt, (v) => o("summary", v), { immediate: !0 });
    function J(v) {
      return JSON.stringify([v.drive_key, v.round_token, v.source_port, v.item_key, v.identity_key]);
    }
    function it(v) {
      return lt(v, typeof v == "string" ? v : "");
    }
    async function u(v, I, _ = "") {
      const { data: x } = await ft.get(
        "/api/v1/automations/" + encodeURIComponent(v) + "/history",
        { params: { kind: I, page_size: 25, ..._ ? { page_token: _ } : {} } }
      );
      if (!x.success || x.kind !== I || !Array.isArray(x.entries)) throw new Error(x.error?.message || "Could not read execution history");
      if (x.next_page_token && x.next_page_token === _) throw new Error("History page repeats its cursor");
      return x;
    }
    async function L(v, I) {
      const _ = /* @__PURE__ */ new Map();
      function x(k) {
        k && (k.kind === "user" || k.kind === "group") && _.set(k.kind + ":" + k.id, { type: k.kind, id: k.id });
      }
      for (const k of v)
        x(k.evidence?.identity?.principal), x(k.evidence?.identity?.authorized_by);
      for (const k of I)
        k.initiation && x({ kind: "user", id: k.initiation.actor_id });
      return bo([..._.values()]);
    }
    function j(v) {
      m(), h.value = lt(v, "Could not read execution history"), o("error", { message: h.value, error: v });
    }
    async function ot() {
      const v = ++y, I = n.root;
      if (m(), h.value = "", b.value = !1, !!I) {
        b.value = !0;
        try {
          const [_, x] = await Promise.all([u(I, "deliveries"), u(I, "controls")]), k = await L(_.entries, x.entries);
          if (v !== y) return;
          i.value = _.entries, a.value = x.entries, g.value = k, p.value = _.next_page_token || "", $.value = x.next_page_token || "";
        } catch (_) {
          v === y && j(_);
        } finally {
          v === y && (b.value = !1);
        }
      }
    }
    async function mt(v, I) {
      if (!b.value) {
        b.value = !0, h.value = "";
        try {
          await ft.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: v, drive_key: I.drive, keys: [I.item], request_id: crypto.randomUUID() }
          );
        } catch (_) {
          j(_);
          return;
        } finally {
          b.value = !1;
        }
        await ot();
      }
    }
    async function _t() {
      if (b.value || !p.value && !$.value) return;
      const v = y, I = n.root;
      b.value = !0, h.value = "";
      try {
        const [_, x] = await Promise.all([
          p.value ? u(I, "deliveries", p.value) : null,
          $.value ? u(I, "controls", $.value) : null
        ]), k = [...i.value, ..._?.entries || []], st = [...a.value, ...x?.entries || []], vt = await L(k, st);
        if (v !== y) return;
        i.value = k, a.value = st, g.value = vt, p.value = _?.next_page_token || "", $.value = x?.next_page_token || "";
      } catch (_) {
        v === y && j(_);
      } finally {
        v === y && (b.value = !1);
      }
    }
    return yt(() => n.root, () => {
      ot();
    }, { immediate: !0 }), me(() => {
      y += 1;
    }), (v, I) => (s(), l("section", La, [
      I[3] || (I[3] = d("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      b.value ? (s(), l("p", Ra, "Loading history…")) : C("", !0),
      h.value ? (s(), l("p", Ma, P(h.value), 1)) : (s(), l(V, { key: 2 }, [
        !b.value && !Q.value.length ? (s(), l("p", ja, "No history yet.")) : C("", !0),
        (s(!0), l(V, null, ut(Q.value, (_) => (s(), l("article", {
          key: _.key,
          class: "kx-history-entry"
        }, [
          d("div", Ta, [
            d("time", {
              class: "kx-history-meta",
              datetime: _.at
            }, P(r(ht)(_.at, { future: !0 })), 9, Oa),
            _.recover ? (s(), l("span", Ba, [
              A(r(X), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: b.value,
                "aria-label": "Replay this run",
                onClick: (x) => mt("replay", _.recover)
              }, null, 8, ["disabled", "onClick"]),
              A(r(X), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: b.value,
                "aria-label": "Discard this run",
                onClick: (x) => mt("discard", _.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : C("", !0),
            d("span", Fa, P(_.outcome), 1)
          ]),
          d("dl", Ua, [
            d("dt", Na, P(_.role), 1),
            d("dd", {
              class: "kx-history-v",
              "aria-label": _.role
            }, P(_.account), 9, Ha),
            _.authorizer ? (s(), l(V, { key: 0 }, [
              I[0] || (I[0] = d("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              d("dd", Va, P(_.authorizer), 1)
            ], 64)) : C("", !0),
            _.workflowRun ? (s(), l(V, { key: 1 }, [
              I[1] || (I[1] = d("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              d("dd", Ka, P(Z[_.workflowRun.status]), 1)
            ], 64)) : C("", !0),
            _.sourceLink ? (s(), l(V, { key: 2 }, [
              I[2] || (I[2] = d("dt", { class: "kx-dfact-k" }, "Source", -1)),
              d("dd", qa, [
                d("a", {
                  href: _.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Wa)
              ])
            ], 64)) : C("", !0)
          ]),
          _.error ? (s(), l("p", Ya, P(_.error), 1)) : C("", !0),
          _.workflowRun?.error ? (s(), l("p", Za, P(_.workflowRun.error), 1)) : C("", !0)
        ]))), 128)),
        p.value || $.value ? (s(), U(r(X), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: b.value,
          onClick: _t
        }, null, 8, ["disabled"])) : C("", !0)
      ], 64))
    ]));
  }
});
function St(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ht(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Xa(t) {
  return St(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Ja(t) {
  if (!St(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !Ht(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!St(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Qa(t) {
  if (!St(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Ja) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!St(e) || e.state !== "awaiting_adoption" || !Ht(e.unresolved) || !Ht(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || St(n) && Ht(n.count) && (n.last_error === void 0 || Xa(n.last_error));
}
const dn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Zt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Vt(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function Oe(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function ti(t) {
  const e = Zt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in dn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Vt)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !Vt(i) && i.phase === "pending" && !Oe(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !Vt(i) && i.source_kind !== "reconcile");
  return o.length && o.every(Oe) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function ei(t) {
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
function ni(t) {
  const e = Zt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = Lt(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const a = e.reduce((g, p) => g + (p.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function Lt(t) {
  const e = Zt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Vt(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
  return { last: n, next: o };
}
const oi = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function ri(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function ai(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function ii(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function si(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? ht(n, { future: !0 }) || n : t.type === "text" ? ii(n) : n;
}
function cn(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function li(t) {
  return cn(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const ui = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function di(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of ui)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function bn(t) {
  return /reason/i.test(t);
}
function ci(t, e) {
  return bn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && cn(e);
}
function bi(t, e) {
  const n = ai(t.label || ri(t.key));
  if (bn(t.key)) {
    const { text: a, title: g } = di(String(e));
    return { label: n, value: a, title: g, icon: t.icon };
  }
  const { text: o, title: i } = li(si(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function Yt(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const a of t) {
    if (!a?.key || oi.has(a.key) || a.role === "subtitle") continue;
    const g = o[a.key];
    g == null || g === "" || a.hidden || a.hide_zero && g === 0 || ci(a, g) === n && i.push(bi(a, g));
  }
  return i;
}
function ye(t) {
  return String(t?.status || "").toLowerCase();
}
function pi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function pn(t) {
  const e = ye(t);
  return e === "completed" || e === "failed";
}
function he(t) {
  const e = ye(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !pi(t.last_error);
}
function fn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? he(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function mn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = ti(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = ye(t);
  return he(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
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
async function yn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, i, a;
  do {
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: p } = await ft.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Qa(p)) throw new Error("Invalid automation status response");
    if (e.push(...p.drives), i = p.delivery_failures, p.legacy_adoption) {
      const { state: $, unresolved: b, dependency_blocked: h } = p.legacy_adoption;
      a = { state: $, unresolved: b, dependency_blocked: h };
    }
    if (o = p.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
}
const fi = ["aria-label"], mi = { class: "kx-drawer-head" }, gi = { class: "kx-ficon" }, vi = { class: "kx-drawer-id" }, yi = { class: "kx-drawer-name" }, hi = { class: "kx-drawer-sub" }, ki = { class: "kx-drawer-controls" }, _i = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, xi = ["aria-selected", "data-testid", "onClick"], wi = { class: "kx-drawer-body" }, $i = {
  key: 0,
  class: "kx-dsec"
}, Ci = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, Si = { class: "kx-errcard-head" }, Pi = { class: "kx-errcard-cause" }, Di = { class: "kx-dgrid" }, zi = { class: "kx-dfact-k" }, Ai = { class: "kx-dfact-v" }, Ei = {
  key: 1,
  class: "kx-dsub"
}, Ii = { class: "kx-metrics" }, Li = { class: "kx-metric-k" }, Ri = ["title"], Mi = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, ji = {
  key: 2,
  class: "kx-dnote"
}, Ti = {
  key: 2,
  class: "kx-dsec"
}, Oi = { class: "kx-dgrid is-three" }, Bi = { class: "kx-dfact" }, Fi = { class: "kx-dfact-v" }, Ui = { class: "kx-dfact" }, Ni = { class: "kx-dfact-v" }, Hi = { class: "kx-dfact" }, Vi = { class: "kx-dfact-v" }, Ki = {
  key: 0,
  class: "kx-dsub"
}, qi = /* @__PURE__ */ kt({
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
    ], g = E(() => n.automation.title || n.automation.id), p = E(() => n.automation.icon || n.type?.icon || "tabler:bolt"), $ = E(() => n.type?.title || "Automation"), b = E(() => n.automation.public_state), h = E(() => an(n.type)), y = E(() => ln(h.value)), m = E(() => h.value.declared.includes("status")), c = M(null);
    let D = 0;
    async function z(_) {
      const x = ++D;
      if (!_ || !n.automation.drive_status || n.automation.availability) {
        c.value = null;
        return;
      }
      c.value = n.automation.drive_status;
      const k = await yn(_);
      x === D && n.automation.id === _ && (c.value = k);
    }
    yt(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([_]) => {
      z(_).catch((x) => de.handleError("other", { message: String(x) }));
    }, { immediate: !0 });
    const H = E(() => mn(b.value, m.value, c.value, n.automation.availability)), B = E(() => H.value.kind === "off"), nt = E(() => pn(b.value)), Z = E(() => (h.value.declared.includes("pause") || h.value.declared.includes("resume")) && !nt.value), R = E(() => he(b.value)), N = E(() => sn(h.value.declared)), W = E(() => {
      if (n.automation.availability) return fn(b.value, n.automation.availability)?.text || "";
      const _ = ei(c.value);
      if (_) return _;
      const x = typeof b.value?.last_error == "string" ? b.value.last_error.trim() : "";
      return R.value ? x : "";
    }), Q = E(() => vn(n.type?.public_state_schema?.fields, b.value)), dt = E(() => {
      const _ = n.type?.public_state_schema?.fields;
      return [...Yt(_, b.value, !1), ...Yt(_, b.value, !0)];
    }), J = E(() => {
      const _ = b.value, x = [];
      Q.value && x.push({ label: "When", value: Q.value });
      const k = ni(c.value);
      !c.value?.legacy_adoption && _?.next_run_at && !k.some((st) => st.label === "Next run") && x.push({ label: "Next run", value: ht(_.next_run_at, { future: !0 }) });
      for (const st of k)
        x.push({ label: st.label, value: st.time ? ht(st.value, { future: !0 }) : st.value });
      return x;
    }), it = E(() => {
      const _ = c.value?.drives.flatMap((k) => typeof k.last_round_at == "string" ? [k.last_round_at] : []) || [], x = c.value?.delivery_failures?.last_error?.at;
      return x && _.push(x), _.sort().at(-1) || b.value?.last_run_at;
    }), u = E(() => c.value?.delivery_failures), L = M(null);
    yt(() => n.automation.id, () => {
      L.value = null;
    });
    const j = E(() => L.value ? L.value.latest || b.value?.status || "—" : u.value?.count ? "Failed delivery" : b.value?.status || "—"), ot = E(() => L.value ? `${L.value.failed}${L.value.more ? "+" : ""}` : String(u.value?.count ?? 0)), mt = E(() => {
      const _ = u.value?.last_error;
      return _ ? `${_.code}: ${_.message}` : b.value?.last_error;
    }), _t = E(() => ve(n.type)), v = E(() => nn(n.automation, n.type)), I = E(() => ({ location: en(n.type) }));
    return yt(() => n.automation.id, () => {
      i.value = "overview";
    }), (_, x) => (s(), l(V, null, [
      d("div", {
        class: "kx-drawer-scrim",
        onClick: x[0] || (x[0] = (k) => o("close"))
      }),
      d("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        d("header", mi, [
          d("span", gi, [
            A(r(T), {
              icon: p.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          d("div", vi, [
            G((s(), l("div", yi, [
              Y(P(g.value), 1)
            ])), [
              [r(pt)]
            ]),
            G((s(), l("div", hi, [
              Y(P($.value), 1)
            ])), [
              [r(pt)]
            ])
          ]),
          A(r(ge), {
            severity: r(gn)(H.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: F(() => [
              H.value.kind === "live" ? (s(), U(r(T), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : C("", !0),
              Y(" " + P(H.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          d("div", ki, [
            Z.value ? (s(), U(r(X), {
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
                A(r(T), {
                  icon: B.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: K(k)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : C("", !0),
            A(un, {
              items: y.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: x[2] || (x[2] = (k) => !t.automation.deleting_at && o("action", k))
            }, null, 8, ["items", "name", "disabled"]),
            A(r(X), {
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
                A(r(T), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: K(k)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        d("nav", _i, [
          (s(), l(V, null, ut(a, (k) => d("button", {
            key: k.id,
            type: "button",
            role: "tab",
            class: K(["kx-drawer-tab", i.value === k.id && "is-active"]),
            "aria-selected": i.value === k.id,
            "data-testid": `drawer-tab-${k.id}`,
            onClick: (st) => i.value = k.id
          }, [
            A(r(T), {
              icon: k.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Y(" " + P(k.label), 1)
          ], 10, xi)), 64))
        ]),
        d("div", wi, [
          i.value === "overview" ? (s(), l("section", $i, [
            W.value ? (s(), l("div", Ci, [
              d("div", Si, [
                A(r(T), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                d("span", null, P(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              d("p", Pi, P(W.value), 1),
              N.value ? (s(), U(r(X), {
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
                  A(r(T), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: K(k)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : C("", !0)
            ])) : C("", !0),
            d("div", Di, [
              (s(!0), l(V, null, ut(J.value, (k) => (s(), l("div", {
                key: k.label,
                class: "kx-dfact"
              }, [
                d("span", zi, P(k.label), 1),
                G((s(), l("strong", Ai, [
                  Y(P(k.value), 1)
                ])), [
                  [r(pt)]
                ])
              ]))), 128))
            ]),
            dt.value.length ? (s(), l("div", Ei, [
              x[10] || (x[10] = d("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              d("div", Ii, [
                (s(!0), l(V, null, ut(dt.value, (k) => (s(), l("span", {
                  key: k.label,
                  class: "kx-metric"
                }, [
                  k.icon ? (s(), U(r(T), {
                    key: 0,
                    icon: k.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : C("", !0),
                  d("span", Li, P(k.label), 1),
                  d("span", {
                    class: "kx-metric-v",
                    title: k.title
                  }, P(k.value), 9, Ri)
                ]))), 128))
              ])
            ])) : C("", !0)
          ])) : i.value === "config" ? (s(), l("section", Mi, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Wt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: x[5] || (x[5] = (k) => o("changed"))
            }, null, 8, ["attrs"])) : C("", !0),
            _t.value && !t.automation.deleting_at ? (s(), U(Wt, {
              key: 1,
              class: "kx-manage-host",
              tag: _t.value,
              config: v.value,
              meta: I.value,
              onChange: x[6] || (x[6] = (k) => o("changed")),
              onClose: x[7] || (x[7] = (k) => i.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (s(), l("div", ji, "This automation type declares no settings view."))
          ])) : (s(), l("section", Ti, [
            d("div", Oi, [
              d("div", Bi, [
                x[11] || (x[11] = d("span", { class: "kx-dfact-k" }, "Last run", -1)),
                G((s(), l("strong", Fi, [
                  Y(P(it.value ? r(ht)(it.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(pt)]
                ])
              ]),
              d("div", Ui, [
                x[12] || (x[12] = d("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                G((s(), l("strong", Ni, [
                  Y(P(j.value), 1)
                ])), [
                  [r(pt)]
                ])
              ]),
              d("div", Hi, [
                x[13] || (x[13] = d("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                G((s(), l("strong", Vi, [
                  Y(P(ot.value), 1)
                ])), [
                  [r(pt)]
                ])
              ])
            ]),
            typeof mt.value == "string" && mt.value.trim() ? (s(), l("div", Ki, [
              x[14] || (x[14] = d("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              d("p", {
                class: K(["kx-dmsg", R.value || u.value?.count ? "is-err" : "is-ok"])
              }, P(mt.value), 3)
            ])) : C("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Ga, {
              key: 1,
              root: t.automation.id,
              onSummary: x[8] || (x[8] = (k) => L.value = k),
              onError: x[9] || (x[9] = (k) => r(de).handleError("other", { message: k.message }))
            }, null, 8, ["root"])) : C("", !0)
          ]))
        ])
      ], 8, fi)
    ], 64));
  }
});
function Wi(t) {
  const e = M(!1), n = M(null), o = M({}), i = M(!1), a = M(!1), g = M(""), p = M(null), $ = M(null);
  let b = null;
  const h = M(""), y = E(() => t.types.value.filter(
    (u) => u.installable !== !1 && Object.entries(t.inputPreset.value).every(([L, j]) => {
      const ot = u.inputs?.properties?.[L];
      return !!ot && (!ot.enum || typeof j == "string" && ot.enum.includes(j));
    })
  )), m = E(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), c = E(() => n.value ? io(n.value).filter(([u]) => !(u in t.inputPreset.value)) : []), D = E(() => {
    const u = h.value.trim().toLowerCase();
    return u ? y.value.filter(
      (L) => (L.title || "").toLowerCase().includes(u) || (L.name || "").toLowerCase().includes(u) || pe(L).toLowerCase().includes(u)
    ) : y.value;
  });
  function z(u) {
    Q(), h.value = "", n.value = u || null, o.value = u ? { ...Pe(u), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, ie(Z);
  }
  function H(u) {
    Q(), n.value = u, o.value = { ...Pe(u), ...t.inputPreset.value }, g.value = "", ie(Z);
  }
  function B() {
    Q(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function nt() {
    !m.value || n.value || ie(() => $.value?.focus({ preventScroll: !0 }));
  }
  async function Z() {
    const u = n.value, L = fe(u);
    if (!(!L || !u || !p.value))
      try {
        if (await no(L, { timeoutMs: 8e3 }), n.value?.id !== u.id || !p.value) return;
        const j = document.createElement(L);
        j.setAttribute("type-id", u.id), j.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && j.setAttribute("parent-id", t.effectiveParentId.value), j.setAttribute("embedded", "true"), j.addEventListener("automation-installed", W), j.addEventListener("submit-state", R), p.value.innerHTML = "", p.value.appendChild(j), b = j;
      } catch (j) {
        const ot = jr(u);
        g.value = `Failed to load setup UI (${L}${ot ? ` at ${ot}` : ""}): ` + (j instanceof Error ? j.message : String(j));
      }
  }
  function R(u) {
    a.value = !!u.detail?.saving;
  }
  function N() {
    fe(n.value) ? Tr(b) : it();
  }
  async function W(u) {
    const L = u.detail;
    if (L?.success === !1) {
      g.value = L?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: L?.id });
      return;
    }
    B(), await t.reload();
  }
  function Q() {
    b && (b.removeEventListener("automation-installed", W), b.removeEventListener("submit-state", R), b.remove(), b = null), p.value && (p.value.innerHTML = "");
  }
  function dt() {
    const u = t.preferredTypeId.value;
    return u ? y.value.find((L) => L.id === u) : void 0;
  }
  function J() {
    z(dt());
  }
  async function it() {
    const u = n.value;
    if (!u) return;
    const L = so(u, o.value);
    if (L) {
      g.value = L;
      return;
    }
    i.value = !0, g.value = "";
    try {
      const { data: j } = await ft.post("/api/v1/automations", {
        type: u.id,
        input: lo(u, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (j?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: j.id });
          return;
        }
        B(), await t.reload();
      } else
        g.value = lt({ response: { data: j } }, "install failed");
    } catch (j) {
      g.value = lt(j, "install failed");
    } finally {
      i.value = !1;
    }
  }
  return {
    showTypeCatalog: m,
    installFields: c,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: i,
    customSaving: a,
    installError: g,
    customInstallHost: p,
    installSearchInput: $,
    typeSearch: h,
    filteredTypes: D,
    openInstall: z,
    openPreferredInstall: J,
    chooseType: H,
    closeInstall: B,
    focusInstallDialog: nt,
    onCreate: N,
    unmountCustomInstallUi: Q
  };
}
function Yi({ automations: t, types: e, query: n, drawerId: o }) {
  const i = E(() => {
    const u = {};
    for (const L of e.value) u[L.id] = L;
    return u;
  }), a = E(() => {
    const u = n.value.trim().toLowerCase();
    return u ? t.value.filter(
      (L) => (L.title || "").toLowerCase().includes(u) || (L.description || "").toLowerCase().includes(u) || (L.type || "").toLowerCase().includes(u)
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
    return rn(p(u));
  }
  function h(u, L) {
    return b(u).has(L);
  }
  function y(u) {
    return on(b(u));
  }
  function m(u) {
    return ln(an(p(u)));
  }
  function c(u) {
    return sn(b(u));
  }
  function D(u) {
    return ve(p(u));
  }
  function z(u) {
    return en(p(u));
  }
  function H(u) {
    return u ? nn(u, p(u)) : {};
  }
  function B(u) {
    return u.public_state;
  }
  function nt(u) {
    return Yt(p(u)?.public_state_schema?.fields, B(u), !1);
  }
  function Z(u) {
    return Yt(p(u)?.public_state_schema?.fields, B(u), !0);
  }
  function R(u) {
    return pn(B(u));
  }
  function N(u) {
    return fn(B(u), u.availability);
  }
  function W(u) {
    return mn(B(u), h(u, "status"), u.drive_status, u.availability);
  }
  function Q(u) {
    return W(u).kind === "off";
  }
  function dt(u) {
    return vn(p(u)?.public_state_schema?.fields, B(u));
  }
  const J = E(() => t.value.find((u) => u.id === o.value) || null), it = E(() => J.value ? p(J.value) : void 0);
  return {
    typeById: i,
    filtered: a,
    pretty: g,
    typeFor: p,
    iconFor: $,
    declaredActions: b,
    hasAction: h,
    runNowFor: y,
    actionItemsFor: m,
    recoverFor: c,
    manageTag: D,
    manageLocation: z,
    manageConfig: H,
    statusFor: B,
    metrics: nt,
    detailMetrics: Z,
    isTerminal: R,
    rowMessage: N,
    statusOf: W,
    isPaused: Q,
    subtitleLine: dt,
    drawerAutomation: J,
    drawerType: it
  };
}
function Zi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function g(y, m) {
    const c = m.meta, D = t.value.find((z) => z.id === y);
    D && (D.public_state = { ...D.public_state || {}, ...c }, typeof c.title == "string" && (D.title = c.title), typeof c.comment == "string" && (D.description = c.comment), p(y).catch((z) => de.handleError("other", { message: String(z) })));
  }
  async function p(y) {
    if (!t.value.some((z) => z.id === y && z.drive_status)) return;
    const m = Symbol(y);
    a.set(y, m);
    const c = await yn(y);
    if (a.get(y) !== m) return;
    a.delete(y);
    const D = t.value.find((z) => z.id === y);
    D && (D.drive_status = c);
  }
  function $(y) {
    const m = {};
    for (const c of e(y)?.public_state_schema?.fields || [])
      c?.key && c.type && (m[c.key] = c.type);
    return m;
  }
  function b() {
    i++, o.clear(), a.clear();
    for (const y of n.values()) y();
    n.clear();
  }
  function h() {
    const y = new Set(t.value.map((c) => c.id).filter(Boolean));
    for (const [c, D] of n)
      y.has(c) || (D(), n.delete(c), a.delete(c));
    const m = i;
    for (const c of y) {
      if (n.has(c) || o.has(c)) continue;
      o.add(c);
      const D = t.value.find((H) => H.id === c), z = Ko(c, (H) => g(c, H), D ? $(D) : void 0);
      if (o.delete(c), !!z) {
        if (m !== i || !t.value.some((H) => H.id === c)) {
          z();
          continue;
        }
        n.set(c, z);
      }
    }
  }
  return { syncRealtimeSubscriptions: h, clearRealtimeSubscriptions: b, refreshDriveStatus: p };
}
function Gi() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Xi({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: a }) {
  async function g() {
    try {
      const { data: h } = await ft.get("/api/v1/automations/types");
      e.value = h?.success ? h.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const p = Gi();
  async function $() {
    const h = p();
    n.value = !0, o.value = "";
    try {
      const { data: y } = await ft.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!y?.success) throw new Error(lt(y?.error, "failed to load automations"));
      if (!h()) return;
      t.value = y.automations || [], a();
    } catch (y) {
      if (!h()) return;
      a(), o.value = lt(y, "failed to load automations");
    } finally {
      h() && (n.value = !1);
    }
  }
  async function b() {
    await g(), await $();
  }
  return { fetchTypes: g, fetchAutomations: $, reload: b };
}
function Ji(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await ft.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", p = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), $ = URL.createObjectURL(p), b = document.createElement("a");
      b.href = $, b.download = `${g}.automation.json`, document.body.appendChild(b), b.click(), b.remove(), URL.revokeObjectURL($);
    } catch (a) {
      e.value = lt(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Qi = { class: "kx" }, ts = {
  key: 0,
  class: "kx-head"
}, es = { class: "kx-head-icon" }, ns = { class: "kx-head-actions" }, os = { class: "kx-count-muted" }, rs = { class: "kx-search kx-search-bar" }, as = {
  key: 1,
  class: "kx-err"
}, is = {
  key: 2,
  class: "kx-body"
}, ss = {
  key: 0,
  class: "kx-loading"
}, ls = {
  key: 1,
  class: "kx-empty"
}, us = { class: "kx-empty-ico" }, ds = {
  key: 2,
  class: "kx-empty"
}, cs = {
  key: 3,
  class: "kx-list"
}, bs = ["aria-label", "onClick", "disabled"], ps = { class: "kx-ficon" }, fs = { class: "kx-id" }, ms = ["title"], gs = { class: "kx-sub" }, vs = { key: 0 }, ys = { key: 1 }, hs = { key: 2 }, ks = { class: "kx-actions" }, _s = {
  key: 0,
  class: "kx-rowfoot"
}, xs = ["title"], ws = { class: "kx-modal-head-icon" }, $s = { class: "kx-modal-head-text" }, Cs = { class: "kx-modal-head-title" }, Ss = { class: "kx-modal-head-sub" }, Ps = { class: "kx-modal-body" }, Ds = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, As = { class: "kx-modal-head-title" }, Es = { class: "kx-modal-head-sub" }, Is = { class: "kx-modal-body" }, Ls = { class: "kx-modal-body" }, Rs = {
  key: 0,
  class: "kx-delopts"
}, Ms = ["onUpdate:modelValue"], js = { class: "kx-delopt-copy" }, Ts = { class: "kx-delopt-t" }, Os = {
  key: 0,
  class: "kx-delopt-d"
}, Bs = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, Fs = /* @__PURE__ */ kt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), i = M(!1), a = M(""), g = M(""), p = M(""), $ = /* @__PURE__ */ new Map(), b = M(""), h = M(""), y = Yi({ automations: n, types: o, query: g, drawerId: h }), {
      filtered: m,
      pretty: c,
      typeFor: D,
      iconFor: z,
      hasAction: H,
      actionItemsFor: B,
      recoverFor: nt,
      manageTag: Z,
      manageLocation: R,
      manageConfig: N,
      metrics: W,
      detailMetrics: Q,
      isTerminal: dt,
      rowMessage: J,
      statusOf: it,
      isPaused: u,
      subtitleLine: L,
      drawerAutomation: j,
      drawerType: ot
    } = y, mt = Zi(n, D), { syncRealtimeSubscriptions: _t, clearRealtimeSubscriptions: v, refreshDriveStatus: I } = mt, _ = Ji(b, a, c), { exportAutomation: x } = _, k = qn(), st = Wn(), vt = E(() => k.value?.mode === "create"), Gt = E(() => k.value?.mode === "component"), hn = uo(k), ke = E(() => String(k.value?.componentId || "").trim()), Xt = E(() => Mr(k.value?.route)), _e = E(() => Xt.value?.typeId || String(k.value?.typeId || "").trim()), kn = E(() => ke.value || hn.value), _n = Xi({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => ke.value || void 0,
      syncRealtimeSubscriptions: _t
    }), { fetchAutomations: xt, reload: Jt } = _n, Dt = Wi({
      types: o,
      createMode: vt,
      componentMode: Gt,
      effectiveParentId: kn,
      preferredTypeId: _e,
      inputPreset: E(() => Xt.value?.input ?? We(k.value?.input)),
      emitHost: (w, S) => st(w, S),
      reload: () => Jt()
    });
    yt([Xt, () => o.value.some((w) => w.id === _e.value)], ([w, S]) => {
      w && S && Dt.openPreferredInstall();
    }, { immediate: !0 });
    const ct = M(null), Nt = M({}), zt = M(!1), wt = M(""), rt = M(null), gt = M(null);
    function xn(w) {
      gt.value = w;
    }
    function xe() {
      gt.value = null;
    }
    function wn(w) {
      const S = w?.id || "";
      return {
        resource_id: S,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(S)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(S)}`,
        title: w ? c(w) : ""
      };
    }
    function we(w, S) {
      if (!w.deleting_at)
        switch (S) {
          case "reconfigure":
            En(w);
            break;
          case "share":
            xn(w);
            break;
          case "export":
            x(w);
            break;
          case "delete":
            te(w);
            break;
          default:
            Qt(w, S);
        }
    }
    function $e(w) {
      if (w.deleting_at) return;
      const S = nt(w);
      S && Qt(w, S);
    }
    function $n(w) {
      h.value = w.id, xt();
    }
    function Cn() {
      h.value = "";
    }
    function Sn(w) {
      const S = j.value;
      S && we(S, w);
    }
    function Pn() {
      const w = j.value;
      w && $e(w);
    }
    async function Qt(w, S) {
      if (w.deleting_at || p.value) return;
      p.value = w.id, a.value = "";
      const f = D(w)?.controls?.some((at) => at.name === S) === !0, q = `${w.id}:${S}`, Ce = f ? $.get(q) || crypto.randomUUID() : "";
      f && $.set(q, Ce);
      try {
        const { data: at } = await ft.post(
          `/api/v1/automations/${w.id}/actions/${S}`,
          f ? { request_id: Ce } : {}
        );
        if (!at?.success) {
          a.value = lt({ response: { data: at } }, `${S} failed`);
          return;
        }
        if (f && at.result?.state === "succeeded" && $.delete(q), at.result && typeof at.result == "object") {
          const { success: oe, ...Ln } = at.result;
          w.public_state = { ...w.public_state || {}, ...Ln };
        }
        if (w.drive_status?.drives?.length)
          await I(w.id);
        else if (S === "pause" || S === "resume") {
          const oe = typeof at.result?.paused == "boolean" ? at.result.paused : S === "pause";
          w.public_state = {
            ...w.public_state || {},
            enabled: !oe,
            status: at.result?.status || (oe ? "paused" : "active")
          };
        }
      } catch (at) {
        a.value = lt(at, `${S} failed`);
      } finally {
        p.value = "";
      }
    }
    async function Dn(w) {
      await Qt(w, u(w) ? "resume" : "pause");
    }
    function te(w) {
      ct.value = w, wt.value = "";
      const S = D(w), f = {};
      for (const q of S?.delete_options || []) f[q.key] = !!q.default;
      Nt.value = f;
    }
    function ee(w) {
      return w ? D(w)?.delete_options || [] : [];
    }
    function zn(w) {
      rt.value = null, te(w);
    }
    async function An() {
      const w = ct.value;
      if (w) {
        zt.value = !0, wt.value = "";
        try {
          const f = ee(w).length ? { options: { ...Nt.value } } : {}, { data: q } = await ft.delete(`/api/v1/automations/${w.id}`, { data: f });
          q?.success ? (In(w.id, q), ct.value = null, await xt()) : wt.value = lt({ response: { data: q } }, "failed to delete automation");
        } catch (S) {
          wt.value = lt(S, "failed to delete automation");
        } finally {
          zt.value = !1;
        }
      }
    }
    function En(w) {
      Z(w) && (rt.value = w);
    }
    async function ne(w = !0) {
      rt.value = null, w && await Jt();
    }
    Yn(async () => {
      try {
        await Jt(), vt.value && Dt.openPreferredInstall();
      } catch (w) {
        a.value = lt(w, "host API unavailable");
      }
    }), me(() => {
      Dt.unmountCustomInstallUi(), v();
    });
    const { acceptDeletion: In } = qo(n, (w) => w.id, void 0, xt);
    return (w, S) => (s(), l("div", Qi, [
      vt.value ? C("", !0) : (s(), l("header", ts, [
        Gt.value ? C("", !0) : (s(), l(V, { key: 0 }, [
          d("div", es, [
            A(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          S[9] || (S[9] = d("div", { class: "kx-head-text" }, [
            d("h1", { class: "kx-head-title" }, "Automations"),
            d("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        d("div", ns, [
          d("span", os, P(n.value.length) + " automation" + P(n.value.length !== 1 ? "s" : ""), 1),
          d("div", rs, [
            A(r(T), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            G(d("input", {
              "onUpdate:modelValue": S[0] || (S[0] = (f) => g.value = f),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [ue, g.value]
            ])
          ]),
          A(r(X), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: S[1] || (S[1] = (f) => r(Dt).openPreferredInstall())
          }, {
            icon: F(({ class: f }) => [
              A(r(T), {
                icon: "tabler:plus",
                class: K(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !vt.value && a.value ? (s(), l("div", as, P(a.value), 1)) : C("", !0),
      vt.value ? C("", !0) : (s(), l("div", is, [
        i.value && !n.value.length ? (s(), l("div", ss, [
          A(r(T), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          S[10] || (S[10] = Y(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (s(), l("div", cs, [
          (s(!0), l(V, null, ut(r(m), (f) => (s(), l("div", {
            key: f.id,
            class: K(["kx-row", h.value === f.id && "is-open"])
          }, [
            d("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(c)(f)} details`,
              onClick: (q) => !f.deleting_at && $n(f),
              disabled: !!f.deleting_at
            }, [
              d("span", ps, [
                A(r(T), {
                  icon: r(z)(f),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              d("span", fs, [
                d("span", {
                  class: "kx-name",
                  title: r(c)(f)
                }, P(r(c)(f)), 9, ms),
                d("span", gs, [
                  d("span", null, P(r(D)(f)?.title || "Automation"), 1),
                  r(L)(f) ? (s(), l("span", vs, " · " + P(r(L)(f)), 1)) : C("", !0),
                  r(Lt)(f.drive_status).last ? (s(), l("span", ys, " · last ran " + P(r(ht)(r(Lt)(f.drive_status).last, { future: !0 })), 1)) : C("", !0),
                  r(Lt)(f.drive_status).next ? (s(), l("span", hs, " · next " + P(r(ht)(r(Lt)(f.drive_status).next, { future: !0 })), 1)) : C("", !0)
                ])
              ])
            ], 8, bs),
            A(r(ge), {
              severity: r(gn)(r(it)(f).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: F(() => [
                r(it)(f).kind === "live" ? (s(), U(r(T), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : C("", !0),
                Y(" " + P(r(it)(f).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            d("div", ks, [
              (r(H)(f, "pause") || r(H)(f, "resume")) && !r(dt)(f) ? (s(), U(r(X), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!f.deleting_at || p.value === f.id,
                "aria-label": `${r(u)(f) ? "Resume" : "Pause"} ${r(c)(f)}`,
                title: r(u)(f) ? "Resume" : "Pause",
                onClick: (q) => Dn(f)
              }, {
                icon: F(({ class: q }) => [
                  A(r(T), {
                    icon: r(u)(f) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: K(q)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : C("", !0),
              A(un, {
                items: r(B)(f),
                name: r(c)(f),
                busy: !!f.deleting_at || p.value === f.id,
                onSelect: (q) => we(f, q)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            f.deleting_at || r(J)(f) || r(Q)(f).length || r(W)(f).length ? (s(), l("div", _s, [
              A(Bo, {
                state: f,
                onRetry: (q) => te(f)
              }, null, 8, ["state", "onRetry"]),
              r(J)(f) ? (s(), l("div", {
                key: 0,
                class: K(["kx-rowmsg", `kx-rowmsg-${r(J)(f)?.tone}`])
              }, [
                A(r(T), {
                  icon: r(J)(f)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                d("span", {
                  class: "kx-rowmsg-txt",
                  title: r(J)(f)?.text
                }, P(r(J)(f)?.text), 9, xs),
                r(J)(f)?.tone === "error" && r(nt)(f) ? (s(), U(r(X), {
                  key: 0,
                  type: "button",
                  severity: "danger",
                  text: "",
                  size: "small",
                  class: "kx-recover",
                  "data-testid": "row-recover",
                  "aria-label": `Recover ${r(c)(f)}`,
                  disabled: !!f.deleting_at || p.value === f.id,
                  label: "Recover",
                  onClick: (q) => $e(f)
                }, {
                  icon: F(({ class: q }) => [
                    A(r(T), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: K(q)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : C("", !0)
              ], 2)) : C("", !0),
              A(ha, {
                face: r(W)(f),
                detail: r(Q)(f)
              }, null, 8, ["face", "detail"])
            ])) : C("", !0)
          ], 2))), 128))
        ])) : (s(), l("div", ds, [...S[13] || (S[13] = [
          d("div", { class: "kx-empty-title" }, "No matches", -1),
          d("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (s(), l("div", ls, [
          d("div", us, [
            A(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          S[11] || (S[11] = d("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          S[12] || (S[12] = d("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ])),
      r(j) ? (s(), U(qi, {
        key: 3,
        automation: r(j),
        type: r(ot),
        onClose: Cn,
        onAction: Sn,
        onRecover: Pn,
        onChanged: r(xt)
      }, null, 8, ["automation", "type", "onChanged"])) : C("", !0),
      A(ca, {
        flow: r(Dt),
        "component-mode": Gt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      rt.value ? (s(), U(r(Rt), {
        key: 4,
        visible: !!rt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(c)(rt.value),
        "onUpdate:visible": S[5] || (S[5] = (f) => {
          f || ne(!1);
        })
      }, {
        header: F(() => [
          d("span", ws, [
            A(r(T), {
              icon: r(z)(rt.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          d("span", $s, [
            d("span", Cs, P(r(c)(rt.value)), 1),
            G((s(), l("span", Ss, [
              Y(P(r(D)(rt.value)?.title || "Automation"), 1)
            ])), [
              [r(pt)]
            ])
          ])
        ]),
        footer: F(() => [
          A(r(X), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: S[4] || (S[4] = (f) => zn(rt.value))
          }, {
            icon: F(({ class: f }) => [
              A(r(T), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: K(f)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: F(() => [
          d("div", Ps, [
            A(Wt, {
              class: "kx-manage-host",
              tag: r(Z)(rt.value),
              config: r(N)(rt.value),
              meta: { location: r(R)(rt.value) },
              onCreated: S[2] || (S[2] = (f) => ne(!0)),
              onClose: S[3] || (S[3] = (f) => ne(!0)),
              onChange: r(xt)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : C("", !0),
      gt.value ? (s(), U(r(Rt), {
        key: 5,
        visible: !!gt.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(c)(gt.value)}`,
        "onUpdate:visible": S[6] || (S[6] = (f) => {
          f || xe();
        })
      }, {
        header: F(() => [
          d("span", Ds, [
            A(r(T), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          d("span", zs, [
            d("span", As, "Share " + P(r(c)(gt.value)), 1),
            G((s(), l("span", Es, [
              Y(P(r(D)(gt.value)?.title || "Automation"), 1)
            ])), [
              [r(pt)]
            ])
          ])
        ]),
        default: F(() => [
          d("div", Is, [
            A(Wt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: wn(gt.value),
              onClose: xe,
              onChange: r(xt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : C("", !0),
      ct.value ? (s(), U(r(Rt), {
        key: 6,
        visible: !!ct.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": S[8] || (S[8] = (f) => {
          f || (ct.value = null);
        })
      }, {
        footer: F(() => [
          A(r(X), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: zt.value,
            onClick: S[7] || (S[7] = (f) => ct.value = null)
          }, null, 8, ["disabled"]),
          A(r(X), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: zt.value,
            disabled: zt.value,
            onClick: An
          }, {
            icon: F(({ class: f }) => [
              A(r(T), {
                icon: "tabler:trash",
                class: K(f),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: F(() => [
          d("div", Ls, [
            d("p", null, [
              S[14] || (S[14] = Y(" Delete ", -1)),
              d("strong", null, P(r(c)(ct.value)), 1),
              S[15] || (S[15] = Y("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            ee(ct.value).length ? (s(), l("div", Rs, [
              (s(!0), l(V, null, ut(ee(ct.value), (f) => (s(), l("label", {
                key: f.key,
                class: "kx-delopt"
              }, [
                G(d("input", {
                  "onUpdate:modelValue": (q) => Nt.value[f.key] = q,
                  type: "checkbox"
                }, null, 8, Ms), [
                  [Ke, Nt.value[f.key]]
                ]),
                d("span", js, [
                  d("span", Ts, P(f.title || f.key), 1),
                  f.description ? (s(), l("span", Os, P(f.description), 1)) : C("", !0)
                ])
              ]))), 128))
            ])) : C("", !0),
            wt.value ? (s(), l("div", Bs, P(wt.value), 1)) : C("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : C("", !0)
    ]));
  }
}), Gs = {
  rootComponent: Fs,
  plugins: [Zn]
};
export {
  Gs as mountConfig
};
//# sourceMappingURL=lazy-mount-BDIPpixM.js.map
