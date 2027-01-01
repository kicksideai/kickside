import { B as Mt, b as cn, s as bn, c as Qt, f as It, R as pn, d as fn, L as mo, e as Lt, v as Ut, g as go, U as ho, I as qe, h as yo, r as vn, i as ko, j as _o, k as xo, C as wo, m as $o, S as Co, _ as So, x as we, n as Po, u as Ao, a as zo, o as Eo, P as Do } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as u, mergeProps as V, renderSlot as pt, createTextVNode as tt, toDisplayString as x, resolveComponent as le, resolveDirective as mn, withDirectives as it, createBlock as H, resolveDynamicComponent as ue, withCtx as K, createCommentVNode as $, normalizeClass as U, createElementVNode as l, defineComponent as Et, computed as A, withModifiers as ae, Fragment as q, createVNode as P, unref as r, watch as At, onBeforeUnmount as be, Transition as Ro, isRef as Lo, vModelText as Se, renderList as dt, vModelCheckbox as gn, vModelDynamic as Io, ref as T, onMounted as hn, nextTick as ie } from "vue";
import { s as To, a as Mo, b as jo } from "./index-BSqkwqpC.js";
import { on as yn, api as St, host as Pe, loadByTagName as Oo } from "@wippy-fe/proxy";
import { Icon as O } from "@iconify/vue";
import { e as ft, _ as Ae } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as kn } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { i as _n, a as Fo, e as Bo, b as No, f as Uo, d as Ge, v as Ho, c as Vo, u as Ko } from "./install-form-6s2z0ljk.js";
import { r as Wo } from "./principals-Bury5BH3.js";
var qo = `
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
`, Go = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": bn(n.value) && String(n.value).length === 1,
      "p-badge-dot": cn(n.value) && !o.$slots.default,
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
}, Yo = Mt.extend({
  name: "badge",
  style: qo,
  classes: Go
}), Zo = {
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
  style: Yo,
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
  return (e = Xo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Xo(t) {
  var e = Jo(t, "string");
  return Wt(e) == "symbol" ? e : e + "";
}
function Jo(t, e) {
  if (Wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var xn = {
  name: "Badge",
  extends: Zo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(Ye(Ye({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Qo = ["data-p"];
function tr(t, e, n, o, i, a) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [pt(t.$slots, "default", {}, function() {
    return [tt(x(t.value), 1)];
  })], 16, Qo);
}
xn.render = tr;
var er = `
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
function yt(t, e, n) {
  return (e = nr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function nr(t) {
  var e = or(t, "string");
  return qt(e) == "symbol" ? e : e + "";
}
function or(t, e) {
  if (qt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var rr = {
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
}, ar = Mt.extend({
  name: "button",
  style: er,
  classes: rr
}), ir = {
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
  style: ar,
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
  return (e = sr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function sr(t) {
  var e = lr(t, "string");
  return Gt(e) == "symbol" ? e : e + "";
}
function lr(t, e) {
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
  extends: ir,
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
      return cn(this.fluid) ? !!this.$pcFluid : this.fluid;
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
    SpinnerIcon: To,
    Badge: xn
  },
  directives: {
    ripple: pn
  }
}, ur = ["data-p"], dr = ["data-p"];
function cr(t, e, n, o, i, a) {
  var d = le("SpinnerIcon"), p = le("Badge"), v = mn("ripple");
  return t.asChild ? pt(t.$slots, "default", {
    key: 1,
    class: U(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : it((s(), H(ue(t.as), V({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: K(function() {
      return [pt(t.$slots, "default", {}, function() {
        return [t.loading ? pt(t.$slots, "loadingicon", V({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (s(), u("span", V({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (s(), H(d, V({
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
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, ur)) : $("", !0)];
        }), t.label ? (s(), u("span", V({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), x(t.label), 17, dr)) : $("", !0), t.badge ? (s(), H(p, {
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
  }, 16, ["class", "data-p"])), [[v]]);
}
Z.render = cr;
var br = `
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
`, pr = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, fr = Mt.extend({
  name: "progressspinner",
  style: br,
  classes: pr
}), vr = {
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
  style: fr,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, wn = {
  name: "ProgressSpinner",
  extends: vr,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, mr = ["fill", "stroke-width"];
function gr(t, e, n, o, i, a) {
  return s(), u("div", V({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), u("svg", V({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [l("circle", V({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, mr)], 16))], 16);
}
wn.render = gr;
const hr = { key: 0 }, yr = /* @__PURE__ */ Et({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = A(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, i) => t.state.deleting_at ? (s(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = ae(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = ae(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), u(q, { key: 0 }, [
        l("span", null, [
          i[3] || (i[3] = tt("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), u("span", hr, ": " + x(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        P(r(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = ae((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), u(q, { key: 1 }, [
        P(r(wn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), Ht = "data-kx-cut-title";
function kr(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function $e(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && kr(t))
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
function _r(t, e) {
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
function xr(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, i] of Object.entries(t))
    n[o] = _r(e[o], i);
  return n;
}
function $n(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Vt(t) ? t : {}, i = [
    o,
    Vt(o.data) ? o.data : null,
    Vt(o.payload) ? o.payload : null,
    Vt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const d = String(a.component_id || ""), p = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!d && (!p.startsWith("component.") || p === "component.")) continue;
    } else if (d && d !== e || !d && p !== `component.${e}`) continue;
    const v = d || e || p.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: v, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: v } : {
      event: "component.meta.changed",
      component_id: v,
      meta: xr(Vt(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function wr(t, e, n) {
  const o = $n(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function $r(t, e) {
  const n = $n(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Cr(t, e, n) {
  if (!t) return null;
  const o = yn(`component.${t}`, (i) => {
    const a = wr(i, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function Sr(t, e, n, o) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function d(c, w) {
    const m = t.value.find((G) => e(G) === c), f = a.get(c), k = w?.job_id || f?.state.deletion_job_id || m?.deletion_job_id, S = f ? f.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((f || m?.deleting_at) && k === S || k && f?.superseded.has(k)) return;
    const E = {
      deleting_at: f?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, J = new Set(f?.superseded);
    for (const G of [f?.state.deletion_job_id, m?.deletion_job_id])
      G && G !== k && J.add(G);
    a.set(c, { state: E, superseded: J }), m && (Object.assign(m, E), m.deletion_job = void 0);
  }
  const p = At(() => t.value, (c, w = []) => {
    const m = c.filter((f) => !i.has(e(f)));
    for (const f of w)
      i.has(e(f)) || m.some((k) => e(k) === e(f)) || f.deleting_at && o?.(e(f));
    if (m.length !== c.length) {
      t.value = m;
      return;
    }
    for (const f of c) {
      f.deleting_at && f.deletion_job === void 0 && !w.includes(f) && (f.deletion_job = null);
      const k = a.get(e(f));
      if (k) {
        const E = f.deletion_job_id;
        f.deleting_at && E && E !== k.state.deletion_job_id && !k.superseded.has(E) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = E), E !== k.state.deletion_job_id && (f.deletion_job = void 0), Object.assign(f, k.state);
      }
      const S = w.find((E) => e(E) === e(f));
      f.deletion_job === void 0 && S?.deletion_job_id === f.deletion_job_id && (f.deletion_job = S?.deletion_job);
    }
  }, { immediate: !0 }), v = yn("@message", (c) => {
    const w = $r(c);
    if (!w) return;
    const m = t.value.find((f) => e(f) === w.component_id);
    w.event === "component.deleted" ? (m && !i.has(w.component_id) && o?.(w.component_id), i.add(w.component_id), a.delete(w.component_id), t.value = t.value.filter((f) => e(f) !== w.component_id)) : m && d(w.component_id, { job_id: w.deletion_job_id });
  });
  return be(() => {
    p(), typeof v == "function" && v();
  }), { acceptDeletion: d };
}
var Cn = {
  name: "WindowMaximizeIcon",
  extends: fn
};
function Pr(t) {
  return Dr(t) || Er(t) || zr(t) || Ar();
}
function Ar() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function zr(t, e) {
  if (t) {
    if (typeof t == "string") return ze(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ze(t, e) : void 0;
  }
}
function Er(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Dr(t) {
  if (Array.isArray(t)) return ze(t);
}
function ze(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Rr(t, e, n, o, i, a) {
  return s(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Pr(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Cn.render = Rr;
var Sn = {
  name: "WindowMinimizeIcon",
  extends: fn
};
function Lr(t) {
  return jr(t) || Mr(t) || Tr(t) || Ir();
}
function Ir() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Tr(t, e) {
  if (t) {
    if (typeof t == "string") return Ee(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(t, e) : void 0;
  }
}
function Mr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function jr(t) {
  if (Array.isArray(t)) return Ee(t);
}
function Ee(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Or(t, e, n, o, i, a) {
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
Sn.render = Or;
var Fr = Mt.extend({
  name: "focustrap-directive"
}), Br = go.extend({
  style: Fr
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
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Xe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ze(Object(n), !0).forEach(function(o) {
      Nr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ze(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Nr(t, e, n) {
  return (e = Ur(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ur(t) {
  var e = Hr(t, "string");
  return Yt(e) == "symbol" ? e : e + "";
}
function Hr(t, e) {
  if (Yt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Vr = Br.extend("focustrap", {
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
      var o = this, i = n.value || {}, a = i.onFocusIn, d = i.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(p) {
        p.forEach(function(v) {
          if (v.type === "childList" && !e.contains(document.activeElement)) {
            var c = function(m) {
              var f = qe(m) ? qe(m, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? m : Ut(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Ut(m);
              return bn(f) ? f : m.nextSibling && c(m.nextSibling);
            };
            Lt(c(v.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(p) {
        return a && a(p);
      }, e.$_pfocustrap_focusoutlistener = function(p) {
        return d && d(p);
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
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, d = o.firstFocusableSelector, p = d === void 0 ? "" : d, v = o.autoFocus, c = v === void 0 ? !1 : v, w = Ut(e, "[autofocus]".concat(this.getComputedSelector(a)));
      c && !w && (w = Ut(e, this.getComputedSelector(p))), Lt(w);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Ut(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Lt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? mo(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Lt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, a = i.tabIndex, d = a === void 0 ? 0 : a, p = i.firstFocusableSelector, v = p === void 0 ? "" : p, c = i.lastFocusableSelector, w = c === void 0 ? "" : c, m = function(E) {
        return ho("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: d,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(o)
        });
      }, f = m(this.onFirstHiddenElementFocus), k = m(this.onLastHiddenElementFocus);
      f.$_pfocustrap_lasthiddenfocusableelement = k, f.$_pfocustrap_focusableselector = v, f.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = f, k.$_pfocustrap_focusableselector = w, k.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(f), e.append(k);
    }
  }
});
function Je() {
  ko({
    variableName: vn("scrollbar.width").name
  });
}
function Qe() {
  yo({
    variableName: vn("scrollbar.width").name
  });
}
var Kr = `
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
`, Wr = {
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
}, qr = {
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
}, Gr = Mt.extend({
  name: "dialog",
  style: Kr,
  classes: qr,
  inlineStyles: Wr
}), Yr = {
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
  style: Gr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, de = {
  name: "Dialog",
  extends: Yr,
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
      this.modal && !this.isUnstyled && Po(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Lt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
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
      var e = function(i) {
        return i && i.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Lt(n, {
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", So(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && Co(document.body, {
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
          var o = xo(e.container), i = wo(e.container), a = n.pageX - e.lastPageX, d = n.pageY - e.lastPageY, p = e.container.getBoundingClientRect(), v = p.left + a, c = p.top + d, w = $o(), m = getComputedStyle(e.container), f = parseFloat(m.marginLeft), k = parseFloat(m.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (v >= e.minX && v + o < w.width && (e.lastPageX = n.pageX, e.container.style.left = v - f + "px"), c >= e.minY && c + i < w.height && (e.lastPageY = n.pageY, e.container.style.top = c - k + "px")) : (e.lastPageX = n.pageX, e.container.style.left = v - f + "px", e.lastPageY = n.pageY, e.container.style.top = c - k + "px");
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
    ripple: pn,
    focustrap: Vr
  },
  components: {
    Button: Z,
    Portal: _o,
    WindowMinimizeIcon: Sn,
    WindowMaximizeIcon: Cn,
    TimesIcon: Mo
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
    e && (o = o.filter(function(i) {
      return Object.getOwnPropertyDescriptor(t, i).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function en(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? tn(Object(n), !0).forEach(function(o) {
      Zr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : tn(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Zr(t, e, n) {
  return (e = Xr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Xr(t) {
  var e = Jr(t, "string");
  return Zt(e) == "symbol" ? e : e + "";
}
function Jr(t, e) {
  if (Zt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Zt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Qr = ["data-p"], ta = ["aria-labelledby", "aria-modal", "data-p"], ea = ["id"], na = ["data-p"];
function oa(t, e, n, o, i, a) {
  var d = le("Button"), p = le("Portal"), v = mn("focustrap");
  return s(), H(p, {
    appendTo: t.appendTo
  }, {
    default: K(function() {
      return [i.containerVisible ? (s(), u("div", V({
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
      }, t.ptm("mask")), [P(Ro, V({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: K(function() {
          return [t.visible ? it((s(), u("div", V({
            key: 0,
            ref: a.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": a.dataP
          }, t.ptmi("root")), [t.$slots.container ? pt(t.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(w) {
              return a.maximize(w);
            },
            initDragCallback: a.initDrag
          }) : (s(), u(q, {
            key: 1
          }, [t.showHeader ? (s(), u("div", V({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [pt(t.$slots, "header", {
            class: U(t.cx("title"))
          }, function() {
            return [t.header ? (s(), u("span", V({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), x(t.header), 17, ea)) : $("", !0)];
          }), l("div", V({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? pt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(w) {
              return a.maximize(w);
            }
          }, function() {
            return [P(d, V({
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
              icon: K(function(c) {
                return [pt(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), H(ue(a.maximizeIconComponent), V({
                    class: [c.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? pt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [P(d, V({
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
              icon: K(function(c) {
                return [pt(t.$slots, "closeicon", {}, function() {
                  return [(s(), H(ue(t.closeIcon ? "span" : "TimesIcon"), V({
                    class: [t.closeIcon, c.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), l("div", V({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, en(en({}, t.contentProps), t.ptm("content"))), [pt(t.$slots, "default")], 16, na), t.footer || t.$slots.footer ? (s(), u("div", V({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [pt(t.$slots, "footer", {}, function() {
            return [tt(x(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, ta)), [[v, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Qr)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
de.render = oa;
var ra = `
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
`, aa = {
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
}, ia = Mt.extend({
  name: "tag",
  style: ra,
  classes: aa
}), sa = {
  name: "BaseTag",
  extends: Qt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: ia,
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
function la(t, e, n) {
  return (e = ua(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ua(t) {
  var e = da(t, "string");
  return Xt(e) == "symbol" ? e : e + "";
}
function da(t, e) {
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
  extends: sa,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(la({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ca = ["data-p"];
function ba(t, e, n, o, i, a) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": a.dataP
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
  }) : $("", !0)], 16, ca);
}
Ie.render = ba;
function pa(t) {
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
  const n = pa(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", d = e?.future ?? !1, p = 6e4, v = 60 * p, c = 24 * v, w = 30 * c, m = 365 * c, f = o - n;
  if (d && f < 0) {
    const E = -f;
    return E < p ? "in <1m" : E < v ? `in ${Math.floor(E / p)}m` : E < c ? `in ${Math.floor(E / v)}h` : `in ${Math.floor(E / c)}d`;
  }
  const k = Math.max(0, f);
  if (k < p) return "just now";
  const S = i ? " ago" : "";
  return k < v ? `${Math.floor(k / p)}m${S}` : k < c ? `${Math.floor(k / v)}h${S}` : a === "year" ? k < w ? `${Math.floor(k / c)}d${S}` : k < m ? `${Math.floor(k / w)}mo${S}` : `${Math.floor(k / m)}y${S}` : `${Math.floor(k / c)}d${S}`;
}
const fa = "create";
function va(t) {
  const [e, n, o, ...i] = (t ?? "").split("/");
  if (e !== fa || !n || o === "" || i.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: _n(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function De(t) {
  return String(t.description || "").trim();
}
function Pn(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function An(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function Re(t) {
  return Pn(t?.component?.create_ui);
}
function ma(t) {
  return An(t?.component?.create_ui);
}
function Te(t) {
  return Pn(t?.component?.manage_ui);
}
function zn(t) {
  return An(t?.component?.manage_ui);
}
function En(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let nn = 0;
function ga(t) {
  t && (nn += 1, t.setAttribute("submit-nonce", String(nn)));
}
const ha = { class: "kx-modal-head-icon" }, ya = { class: "kx-modal-head-text" }, ka = { class: "kx-modal-head-title" }, _a = { class: "kx-modal-head-sub" }, xa = {
  key: 0,
  class: "kx-2p-l"
}, wa = { class: "kx-cat-search" }, $a = {
  key: 0,
  class: "kx-cat-empty"
}, Ca = {
  key: 1,
  class: "kx-cat"
}, Sa = ["onClick"], Pa = { class: "kx-cat-ico" }, Aa = { class: "kx-cat-text" }, za = { class: "kx-cat-name" }, Ea = {
  key: 0,
  class: "kx-cat-desc"
}, Da = { class: "kx-2p-r" }, Ra = {
  key: 0,
  class: "kx-2p-r-head"
}, La = { class: "kx-2p-r-body" }, Ia = {
  key: 0,
  class: "kx-2p-r-note"
}, Ta = {
  key: 1,
  class: "kx-2p-r-note"
}, Ma = {
  key: 2,
  class: "kx-form"
}, ja = { class: "kx-field-lbl" }, Oa = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, Fa = ["onUpdate:modelValue"], Ba = ["onUpdate:modelValue"], Na = ["onUpdate:modelValue", "type", "placeholder"], Ua = {
  key: 4,
  class: "kx-field-hint"
}, Ha = {
  key: 5,
  class: "kx-field-hint"
}, Va = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, Ka = /* @__PURE__ */ Et({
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
      installForm: d,
      installing: p,
      customSaving: v,
      installError: c,
      customInstallHost: w,
      installSearchInput: m,
      typeSearch: f,
      filteredTypes: k,
      chooseType: S,
      closeInstall: E,
      focusInstallDialog: J,
      onCreate: G
    } = e.flow;
    return (X, Q) => (s(), H(r(de), {
      visible: r(i),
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
        l("span", ha, [
          P(r(O), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", ya, [
          l("span", ka, x(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          it((s(), u("span", _a, [...Q[2] || (Q[2] = [
            tt("Configure an automation.", -1)
          ])])), [
            [r(Ct)]
          ])
        ])
      ]),
      footer: K(() => [
        r(c) ? (s(), u("div", Va, x(r(c)), 1)) : $("", !0),
        P(r(Z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(p) || r(v),
          onClick: r(E)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), H(r(Z), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(p) || r(v) ? "Creating…" : "Create",
          loading: r(p) || r(v),
          disabled: r(p) || r(v),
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
          r(n) ? (s(), u("div", xa, [
            l("div", wa, [
              P(r(O), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              it(l("input", {
                ref_key: "installSearchInput",
                ref: m,
                "onUpdate:modelValue": Q[0] || (Q[0] = (j) => Lo(f) ? f.value = j : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [Se, r(f)]
              ])
            ]),
            r(k).length ? (s(), u("div", Ca, [
              (s(!0), u(q, null, dt(r(k), (j) => (s(), u("button", {
                key: j.id,
                class: U(["kx-cat-card", r(a)?.id === j.id && "sel"]),
                onClick: (W) => r(S)(j)
              }, [
                l("span", Pa, [
                  P(r(O), {
                    icon: j.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Aa, [
                  l("span", za, x(j.title || j.name), 1),
                  r(De)(j) ? it((s(), u("span", Ea, [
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
              ], 10, Sa))), 128))
            ])) : (s(), u("div", $a, "No setups match “" + x(r(f)) + "”.", 1))
          ])) : $("", !0),
          l("div", Da, [
            r(n) ? (s(), u("div", Ra, "Setup")) : $("", !0),
            l("div", La, [
              r(a) ? (s(), u(q, { key: 1 }, [
                r(Re)(r(a)) ? (s(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: w,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), u("div", Ma, [
                  (s(!0), u(q, null, dt(r(o), ([j, W]) => (s(), u("label", {
                    key: j,
                    class: "kx-field"
                  }, [
                    l("span", ja, [
                      tt(x(W.title || j) + " ", 1),
                      r(Fo)(r(a), j) ? (s(), u("span", Oa, "*")) : $("", !0)
                    ]),
                    W.enum ? (s(), H(r(jo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(d)[j],
                      options: r(Bo)(r(a), j, W),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": W.title || j,
                      "onUpdate:modelValue": (et) => r(d)[j] = et
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : W.type === "boolean" ? it((s(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (et) => r(d)[j] = et,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, Fa)), [
                      [gn, r(d)[j]]
                    ]) : W.type === "number" || W.type === "integer" ? it((s(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (et) => r(d)[j] = et,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, Ba)), [
                      [
                        Se,
                        r(d)[j],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : it((s(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (et) => r(d)[j] = et,
                      class: "kx-input",
                      type: r(No)(W),
                      placeholder: W.description || ""
                    }, null, 8, Na)), [
                      [Io, r(d)[j]]
                    ]),
                    W.description && !(W.type !== "boolean" && !W.enum) ? (s(), u("span", Ua, x(W.description), 1)) : W.description && W.enum ? (s(), u("span", Ha, x(W.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (s(), u("div", Ta, "This automation needs no configuration."))
              ], 64)) : (s(), u("p", Ia, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), Wa = {
  key: 0,
  class: "kx-metrics"
}, qa = { class: "kx-metric-k" }, Ga = ["title"], Ya = {
  key: 1,
  class: "kx-metric-details"
}, Za = { class: "kx-metrics kx-metrics-detail" }, Xa = { class: "kx-metric-k" }, Ja = ["title"], Qa = /* @__PURE__ */ Et({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), u(q, null, [
      t.face.length ? (s(), u("div", Wa, [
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
          l("span", qa, x(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, x(o.value), 9, Ga)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (s(), u("details", Ya, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", Za, [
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
            l("span", Xa, x(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, x(o.value), 9, Ja)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), ti = /* @__PURE__ */ new Set(["pause", "resume"]), ei = /* @__PURE__ */ new Set(["reconfigure"]), on = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), Ce = {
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
function Dn(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function ni(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function rn(t) {
  return { label: ni(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function Rn(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function Ln(t) {
  const e = [...Rn(t)], n = !!Te(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: Dn(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function In(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function Tn(t) {
  const e = [];
  if (t.runNow) {
    const o = Ce[t.runNow] || Ce.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (ti.has(o) || o === t.runNow || t.runNow !== "run_now" && on.has(o) || ei.has(o) || n.has(o)) continue;
    n.add(o);
    const i = t.runNow === "run_now" && on.has(o) ? { ...rn(o), group: "run" } : Ce[o] || rn(o);
    e.push({ method: o, ...i, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const oi = ["run", "recovery", "edit", "delete"], ri = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function ai(t) {
  return oi.map((e) => ({ group: e, label: ri[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function ii(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const si = ["aria-label"], li = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, ui = ["data-testid", "aria-label", "disabled", "onClick"], di = { class: "kx-menu-item-body" }, ci = { class: "kx-menu-item-label" }, bi = { class: "kx-menu-item-desc" }, Mn = /* @__PURE__ */ Et({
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
    const n = t, o = e, i = T(!1), a = T(null), d = A(() => ai(n.items));
    function p() {
      i.value = !i.value;
    }
    function v() {
      i.value = !1;
    }
    function c(w) {
      n.disabled || w.disabled || (v(), o("select", w.method));
    }
    return (w, m) => (s(), u("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      P(r(Z), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: U(["kx-menu-trigger", i.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": i.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: p
      }, {
        icon: K(({ class: f }) => [
          P(r(O), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: U(f)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      P(kn, {
        open: i.value,
        "onUpdate:open": m[0] || (m[0] = (f) => i.value = f),
        anchor: a.value,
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
            (s(!0), u(q, null, dt(d.value, (f, k) => (s(), u(q, {
              key: f.group
            }, [
              f.label ? (s(), u("div", {
                key: 0,
                class: U(["kx-menu-group", k === 0 && "is-first"])
              }, x(f.label), 3)) : k > 0 ? (s(), u("div", li)) : $("", !0),
              (s(!0), u(q, null, dt(f.items, (S) => (s(), u("button", {
                key: S.method,
                type: "button",
                role: "menuitem",
                class: U(["kx-menu-item", [S.danger && "is-danger", S.warn && "is-warn"]]),
                "data-testid": `action-${S.method}`,
                "aria-label": r(ii)(S, t.name),
                disabled: t.disabled || S.disabled || t.busy && S.kind === "call",
                onClick: (E) => c(S)
              }, [
                P(r(O), {
                  icon: S.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", di, [
                  l("span", ci, [
                    tt(x(S.label) + " ", 1),
                    S.warn ? (s(), H(r(O), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", bi, x(S.description), 1)
                ])
              ], 10, ui))), 128))
            ], 64))), 128))
          ], 8, si)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), pi = {
  "aria-label": "History",
  class: "kx-history"
}, fi = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, vi = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, mi = {
  key: 0,
  class: "kx-dnote"
}, gi = { class: "kx-history-head" }, hi = ["datetime"], yi = {
  key: 0,
  class: "kx-history-actions"
}, ki = { class: "kx-history-state" }, _i = { class: "kx-history-kv" }, xi = { class: "kx-dfact-k" }, wi = ["aria-label"], $i = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Ci = { class: "kx-history-v" }, Si = { class: "kx-history-v" }, Pi = ["href"], Ai = {
  key: 0,
  class: "kx-dmsg is-err"
}, zi = {
  key: 1,
  class: "kx-dmsg is-err"
}, Ei = /* @__PURE__ */ Et({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = T([]), a = T([]), d = T([]), p = T(""), v = T(""), c = T(!1), w = T("");
    let m = 0;
    function f() {
      i.value = [], a.value = [], d.value = [], p.value = "", v.value = "";
    }
    function k(y) {
      return d.value.find((L) => L.type === y?.kind && L.id === y?.id)?.label || "Account unavailable";
    }
    function S(y, L) {
      const I = k(L);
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
    function X(y, L) {
      return y[L] || "Outcome unavailable";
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
          const L = new URL(y);
          if (L.protocol === "https:" || L.protocol === "http:") return L.href;
        } catch {
          return;
        }
    }
    const Y = A(() => [
      ...i.value.map((y) => ({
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
      ...a.value.map((y) => ({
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
    ].sort((y, L) => L.at.localeCompare(y.at) || y.key.localeCompare(L.key))), kt = A(() => {
      if (w.value || c.value && !i.value.length) return null;
      const y = [...i.value].sort((L, I) => I.round_at.localeCompare(L.round_at))[0];
      return {
        latest: y ? j(y) : null,
        failed: i.value.filter(W).length,
        more: !!p.value
      };
    });
    At(kt, (y) => o("summary", y), { immediate: !0 });
    function st(y) {
      return JSON.stringify([y.drive_key, y.round_token, y.source_port, y.item_key, y.identity_key]);
    }
    function lt(y) {
      return ft(y, typeof y == "string" ? y : "");
    }
    async function D(y, L, I = "") {
      const { data: b } = await St.get(
        "/api/v1/automations/" + encodeURIComponent(y) + "/history",
        { params: { kind: L, page_size: 25, ...I ? { page_token: I } : {} } }
      );
      if (!b.success || b.kind !== L || !Array.isArray(b.entries)) throw new Error(b.error?.message || "Could not read execution history");
      if (b.next_page_token && b.next_page_token === I) throw new Error("History page repeats its cursor");
      return b;
    }
    async function M(y, L) {
      const I = /* @__PURE__ */ new Map();
      function b(N) {
        N && (N.kind === "user" || N.kind === "group") && I.set(N.kind + ":" + N.id, { type: N.kind, id: N.id });
      }
      for (const N of y)
        b(N.evidence?.identity?.principal), b(N.evidence?.identity?.authorized_by);
      for (const N of L)
        N.initiation && b({ kind: "user", id: N.initiation.actor_id });
      return Wo([...I.values()]);
    }
    function F(y) {
      f(), w.value = ft(y, "Could not read execution history"), o("error", { message: w.value, error: y });
    }
    async function ut() {
      const y = ++m, L = n.root;
      if (f(), w.value = "", c.value = !1, !!L) {
        c.value = !0;
        try {
          const [I, b] = await Promise.all([D(L, "deliveries"), D(L, "controls")]), N = await M(I.entries, b.entries);
          if (y !== m) return;
          i.value = I.entries, a.value = b.entries, d.value = N, p.value = I.next_page_token || "", v.value = b.next_page_token || "";
        } catch (I) {
          y === m && F(I);
        } finally {
          y === m && (c.value = !1);
        }
      }
    }
    async function ht(y, L) {
      if (!c.value) {
        c.value = !0, w.value = "";
        try {
          await St.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: y, drive_key: L.drive, keys: [L.item], request_id: crypto.randomUUID() }
          );
        } catch (I) {
          F(I);
          return;
        } finally {
          c.value = !1;
        }
        await ut();
      }
    }
    async function _t() {
      if (c.value || !p.value && !v.value) return;
      const y = m, L = n.root;
      c.value = !0, w.value = "";
      try {
        const [I, b] = await Promise.all([
          p.value ? D(L, "deliveries", p.value) : null,
          v.value ? D(L, "controls", v.value) : null
        ]), N = [...i.value, ...I?.entries || []], rt = [...a.value, ...b?.entries || []], at = await M(N, rt);
        if (y !== m) return;
        i.value = N, a.value = rt, d.value = at, p.value = I?.next_page_token || "", v.value = b?.next_page_token || "";
      } catch (I) {
        y === m && F(I);
      } finally {
        y === m && (c.value = !1);
      }
    }
    return At(() => n.root, () => {
      ut();
    }, { immediate: !0 }), be(() => {
      m += 1;
    }), (y, L) => (s(), u("section", pi, [
      L[3] || (L[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      c.value ? (s(), u("p", fi, "Loading history…")) : $("", !0),
      w.value ? (s(), u("p", vi, x(w.value), 1)) : (s(), u(q, { key: 2 }, [
        !c.value && !Y.value.length ? (s(), u("p", mi, "No history yet.")) : $("", !0),
        (s(!0), u(q, null, dt(Y.value, (I) => (s(), u("article", {
          key: I.key,
          class: "kx-history-entry"
        }, [
          l("div", gi, [
            l("time", {
              class: "kx-history-meta",
              datetime: I.at
            }, x(r(Pt)(I.at, { future: !0 })), 9, hi),
            I.recover ? (s(), u("span", yi, [
              P(r(Z), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: c.value,
                "aria-label": "Replay this run",
                onClick: (b) => ht("replay", I.recover)
              }, null, 8, ["disabled", "onClick"]),
              P(r(Z), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: c.value,
                "aria-label": "Discard this run",
                onClick: (b) => ht("discard", I.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : $("", !0),
            l("span", ki, x(I.outcome), 1)
          ]),
          l("dl", _i, [
            l("dt", xi, x(I.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": I.role
            }, x(I.account), 9, wi),
            I.authorizer ? (s(), u(q, { key: 0 }, [
              L[0] || (L[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", $i, x(I.authorizer), 1)
            ], 64)) : $("", !0),
            I.workflowRun ? (s(), u(q, { key: 1 }, [
              L[1] || (L[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", Ci, x(Q[I.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            I.sourceLink ? (s(), u(q, { key: 2 }, [
              L[2] || (L[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Si, [
                l("a", {
                  href: I.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Pi)
              ])
            ], 64)) : $("", !0)
          ]),
          I.error ? (s(), u("p", Ai, x(I.error), 1)) : $("", !0),
          I.workflowRun?.error ? (s(), u("p", zi, x(I.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        p.value || v.value ? (s(), H(r(Z), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: c.value,
          onClick: _t
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function Tt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function se(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Di(t) {
  return Tt(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Ri(t) {
  if (!Tt(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !se(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!Tt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Li(t) {
  if (!Tt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Ri) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!Tt(e) || e.state !== "awaiting_adoption" || !se(e.unresolved) || !se(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || Tt(n) && se(n.count) && (n.last_error === void 0 || Di(n.last_error));
}
const Le = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed.",
  blocked_source_deleted: "The source this automation watches was deleted."
};
function pe(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function Kt(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function an(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ii(t) {
  const e = pe(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in Le)) return { kind: "warn", label: "Needs attention" };
  if (e.every(Kt)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !Kt(i) && i.phase === "pending" && !an(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !Kt(i) && i.source_kind !== "reconcile");
  return o.length && o.every(an) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function sn(t) {
  return typeof t.last_error?.message == "string" ? t.last_error.message.trim() : "";
}
function jn(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = pe(t), o = n.filter((a) => (a.phase || "") in Le), i = o.find((a) => a.source_kind !== "reconcile") || o[0];
  if (i) {
    const a = n.every((v) => v.source_kind === "reconcile" || !Kt(v) && v.phase !== "degraded" && v.phase !== "backpressure"), d = i.source_kind !== "reconcile" ? "" : a ? "Removing deleted items has stopped; new items still arrive." : "Removing deleted items has stopped.", p = i.phase === "blocked_source_deleted" ? "" : sn(i);
    return [d, Le[i.phase || ""], p].filter(Boolean).join(" ");
  }
  for (const a of n)
    if (a.phase === "degraded")
      return sn(a) || "The last run failed; it is retrying.";
  return "";
}
function Ti(t) {
  const e = pe(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = fe(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const a = e.reduce((d, p) => d + (p.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function fe(t) {
  const e = pe(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Kt(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
  return { last: n, next: o };
}
const Mi = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function ji(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Oi(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function Fi(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Bi(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? Pt(n, { future: !0 }) || n : t.type === "text" ? Fi(n) : n;
}
function On(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function Ni(t) {
  return On(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const Ui = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function Hi(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of Ui)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function Fn(t) {
  return /reason/i.test(t);
}
function Vi(t, e) {
  return Fn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && On(e);
}
function Ki(t, e) {
  const n = Oi(t.label || ji(t.key));
  if (Fn(t.key)) {
    const { text: a, title: d } = Hi(String(e));
    return { label: n, value: a, title: d, icon: t.icon };
  }
  const { text: o, title: i } = Ni(Bi(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function ce(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const a of t) {
    if (!a?.key || Mi.has(a.key) || a.role === "subtitle") continue;
    const d = o[a.key];
    d == null || d === "" || a.hidden || a.hide_zero && d === 0 || Vi(a, d) === n && i.push(Ki(a, d));
  }
  return i;
}
function Me(t) {
  return String(t?.status || "").toLowerCase();
}
function Wi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function Bn(t) {
  const e = Me(t);
  return e === "completed" || e === "failed";
}
function je(t) {
  const e = Me(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !Wi(t.last_error);
}
function Nn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? je(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function Un(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = Ii(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = Me(t);
  return je(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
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
  const n = (t || []).find((i) => i?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function Kn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, i, a;
  do {
    const d = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: p } = await St.get(`/api/v1/automations/${encodeURIComponent(t)}/status${d}`);
    if (!Li(p)) throw new Error("Invalid automation status response");
    if (e.push(...p.drives), i = p.delivery_failures, p.legacy_adoption) {
      const { state: v, unresolved: c, dependency_blocked: w } = p.legacy_adoption;
      a = { state: v, unresolved: c, dependency_blocked: w };
    }
    if (o = p.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
}
const qi = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "event", label: "Event" },
  { id: "sync", label: "Syncs" },
  { id: "channel", label: "Channels" }
], ln = [
  { id: "all", label: "All statuses" },
  { id: "active", label: "Active" },
  { id: "failing", label: "Failing" },
  { id: "paused", label: "Paused" }
], un = [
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
function Jt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function dn(t) {
  const e = nt(t);
  if (e && !/^(?:javascript|data|vbscript):/i.test(e) && (e.startsWith("/") || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(e)))
    return e;
}
function Wn(t, e) {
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
  const i = t.drive_status?.drives || [];
  if (i.some((p) => p.source_kind === "collection")) return "sync";
  if (i.some((p) => p.source_kind === "event")) return "event";
  if (i.some((p) => p.source_kind === "timer")) return "scheduled";
  const a = Jt(t.public_state) ? t.public_state : void 0, d = nt(a?.schedule_type).toLowerCase();
  return d === "trigger" ? "event" : d === "cron" || d === "interval" || d === "ticker" || a?.next_run_at ? "scheduled" : "other";
}
function Gi(t) {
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
    const p = nt(o.source_label || o.source), v = nt(o.target_label || o.target);
    if (p && v)
      return {
        source: p,
        target: v,
        targetPath: dn(o.target_path || o.target_url)
      };
  }
  const i = nt(n.source_label) || nt(n.source_name) || nt(n.channel) || e.trim(), a = nt(n.agent), d = nt(n.target_label) || nt(n.target_name) || nt(n.destination) || nt(n.sink_label) || (a ? `Agent: ${a}` : "");
  return !i || !d ? null : {
    source: i,
    target: d,
    targetPath: dn(n.target_path || n.target_url)
  };
}
function Yi(t) {
  const n = (Jt(t) ? nt(t.status || t.state) : nt(t)).toLowerCase();
  return n === "ok" || n === "success" || n === "succeeded" || n === "completed" || n === "resolved" ? "ok" : n === "err" || n === "error" || n === "failed" || n === "dead" ? "err" : n === "warn" || n === "warning" || n === "skipped" || n === "retrying" ? "warn" : n === "live" || n === "running" || n === "syncing" ? "live" : n === "idle" || n === "paused" || n === "none" ? "idle" : null;
}
function Zi(t, e) {
  const n = Jt(t.public_state) ? t.public_state : void 0, o = n?.recent_runs;
  if (Array.isArray(o) && o.length > 0) {
    const p = o.slice(-5).map(Yi).filter((v) => v !== null);
    if (p.length > 0) {
      const v = p.filter((m) => m === "ok").length, c = p.includes("live"), w = nt(n?.recent_runs_label) || (c ? e.label : e.kind === "off" ? "Paused" : `${v}/${p.length} ok`);
      return { dots: p, label: w };
    }
  }
  const a = !!(fe(t.drive_status).last || n?.last_run_at), d = e.kind === "warn" || (t.drive_status?.delivery_failures?.count || 0) > 0;
  return e.kind === "live" ? { dots: ["ok", "ok", "ok", "ok", "live"], label: e.label } : d ? {
    dots: a ? ["ok", "ok", "ok", "ok", "err"] : ["idle", "idle", "idle", "idle", "err"],
    label: e.label
  } : e.kind === "off" ? {
    dots: a ? ["ok", "ok", "ok", "idle", "idle"] : ["idle", "idle", "idle", "idle", "idle"],
    label: "Paused"
  } : e.kind === "done" ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Completed" } : e.kind === "on" && a ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Healthy" } : null;
}
function Yn(t) {
  const e = nt(t?.category).toLowerCase();
  if (e === "data") return "Data Sync module";
  if (e === "connections") return "Channels module";
  const n = nt(t?.title);
  return n ? `${n} module` : "Automation module";
}
function Xi(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const i of un) o.set(i.key, []);
  for (const i of t) {
    const d = e(i).kind === "warn" ? "failing" : n(i);
    (o.get(d) || o.get("other")).push(i);
  }
  return un.map((i) => ({ ...i, items: o.get(i.key) || [] })).filter((i) => i.items.length > 0);
}
const Ji = ["aria-label"], Qi = { class: "kx-drawer-head" }, ts = { class: "kx-drawer-head-top" }, es = { class: "kx-drawer-id" }, ns = { class: "kx-drawer-name" }, os = { class: "kx-drawer-sub" }, rs = { class: "kx-drawer-controls" }, as = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, is = ["aria-selected", "data-testid", "onClick"], ss = { class: "kx-drawer-body" }, ls = {
  key: 0,
  class: "kx-dsec"
}, us = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, ds = { class: "kx-errcard-head" }, cs = { class: "kx-errcard-cause" }, bs = {
  key: 1,
  class: "kx-drawer-flow"
}, ps = { class: "kx-flow-chip" }, fs = {
  key: 1,
  class: "kx-flow-target"
}, vs = { class: "kx-dgrid" }, ms = { class: "kx-dfact-k" }, gs = { class: "kx-dfact-v" }, hs = {
  key: 2,
  class: "kx-dsub"
}, ys = { class: "kx-metrics" }, ks = { class: "kx-metric-k" }, _s = ["title"], xs = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, ws = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-config-error-card"
}, $s = { class: "kx-errcard-head" }, Cs = { class: "kx-errcard-cause" }, Ss = { class: "kx-mod-card" }, Ps = { class: "kx-mod-card-bar" }, As = { class: "kx-mod-card-title" }, zs = { class: "kx-mod-card-source" }, Es = { class: "kx-mod-card-inner" }, Ds = {
  key: 1,
  class: "kx-dnote"
}, Rs = {
  key: 1,
  class: "kx-mod-card",
  "data-testid": "drawer-execution-identity"
}, Ls = { class: "kx-mod-card-inner" }, Is = {
  key: 2,
  class: "kx-dsec"
}, Ts = { class: "kx-dgrid is-three" }, Ms = { class: "kx-dfact" }, js = { class: "kx-dfact-v" }, Os = { class: "kx-dfact" }, Fs = { class: "kx-dfact-v" }, Bs = { class: "kx-dfact" }, Ns = { class: "kx-dfact-v" }, Us = {
  key: 0,
  class: "kx-dsub"
}, Hs = { class: "kx-drawer-foot" }, Vs = { class: "kx-drawer-foot-right" }, Ks = /* @__PURE__ */ Et({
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
    const n = t, o = e, i = T(n.initialTab), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], d = A(() => n.automation.title || n.automation.id), p = A(() => n.automation.icon || n.type?.icon || "tabler:bolt"), v = A(() => n.type?.title || "Automation"), c = A(() => n.automation.public_state), w = A(() => Ln(n.type)), m = A(() => Tn(w.value)), f = A(() => w.value.runNow), k = A(() => w.value.declared.includes("status")), S = T(null);
    let E = 0;
    async function J(B) {
      const z = ++E;
      if (!B || !n.automation.drive_status || n.automation.availability) {
        S.value = null;
        return;
      }
      S.value = n.automation.drive_status;
      const R = await Kn(B);
      z === E && n.automation.id === B && (S.value = R);
    }
    At(
      () => [n.automation.id, n.automation.drive_status, n.automation.availability],
      ([B]) => {
        J(B).catch((z) => Pe.handleError("other", { message: String(z) }));
      },
      { immediate: !0 }
    );
    const G = A(() => Un(c.value, k.value, S.value, n.automation.availability)), X = A(() => G.value.kind === "off"), Q = A(() => Bn(c.value)), j = A(() => (w.value.declared.includes("pause") || w.value.declared.includes("resume")) && !Q.value), W = A(() => !!f.value && !Q.value), et = A(() => je(c.value)), Y = A(() => In(w.value.declared)), kt = A(() => qn(Wn(n.automation, n.type), G.value.kind)), st = A(() => {
      if (n.automation.availability) return Nn(c.value, n.automation.availability)?.text || "";
      const B = jn(S.value);
      if (B) return B;
      const z = typeof c.value?.last_error == "string" ? c.value.last_error.trim() : "";
      return et.value ? z : "";
    }), lt = A(() => Vn(n.type?.public_state_schema?.fields, c.value)), D = A(() => Gn(n.automation, lt.value)), M = A(() => Yn(n.type)), F = A(() => {
      const B = [v.value];
      lt.value && B.push(lt.value);
      const z = fe(S.value || n.automation.drive_status);
      return z.last && B.push(`Last ran ${Pt(z.last, { future: !0 })}`), B.join(" · ");
    }), ut = A(() => {
      const B = n.type?.public_state_schema?.fields;
      return [...ce(B, c.value, !1), ...ce(B, c.value, !0)];
    }), ht = A(() => {
      const B = c.value, z = [];
      lt.value && z.push({ label: "When", value: lt.value });
      const R = Ti(S.value);
      !S.value?.legacy_adoption && B?.next_run_at && !R.some((mt) => mt.label === "Next run") && z.push({ label: "Next run", value: Pt(B.next_run_at, { future: !0 }) });
      for (const mt of R)
        z.push({ label: mt.label, value: mt.time ? Pt(mt.value, { future: !0 }) : mt.value });
      return z;
    }), _t = A(() => {
      const B = S.value?.drives.flatMap((R) => typeof R.last_round_at == "string" ? [R.last_round_at] : []) || [], z = S.value?.delivery_failures?.last_error?.at;
      return z && B.push(z), B.sort().at(-1) || c.value?.last_run_at;
    }), y = A(() => S.value?.delivery_failures), L = T(null);
    At(() => n.automation.id, () => {
      L.value = null;
    });
    const I = A(() => L.value ? L.value.latest || c.value?.status || "—" : y.value?.count ? "Failed delivery" : c.value?.status || "—"), b = A(() => L.value ? `${L.value.failed}${L.value.more ? "+" : ""}` : String(y.value?.count ?? 0)), N = A(() => {
      const B = y.value?.last_error;
      return B ? `${B.code}: ${B.message}` : c.value?.last_error;
    }), rt = A(() => Te(n.type)), at = A(() => En(n.automation, n.type)), vt = A(() => ({ location: zn(n.type) })), jt = A(
      () => !n.automation.deleting_at && !n.automation.availability && ((n.automation.access_level || 0) & 8) !== 0
    );
    function ve() {
      o("changed");
    }
    function xt() {
      i.value = "overview";
    }
    function Ot(B) {
      if (!n.automation.deleting_at) {
        if (B === "reconfigure") {
          i.value = "config";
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
      ([B, z, R], [mt, wt, ee]) => {
        (B !== mt || z !== wt || R !== ee) && (i.value = z);
      }
    );
    function te(B) {
      B.key !== "Escape" || B.defaultPrevented || n.modalOpen || o("close");
    }
    return hn(() => {
      window.addEventListener("keydown", te);
    }), be(() => {
      window.removeEventListener("keydown", te);
    }), (B, z) => (s(), u(q, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: z[0] || (z[0] = (R) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": d.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", Qi, [
          l("div", ts, [
            l("span", {
              class: U(["kx-ficon", `kx-ficon--${kt.value}`])
            }, [
              P(r(O), {
                icon: p.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            l("div", es, [
              it((s(), u("div", ns, [
                tt(x(d.value), 1)
              ])), [
                [r(Ct)]
              ]),
              it((s(), u("div", os, [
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
              onClick: z[1] || (z[1] = (R) => o("close"))
            }, {
              icon: K(({ class: R }) => [
                P(r(O), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: U(R)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ]),
          l("div", rs, [
            P(r(Ie), {
              severity: r(Hn)(G.value.kind),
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
              "aria-label": `Run ${d.value} now`,
              disabled: !!t.automation.deleting_at || t.busy,
              label: "Run now",
              onClick: z[2] || (z[2] = (R) => !t.automation.deleting_at && o("action", f.value))
            }, {
              icon: K(({ class: R }) => [
                P(r(O), {
                  icon: "tabler:player-play-filled",
                  "aria-hidden": "true",
                  class: U(R)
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
              "aria-label": `${X.value ? "Resume" : "Pause"} ${d.value}`,
              title: X.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at || t.busy,
              label: X.value ? "Resume" : "Pause",
              onClick: z[3] || (z[3] = (R) => !t.automation.deleting_at && o("action", X.value ? "resume" : "pause"))
            }, {
              icon: K(({ class: R }) => [
                P(r(O), {
                  icon: X.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: U(R)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled", "label"])) : $("", !0),
            P(Mn, {
              items: m.value,
              name: d.value,
              disabled: !!t.automation.deleting_at,
              onSelect: Ot
            }, null, 8, ["items", "name", "disabled"])
          ])
        ]),
        l("nav", as, [
          (s(), u(q, null, dt(a, (R) => l("button", {
            key: R.id,
            type: "button",
            role: "tab",
            class: U(["kx-drawer-tab", i.value === R.id && "is-active"]),
            "aria-selected": i.value === R.id,
            "data-testid": `drawer-tab-${R.id}`,
            onClick: (mt) => i.value = R.id
          }, [
            P(r(O), {
              icon: R.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            tt(" " + x(R.label), 1)
          ], 10, is)), 64))
        ]),
        l("div", ss, [
          i.value === "overview" ? (s(), u("section", ls, [
            st.value ? (s(), u("div", us, [
              l("div", ds, [
                P(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", cs, x(st.value), 1),
              Y.value ? (s(), H(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${d.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[4] || (z[4] = (R) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: R }) => [
                  P(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: U(R)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            D.value ? (s(), u("div", bs, [
              l("span", ps, x(D.value.source), 1),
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
              ])) : (s(), u("span", fs, x(D.value.target), 1))
            ])) : $("", !0),
            l("div", vs, [
              (s(!0), u(q, null, dt(ht.value, (R) => (s(), u("div", {
                key: R.label,
                class: "kx-dfact"
              }, [
                l("span", ms, x(R.label), 1),
                it((s(), u("strong", gs, [
                  tt(x(R.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ]))), 128))
            ]),
            ut.value.length ? (s(), u("div", hs, [
              z[12] || (z[12] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", ys, [
                (s(!0), u(q, null, dt(ut.value, (R) => (s(), u("span", {
                  key: R.label,
                  class: "kx-metric"
                }, [
                  R.icon ? (s(), H(r(O), {
                    key: 0,
                    icon: R.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", ks, x(R.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: R.title
                  }, x(R.value), 9, _s)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : i.value === "config" ? (s(), u("section", xs, [
            st.value ? (s(), u("div", ws, [
              l("div", $s, [
                P(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", Cs, x(st.value), 1),
              Y.value ? (s(), H(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${d.value}`,
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: z[5] || (z[5] = (R) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: R }) => [
                  P(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: U(R)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", Ss, [
              l("div", Ps, [
                l("span", As, x(v.value) + " Settings", 1),
                l("span", zs, x(M.value), 1)
              ]),
              l("div", Es, [
                rt.value && !t.automation.deleting_at ? (s(), H(Ae, {
                  key: 0,
                  class: "kx-manage-host",
                  tag: rt.value,
                  config: at.value,
                  meta: vt.value,
                  onChange: ve,
                  onClose: xt
                }, null, 8, ["tag", "config", "meta"])) : (s(), u("div", Ds, "This automation type declares no settings view."))
              ])
            ]),
            jt.value ? (s(), u("div", Rs, [
              z[13] || (z[13] = l("div", { class: "kx-mod-card-bar" }, [
                l("span", { class: "kx-mod-card-title" }, "Execution Identity"),
                l("span", { class: "kx-mod-card-source" }, "Security")
              ], -1)),
              l("div", Ls, [
                P(Ae, {
                  tag: "wc-execution-identity-editor",
                  attrs: ge.value,
                  onChange: z[6] || (z[6] = (R) => o("changed"))
                }, null, 8, ["attrs"])
              ])
            ])) : $("", !0)
          ])) : (s(), u("section", Is, [
            l("div", Ts, [
              l("div", Ms, [
                z[14] || (z[14] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                it((s(), u("strong", js, [
                  tt(x(_t.value ? r(Pt)(_t.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(Ct)]
                ])
              ]),
              l("div", Os, [
                z[15] || (z[15] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                it((s(), u("strong", Fs, [
                  tt(x(I.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ]),
              l("div", Bs, [
                z[16] || (z[16] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                it((s(), u("strong", Ns, [
                  tt(x(b.value), 1)
                ])), [
                  [r(Ct)]
                ])
              ])
            ]),
            typeof N.value == "string" && N.value.trim() ? (s(), u("div", Us, [
              z[17] || (z[17] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: U(["kx-dmsg", et.value || y.value?.count ? "is-err" : "is-ok"])
              }, x(N.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), H(Ei, {
              key: 1,
              root: t.automation.id,
              onSummary: z[7] || (z[7] = (R) => L.value = R),
              onError: z[8] || (z[8] = (R) => r(Pe).handleError("other", { message: R.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ]),
        l("footer", Hs, [
          P(r(Z), {
            type: "button",
            severity: "danger",
            outlined: "",
            size: "small",
            "data-testid": "drawer-delete",
            label: "Delete",
            disabled: !!t.automation.deleting_at,
            onClick: z[9] || (z[9] = (R) => !t.automation.deleting_at && o("action", "delete"))
          }, {
            icon: K(({ class: R }) => [
              P(r(O), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: U(R)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          l("div", Vs, [
            P(r(Z), {
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              label: "Close",
              onClick: z[10] || (z[10] = (R) => o("close"))
            })
          ])
        ])
      ], 8, Ji)
    ], 64));
  }
});
function Ws(t) {
  const e = T(!1), n = T(null), o = T({}), i = T(!1), a = T(!1), d = T(""), p = T(null), v = T(null);
  let c = null;
  const w = T(""), m = A(() => t.types.value.filter(
    (D) => D.installable !== !1 && Object.entries(t.inputPreset.value).every(([M, F]) => {
      const ut = D.inputs?.properties?.[M];
      return !!ut && (!ut.enum || typeof F == "string" && ut.enum.includes(F));
    })
  )), f = A(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), k = A(() => n.value ? Uo(n.value).filter(([D]) => !(D in t.inputPreset.value)) : []), S = A(() => {
    const D = w.value.trim().toLowerCase();
    return D ? m.value.filter(
      (M) => (M.title || "").toLowerCase().includes(D) || (M.name || "").toLowerCase().includes(D) || De(M).toLowerCase().includes(D)
    ) : m.value;
  });
  function E(D) {
    Y(), w.value = "", n.value = D || null, o.value = D ? { ...Ge(D), ...t.inputPreset.value } : {}, d.value = "", e.value = !0, ie(Q);
  }
  function J(D) {
    Y(), n.value = D, o.value = { ...Ge(D), ...t.inputPreset.value }, d.value = "", ie(Q);
  }
  function G() {
    Y(), e.value = !1, n.value = null, o.value = {}, d.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function X() {
    !f.value || n.value || ie(() => v.value?.focus({ preventScroll: !0 }));
  }
  async function Q() {
    const D = n.value, M = Re(D);
    if (!(!M || !D || !p.value))
      try {
        if (await Oo(M, { timeoutMs: 8e3 }), n.value?.id !== D.id || !p.value) return;
        const F = document.createElement(M);
        F.setAttribute("type-id", D.id), F.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && F.setAttribute("parent-id", t.effectiveParentId.value), F.setAttribute("embedded", "true"), F.addEventListener("automation-installed", et), F.addEventListener("submit-state", j), p.value.innerHTML = "", p.value.appendChild(F), c = F;
      } catch (F) {
        const ut = ma(D);
        d.value = `Failed to load setup UI (${M}${ut ? ` at ${ut}` : ""}): ` + (F instanceof Error ? F.message : String(F));
      }
  }
  function j(D) {
    a.value = !!D.detail?.saving;
  }
  function W() {
    Re(n.value) ? ga(c) : lt();
  }
  async function et(D) {
    const M = D.detail;
    if (M?.success === !1) {
      d.value = M?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: M?.id });
      return;
    }
    G(), await t.reload();
  }
  function Y() {
    c && (c.removeEventListener("automation-installed", et), c.removeEventListener("submit-state", j), c.remove(), c = null), p.value && (p.value.innerHTML = "");
  }
  function kt() {
    const D = t.preferredTypeId.value;
    return D ? m.value.find((M) => M.id === D) : void 0;
  }
  function st() {
    E(kt());
  }
  async function lt() {
    const D = n.value;
    if (!D) return;
    const M = Ho(D, o.value);
    if (M) {
      d.value = M;
      return;
    }
    i.value = !0, d.value = "";
    try {
      const { data: F } = await St.post("/api/v1/automations", {
        type: D.id,
        input: Vo(D, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (F?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: F.id });
          return;
        }
        G(), await t.reload();
      } else
        d.value = ft({ response: { data: F } }, "install failed");
    } catch (F) {
      d.value = ft(F, "install failed");
    } finally {
      i.value = !1;
    }
  }
  return {
    showTypeCatalog: f,
    installFields: k,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: i,
    customSaving: a,
    installError: d,
    customInstallHost: p,
    installSearchInput: v,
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
function qs({
  automations: t,
  types: e,
  query: n,
  categoryFilter: o,
  statusFilter: i,
  drawerId: a
}) {
  const d = A(() => {
    const b = {};
    for (const N of e.value) b[N.id] = N;
    return b;
  });
  function p(b) {
    return b.title || b.id;
  }
  function v(b) {
    return b.type ? d.value[b.type] : void 0;
  }
  function c(b) {
    return b.icon ? b.icon : v(b)?.icon || "tabler:bolt";
  }
  function w(b) {
    return Rn(v(b));
  }
  function m(b, N) {
    return w(b).has(N);
  }
  function f(b) {
    return Dn(w(b));
  }
  function k(b) {
    return Tn(Ln(v(b)));
  }
  function S(b) {
    return In(w(b));
  }
  function E(b) {
    return Te(v(b));
  }
  function J(b) {
    return zn(v(b));
  }
  function G(b) {
    return b ? En(b, v(b)) : {};
  }
  function X(b) {
    return b.public_state;
  }
  function Q(b) {
    return ce(v(b)?.public_state_schema?.fields, X(b), !1);
  }
  function j(b) {
    return ce(v(b)?.public_state_schema?.fields, X(b), !0);
  }
  function W(b) {
    return Bn(X(b));
  }
  function et(b) {
    return Nn(X(b), b.availability);
  }
  function Y(b) {
    return Un(X(b), m(b, "status"), b.drive_status, b.availability);
  }
  function kt(b) {
    return Y(b).kind === "off";
  }
  function st(b) {
    return Vn(v(b)?.public_state_schema?.fields, X(b));
  }
  function lt(b) {
    return Wn(b, v(b));
  }
  function D(b) {
    return qn(lt(b), Y(b).kind);
  }
  function M(b) {
    return Gn(b, st(b));
  }
  function F(b) {
    return Zi(b, Y(b));
  }
  function ut(b) {
    return Yn(v(b));
  }
  const ht = A(() => {
    const b = n.value.trim().toLowerCase(), N = o?.value || "all", rt = i?.value || "all";
    return t.value.filter((at) => {
      if (N !== "all" && lt(at) !== N || rt !== "all" && Gi(Y(at).kind) !== rt) return !1;
      if (!b) return !0;
      const vt = M(at);
      return [
        at.title || "",
        at.description || "",
        at.type || "",
        v(at)?.title || "",
        st(at),
        vt?.source || "",
        vt?.target || ""
      ].join(" ").toLowerCase().includes(b);
    });
  }), _t = A(
    () => Xi(ht.value, Y, lt)
  ), y = A(
    () => t.value.filter((b) => !b.deleting_at && Y(b).kind === "warn")
  ), L = A(() => t.value.find((b) => b.id === a.value) || null), I = A(() => L.value ? v(L.value) : void 0);
  return {
    typeById: d,
    filtered: ht,
    groups: _t,
    failingAutomations: y,
    pretty: p,
    typeFor: v,
    iconFor: c,
    declaredActions: w,
    hasAction: m,
    runNowFor: f,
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
    drawerAutomation: L,
    drawerType: I
  };
}
function Gs(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function d(m, f) {
    const k = f.meta, S = t.value.find((E) => E.id === m);
    S && (S.public_state = { ...S.public_state || {}, ...k }, typeof k.title == "string" && (S.title = k.title), typeof k.comment == "string" && (S.description = k.comment), p(m).catch((E) => Pe.handleError("other", { message: String(E) })));
  }
  async function p(m) {
    if (!t.value.some((E) => E.id === m && E.drive_status)) return;
    const f = Symbol(m);
    a.set(m, f);
    const k = await Kn(m);
    if (a.get(m) !== f) return;
    a.delete(m);
    const S = t.value.find((E) => E.id === m);
    S && (S.drive_status = k);
  }
  function v(m) {
    const f = {};
    for (const k of e(m)?.public_state_schema?.fields || [])
      k?.key && k.type && (f[k.key] = k.type);
    return f;
  }
  function c() {
    i++, o.clear(), a.clear();
    for (const m of n.values()) m();
    n.clear();
  }
  function w() {
    const m = new Set(t.value.map((k) => k.id).filter(Boolean));
    for (const [k, S] of n)
      m.has(k) || (S(), n.delete(k), a.delete(k));
    const f = i;
    for (const k of m) {
      if (n.has(k) || o.has(k)) continue;
      o.add(k);
      const S = t.value.find((J) => J.id === k), E = Cr(k, (J) => d(k, J), S ? v(S) : void 0);
      if (o.delete(k), !!E) {
        if (f !== i || !t.value.some((J) => J.id === k)) {
          E();
          continue;
        }
        n.set(k, E);
      }
    }
  }
  return { syncRealtimeSubscriptions: w, clearRealtimeSubscriptions: c, refreshDriveStatus: p };
}
function Ys() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Zs({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: a }) {
  let d = "";
  async function p() {
    d = "";
    try {
      const { data: m } = await St.get("/api/v1/automations/types");
      if (!m?.success) throw new Error(ft({ response: { data: m } }, "failed to load automation types"));
      e.value = m.types || [];
    } catch (m) {
      e.value = [], m?.response?.status !== 404 && (d = ft(m, "failed to load automation types"), o.value = d);
    }
  }
  const v = Ys();
  async function c() {
    const m = v();
    n.value = !0, o.value = "";
    try {
      const { data: f } = await St.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!f?.success) throw new Error(ft(f?.error, "failed to load automations"));
      if (!m()) return;
      t.value = f.automations || [], a();
    } catch (f) {
      if (!m()) return;
      a(), o.value = ft(f, "failed to load automations");
    } finally {
      m() && (n.value = !1);
    }
  }
  async function w() {
    await p(), await c(), !o.value && d && (o.value = d);
  }
  return { fetchTypes: p, fetchAutomations: c, reload: w };
}
function Xs(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await St.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const d = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", p = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), v = URL.createObjectURL(p), c = document.createElement("a");
      c.href = v, c.download = `${d}.automation.json`, document.body.appendChild(c), c.click(), c.remove(), URL.revokeObjectURL(v);
    } catch (a) {
      e.value = ft(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Js = {
  key: 0,
  class: "kx-head kx-topbar"
}, Qs = {
  key: 0,
  class: "kx-tb-brand"
}, tl = { class: "kx-head-icon" }, el = {
  class: "kx-tb-count",
  "data-testid": "automations-count"
}, nl = {
  key: 1,
  class: "kx-seg",
  role: "tablist",
  "aria-label": "Filter automations by category"
}, ol = ["aria-selected", "data-testid", "onClick"], rl = { class: "kx-tb-filters" }, al = { class: "kx-search kx-search-bar" }, il = ["aria-expanded"], sl = {
  class: "kx-menu-panel kx-status-menu",
  role: "listbox",
  "aria-label": "Status filter"
}, ll = ["aria-selected", "data-testid", "onClick"], ul = { class: "kx-head-actions" }, dl = {
  key: 1,
  class: "kx-err kx-page-err"
}, cl = {
  key: 0,
  class: "kx-attn-banner",
  "data-testid": "needs-attention-banner"
}, bl = { class: "kx-attn-left" }, pl = { class: "kx-attn-ico" }, fl = { class: "kx-attn-txt" }, vl = { class: "kx-attn-actions" }, ml = {
  key: 1,
  class: "kx-loading"
}, gl = {
  key: 2,
  class: "kx-empty"
}, hl = { class: "kx-empty-ico" }, yl = {
  key: 3,
  class: "kx-empty"
}, kl = {
  key: 4,
  class: "kx-groups"
}, _l = ["data-testid"], xl = ["aria-expanded", "onClick"], wl = { class: "kx-group-title" }, $l = { class: "kx-group-count" }, Cl = {
  key: 0,
  class: "kx-group-rows"
}, Sl = ["aria-label", "disabled", "onClick"], Pl = { class: "kx-id" }, Al = { class: "kx-title-line" }, zl = ["title"], El = {
  key: 0,
  class: "kx-kind-badge"
}, Dl = {
  key: 0,
  class: "kx-flow-pill"
}, Rl = { class: "kx-flow-chip" }, Ll = ["href", "onClick"], Il = {
  key: 1,
  class: "kx-flow-target"
}, Tl = {
  key: 1,
  class: "kx-sub"
}, Ml = { key: 0 }, jl = { class: "kx-health" }, Ol = {
  key: 0,
  class: "kx-spark-line"
}, Fl = {
  class: "kx-spark-dots",
  title: "Recent runs",
  "aria-hidden": "true"
}, Bl = { class: "kx-spark-rate" }, Nl = {
  key: 1,
  class: "kx-timing"
}, Ul = { class: "kx-controls" }, Hl = { class: "kx-status-slot" }, Vl = { class: "kx-actions" }, Kl = {
  key: 0,
  class: "kx-rowfoot"
}, Wl = ["title"], ql = { class: "kx-modal-head-icon" }, Gl = { class: "kx-modal-head-text" }, Yl = { class: "kx-modal-head-title" }, Zl = { class: "kx-modal-head-sub" }, Xl = { class: "kx-modal-body" }, Jl = { class: "kx-modal-body" }, Ql = {
  key: 0,
  class: "kx-delopts"
}, tu = ["onUpdate:modelValue"], eu = { class: "kx-delopt-copy" }, nu = { class: "kx-delopt-t" }, ou = {
  key: 0,
  class: "kx-delopt-d"
}, ru = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, au = /* @__PURE__ */ Et({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = T([]), o = T([]), i = T(!1), a = T(""), d = T(""), p = T("all"), v = T("all"), c = T(!1), w = T(null), m = T({}), f = T(""), k = /* @__PURE__ */ new Map(), S = T(""), E = T(""), J = T("overview"), G = T(0), X = T(!1);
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
    const kt = qs({
      automations: n,
      types: o,
      query: d,
      categoryFilter: p,
      statusFilter: v,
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
      recoverFor: L,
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
    } = kt, ge = Gs(n, F), { syncRealtimeSubscriptions: te, clearRealtimeSubscriptions: B, refreshDriveStatus: z } = ge, R = Xs(S, a, M), { exportAutomation: mt } = R, wt = Ao(), ee = zo(), Ft = A(() => wt.value?.mode === "create"), ne = A(() => wt.value?.mode === "component"), Zn = Ko(wt), Oe = A(() => String(wt.value?.componentId || "").trim()), he = A(() => va(wt.value?.route)), Fe = A(() => he.value?.typeId || String(wt.value?.typeId || "").trim()), Xn = A(() => Oe.value || Zn.value), Jn = Zs({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => Oe.value || void 0,
      syncRealtimeSubscriptions: te
    }), { fetchAutomations: Bt, reload: Be } = Jn, Dt = Ws({
      types: o,
      createMode: Ft,
      componentMode: ne,
      effectiveParentId: Xn,
      preferredTypeId: Fe,
      inputPreset: A(() => he.value?.input ?? _n(wt.value?.input)),
      emitHost: (g, _) => ee(g, _),
      reload: () => Be()
    });
    At([he, () => o.value.some((g) => g.id === Fe.value)], ([g, _]) => {
      g && _ && Dt.openPreferredInstall();
    }, { immediate: !0 });
    const gt = T(null), oe = T({}), Nt = T(!1), Rt = T(""), $t = T(null);
    function Qn(g) {
      $t.value = g;
    }
    function Ne() {
      $t.value = null;
    }
    function to(g) {
      const _ = g?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: g ? M(g) : ""
      };
    }
    const eo = A(
      () => ln.find((g) => g.id === v.value)?.label || "All statuses"
    );
    function no(g) {
      v.value = g, c.value = !1;
    }
    function oo(g) {
      m.value = { ...m.value, [g]: !m.value[g] };
    }
    function Ue(g) {
      g && ee("navigate", { path: g });
    }
    const ye = A(() => D.value[0] || null), ro = A(() => {
      const g = ye.value;
      if (!g) return "";
      const _ = rt(g)?.text || jn(g.drive_status);
      return _ ? `${M(g)} — ${_}` : M(g);
    });
    function ao() {
      return d.value.trim().length > 0 || p.value !== "all" || v.value !== "all";
    }
    function io() {
      d.value = "", p.value = "all", v.value = "all";
    }
    function He(g) {
      const _ = fe(g.drive_status), C = [];
      return _.last && C.push(`last ran ${Pt(_.last, { future: !0 })}`), _.next && C.push(`next ${Pt(_.next, { future: !0 })}`), C.join(" · ");
    }
    function Ve(g, _) {
      if (!g.deleting_at)
        switch (_) {
          case "reconfigure":
            ke(g, "config");
            break;
          case "share":
            Qn(g);
            break;
          case "export":
            mt(g);
            break;
          case "delete":
            We(g);
            break;
          default:
            re(g, _);
        }
    }
    function Ke(g) {
      if (g.deleting_at) return;
      const _ = L(g);
      _ && re(g, _);
    }
    function ke(g, _ = "overview") {
      J.value = _, G.value += 1, E.value = g.id, Bt();
    }
    function so() {
      E.value = "";
    }
    function lo(g) {
      const _ = zt.value;
      _ && Ve(_, g);
    }
    function uo() {
      const g = zt.value;
      g && Ke(g);
    }
    async function re(g, _) {
      if (g.deleting_at || f.value) return;
      f.value = g.id, a.value = "";
      const C = F(g)?.controls?.some((ct) => ct.name === _) === !0, h = `${g.id}:${_}`, ot = C ? k.get(h) || crypto.randomUUID() : "";
      C && k.set(h, ot);
      try {
        const { data: ct } = await St.post(
          `/api/v1/automations/${encodeURIComponent(g.id)}/actions/${encodeURIComponent(_)}`,
          C ? { request_id: ot } : {}
        );
        if (!ct?.success) {
          a.value = ft({ response: { data: ct } }, `${_} failed`);
          return;
        }
        if (C && ct.result?.state === "succeeded" && k.delete(h), ct.result && typeof ct.result == "object") {
          const { success: xe, ...vo } = ct.result;
          g.public_state = { ...g.public_state || {}, ...vo };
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
        a.value = ft(ct, `${_} failed`);
      } finally {
        f.value = "";
      }
    }
    async function co(g) {
      await re(g, vt(g) ? "resume" : "pause");
    }
    async function bo(g) {
      const _ = _t(g);
      _ && await re(g, _);
    }
    function We(g) {
      gt.value = g, Rt.value = "";
      const _ = F(g), C = {};
      for (const h of _?.delete_options || []) C[h.key] = !!h.default;
      oe.value = C;
    }
    function _e(g) {
      return g ? F(g)?.delete_options || [] : [];
    }
    async function po() {
      const g = gt.value;
      if (g) {
        Nt.value = !0, Rt.value = "";
        try {
          const C = _e(g).length ? { options: { ...oe.value } } : {}, { data: h } = await St.delete(`/api/v1/automations/${encodeURIComponent(g.id)}`, { data: C });
          h?.success ? (E.value === g.id && (E.value = ""), fo(g.id, h), gt.value = null, await Bt()) : Rt.value = ft({ response: { data: h } }, "failed to delete automation");
        } catch (_) {
          Rt.value = ft(_, "failed to delete automation");
        } finally {
          Nt.value = !1;
        }
      }
    }
    At(st, () => {
      ie(Y);
    }), hn(() => {
      typeof window < "u" && typeof window.matchMedia == "function" && (Q = window.matchMedia("(max-width: 760px)"), j(Q), Q.addEventListener?.("change", j)), Y(), window.addEventListener("resize", Y);
    }), Eo(async () => {
      try {
        await Be(), Ft.value && Dt.openPreferredInstall();
      } catch (g) {
        a.value = ft(g, "host API unavailable");
      }
    }), be(() => {
      Q?.removeEventListener?.("change", j), window.removeEventListener("resize", Y), Dt.unmountCustomInstallUi(), B();
    });
    const { acceptDeletion: fo } = Sr(n, (g) => g.id, void 0, Bt);
    return (g, _) => (s(), u("div", {
      class: U(["kx", { "has-more-below": et.value }])
    }, [
      Ft.value ? $("", !0) : (s(), u("header", Js, [
        ne.value ? $("", !0) : (s(), u("div", Qs, [
          l("div", tl, [
            P(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[8] || (_[8] = l("h1", { class: "kx-head-title" }, "Automations", -1)),
          l("span", el, x(r(st).length), 1)
        ])),
        ne.value ? $("", !0) : (s(), u("div", nl, [
          (s(!0), u(q, null, dt(r(qi), (C) => (s(), u("button", {
            key: C.id,
            type: "button",
            role: "tab",
            class: U(["kx-seg-btn", { "is-active": p.value === C.id }]),
            "aria-selected": p.value === C.id,
            "data-testid": `cat-tab-${C.id}`,
            onClick: (h) => p.value = C.id
          }, x(C.label), 11, ol))), 128))
        ])),
        _[9] || (_[9] = l("div", { class: "kx-tb-spacer" }, null, -1)),
        l("div", rl, [
          l("div", al, [
            P(r(O), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            it(l("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (C) => d.value = C),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…",
              "aria-label": "Search automations"
            }, null, 512), [
              [Se, d.value]
            ])
          ]),
          l("span", {
            ref_key: "statusTrigger",
            ref: w,
            class: "kx-status-filter"
          }, [
            l("button", {
              type: "button",
              class: U(["kx-select-btn", { "is-active": c.value || v.value !== "all" }]),
              "aria-haspopup": "listbox",
              "aria-expanded": c.value,
              "aria-label": "Filter by status",
              "data-testid": "status-filter-trigger",
              onClick: _[1] || (_[1] = (C) => c.value = !c.value)
            }, [
              l("span", null, x(eo.value), 1),
              P(r(O), {
                icon: "tabler:chevron-down",
                class: "kx-select-chev",
                "aria-hidden": "true"
              })
            ], 10, il),
            P(kn, {
              open: c.value,
              "onUpdate:open": _[2] || (_[2] = (C) => c.value = C),
              anchor: w.value,
              align: "right",
              width: 164,
              gap: 6
            }, {
              default: K(() => [
                l("div", sl, [
                  (s(!0), u(q, null, dt(r(ln), (C) => (s(), u("button", {
                    key: C.id,
                    type: "button",
                    role: "option",
                    class: U(["kx-status-opt", { "is-selected": v.value === C.id }]),
                    "aria-selected": v.value === C.id,
                    "data-testid": `status-opt-${C.id}`,
                    onClick: (h) => no(C.id)
                  }, [
                    l("span", null, x(C.label), 1),
                    v.value === C.id ? (s(), H(r(O), {
                      key: 0,
                      icon: "tabler:check",
                      class: "kx-status-opt-check",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ], 10, ll))), 128))
                ])
              ]),
              _: 1
            }, 8, ["open", "anchor"])
          ], 512)
        ]),
        l("div", ul, [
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
      !Ft.value && a.value ? (s(), u("div", dl, x(a.value), 1)) : $("", !0),
      Ft.value ? $("", !0) : (s(), u("div", {
        key: 2,
        ref_key: "scrollContainer",
        ref: W,
        class: "kx-body",
        onScroll: Y
      }, [
        r(D).length > 0 && v.value !== "paused" ? (s(), u("div", cl, [
          l("div", bl, [
            l("span", pl, [
              P(r(O), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              })
            ]),
            l("div", fl, [
              l("strong", null, x(r(D).length) + " automation" + x(r(D).length === 1 ? "" : "s") + " need" + x(r(D).length === 1 ? "s" : "") + " attention: ", 1),
              l("span", null, x(ro.value), 1)
            ])
          ]),
          l("div", vl, [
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
        i.value && !n.value.length ? (s(), u("div", ml, [
          P(r(O), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[10] || (_[10] = tt(" Loading… ", -1))
        ])) : n.value.length ? r(st).length ? (s(), u("div", kl, [
          (s(!0), u(q, null, dt(r(lt), (C) => (s(), u("section", {
            key: C.key,
            class: "kx-group",
            "data-testid": `group-${C.key}`
          }, [
            l("button", {
              type: "button",
              class: "kx-group-head",
              "aria-expanded": !m.value[C.key],
              onClick: (h) => oo(C.key)
            }, [
              P(r(O), {
                icon: m.value[C.key] ? "tabler:chevron-right" : "tabler:chevron-down",
                class: "kx-group-chev",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              l("span", wl, x(C.label), 1),
              l("span", $l, x(C.items.length), 1),
              _[15] || (_[15] = l("span", {
                class: "kx-group-line",
                "aria-hidden": "true"
              }, null, -1))
            ], 8, xl),
            m.value[C.key] ? $("", !0) : (s(), u("div", Cl, [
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
                  l("span", Pl, [
                    l("span", Al, [
                      l("span", {
                        class: "kx-name",
                        title: r(M)(h)
                      }, x(r(M)(h)), 9, zl),
                      C.showKindChip ? (s(), u("span", El, x(r(F)(h)?.title || "Automation"), 1)) : $("", !0)
                    ]),
                    r(xt)(h) ? (s(), u("span", Dl, [
                      l("span", Rl, x(r(xt)(h).source), 1),
                      _[16] || (_[16] = l("span", {
                        class: "kx-flow-arrow",
                        "aria-hidden": "true"
                      }, "→", -1)),
                      r(xt)(h).targetPath ? (s(), u("a", {
                        key: 0,
                        class: "kx-flow-target is-link",
                        href: r(xt)(h).targetPath,
                        onClick: ae((ot) => Ue(r(xt)(h).targetPath), ["stop", "prevent"])
                      }, [
                        tt(x(r(xt)(h).target) + " ", 1),
                        P(r(O), {
                          icon: "tabler:arrow-up-right",
                          "aria-hidden": "true"
                        })
                      ], 8, Ll)) : (s(), u("span", Il, x(r(xt)(h).target), 1))
                    ])) : (s(), u("span", Tl, [
                      l("span", null, x(r(F)(h)?.title || "Automation"), 1),
                      r(jt)(h) ? (s(), u("span", Ml, " · " + x(r(jt)(h)), 1)) : $("", !0)
                    ]))
                  ])
                ], 8, Sl),
                l("div", jl, [
                  r(Ot)(h) ? (s(), u("div", Ol, [
                    l("span", Fl, [
                      (s(!0), u(q, null, dt(r(Ot)(h).dots, (ot, ct) => (s(), u("span", {
                        key: ct,
                        class: U(["kx-spark-dot", `kx-spark-dot--${ot}`])
                      }, null, 2))), 128))
                    ]),
                    l("span", Bl, x(r(Ot)(h).label), 1)
                  ])) : $("", !0),
                  He(h) ? (s(), u("div", Nl, x(He(h)), 1)) : $("", !0)
                ]),
                l("div", Ul, [
                  l("div", Hl, [
                    P(r(Ie), {
                      severity: r(Hn)(r(at)(h).kind),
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
                  l("div", Vl, [
                    r(_t)(h) && !r(vt)(h) && !r(N)(h) ? (s(), H(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      class: "kx-run-btn",
                      "data-testid": "row-run-now",
                      disabled: !!h.deleting_at || f.value === h.id,
                      "aria-label": `Run ${r(M)(h)} now`,
                      title: "Run now",
                      label: "Run",
                      onClick: (ot) => bo(h)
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
                      disabled: !!h.deleting_at || f.value === h.id,
                      "aria-label": `${r(vt)(h) ? "Resume" : "Pause"} ${r(M)(h)}`,
                      title: r(vt)(h) ? "Resume" : "Pause",
                      label: r(vt)(h) ? "Resume" : void 0,
                      onClick: (ot) => co(h)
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
                    P(Mn, {
                      items: r(y)(h),
                      name: r(M)(h),
                      busy: !!h.deleting_at || f.value === h.id,
                      onSelect: (ot) => Ve(h, ot)
                    }, null, 8, ["items", "name", "busy", "onSelect"])
                  ])
                ]),
                h.deleting_at || r(rt)(h) || r(b)(h).length || r(I)(h).length ? (s(), u("div", Kl, [
                  P(yr, {
                    state: h,
                    onRetry: (ot) => We(h)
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
                    }, x(r(rt)(h)?.text), 9, Wl),
                    r(rt)(h)?.tone === "error" && r(L)(h) ? (s(), H(r(Z), {
                      key: 0,
                      type: "button",
                      severity: "danger",
                      outlined: "",
                      size: "small",
                      class: "kx-recover",
                      "data-testid": "row-recover",
                      "aria-label": `Recover ${r(M)(h)}`,
                      disabled: !!h.deleting_at || f.value === h.id,
                      label: "Recover",
                      onClick: (ot) => Ke(h)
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
                  P(Qa, {
                    face: r(I)(h),
                    detail: r(b)(h)
                  }, null, 8, ["face", "detail"])
                ])) : $("", !0)
              ], 2))), 128))
            ]))
          ], 8, _l))), 128))
        ])) : (s(), u("div", yl, [
          _[13] || (_[13] = l("div", { class: "kx-empty-title" }, "No matches", -1)),
          _[14] || (_[14] = l("div", { class: "kx-empty-sub" }, "No automations match the current filters.", -1)),
          ao() ? (s(), H(r(Z), {
            key: 0,
            type: "button",
            severity: "secondary",
            outlined: "",
            size: "small",
            label: "Reset filters",
            onClick: io
          })) : $("", !0)
        ])) : (s(), u("div", gl, [
          l("div", hl, [
            P(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[11] || (_[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[12] || (_[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ], 544)),
      r(zt) ? (s(), H(Ks, {
        key: 3,
        automation: r(zt),
        type: r(me),
        "initial-tab": J.value,
        "tab-nonce": G.value,
        busy: f.value === r(zt).id,
        "modal-open": !!gt.value || !!$t.value || r(Dt).showInstall.value,
        onClose: so,
        onAction: lo,
        onRecover: uo,
        onChanged: r(Bt),
        onNavigate: Ue
      }, null, 8, ["automation", "type", "initial-tab", "tab-nonce", "busy", "modal-open", "onChanged"])) : $("", !0),
      P(Ka, {
        flow: r(Dt),
        "component-mode": ne.value,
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
          C || Ne();
        })
      }, {
        header: K(() => [
          l("span", ql, [
            P(r(O), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", Gl, [
            l("span", Yl, "Share " + x(r(M)($t.value)), 1),
            it((s(), u("span", Zl, [
              tt(x(r(F)($t.value)?.title || "Automation"), 1)
            ])), [
              [r(Ct)]
            ])
          ])
        ]),
        default: K(() => [
          l("div", Xl, [
            P(Ae, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: to($t.value),
              onClose: Ne,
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
            onClick: po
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
          l("div", Jl, [
            l("p", null, [
              _[17] || (_[17] = tt(" Delete ", -1)),
              l("strong", null, x(r(M)(gt.value)), 1),
              _[18] || (_[18] = tt("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            _e(gt.value).length ? (s(), u("div", Ql, [
              (s(!0), u(q, null, dt(_e(gt.value), (C) => (s(), u("label", {
                key: C.key,
                class: "kx-delopt"
              }, [
                it(l("input", {
                  "onUpdate:modelValue": (h) => oe.value[C.key] = h,
                  type: "checkbox"
                }, null, 8, tu), [
                  [gn, oe.value[C.key]]
                ]),
                l("span", eu, [
                  l("span", nu, x(C.title || C.key), 1),
                  C.description ? (s(), u("span", ou, x(C.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            Rt.value ? (s(), u("div", ru, x(Rt.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ], 2));
  }
}), vu = {
  rootComponent: au,
  plugins: [Do]
};
export {
  vu as mountConfig
};
//# sourceMappingURL=lazy-mount-CTW3OExO.js.map
