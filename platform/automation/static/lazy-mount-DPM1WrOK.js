import { B as Mt, b as cn, s as bn, c as Xt, f as It, R as pn, d as fn, L as go, e as Rt, v as Nt, g as ho, U as yo, I as qe, h as ko, r as vn, i as _o, j as xo, k as wo, C as $o, m as Co, S as So, _ as Po, x as we, n as Ao, u as zo, a as Eo, o as Do, P as Lo } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as u, mergeProps as V, renderSlot as pt, createTextVNode as tt, toDisplayString as x, resolveComponent as le, resolveDirective as mn, withDirectives as st, createBlock as U, resolveDynamicComponent as ue, withCtx as K, createCommentVNode as $, normalizeClass as N, createElementVNode as l, defineComponent as Et, computed as P, withModifiers as re, Fragment as q, createVNode as A, unref as r, watch as Pt, onBeforeUnmount as be, Transition as Ro, isRef as Io, vModelText as Se, renderList as ut, vModelCheckbox as gn, vModelDynamic as To, ref as M, onMounted as hn, nextTick as ae } from "vue";
import { s as Mo, a as jo, b as Oo } from "./index-BSqkwqpC.js";
import { on as yn, api as $t, host as Pe, loadByTagName as Fo } from "@wippy-fe/proxy";
import { Icon as O } from "@iconify/vue";
import { e as ft, _ as Ae } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as kn } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { i as _n, a as Bo, e as No, b as Uo, f as Ho, d as Ge, v as Vo, c as Ko, u as Wo } from "./install-form-6s2z0ljk.js";
import { r as qo } from "./principals-Bury5BH3.js";
var Go = `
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
`, Yo = {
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
}, Zo = Mt.extend({
  name: "badge",
  style: Go,
  classes: Yo
}), Xo = {
  name: "BaseBadge",
  extends: Xt,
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
  style: Zo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Vt(t) {
  "@babel/helpers - typeof";
  return Vt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Vt(t);
}
function Ye(t, e, n) {
  return (e = Jo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Jo(t) {
  var e = Qo(t, "string");
  return Vt(e) == "symbol" ? e : e + "";
}
function Qo(t, e) {
  if (Vt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Vt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var xn = {
  name: "Badge",
  extends: Xo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(Ye(Ye({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, tr = ["data-p"];
function er(t, e, n, o, i, a) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [pt(t.$slots, "default", {}, function() {
    return [tt(x(t.value), 1)];
  })], 16, tr);
}
xn.render = er;
var nr = `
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
function Kt(t) {
  "@babel/helpers - typeof";
  return Kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Kt(t);
}
function yt(t, e, n) {
  return (e = or(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function or(t) {
  var e = rr(t, "string");
  return Kt(e) == "symbol" ? e : e + "";
}
function rr(t, e) {
  if (Kt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ar = {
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
}, ir = Mt.extend({
  name: "button",
  style: nr,
  classes: ar
}), sr = {
  name: "BaseButton",
  extends: Xt,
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
  style: ir,
  provide: function() {
    return {
      $pcButton: this,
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
function bt(t, e, n) {
  return (e = lr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function lr(t) {
  var e = ur(t, "string");
  return Wt(e) == "symbol" ? e : e + "";
}
function ur(t, e) {
  if (Wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Z = {
  name: "Button",
  extends: sr,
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
    SpinnerIcon: Mo,
    Badge: xn
  },
  directives: {
    ripple: pn
  }
}, dr = ["data-p"], cr = ["data-p"];
function br(t, e, n, o, i, a) {
  var c = le("SpinnerIcon"), f = le("Badge"), m = mn("ripple");
  return t.asChild ? pt(t.$slots, "default", {
    key: 1,
    class: N(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : st((s(), U(ue(t.as), V({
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
          }, t.ptm("loadingIcon")), null, 16)) : (s(), U(c, V({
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
          }, t.ptm("icon")), null, 16, dr)) : $("", !0)];
        }), t.label ? (s(), u("span", V({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), x(t.label), 17, cr)) : $("", !0), t.badge ? (s(), U(f, {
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
Z.render = br;
var pr = `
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
`, fr = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, vr = Mt.extend({
  name: "progressspinner",
  style: pr,
  classes: fr
}), mr = {
  name: "BaseProgressSpinner",
  extends: Xt,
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
  style: vr,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, wn = {
  name: "ProgressSpinner",
  extends: mr,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, gr = ["fill", "stroke-width"];
function hr(t, e, n, o, i, a) {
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
  }, t.ptm("circle")), null, 16, gr)], 16))], 16);
}
wn.render = hr;
const yr = { key: 0 }, kr = /* @__PURE__ */ Et({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = P(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, i) => t.state.deleting_at ? (s(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: i[1] || (i[1] = re(() => {
      }, ["stop"])),
      onKeydown: i[2] || (i[2] = re(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), u(q, { key: 0 }, [
        l("span", null, [
          i[3] || (i[3] = tt("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), u("span", yr, ": " + x(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        A(r(Z), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = re((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), u(q, { key: 1 }, [
        A(r(wn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), Ut = "data-kx-cut-title";
function _r(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function $e(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && _r(t))
    t.hasAttribute(Ut) || t.setAttribute(Ut, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Ut)) {
    const o = t.getAttribute(Ut) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Ut);
  }
}
const wt = {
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
function Ht(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function xr(t, e) {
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
function wr(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, i] of Object.entries(t))
    n[o] = xr(e[o], i);
  return n;
}
function $n(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Ht(t) ? t : {}, i = [
    o,
    Ht(o.data) ? o.data : null,
    Ht(o.payload) ? o.payload : null,
    Ht(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const c = String(a.component_id || ""), f = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!c && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (c && c !== e || !c && f !== `component.${e}`) continue;
    const m = c || e || f.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: m, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: m } : {
      event: "component.meta.changed",
      component_id: m,
      meta: wr(Ht(a.meta) ? a.meta : {}, n),
      deleted: Array.isArray(a.deleted) ? a.deleted.map(String) : []
    };
  }
  return null;
}
function $r(t, e, n) {
  const o = $n(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function Cr(t, e) {
  const n = $n(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function Sr(t, e, n) {
  if (!t) return null;
  const o = yn(`component.${t}`, (i) => {
    const a = $r(i, t, n);
    a && e(a);
  });
  return typeof o == "function" ? o : null;
}
function Pr(t, e, n, o) {
  const i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map();
  function c(d, w) {
    const v = t.value.find((G) => e(G) === d), p = a.get(d), y = w?.job_id || p?.state.deletion_job_id || v?.deletion_job_id, C = p ? p.state.deletion_job_id : v?.deleting_at ? v.deletion_job_id : void 0;
    if ((p || v?.deleting_at) && y === C || y && p?.superseded.has(y)) return;
    const D = {
      deleting_at: p?.state.deleting_at || v?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: y
    }, J = new Set(p?.superseded);
    for (const G of [p?.state.deletion_job_id, v?.deletion_job_id])
      G && G !== y && J.add(G);
    a.set(d, { state: D, superseded: J }), v && (Object.assign(v, D), v.deletion_job = void 0);
  }
  const f = Pt(() => t.value, (d, w = []) => {
    const v = d.filter((p) => !i.has(e(p)));
    for (const p of w)
      i.has(e(p)) || v.some((y) => e(y) === e(p)) || p.deleting_at && o?.(e(p));
    if (v.length !== d.length) {
      t.value = v;
      return;
    }
    for (const p of d) {
      p.deleting_at && p.deletion_job === void 0 && !w.includes(p) && (p.deletion_job = null);
      const y = a.get(e(p));
      if (y) {
        const D = p.deletion_job_id;
        p.deleting_at && D && D !== y.state.deletion_job_id && !y.superseded.has(D) && (y.state.deletion_job_id && y.superseded.add(y.state.deletion_job_id), y.state.deletion_job_id = D), D !== y.state.deletion_job_id && (p.deletion_job = void 0), Object.assign(p, y.state);
      }
      const C = w.find((D) => e(D) === e(p));
      p.deletion_job === void 0 && C?.deletion_job_id === p.deletion_job_id && (p.deletion_job = C?.deletion_job);
    }
  }, { immediate: !0 }), m = yn("@message", (d) => {
    const w = Cr(d);
    if (!w) return;
    const v = t.value.find((p) => e(p) === w.component_id);
    w.event === "component.deleted" ? (v && !i.has(w.component_id) && o?.(w.component_id), i.add(w.component_id), a.delete(w.component_id), t.value = t.value.filter((p) => e(p) !== w.component_id)) : v && c(w.component_id, { job_id: w.deletion_job_id });
  });
  return be(() => {
    f(), typeof m == "function" && m();
  }), { acceptDeletion: c };
}
var Cn = {
  name: "WindowMaximizeIcon",
  extends: fn
};
function Ar(t) {
  return Lr(t) || Dr(t) || Er(t) || zr();
}
function zr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Er(t, e) {
  if (t) {
    if (typeof t == "string") return ze(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ze(t, e) : void 0;
  }
}
function Dr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Lr(t) {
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
  }, t.pti()), Ar(e[0] || (e[0] = [l("path", {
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
function Ir(t) {
  return Or(t) || jr(t) || Mr(t) || Tr();
}
function Tr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Mr(t, e) {
  if (t) {
    if (typeof t == "string") return Ee(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ee(t, e) : void 0;
  }
}
function jr(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Or(t) {
  if (Array.isArray(t)) return Ee(t);
}
function Ee(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Fr(t, e, n, o, i, a) {
  return s(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ir(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Sn.render = Fr;
var Br = Mt.extend({
  name: "focustrap-directive"
}), Nr = ho.extend({
  style: Br
});
function qt(t) {
  "@babel/helpers - typeof";
  return qt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, qt(t);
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
      Ur(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ze(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Ur(t, e, n) {
  return (e = Hr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Hr(t) {
  var e = Vr(t, "string");
  return qt(e) == "symbol" ? e : e + "";
}
function Vr(t, e) {
  if (qt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Kr = Nr.extend("focustrap", {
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
      var o = this, i = n.value || {}, a = i.onFocusIn, c = i.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(m) {
          if (m.type === "childList" && !e.contains(document.activeElement)) {
            var d = function(v) {
              var p = qe(v) ? qe(v, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? v : Nt(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Nt(v);
              return bn(p) ? p : v.nextSibling && d(v.nextSibling);
            };
            Rt(d(m.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(f) {
        return a && a(f);
      }, e.$_pfocustrap_focusoutlistener = function(f) {
        return c && c(f);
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
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, c = o.firstFocusableSelector, f = c === void 0 ? "" : c, m = o.autoFocus, d = m === void 0 ? !1 : m, w = Nt(e, "[autofocus]".concat(this.getComputedSelector(a)));
      d && !w && (w = Nt(e, this.getComputedSelector(f))), Rt(w);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? Nt(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Rt(a);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, i = e.relatedTarget, a = i === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(i)) ? go(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Rt(a);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, i = n.value || {}, a = i.tabIndex, c = a === void 0 ? 0 : a, f = i.firstFocusableSelector, m = f === void 0 ? "" : f, d = i.lastFocusableSelector, w = d === void 0 ? "" : d, v = function(D) {
        return yo("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: c,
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
  _o({
    variableName: vn("scrollbar.width").name
  });
}
function Qe() {
  ko({
    variableName: vn("scrollbar.width").name
  });
}
var Wr = `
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
`, qr = {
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
}, Gr = {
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
}, Yr = Mt.extend({
  name: "dialog",
  style: Wr,
  classes: Gr,
  inlineStyles: qr
}), Zr = {
  name: "BaseDialog",
  extends: Xt,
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
  style: Yr,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, de = {
  name: "Dialog",
  extends: Zr,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: P(function() {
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
      this.modal && !this.isUnstyled && Ao(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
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
      var e = function(i) {
        return i && i.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Rt(n, {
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Po(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && So(document.body, {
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
          var o = wo(e.container), i = $o(e.container), a = n.pageX - e.lastPageX, c = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), m = f.left + a, d = f.top + c, w = Co(), v = getComputedStyle(e.container), p = parseFloat(v.marginLeft), y = parseFloat(v.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (m >= e.minX && m + o < w.width && (e.lastPageX = n.pageX, e.container.style.left = m - p + "px"), d >= e.minY && d + i < w.height && (e.lastPageY = n.pageY, e.container.style.top = d - y + "px")) : (e.lastPageX = n.pageX, e.container.style.left = m - p + "px", e.lastPageY = n.pageY, e.container.style.top = d - y + "px");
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
    focustrap: Kr
  },
  components: {
    Button: Z,
    Portal: xo,
    WindowMinimizeIcon: Sn,
    WindowMaximizeIcon: Cn,
    TimesIcon: jo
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
      Xr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : tn(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Xr(t, e, n) {
  return (e = Jr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Jr(t) {
  var e = Qr(t, "string");
  return Gt(e) == "symbol" ? e : e + "";
}
function Qr(t, e) {
  if (Gt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Gt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ta = ["data-p"], ea = ["aria-labelledby", "aria-modal", "data-p"], na = ["id"], oa = ["data-p"];
function ra(t, e, n, o, i, a) {
  var c = le("Button"), f = le("Portal"), m = mn("focustrap");
  return s(), U(f, {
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
      }, t.ptm("mask")), [A(Ro, V({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: K(function() {
          return [t.visible ? st((s(), u("div", V({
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
            class: N(t.cx("title"))
          }, function() {
            return [t.header ? (s(), u("span", V({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), x(t.header), 17, na)) : $("", !0)];
          }), l("div", V({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? pt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(w) {
              return a.maximize(w);
            }
          }, function() {
            return [A(c, V({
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
              icon: K(function(d) {
                return [pt(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(ue(a.maximizeIconComponent), V({
                    class: [d.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? pt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [A(c, V({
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
              icon: K(function(d) {
                return [pt(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(ue(t.closeIcon ? "span" : "TimesIcon"), V({
                    class: [t.closeIcon, d.class]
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
          }, en(en({}, t.contentProps), t.ptm("content"))), [pt(t.$slots, "default")], 16, oa), t.footer || t.$slots.footer ? (s(), u("div", V({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [pt(t.$slots, "footer", {}, function() {
            return [tt(x(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, ea)), [[m, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, ta)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
de.render = ra;
var aa = `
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
`, ia = {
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
}, sa = Mt.extend({
  name: "tag",
  style: aa,
  classes: ia
}), la = {
  name: "BaseTag",
  extends: Xt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: sa,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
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
function ua(t, e, n) {
  return (e = da(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function da(t) {
  var e = ca(t, "string");
  return Yt(e) == "symbol" ? e : e + "";
}
function ca(t, e) {
  if (Yt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Yt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Re = {
  name: "Tag",
  extends: la,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return It(ua({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ba = ["data-p"];
function pa(t, e, n, o, i, a) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(ue(t.$slots.icon), V({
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
  }) : $("", !0)], 16, ba);
}
Re.render = pa;
function fa(t) {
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
function St(t, e) {
  const n = fa(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", c = e?.future ?? !1, f = 6e4, m = 60 * f, d = 24 * m, w = 30 * d, v = 365 * d, p = o - n;
  if (c && p < 0) {
    const D = -p;
    return D < f ? "in <1m" : D < m ? `in ${Math.floor(D / f)}m` : D < d ? `in ${Math.floor(D / m)}h` : `in ${Math.floor(D / d)}d`;
  }
  const y = Math.max(0, p);
  if (y < f) return "just now";
  const C = i ? " ago" : "";
  return y < m ? `${Math.floor(y / f)}m${C}` : y < d ? `${Math.floor(y / m)}h${C}` : a === "year" ? y < w ? `${Math.floor(y / d)}d${C}` : y < v ? `${Math.floor(y / w)}mo${C}` : `${Math.floor(y / v)}y${C}` : `${Math.floor(y / d)}d${C}`;
}
const va = "create";
function ma(t) {
  const [e, n, o, ...i] = (t ?? "").split("/");
  if (e !== va || !n || o === "" || i.length) return null;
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
function Le(t) {
  return Pn(t?.component?.create_ui);
}
function ga(t) {
  return An(t?.component?.create_ui);
}
function Ie(t) {
  return Pn(t?.component?.manage_ui);
}
function zn(t) {
  return An(t?.component?.manage_ui);
}
function En(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let nn = 0;
function ha(t) {
  t && (nn += 1, t.setAttribute("submit-nonce", String(nn)));
}
const ya = { class: "kx-modal-head-icon" }, ka = { class: "kx-modal-head-text" }, _a = { class: "kx-modal-head-title" }, xa = { class: "kx-modal-head-sub" }, wa = {
  key: 0,
  class: "kx-2p-l"
}, $a = { class: "kx-cat-search" }, Ca = {
  key: 0,
  class: "kx-cat-empty"
}, Sa = {
  key: 1,
  class: "kx-cat"
}, Pa = ["onClick"], Aa = { class: "kx-cat-ico" }, za = { class: "kx-cat-text" }, Ea = { class: "kx-cat-name" }, Da = {
  key: 0,
  class: "kx-cat-desc"
}, La = { class: "kx-2p-r" }, Ra = {
  key: 0,
  class: "kx-2p-r-head"
}, Ia = { class: "kx-2p-r-body" }, Ta = {
  key: 0,
  class: "kx-2p-r-note"
}, Ma = {
  key: 1,
  class: "kx-2p-r-note"
}, ja = {
  key: 2,
  class: "kx-form"
}, Oa = { class: "kx-field-lbl" }, Fa = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, Ba = ["onUpdate:modelValue"], Na = ["onUpdate:modelValue"], Ua = ["onUpdate:modelValue", "type", "placeholder"], Ha = {
  key: 4,
  class: "kx-field-hint"
}, Va = {
  key: 5,
  class: "kx-field-hint"
}, Ka = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, Wa = /* @__PURE__ */ Et({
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
      installForm: c,
      installing: f,
      customSaving: m,
      installError: d,
      customInstallHost: w,
      installSearchInput: v,
      typeSearch: p,
      filteredTypes: y,
      chooseType: C,
      closeInstall: D,
      focusInstallDialog: J,
      onCreate: G
    } = e.flow;
    return (X, Q) => (s(), U(r(de), {
      visible: r(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: N(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": Q[1] || (Q[1] = (j) => {
        j || r(D)();
      }),
      onShow: r(J)
    }, {
      header: K(() => [
        l("span", ya, [
          A(r(O), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", ka, [
          l("span", _a, x(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          st((s(), u("span", xa, [...Q[2] || (Q[2] = [
            tt("Configure an automation.", -1)
          ])])), [
            [r(wt)]
          ])
        ])
      ]),
      footer: K(() => [
        r(d) ? (s(), u("div", Ka, x(r(d)), 1)) : $("", !0),
        A(r(Z), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(m),
          onClick: r(D)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), U(r(Z), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(m) ? "Creating…" : "Create",
          loading: r(f) || r(m),
          disabled: r(f) || r(m),
          onClick: r(G)
        }, {
          icon: K(({ class: j }) => [
            A(r(O), {
              icon: "tabler:plus",
              class: N(j),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: K(() => [
        l("div", {
          class: N(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), u("div", wa, [
            l("div", $a, [
              A(r(O), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              st(l("input", {
                ref_key: "installSearchInput",
                ref: v,
                "onUpdate:modelValue": Q[0] || (Q[0] = (j) => Io(p) ? p.value = j : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [Se, r(p)]
              ])
            ]),
            r(y).length ? (s(), u("div", Sa, [
              (s(!0), u(q, null, ut(r(y), (j) => (s(), u("button", {
                key: j.id,
                class: N(["kx-cat-card", r(a)?.id === j.id && "sel"]),
                onClick: (W) => r(C)(j)
              }, [
                l("span", Aa, [
                  A(r(O), {
                    icon: j.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", za, [
                  l("span", Ea, x(j.title || j.name), 1),
                  r(De)(j) ? st((s(), u("span", Da, [
                    tt(x(r(De)(j)), 1)
                  ])), [
                    [r(wt)]
                  ]) : $("", !0)
                ]),
                A(r(O), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, Pa))), 128))
            ])) : (s(), u("div", Ca, "No setups match “" + x(r(p)) + "”.", 1))
          ])) : $("", !0),
          l("div", La, [
            r(n) ? (s(), u("div", Ra, "Setup")) : $("", !0),
            l("div", Ia, [
              r(a) ? (s(), u(q, { key: 1 }, [
                r(Le)(r(a)) ? (s(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: w,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), u("div", ja, [
                  (s(!0), u(q, null, ut(r(o), ([j, W]) => (s(), u("label", {
                    key: j,
                    class: "kx-field"
                  }, [
                    l("span", Oa, [
                      tt(x(W.title || j) + " ", 1),
                      r(Bo)(r(a), j) ? (s(), u("span", Fa, "*")) : $("", !0)
                    ]),
                    W.enum ? (s(), U(r(Oo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(c)[j],
                      options: r(No)(r(a), j, W),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": W.title || j,
                      "onUpdate:modelValue": (et) => r(c)[j] = et
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : W.type === "boolean" ? st((s(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, Ba)), [
                      [gn, r(c)[j]]
                    ]) : W.type === "number" || W.type === "integer" ? st((s(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, Na)), [
                      [
                        Se,
                        r(c)[j],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : st((s(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (et) => r(c)[j] = et,
                      class: "kx-input",
                      type: r(Uo)(W),
                      placeholder: W.description || ""
                    }, null, 8, Ua)), [
                      [To, r(c)[j]]
                    ]),
                    W.description && !(W.type !== "boolean" && !W.enum) ? (s(), u("span", Ha, x(W.description), 1)) : W.description && W.enum ? (s(), u("span", Va, x(W.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (s(), u("div", Ma, "This automation needs no configuration."))
              ], 64)) : (s(), u("p", Ta, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), qa = {
  key: 0,
  class: "kx-metrics"
}, Ga = { class: "kx-metric-k" }, Ya = ["title"], Za = {
  key: 1,
  class: "kx-metric-details"
}, Xa = { class: "kx-metrics kx-metrics-detail" }, Ja = { class: "kx-metric-k" }, Qa = ["title"], ti = /* @__PURE__ */ Et({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), u(q, null, [
      t.face.length ? (s(), u("div", qa, [
        (s(!0), u(q, null, ut(t.face, (o) => (s(), u("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(O), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          l("span", Ga, x(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, x(o.value), 9, Ya)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (s(), u("details", Za, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", Xa, [
          (s(!0), u(q, null, ut(t.detail, (o) => (s(), u("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(O), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            l("span", Ja, x(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, x(o.value), 9, Qa)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), ei = /* @__PURE__ */ new Set(["pause", "resume"]), ni = /* @__PURE__ */ new Set(["reconfigure"]), on = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), Ce = {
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
function oi(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function rn(t) {
  return { label: oi(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function Ln(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function Rn(t) {
  const e = [...Ln(t)], n = !!Ie(t);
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
    if (ei.has(o) || o === t.runNow || t.runNow !== "run_now" && on.has(o) || ni.has(o) || n.has(o)) continue;
    n.add(o);
    const i = t.runNow === "run_now" && on.has(o) ? { ...rn(o), group: "run" } : Ce[o] || rn(o);
    e.push({ method: o, ...i, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const ri = ["run", "recovery", "edit", "delete"], ai = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function ii(t) {
  return ri.map((e) => ({ group: e, label: ai[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function si(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const li = ["aria-label"], ui = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, di = ["data-testid", "aria-label", "disabled", "onClick"], ci = { class: "kx-menu-item-body" }, bi = { class: "kx-menu-item-label" }, pi = { class: "kx-menu-item-desc" }, Mn = /* @__PURE__ */ Et({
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
    const n = t, o = e, i = M(!1), a = M(null), c = P(() => ii(n.items));
    function f() {
      i.value = !i.value;
    }
    function m() {
      i.value = !1;
    }
    function d(w) {
      n.disabled || w.disabled || (m(), o("select", w.method));
    }
    return (w, v) => (s(), u("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      A(r(Z), {
        type: "button",
        severity: "secondary",
        outlined: "",
        size: t.size === "normal" ? void 0 : "small",
        class: N(["kx-menu-trigger", i.value && "is-active"]),
        "aria-haspopup": !0,
        "aria-expanded": i.value,
        "aria-label": t.triggerLabel || `More actions for ${t.name}`,
        title: "More actions",
        disabled: t.disabled,
        onClick: f
      }, {
        icon: K(({ class: p }) => [
          A(r(O), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: N(p)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      A(kn, {
        open: i.value,
        "onUpdate:open": v[0] || (v[0] = (p) => i.value = p),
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
            (s(!0), u(q, null, ut(c.value, (p, y) => (s(), u(q, {
              key: p.group
            }, [
              p.label ? (s(), u("div", {
                key: 0,
                class: N(["kx-menu-group", y === 0 && "is-first"])
              }, x(p.label), 3)) : y > 0 ? (s(), u("div", ui)) : $("", !0),
              (s(!0), u(q, null, ut(p.items, (C) => (s(), u("button", {
                key: C.method,
                type: "button",
                role: "menuitem",
                class: N(["kx-menu-item", [C.danger && "is-danger", C.warn && "is-warn"]]),
                "data-testid": `action-${C.method}`,
                "aria-label": r(si)(C, t.name),
                disabled: t.disabled || C.disabled || t.busy && C.kind === "call",
                onClick: (D) => d(C)
              }, [
                A(r(O), {
                  icon: C.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", ci, [
                  l("span", bi, [
                    tt(x(C.label) + " ", 1),
                    C.warn ? (s(), U(r(O), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", pi, x(C.description), 1)
                ])
              ], 10, di))), 128))
            ], 64))), 128))
          ], 8, li)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), fi = {
  "aria-label": "History",
  class: "kx-history"
}, vi = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, mi = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, gi = {
  key: 0,
  class: "kx-dnote"
}, hi = { class: "kx-history-head" }, yi = ["datetime"], ki = {
  key: 0,
  class: "kx-history-actions"
}, _i = { class: "kx-history-state" }, xi = { class: "kx-history-kv" }, wi = { class: "kx-dfact-k" }, $i = ["aria-label"], Ci = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Si = { class: "kx-history-v" }, Pi = { class: "kx-history-v" }, Ai = ["href"], zi = {
  key: 0,
  class: "kx-dmsg is-err"
}, Ei = {
  key: 1,
  class: "kx-dmsg is-err"
}, Di = /* @__PURE__ */ Et({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M([]), a = M([]), c = M([]), f = M(""), m = M(""), d = M(!1), w = M("");
    let v = 0;
    function p() {
      i.value = [], a.value = [], c.value = [], f.value = "", m.value = "";
    }
    function y(k) {
      return c.value.find((I) => I.type === k?.kind && I.id === k?.id)?.label || "Account unavailable";
    }
    function C(k, I) {
      const z = y(I);
      return k.evidence_status === "inferred" ? `${z} (unverified)` : z;
    }
    function D(k) {
      return k.evidence_status === "absent" ? "Account not recorded" : k.evidence_status === "unresolved" ? "Account unavailable" : C(k, k.evidence?.identity?.principal);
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
    function X(k, I) {
      return k[I] || "Outcome unavailable";
    }
    const Q = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function j(k) {
      return k.workflow_run ? Q[k.workflow_run.status] : X(J, k.state);
    }
    function W(k) {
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
    const Y = P(() => [
      ...i.value.map((k) => ({
        key: lt(k),
        at: k.round_at,
        outcome: X(J, k.state),
        account: D(k),
        role: "Run by",
        authorizer: k.evidence?.identity?.authorized_by ? C(k, k.evidence.identity.authorized_by) : void 0,
        error: vt(k.error),
        recover: k.awaiting_action ? { drive: k.drive_key, item: k.item_key } : void 0,
        workflowRun: k.workflow_run,
        sourceLink: et(k.source_url)
      })),
      ...a.value.map((k) => ({
        key: `${k.generation}:${k.request_id}`,
        at: k.created_at,
        outcome: X(G, k.state),
        account: k.initiation ? y({ kind: "user", id: k.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((k, I) => I.at.localeCompare(k.at) || k.key.localeCompare(I.key))), kt = P(() => {
      if (w.value || d.value && !i.value.length) return null;
      const k = [...i.value].sort((I, z) => z.round_at.localeCompare(I.round_at))[0];
      return {
        latest: k ? j(k) : null,
        failed: i.value.filter(W).length,
        more: !!f.value
      };
    });
    Pt(kt, (k) => o("summary", k), { immediate: !0 });
    function lt(k) {
      return JSON.stringify([k.drive_key, k.round_token, k.source_port, k.item_key, k.identity_key]);
    }
    function vt(k) {
      return ft(k, typeof k == "string" ? k : "");
    }
    async function R(k, I, z = "") {
      const { data: b } = await $t.get(
        "/api/v1/automations/" + encodeURIComponent(k) + "/history",
        { params: { kind: I, page_size: 25, ...z ? { page_token: z } : {} } }
      );
      if (!b.success || b.kind !== I || !Array.isArray(b.entries)) throw new Error(b.error?.message || "Could not read execution history");
      if (b.next_page_token && b.next_page_token === z) throw new Error("History page repeats its cursor");
      return b;
    }
    async function T(k, I) {
      const z = /* @__PURE__ */ new Map();
      function b(H) {
        H && (H.kind === "user" || H.kind === "group") && z.set(H.kind + ":" + H.id, { type: H.kind, id: H.id });
      }
      for (const H of k)
        b(H.evidence?.identity?.principal), b(H.evidence?.identity?.authorized_by);
      for (const H of I)
        H.initiation && b({ kind: "user", id: H.initiation.actor_id });
      return qo([...z.values()]);
    }
    function F(k) {
      p(), w.value = ft(k, "Could not read execution history"), o("error", { message: w.value, error: k });
    }
    async function dt() {
      const k = ++v, I = n.root;
      if (p(), w.value = "", d.value = !1, !!I) {
        d.value = !0;
        try {
          const [z, b] = await Promise.all([R(I, "deliveries"), R(I, "controls")]), H = await T(z.entries, b.entries);
          if (k !== v) return;
          i.value = z.entries, a.value = b.entries, c.value = H, f.value = z.next_page_token || "", m.value = b.next_page_token || "";
        } catch (z) {
          k === v && F(z);
        } finally {
          k === v && (d.value = !1);
        }
      }
    }
    async function mt(k, I) {
      if (!d.value) {
        d.value = !0, w.value = "";
        try {
          await $t.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: k, drive_key: I.drive, keys: [I.item], request_id: crypto.randomUUID() }
          );
        } catch (z) {
          F(z);
          return;
        } finally {
          d.value = !1;
        }
        await dt();
      }
    }
    async function Ct() {
      if (d.value || !f.value && !m.value) return;
      const k = v, I = n.root;
      d.value = !0, w.value = "";
      try {
        const [z, b] = await Promise.all([
          f.value ? R(I, "deliveries", f.value) : null,
          m.value ? R(I, "controls", m.value) : null
        ]), H = [...i.value, ...z?.entries || []], ot = [...a.value, ...b?.entries || []], rt = await T(H, ot);
        if (k !== v) return;
        i.value = H, a.value = ot, c.value = rt, f.value = z?.next_page_token || "", m.value = b?.next_page_token || "";
      } catch (z) {
        k === v && F(z);
      } finally {
        k === v && (d.value = !1);
      }
    }
    return Pt(() => n.root, () => {
      dt();
    }, { immediate: !0 }), be(() => {
      v += 1;
    }), (k, I) => (s(), u("section", fi, [
      I[3] || (I[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      d.value ? (s(), u("p", vi, "Loading history…")) : $("", !0),
      w.value ? (s(), u("p", mi, x(w.value), 1)) : (s(), u(q, { key: 2 }, [
        !d.value && !Y.value.length ? (s(), u("p", gi, "No history yet.")) : $("", !0),
        (s(!0), u(q, null, ut(Y.value, (z) => (s(), u("article", {
          key: z.key,
          class: "kx-history-entry"
        }, [
          l("div", hi, [
            l("time", {
              class: "kx-history-meta",
              datetime: z.at
            }, x(r(St)(z.at, { future: !0 })), 9, yi),
            z.recover ? (s(), u("span", ki, [
              A(r(Z), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: d.value,
                "aria-label": "Replay this run",
                onClick: (b) => mt("replay", z.recover)
              }, null, 8, ["disabled", "onClick"]),
              A(r(Z), {
                type: "button",
                label: "Discard",
                size: "small",
                text: "",
                severity: "secondary",
                disabled: d.value,
                "aria-label": "Discard this run",
                onClick: (b) => mt("discard", z.recover)
              }, null, 8, ["disabled", "onClick"])
            ])) : $("", !0),
            l("span", _i, x(z.outcome), 1)
          ]),
          l("dl", xi, [
            l("dt", wi, x(z.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": z.role
            }, x(z.account), 9, $i),
            z.authorizer ? (s(), u(q, { key: 0 }, [
              I[0] || (I[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", Ci, x(z.authorizer), 1)
            ], 64)) : $("", !0),
            z.workflowRun ? (s(), u(q, { key: 1 }, [
              I[1] || (I[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", Si, x(Q[z.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            z.sourceLink ? (s(), u(q, { key: 2 }, [
              I[2] || (I[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", Pi, [
                l("a", {
                  href: z.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Ai)
              ])
            ], 64)) : $("", !0)
          ]),
          z.error ? (s(), u("p", zi, x(z.error), 1)) : $("", !0),
          z.workflowRun?.error ? (s(), u("p", Ei, x(z.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        f.value || m.value ? (s(), U(r(Z), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: d.value,
          onClick: Ct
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
function Li(t) {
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
    if (t[e] !== void 0 && !ie(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!Tt(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Ii(t) {
  if (!Tt(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Ri) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!Tt(e) || e.state !== "awaiting_adoption" || !ie(e.unresolved) || !ie(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || Tt(n) && ie(n.count) && (n.last_error === void 0 || Li(n.last_error));
}
const Te = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function Jt(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function se(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function an(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Ti(t) {
  const e = Jt(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((i) => (i.phase || "") in Te)) return { kind: "warn", label: "Needs attention" };
  if (e.every(se)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((i) => i.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((i) => i.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((i) => !se(i) && i.phase === "pending" && !an(i))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((i) => !se(i) && i.source_kind !== "reconcile");
  return o.length && o.every(an) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function sn(t) {
  return typeof t.last_error?.message == "string" ? t.last_error.message.trim() : "";
}
function jn(t) {
  if ((t?.delivery_failures?.count || 0) > 0) return;
  const e = Jt(t).filter((n) => n.phase === "degraded" || (n.phase || "") in Te);
  return e.every((n) => n.source_kind === "reconcile" && n.phase === "blocked_declaration") ? e[0] : void 0;
}
function Mi(t) {
  return jn(t) ? "This automation needs attention" : "This automation is failing";
}
function On(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = jn(t);
  if (n) return ["Removing deleted items has stopped.", sn(n)].filter(Boolean).join(" ");
  const o = Jt(t);
  for (const i of o) {
    const a = Te[i.phase || ""];
    if (a) return a;
  }
  for (const i of o)
    if (i.phase === "degraded")
      return sn(i) || "The last run failed; it is retrying.";
  return "";
}
function ji(t) {
  const e = Jt(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const i = pe(t).next;
  i && n.push({ label: "Next run", value: i, time: !0 });
  const a = e.reduce((c, f) => c + (f.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function pe(t) {
  const e = Jt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !se(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
  return { last: n, next: o };
}
const Oi = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function Fi(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Bi(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function Ni(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Ui(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? St(n, { future: !0 }) || n : t.type === "text" ? Ni(n) : n;
}
function Fn(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function Hi(t) {
  return Fn(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const Vi = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function Ki(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of Vi)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function Bn(t) {
  return /reason/i.test(t);
}
function Wi(t, e) {
  return Bn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && Fn(e);
}
function qi(t, e) {
  const n = Bi(t.label || Fi(t.key));
  if (Bn(t.key)) {
    const { text: a, title: c } = Ki(String(e));
    return { label: n, value: a, title: c, icon: t.icon };
  }
  const { text: o, title: i } = Hi(Ui(t, e));
  return { label: n, value: o, title: i, icon: t.icon };
}
function ce(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const i = [];
  for (const a of t) {
    if (!a?.key || Oi.has(a.key) || a.role === "subtitle") continue;
    const c = o[a.key];
    c == null || c === "" || a.hidden || a.hide_zero && c === 0 || Wi(a, c) === n && i.push(qi(a, c));
  }
  return i;
}
function Me(t) {
  return String(t?.status || "").toLowerCase();
}
function Gi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function Nn(t) {
  const e = Me(t);
  return e === "completed" || e === "failed";
}
function je(t) {
  const e = Me(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !Gi(t.last_error);
}
function Un(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? je(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function Hn(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const i = Ti(n);
  if (i) return i;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const a = Me(t);
  return je(t) ? { kind: "warn", label: a === "failed" ? "Failed" : "Failing" } : a === "completed" ? { kind: "done", label: "Completed" } : a === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : a === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function Vn(t) {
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
function Kn(t, e) {
  const n = (t || []).find((i) => i?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function Wn(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, i, a;
  do {
    const c = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await $t.get(`/api/v1/automations/${encodeURIComponent(t)}/status${c}`);
    if (!Ii(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), i = f.delivery_failures, f.legacy_adoption) {
      const { state: m, unresolved: d, dependency_blocked: w } = f.legacy_adoption;
      a = { state: m, unresolved: d, dependency_blocked: w };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
}
const Yi = [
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
function Zt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function dn(t) {
  const e = nt(t);
  if (e && !/^(?:javascript|data|vbscript):/i.test(e) && (e.startsWith("/") || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(e)))
    return e;
}
function qn(t, e) {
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
  if (i.some((f) => f.source_kind === "collection")) return "sync";
  if (i.some((f) => f.source_kind === "event")) return "event";
  if (i.some((f) => f.source_kind === "timer")) return "scheduled";
  const a = Zt(t.public_state) ? t.public_state : void 0, c = nt(a?.schedule_type).toLowerCase();
  return c === "trigger" ? "event" : c === "cron" || c === "interval" || c === "ticker" || a?.next_run_at ? "scheduled" : "other";
}
function Zi(t) {
  return t === "warn" ? "failing" : t === "off" ? "paused" : "active";
}
function Gn(t, e) {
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
function Yn(t, e) {
  const n = Zt(t.public_state) ? t.public_state : void 0;
  if (!n) return null;
  const o = Zt(n.flow_summary) ? n.flow_summary : void 0;
  if (o) {
    const f = nt(o.source_label || o.source), m = nt(o.target_label || o.target);
    if (f && m)
      return {
        source: f,
        target: m,
        targetPath: dn(o.target_path || o.target_url)
      };
  }
  const i = nt(n.source_label) || nt(n.source_name) || nt(n.channel) || e.trim(), a = nt(n.agent), c = nt(n.target_label) || nt(n.target_name) || nt(n.destination) || nt(n.sink_label) || (a ? `Agent: ${a}` : "");
  return !i || !c ? null : {
    source: i,
    target: c,
    targetPath: dn(n.target_path || n.target_url)
  };
}
function Xi(t) {
  const n = (Zt(t) ? nt(t.status || t.state) : nt(t)).toLowerCase();
  return n === "ok" || n === "success" || n === "succeeded" || n === "completed" || n === "resolved" ? "ok" : n === "err" || n === "error" || n === "failed" || n === "dead" ? "err" : n === "warn" || n === "warning" || n === "skipped" || n === "retrying" ? "warn" : n === "live" || n === "running" || n === "syncing" ? "live" : n === "idle" || n === "paused" || n === "none" ? "idle" : null;
}
function Ji(t, e) {
  const n = Zt(t.public_state) ? t.public_state : void 0, o = n?.recent_runs;
  if (Array.isArray(o) && o.length > 0) {
    const f = o.slice(-5).map(Xi).filter((m) => m !== null);
    if (f.length > 0) {
      const m = f.filter((v) => v === "ok").length, d = f.includes("live"), w = nt(n?.recent_runs_label) || (d ? e.label : e.kind === "off" ? "Paused" : `${m}/${f.length} ok`);
      return { dots: f, label: w };
    }
  }
  const a = !!(pe(t.drive_status).last || n?.last_run_at), c = e.kind === "warn" || (t.drive_status?.delivery_failures?.count || 0) > 0;
  return e.kind === "live" ? { dots: ["ok", "ok", "ok", "ok", "live"], label: e.label } : c ? {
    dots: a ? ["ok", "ok", "ok", "ok", "err"] : ["idle", "idle", "idle", "idle", "err"],
    label: e.label
  } : e.kind === "off" ? {
    dots: a ? ["ok", "ok", "ok", "idle", "idle"] : ["idle", "idle", "idle", "idle", "idle"],
    label: "Paused"
  } : e.kind === "done" ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Completed" } : e.kind === "on" && a ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Healthy" } : null;
}
function Zn(t) {
  const e = nt(t?.category).toLowerCase();
  if (e === "data") return "Data Sync module";
  if (e === "connections") return "Channels module";
  const n = nt(t?.title);
  return n ? `${n} module` : "Automation module";
}
function Qi(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const i of un) o.set(i.key, []);
  for (const i of t) {
    const c = e(i).kind === "warn" ? "failing" : n(i);
    (o.get(c) || o.get("other")).push(i);
  }
  return un.map((i) => ({ ...i, items: o.get(i.key) || [] })).filter((i) => i.items.length > 0);
}
const ts = ["aria-label"], es = { class: "kx-drawer-head" }, ns = { class: "kx-drawer-head-top" }, os = { class: "kx-drawer-id" }, rs = { class: "kx-drawer-name" }, as = { class: "kx-drawer-sub" }, is = { class: "kx-drawer-controls" }, ss = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, ls = ["aria-selected", "data-testid", "onClick"], us = { class: "kx-drawer-body" }, ds = {
  key: 0,
  class: "kx-dsec"
}, cs = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, bs = { class: "kx-errcard-head" }, ps = { class: "kx-errcard-cause" }, fs = {
  key: 1,
  class: "kx-drawer-flow"
}, vs = { class: "kx-flow-chip" }, ms = {
  key: 1,
  class: "kx-flow-target"
}, gs = { class: "kx-dgrid" }, hs = { class: "kx-dfact-k" }, ys = { class: "kx-dfact-v" }, ks = {
  key: 2,
  class: "kx-dsub"
}, _s = { class: "kx-metrics" }, xs = { class: "kx-metric-k" }, ws = ["title"], $s = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Cs = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-config-error-card"
}, Ss = { class: "kx-errcard-head" }, Ps = { class: "kx-errcard-cause" }, As = { class: "kx-mod-card" }, zs = { class: "kx-mod-card-bar" }, Es = { class: "kx-mod-card-title" }, Ds = { class: "kx-mod-card-source" }, Ls = { class: "kx-mod-card-inner" }, Rs = {
  key: 1,
  class: "kx-dnote"
}, Is = {
  key: 1,
  class: "kx-mod-card",
  "data-testid": "drawer-execution-identity"
}, Ts = { class: "kx-mod-card-inner" }, Ms = {
  key: 2,
  class: "kx-dsec"
}, js = { class: "kx-dgrid is-three" }, Os = { class: "kx-dfact" }, Fs = { class: "kx-dfact-v" }, Bs = { class: "kx-dfact" }, Ns = { class: "kx-dfact-v" }, Us = { class: "kx-dfact" }, Hs = { class: "kx-dfact-v" }, Vs = {
  key: 0,
  class: "kx-dsub"
}, Ks = { class: "kx-drawer-foot" }, Ws = { class: "kx-drawer-foot-right" }, qs = /* @__PURE__ */ Et({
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
    const n = t, o = e, i = M(n.initialTab), a = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], c = P(() => n.automation.title || n.automation.id), f = P(() => n.automation.icon || n.type?.icon || "tabler:bolt"), m = P(() => n.type?.title || "Automation"), d = P(() => n.automation.public_state), w = P(() => Rn(n.type)), v = P(() => Tn(w.value)), p = P(() => w.value.runNow), y = P(() => w.value.declared.includes("status")), C = M(null);
    let D = 0;
    async function J(B) {
      const E = ++D;
      if (!B || !n.automation.drive_status || n.automation.availability) {
        C.value = null;
        return;
      }
      C.value = n.automation.drive_status;
      const L = await Wn(B);
      E === D && n.automation.id === B && (C.value = L);
    }
    Pt(
      () => [n.automation.id, n.automation.drive_status, n.automation.availability],
      ([B]) => {
        J(B).catch((E) => Pe.handleError("other", { message: String(E) }));
      },
      { immediate: !0 }
    );
    const G = P(() => Hn(d.value, y.value, C.value, n.automation.availability)), X = P(() => G.value.kind === "off"), Q = P(() => Nn(d.value)), j = P(() => (w.value.declared.includes("pause") || w.value.declared.includes("resume")) && !Q.value), W = P(() => !!p.value && !Q.value), et = P(() => je(d.value)), Y = P(() => In(w.value.declared)), kt = P(() => Gn(qn(n.automation, n.type), G.value.kind)), lt = P(() => {
      if (n.automation.availability) return Un(d.value, n.automation.availability)?.text || "";
      const B = On(C.value);
      if (B) return B;
      const E = typeof d.value?.last_error == "string" ? d.value.last_error.trim() : "";
      return et.value ? E : "";
    }), vt = P(() => n.automation.availability ? "This automation is unavailable" : Mi(C.value)), R = P(() => Kn(n.type?.public_state_schema?.fields, d.value)), T = P(() => Yn(n.automation, R.value)), F = P(() => Zn(n.type)), dt = P(() => {
      const B = [m.value];
      R.value && B.push(R.value);
      const E = pe(C.value || n.automation.drive_status);
      return E.last && B.push(`Last ran ${St(E.last, { future: !0 })}`), B.join(" · ");
    }), mt = P(() => {
      const B = n.type?.public_state_schema?.fields;
      return [...ce(B, d.value, !1), ...ce(B, d.value, !0)];
    }), Ct = P(() => {
      const B = d.value, E = [];
      R.value && E.push({ label: "When", value: R.value });
      const L = ji(C.value);
      !C.value?.legacy_adoption && B?.next_run_at && !L.some((it) => it.label === "Next run") && E.push({ label: "Next run", value: St(B.next_run_at, { future: !0 }) });
      for (const it of L)
        E.push({ label: it.label, value: it.time ? St(it.value, { future: !0 }) : it.value });
      return E;
    }), k = P(() => {
      const B = C.value?.drives.flatMap((L) => typeof L.last_round_at == "string" ? [L.last_round_at] : []) || [], E = C.value?.delivery_failures?.last_error?.at;
      return E && B.push(E), B.sort().at(-1) || d.value?.last_run_at;
    }), I = P(() => C.value?.delivery_failures), z = M(null);
    Pt(() => n.automation.id, () => {
      z.value = null;
    });
    const b = P(() => z.value ? z.value.latest || d.value?.status || "—" : I.value?.count ? "Failed delivery" : d.value?.status || "—"), H = P(() => z.value ? `${z.value.failed}${z.value.more ? "+" : ""}` : String(I.value?.count ?? 0)), ot = P(() => {
      const B = I.value?.last_error;
      return B ? `${B.code}: ${B.message}` : d.value?.last_error;
    }), rt = P(() => Ie(n.type)), gt = P(() => En(n.automation, n.type)), jt = P(() => ({ location: zn(n.type) })), fe = P(
      () => !n.automation.deleting_at && !n.automation.availability && ((n.automation.access_level || 0) & 8) !== 0
    );
    function _t() {
      o("changed");
    }
    function Ot() {
      i.value = "overview";
    }
    function At(B) {
      if (!n.automation.deleting_at) {
        if (B === "reconfigure") {
          i.value = "config";
          return;
        }
        o("action", B);
      }
    }
    function ve() {
      T.value?.targetPath && o("navigate", T.value.targetPath);
    }
    const me = P(() => n.automation.id), ge = P(() => ({ root: me.value }));
    Pt(
      () => [n.automation.id, n.initialTab, n.tabNonce],
      ([B, E, L], [it, te, zt]) => {
        (B !== it || E !== te || L !== zt) && (i.value = E);
      }
    );
    function Qt(B) {
      B.key !== "Escape" || B.defaultPrevented || n.modalOpen || o("close");
    }
    return hn(() => {
      window.addEventListener("keydown", Qt);
    }), be(() => {
      window.removeEventListener("keydown", Qt);
    }), (B, E) => (s(), u(q, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: E[0] || (E[0] = (L) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": c.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", es, [
          l("div", ns, [
            l("span", {
              class: N(["kx-ficon", `kx-ficon--${kt.value}`])
            }, [
              A(r(O), {
                icon: f.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            l("div", os, [
              st((s(), u("div", rs, [
                tt(x(c.value), 1)
              ])), [
                [r(wt)]
              ]),
              st((s(), u("div", as, [
                tt(x(dt.value), 1)
              ])), [
                [r(wt)]
              ])
            ]),
            A(r(Z), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: E[1] || (E[1] = (L) => o("close"))
            }, {
              icon: K(({ class: L }) => [
                A(r(O), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: N(L)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ]),
          l("div", is, [
            A(r(Re), {
              severity: r(Vn)(G.value.kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: K(() => [
                G.value.kind === "live" ? (s(), U(r(O), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                tt(" " + x(G.value.label), 1)
              ]),
              _: 1
            }, 8, ["severity"]),
            W.value ? (s(), U(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "drawer-run-now",
              "aria-label": `Run ${c.value} now`,
              disabled: !!t.automation.deleting_at || t.busy,
              label: "Run now",
              onClick: E[2] || (E[2] = (L) => !t.automation.deleting_at && o("action", p.value))
            }, {
              icon: K(({ class: L }) => [
                A(r(O), {
                  icon: "tabler:player-play-filled",
                  "aria-hidden": "true",
                  class: N(L)
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["aria-label", "disabled"])) : $("", !0),
            j.value ? (s(), U(r(Z), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${X.value ? "Resume" : "Pause"} ${c.value}`,
              title: X.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at || t.busy,
              label: X.value ? "Resume" : "Pause",
              onClick: E[3] || (E[3] = (L) => !t.automation.deleting_at && o("action", X.value ? "resume" : "pause"))
            }, {
              icon: K(({ class: L }) => [
                A(r(O), {
                  icon: X.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: N(L)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled", "label"])) : $("", !0),
            A(Mn, {
              items: v.value,
              name: c.value,
              disabled: !!t.automation.deleting_at,
              onSelect: At
            }, null, 8, ["items", "name", "disabled"])
          ])
        ]),
        l("nav", ss, [
          (s(), u(q, null, ut(a, (L) => l("button", {
            key: L.id,
            type: "button",
            role: "tab",
            class: N(["kx-drawer-tab", i.value === L.id && "is-active"]),
            "aria-selected": i.value === L.id,
            "data-testid": `drawer-tab-${L.id}`,
            onClick: (it) => i.value = L.id
          }, [
            A(r(O), {
              icon: L.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            tt(" " + x(L.label), 1)
          ], 10, ls)), 64))
        ]),
        l("div", us, [
          i.value === "overview" ? (s(), u("section", ds, [
            lt.value ? (s(), u("div", cs, [
              l("div", bs, [
                A(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(vt.value), 1)
              ]),
              l("p", ps, x(lt.value), 1),
              Y.value ? (s(), U(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: E[4] || (E[4] = (L) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: L }) => [
                  A(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(L)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            T.value ? (s(), u("div", fs, [
              l("span", vs, x(T.value.source), 1),
              E[11] || (E[11] = l("span", {
                class: "kx-flow-arrow",
                "aria-hidden": "true"
              }, "→", -1)),
              T.value.targetPath ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-flow-target is-link",
                onClick: ve
              }, [
                tt(x(T.value.target) + " ", 1),
                A(r(O), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])) : (s(), u("span", ms, x(T.value.target), 1))
            ])) : $("", !0),
            l("div", gs, [
              (s(!0), u(q, null, ut(Ct.value, (L) => (s(), u("div", {
                key: L.label,
                class: "kx-dfact"
              }, [
                l("span", hs, x(L.label), 1),
                st((s(), u("strong", ys, [
                  tt(x(L.value), 1)
                ])), [
                  [r(wt)]
                ])
              ]))), 128))
            ]),
            mt.value.length ? (s(), u("div", ks, [
              E[12] || (E[12] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", _s, [
                (s(!0), u(q, null, ut(mt.value, (L) => (s(), u("span", {
                  key: L.label,
                  class: "kx-metric"
                }, [
                  L.icon ? (s(), U(r(O), {
                    key: 0,
                    icon: L.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", xs, x(L.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: L.title
                  }, x(L.value), 9, ws)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : i.value === "config" ? (s(), u("section", $s, [
            lt.value ? (s(), u("div", Cs, [
              l("div", Ss, [
                A(r(O), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, x(vt.value), 1)
              ]),
              l("p", Ps, x(lt.value), 1),
              Y.value ? (s(), U(r(Z), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: E[5] || (E[5] = (L) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: K(({ class: L }) => [
                  A(r(O), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(L)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", As, [
              l("div", zs, [
                l("span", Es, x(m.value) + " Settings", 1),
                l("span", Ds, x(F.value), 1)
              ]),
              l("div", Ls, [
                rt.value && !t.automation.deleting_at ? (s(), U(Ae, {
                  key: 0,
                  class: "kx-manage-host",
                  tag: rt.value,
                  config: gt.value,
                  meta: jt.value,
                  onChange: _t,
                  onClose: Ot
                }, null, 8, ["tag", "config", "meta"])) : (s(), u("div", Rs, "This automation type declares no settings view."))
              ])
            ]),
            fe.value ? (s(), u("div", Is, [
              E[13] || (E[13] = l("div", { class: "kx-mod-card-bar" }, [
                l("span", { class: "kx-mod-card-title" }, "Execution Identity"),
                l("span", { class: "kx-mod-card-source" }, "Security")
              ], -1)),
              l("div", Ts, [
                A(Ae, {
                  tag: "wc-execution-identity-editor",
                  attrs: ge.value,
                  onChange: E[6] || (E[6] = (L) => o("changed"))
                }, null, 8, ["attrs"])
              ])
            ])) : $("", !0)
          ])) : (s(), u("section", Ms, [
            l("div", js, [
              l("div", Os, [
                E[14] || (E[14] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                st((s(), u("strong", Fs, [
                  tt(x(k.value ? r(St)(k.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(wt)]
                ])
              ]),
              l("div", Bs, [
                E[15] || (E[15] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                st((s(), u("strong", Ns, [
                  tt(x(b.value), 1)
                ])), [
                  [r(wt)]
                ])
              ]),
              l("div", Us, [
                E[16] || (E[16] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                st((s(), u("strong", Hs, [
                  tt(x(H.value), 1)
                ])), [
                  [r(wt)]
                ])
              ])
            ]),
            typeof ot.value == "string" && ot.value.trim() ? (s(), u("div", Vs, [
              E[17] || (E[17] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: N(["kx-dmsg", et.value || I.value?.count ? "is-err" : "is-ok"])
              }, x(ot.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Di, {
              key: 1,
              root: t.automation.id,
              onSummary: E[7] || (E[7] = (L) => z.value = L),
              onError: E[8] || (E[8] = (L) => r(Pe).handleError("other", { message: L.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ]),
        l("footer", Ks, [
          A(r(Z), {
            type: "button",
            severity: "danger",
            outlined: "",
            size: "small",
            "data-testid": "drawer-delete",
            label: "Delete",
            disabled: !!t.automation.deleting_at,
            onClick: E[9] || (E[9] = (L) => !t.automation.deleting_at && o("action", "delete"))
          }, {
            icon: K(({ class: L }) => [
              A(r(O), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(L)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          l("div", Ws, [
            A(r(Z), {
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              label: "Close",
              onClick: E[10] || (E[10] = (L) => o("close"))
            })
          ])
        ])
      ], 8, ts)
    ], 64));
  }
});
function Gs(t) {
  const e = M(!1), n = M(null), o = M({}), i = M(!1), a = M(!1), c = M(""), f = M(null), m = M(null);
  let d = null;
  const w = M(""), v = P(() => t.types.value.filter(
    (R) => R.installable !== !1 && Object.entries(t.inputPreset.value).every(([T, F]) => {
      const dt = R.inputs?.properties?.[T];
      return !!dt && (!dt.enum || typeof F == "string" && dt.enum.includes(F));
    })
  )), p = P(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), y = P(() => n.value ? Ho(n.value).filter(([R]) => !(R in t.inputPreset.value)) : []), C = P(() => {
    const R = w.value.trim().toLowerCase();
    return R ? v.value.filter(
      (T) => (T.title || "").toLowerCase().includes(R) || (T.name || "").toLowerCase().includes(R) || De(T).toLowerCase().includes(R)
    ) : v.value;
  });
  function D(R) {
    Y(), w.value = "", n.value = R || null, o.value = R ? { ...Ge(R), ...t.inputPreset.value } : {}, c.value = "", e.value = !0, ae(Q);
  }
  function J(R) {
    Y(), n.value = R, o.value = { ...Ge(R), ...t.inputPreset.value }, c.value = "", ae(Q);
  }
  function G() {
    Y(), e.value = !1, n.value = null, o.value = {}, c.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function X() {
    !p.value || n.value || ae(() => m.value?.focus({ preventScroll: !0 }));
  }
  async function Q() {
    const R = n.value, T = Le(R);
    if (!(!T || !R || !f.value))
      try {
        if (await Fo(T, { timeoutMs: 8e3 }), n.value?.id !== R.id || !f.value) return;
        const F = document.createElement(T);
        F.setAttribute("type-id", R.id), F.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && F.setAttribute("parent-id", t.effectiveParentId.value), F.setAttribute("embedded", "true"), F.addEventListener("automation-installed", et), F.addEventListener("submit-state", j), f.value.innerHTML = "", f.value.appendChild(F), d = F;
      } catch (F) {
        const dt = ga(R);
        c.value = `Failed to load setup UI (${T}${dt ? ` at ${dt}` : ""}): ` + (F instanceof Error ? F.message : String(F));
      }
  }
  function j(R) {
    a.value = !!R.detail?.saving;
  }
  function W() {
    Le(n.value) ? ha(d) : vt();
  }
  async function et(R) {
    const T = R.detail;
    if (T?.success === !1) {
      c.value = T?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: T?.id });
      return;
    }
    G(), await t.reload();
  }
  function Y() {
    d && (d.removeEventListener("automation-installed", et), d.removeEventListener("submit-state", j), d.remove(), d = null), f.value && (f.value.innerHTML = "");
  }
  function kt() {
    const R = t.preferredTypeId.value;
    return R ? v.value.find((T) => T.id === R) : void 0;
  }
  function lt() {
    D(kt());
  }
  async function vt() {
    const R = n.value;
    if (!R) return;
    const T = Vo(R, o.value);
    if (T) {
      c.value = T;
      return;
    }
    i.value = !0, c.value = "";
    try {
      const { data: F } = await $t.post("/api/v1/automations", {
        type: R.id,
        input: Ko(R, o.value),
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
      i.value = !1;
    }
  }
  return {
    showTypeCatalog: p,
    installFields: y,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: i,
    customSaving: a,
    installError: c,
    customInstallHost: f,
    installSearchInput: m,
    typeSearch: w,
    filteredTypes: C,
    openInstall: D,
    openPreferredInstall: lt,
    chooseType: J,
    closeInstall: G,
    focusInstallDialog: X,
    onCreate: W,
    unmountCustomInstallUi: Y
  };
}
function Ys({
  automations: t,
  types: e,
  query: n,
  categoryFilter: o,
  statusFilter: i,
  drawerId: a
}) {
  const c = P(() => {
    const b = {};
    for (const H of e.value) b[H.id] = H;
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
    return Ln(m(b));
  }
  function v(b, H) {
    return w(b).has(H);
  }
  function p(b) {
    return Dn(w(b));
  }
  function y(b) {
    return Tn(Rn(m(b)));
  }
  function C(b) {
    return In(w(b));
  }
  function D(b) {
    return Ie(m(b));
  }
  function J(b) {
    return zn(m(b));
  }
  function G(b) {
    return b ? En(b, m(b)) : {};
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
    return Nn(X(b));
  }
  function et(b) {
    return Un(X(b), b.availability);
  }
  function Y(b) {
    return Hn(X(b), v(b, "status"), b.drive_status, b.availability);
  }
  function kt(b) {
    return Y(b).kind === "off";
  }
  function lt(b) {
    return Kn(m(b)?.public_state_schema?.fields, X(b));
  }
  function vt(b) {
    return qn(b, m(b));
  }
  function R(b) {
    return Gn(vt(b), Y(b).kind);
  }
  function T(b) {
    return Yn(b, lt(b));
  }
  function F(b) {
    return Ji(b, Y(b));
  }
  function dt(b) {
    return Zn(m(b));
  }
  const mt = P(() => {
    const b = n.value.trim().toLowerCase(), H = o?.value || "all", ot = i?.value || "all";
    return t.value.filter((rt) => {
      if (H !== "all" && vt(rt) !== H || ot !== "all" && Zi(Y(rt).kind) !== ot) return !1;
      if (!b) return !0;
      const gt = T(rt);
      return [
        rt.title || "",
        rt.description || "",
        rt.type || "",
        m(rt)?.title || "",
        lt(rt),
        gt?.source || "",
        gt?.target || ""
      ].join(" ").toLowerCase().includes(b);
    });
  }), Ct = P(
    () => Qi(mt.value, Y, vt)
  ), k = P(
    () => t.value.filter((b) => !b.deleting_at && Y(b).kind === "warn")
  ), I = P(() => t.value.find((b) => b.id === a.value) || null), z = P(() => I.value ? m(I.value) : void 0);
  return {
    typeById: c,
    filtered: mt,
    groups: Ct,
    failingAutomations: k,
    pretty: f,
    typeFor: m,
    iconFor: d,
    declaredActions: w,
    hasAction: v,
    runNowFor: p,
    actionItemsFor: y,
    recoverFor: C,
    manageTag: D,
    manageLocation: J,
    manageConfig: G,
    statusFor: X,
    metrics: Q,
    detailMetrics: j,
    isTerminal: W,
    rowMessage: et,
    statusOf: Y,
    isPaused: kt,
    subtitleLine: lt,
    categoryFor: vt,
    toneFor: R,
    flowFor: T,
    healthFor: F,
    moduleSourceFor: dt,
    drawerAutomation: I,
    drawerType: z
  };
}
function Zs(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function c(v, p) {
    const y = p.meta, C = t.value.find((D) => D.id === v);
    C && (C.public_state = { ...C.public_state || {}, ...y }, typeof y.title == "string" && (C.title = y.title), typeof y.comment == "string" && (C.description = y.comment), f(v).catch((D) => Pe.handleError("other", { message: String(D) })));
  }
  async function f(v) {
    if (!t.value.some((D) => D.id === v && D.drive_status)) return;
    const p = Symbol(v);
    a.set(v, p);
    const y = await Wn(v);
    if (a.get(v) !== p) return;
    a.delete(v);
    const C = t.value.find((D) => D.id === v);
    C && (C.drive_status = y);
  }
  function m(v) {
    const p = {};
    for (const y of e(v)?.public_state_schema?.fields || [])
      y?.key && y.type && (p[y.key] = y.type);
    return p;
  }
  function d() {
    i++, o.clear(), a.clear();
    for (const v of n.values()) v();
    n.clear();
  }
  function w() {
    const v = new Set(t.value.map((y) => y.id).filter(Boolean));
    for (const [y, C] of n)
      v.has(y) || (C(), n.delete(y), a.delete(y));
    const p = i;
    for (const y of v) {
      if (n.has(y) || o.has(y)) continue;
      o.add(y);
      const C = t.value.find((J) => J.id === y), D = Sr(y, (J) => c(y, J), C ? m(C) : void 0);
      if (o.delete(y), !!D) {
        if (p !== i || !t.value.some((J) => J.id === y)) {
          D();
          continue;
        }
        n.set(y, D);
      }
    }
  }
  return { syncRealtimeSubscriptions: w, clearRealtimeSubscriptions: d, refreshDriveStatus: f };
}
function Xs() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Js({ automations: t, types: e, loading: n, error: o, parentId: i, syncRealtimeSubscriptions: a }) {
  let c = "";
  async function f() {
    c = "";
    try {
      const { data: v } = await $t.get("/api/v1/automations/types");
      if (!v?.success) throw new Error(ft({ response: { data: v } }, "failed to load automation types"));
      e.value = v.types || [];
    } catch (v) {
      e.value = [], v?.response?.status !== 404 && (c = ft(v, "failed to load automation types"), o.value = c);
    }
  }
  const m = Xs();
  async function d() {
    const v = m();
    n.value = !0, o.value = "";
    try {
      const { data: p } = await $t.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!p?.success) throw new Error(ft(p?.error, "failed to load automations"));
      if (!v()) return;
      t.value = p.automations || [], a();
    } catch (p) {
      if (!v()) return;
      a(), o.value = ft(p, "failed to load automations");
    } finally {
      v() && (n.value = !1);
    }
  }
  async function w() {
    await f(), await d(), !o.value && c && (o.value = c);
  }
  return { fetchTypes: f, fetchAutomations: d, reload: w };
}
function Qs(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await $t.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const c = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), m = URL.createObjectURL(f), d = document.createElement("a");
      d.href = m, d.download = `${c}.automation.json`, document.body.appendChild(d), d.click(), d.remove(), URL.revokeObjectURL(m);
    } catch (a) {
      e.value = ft(a, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const tl = {
  key: 0,
  class: "kx-head kx-topbar"
}, el = {
  key: 0,
  class: "kx-tb-brand"
}, nl = { class: "kx-head-icon" }, ol = {
  class: "kx-tb-count",
  "data-testid": "automations-count"
}, rl = {
  key: 1,
  class: "kx-seg",
  role: "tablist",
  "aria-label": "Filter automations by category"
}, al = ["aria-selected", "data-testid", "onClick"], il = { class: "kx-tb-filters" }, sl = { class: "kx-search kx-search-bar" }, ll = ["aria-expanded"], ul = {
  class: "kx-menu-panel kx-status-menu",
  role: "listbox",
  "aria-label": "Status filter"
}, dl = ["aria-selected", "data-testid", "onClick"], cl = { class: "kx-head-actions" }, bl = {
  key: 1,
  class: "kx-err kx-page-err"
}, pl = {
  key: 0,
  class: "kx-attn-banner",
  "data-testid": "needs-attention-banner"
}, fl = { class: "kx-attn-left" }, vl = { class: "kx-attn-ico" }, ml = { class: "kx-attn-txt" }, gl = { class: "kx-attn-actions" }, hl = {
  key: 1,
  class: "kx-loading"
}, yl = {
  key: 2,
  class: "kx-empty"
}, kl = { class: "kx-empty-ico" }, _l = {
  key: 3,
  class: "kx-empty"
}, xl = {
  key: 4,
  class: "kx-groups"
}, wl = ["data-testid"], $l = ["aria-expanded", "onClick"], Cl = { class: "kx-group-title" }, Sl = { class: "kx-group-count" }, Pl = {
  key: 0,
  class: "kx-group-rows"
}, Al = ["aria-label", "disabled", "onClick"], zl = { class: "kx-id" }, El = { class: "kx-title-line" }, Dl = ["title"], Ll = {
  key: 0,
  class: "kx-kind-badge"
}, Rl = {
  key: 0,
  class: "kx-flow-pill"
}, Il = { class: "kx-flow-chip" }, Tl = ["href", "onClick"], Ml = {
  key: 1,
  class: "kx-flow-target"
}, jl = {
  key: 1,
  class: "kx-sub"
}, Ol = { key: 0 }, Fl = { class: "kx-health" }, Bl = {
  key: 0,
  class: "kx-spark-line"
}, Nl = {
  class: "kx-spark-dots",
  title: "Recent runs",
  "aria-hidden": "true"
}, Ul = { class: "kx-spark-rate" }, Hl = {
  key: 1,
  class: "kx-timing"
}, Vl = { class: "kx-controls" }, Kl = { class: "kx-status-slot" }, Wl = { class: "kx-actions" }, ql = {
  key: 0,
  class: "kx-rowfoot"
}, Gl = ["title"], Yl = { class: "kx-modal-head-icon" }, Zl = { class: "kx-modal-head-text" }, Xl = { class: "kx-modal-head-title" }, Jl = { class: "kx-modal-head-sub" }, Ql = { class: "kx-modal-body" }, tu = { class: "kx-modal-body" }, eu = {
  key: 0,
  class: "kx-delopts"
}, nu = ["onUpdate:modelValue"], ou = { class: "kx-delopt-copy" }, ru = { class: "kx-delopt-t" }, au = {
  key: 0,
  class: "kx-delopt-d"
}, iu = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, su = /* @__PURE__ */ Et({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), i = M(!1), a = M(""), c = M(""), f = M("all"), m = M("all"), d = M(!1), w = M(null), v = M({}), p = M(""), y = /* @__PURE__ */ new Map(), C = M(""), D = M(""), J = M("overview"), G = M(0), X = M(!1);
    let Q = null;
    function j(g) {
      X.value = g.matches;
    }
    const W = M(null), et = M(!1);
    function Y() {
      const g = W.value;
      if (!g) {
        et.value = !1;
        return;
      }
      et.value = g.scrollHeight - g.clientHeight - g.scrollTop > 4;
    }
    const kt = Ys({
      automations: n,
      types: o,
      query: c,
      categoryFilter: f,
      statusFilter: m,
      drawerId: D
    }), {
      filtered: lt,
      groups: vt,
      failingAutomations: R,
      pretty: T,
      typeFor: F,
      iconFor: dt,
      hasAction: mt,
      runNowFor: Ct,
      actionItemsFor: k,
      recoverFor: I,
      metrics: z,
      detailMetrics: b,
      isTerminal: H,
      rowMessage: ot,
      statusOf: rt,
      isPaused: gt,
      subtitleLine: jt,
      toneFor: fe,
      flowFor: _t,
      healthFor: Ot,
      drawerAutomation: At,
      drawerType: ve
    } = kt, me = Zs(n, F), { syncRealtimeSubscriptions: ge, clearRealtimeSubscriptions: Qt, refreshDriveStatus: B } = me, E = Qs(C, a, T), { exportAutomation: L } = E, it = zo(), te = Eo(), zt = P(() => it.value?.mode === "create"), ee = P(() => it.value?.mode === "component"), Xn = Wo(it), Oe = P(() => String(it.value?.componentId || "").trim()), he = P(() => ma(it.value?.route)), Fe = P(() => he.value?.typeId || String(it.value?.typeId || "").trim()), Jn = P(() => Oe.value || Xn.value), Qn = Js({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => Oe.value || void 0,
      syncRealtimeSubscriptions: ge
    }), { fetchAutomations: Ft, reload: Be } = Qn, Dt = Gs({
      types: o,
      createMode: zt,
      componentMode: ee,
      effectiveParentId: Jn,
      preferredTypeId: Fe,
      inputPreset: P(() => he.value?.input ?? _n(it.value?.input)),
      emitHost: (g, _) => te(g, _),
      reload: () => Be()
    });
    Pt([he, () => o.value.some((g) => g.id === Fe.value)], ([g, _]) => {
      g && _ && Dt.openPreferredInstall();
    }, { immediate: !0 });
    const ht = M(null), ne = M({}), Bt = M(!1), Lt = M(""), xt = M(null);
    function to(g) {
      xt.value = g;
    }
    function Ne() {
      xt.value = null;
    }
    function eo(g) {
      const _ = g?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: g ? T(g) : ""
      };
    }
    const no = P(
      () => ln.find((g) => g.id === m.value)?.label || "All statuses"
    );
    function oo(g) {
      m.value = g, d.value = !1;
    }
    function ro(g) {
      v.value = { ...v.value, [g]: !v.value[g] };
    }
    function Ue(g) {
      g && te("navigate", { path: g });
    }
    const ye = P(() => R.value[0] || null), ao = P(() => {
      const g = ye.value;
      if (!g) return "";
      const _ = ot(g)?.text || On(g.drive_status);
      return _ ? `${T(g)} — ${_}` : T(g);
    });
    function io() {
      return c.value.trim().length > 0 || f.value !== "all" || m.value !== "all";
    }
    function so() {
      c.value = "", f.value = "all", m.value = "all";
    }
    function He(g) {
      const _ = pe(g.drive_status), S = [];
      return _.last && S.push(`last ran ${St(_.last, { future: !0 })}`), _.next && S.push(`next ${St(_.next, { future: !0 })}`), S.join(" · ");
    }
    function Ve(g, _) {
      if (!g.deleting_at)
        switch (_) {
          case "reconfigure":
            ke(g, "config");
            break;
          case "share":
            to(g);
            break;
          case "export":
            L(g);
            break;
          case "delete":
            We(g);
            break;
          default:
            oe(g, _);
        }
    }
    function Ke(g) {
      if (g.deleting_at) return;
      const _ = I(g);
      _ && oe(g, _);
    }
    function ke(g, _ = "overview") {
      J.value = _, G.value += 1, D.value = g.id, Ft();
    }
    function lo() {
      D.value = "";
    }
    function uo(g) {
      const _ = At.value;
      _ && Ve(_, g);
    }
    function co() {
      const g = At.value;
      g && Ke(g);
    }
    async function oe(g, _) {
      if (g.deleting_at || p.value) return;
      p.value = g.id, a.value = "";
      const S = F(g)?.controls?.some((ct) => ct.name === _) === !0, h = `${g.id}:${_}`, at = S ? y.get(h) || crypto.randomUUID() : "";
      S && y.set(h, at);
      try {
        const { data: ct } = await $t.post(
          `/api/v1/automations/${encodeURIComponent(g.id)}/actions/${encodeURIComponent(_)}`,
          S ? { request_id: at } : {}
        );
        if (!ct?.success) {
          a.value = ft({ response: { data: ct } }, `${_} failed`);
          return;
        }
        if (S && ct.result?.state === "succeeded" && y.delete(h), ct.result && typeof ct.result == "object") {
          const { success: xe, ...mo } = ct.result;
          g.public_state = { ...g.public_state || {}, ...mo };
        }
        if (g.drive_status?.drives?.length)
          await B(g.id);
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
        p.value = "";
      }
    }
    async function bo(g) {
      await oe(g, gt(g) ? "resume" : "pause");
    }
    async function po(g) {
      const _ = Ct(g);
      _ && await oe(g, _);
    }
    function We(g) {
      ht.value = g, Lt.value = "";
      const _ = F(g), S = {};
      for (const h of _?.delete_options || []) S[h.key] = !!h.default;
      ne.value = S;
    }
    function _e(g) {
      return g ? F(g)?.delete_options || [] : [];
    }
    async function fo() {
      const g = ht.value;
      if (g) {
        Bt.value = !0, Lt.value = "";
        try {
          const S = _e(g).length ? { options: { ...ne.value } } : {}, { data: h } = await $t.delete(`/api/v1/automations/${encodeURIComponent(g.id)}`, { data: S });
          h?.success ? (D.value === g.id && (D.value = ""), vo(g.id, h), ht.value = null, await Ft()) : Lt.value = ft({ response: { data: h } }, "failed to delete automation");
        } catch (_) {
          Lt.value = ft(_, "failed to delete automation");
        } finally {
          Bt.value = !1;
        }
      }
    }
    Pt(lt, () => {
      ae(Y);
    }), hn(() => {
      typeof window < "u" && typeof window.matchMedia == "function" && (Q = window.matchMedia("(max-width: 760px)"), j(Q), Q.addEventListener?.("change", j)), Y(), window.addEventListener("resize", Y);
    }), Do(async () => {
      try {
        await Be(), zt.value && Dt.openPreferredInstall();
      } catch (g) {
        a.value = ft(g, "host API unavailable");
      }
    }), be(() => {
      Q?.removeEventListener?.("change", j), window.removeEventListener("resize", Y), Dt.unmountCustomInstallUi(), Qt();
    });
    const { acceptDeletion: vo } = Pr(n, (g) => g.id, void 0, Ft);
    return (g, _) => (s(), u("div", {
      class: N(["kx", { "has-more-below": et.value }])
    }, [
      zt.value ? $("", !0) : (s(), u("header", tl, [
        ee.value ? $("", !0) : (s(), u("div", el, [
          l("div", nl, [
            A(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[8] || (_[8] = l("h1", { class: "kx-head-title" }, "Automations", -1)),
          l("span", ol, x(r(lt).length), 1)
        ])),
        ee.value ? $("", !0) : (s(), u("div", rl, [
          (s(!0), u(q, null, ut(r(Yi), (S) => (s(), u("button", {
            key: S.id,
            type: "button",
            role: "tab",
            class: N(["kx-seg-btn", { "is-active": f.value === S.id }]),
            "aria-selected": f.value === S.id,
            "data-testid": `cat-tab-${S.id}`,
            onClick: (h) => f.value = S.id
          }, x(S.label), 11, al))), 128))
        ])),
        _[9] || (_[9] = l("div", { class: "kx-tb-spacer" }, null, -1)),
        l("div", il, [
          l("div", sl, [
            A(r(O), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            st(l("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (S) => c.value = S),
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
              class: N(["kx-select-btn", { "is-active": d.value || m.value !== "all" }]),
              "aria-haspopup": "listbox",
              "aria-expanded": d.value,
              "aria-label": "Filter by status",
              "data-testid": "status-filter-trigger",
              onClick: _[1] || (_[1] = (S) => d.value = !d.value)
            }, [
              l("span", null, x(no.value), 1),
              A(r(O), {
                icon: "tabler:chevron-down",
                class: "kx-select-chev",
                "aria-hidden": "true"
              })
            ], 10, ll),
            A(kn, {
              open: d.value,
              "onUpdate:open": _[2] || (_[2] = (S) => d.value = S),
              anchor: w.value,
              align: "right",
              width: 164,
              gap: 6
            }, {
              default: K(() => [
                l("div", ul, [
                  (s(!0), u(q, null, ut(r(ln), (S) => (s(), u("button", {
                    key: S.id,
                    type: "button",
                    role: "option",
                    class: N(["kx-status-opt", { "is-selected": m.value === S.id }]),
                    "aria-selected": m.value === S.id,
                    "data-testid": `status-opt-${S.id}`,
                    onClick: (h) => oo(S.id)
                  }, [
                    l("span", null, x(S.label), 1),
                    m.value === S.id ? (s(), U(r(O), {
                      key: 0,
                      icon: "tabler:check",
                      class: "kx-status-opt-check",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ], 10, dl))), 128))
                ])
              ]),
              _: 1
            }, 8, ["open", "anchor"])
          ], 512)
        ]),
        l("div", cl, [
          A(r(Z), {
            type: "button",
            "data-testid": "automations-add",
            class: "kx-add-btn",
            label: X.value ? "Add" : "Add automation",
            "aria-label": "Add automation",
            onClick: _[3] || (_[3] = (S) => r(Dt).openPreferredInstall())
          }, {
            icon: K(({ class: S }) => [
              A(r(O), {
                icon: "tabler:plus",
                class: N(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label"])
        ])
      ])),
      !zt.value && a.value ? (s(), u("div", bl, x(a.value), 1)) : $("", !0),
      zt.value ? $("", !0) : (s(), u("div", {
        key: 2,
        ref_key: "scrollContainer",
        ref: W,
        class: "kx-body",
        onScroll: Y
      }, [
        r(R).length > 0 && m.value !== "paused" ? (s(), u("div", pl, [
          l("div", fl, [
            l("span", vl, [
              A(r(O), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              })
            ]),
            l("div", ml, [
              l("strong", null, x(r(R).length) + " automation" + x(r(R).length === 1 ? "" : "s") + " need" + x(r(R).length === 1 ? "s" : "") + " attention: ", 1),
              l("span", null, x(ao.value), 1)
            ])
          ]),
          l("div", gl, [
            ye.value ? (s(), U(r(Z), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "attn-inspect",
              label: "Inspect & Fix",
              onClick: _[4] || (_[4] = (S) => ke(ye.value, "config"))
            })) : $("", !0)
          ])
        ])) : $("", !0),
        i.value && !n.value.length ? (s(), u("div", hl, [
          A(r(O), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[10] || (_[10] = tt(" Loading… ", -1))
        ])) : n.value.length ? r(lt).length ? (s(), u("div", xl, [
          (s(!0), u(q, null, ut(r(vt), (S) => (s(), u("section", {
            key: S.key,
            class: "kx-group",
            "data-testid": `group-${S.key}`
          }, [
            l("button", {
              type: "button",
              class: "kx-group-head",
              "aria-expanded": !v.value[S.key],
              onClick: (h) => ro(S.key)
            }, [
              A(r(O), {
                icon: v.value[S.key] ? "tabler:chevron-right" : "tabler:chevron-down",
                class: "kx-group-chev",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              l("span", Cl, x(S.label), 1),
              l("span", Sl, x(S.items.length), 1),
              _[15] || (_[15] = l("span", {
                class: "kx-group-line",
                "aria-hidden": "true"
              }, null, -1))
            ], 8, $l),
            v.value[S.key] ? $("", !0) : (s(), u("div", Pl, [
              (s(!0), u(q, null, ut(S.items, (h) => (s(), u("div", {
                key: h.id,
                class: N(["kx-row", { "is-open": D.value === h.id, "is-failing": r(rt)(h).kind === "warn" }])
              }, [
                l("button", {
                  type: "button",
                  class: "kx-open",
                  "aria-label": `Open ${r(T)(h)} details`,
                  disabled: !!h.deleting_at,
                  onClick: (at) => !h.deleting_at && ke(h, "overview")
                }, [
                  l("span", {
                    class: N(["kx-ficon", `kx-ficon--${r(fe)(h)}`])
                  }, [
                    A(r(O), {
                      icon: r(dt)(h),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 2),
                  l("span", zl, [
                    l("span", El, [
                      l("span", {
                        class: "kx-name",
                        title: r(T)(h)
                      }, x(r(T)(h)), 9, Dl),
                      S.showKindChip ? (s(), u("span", Ll, x(r(F)(h)?.title || "Automation"), 1)) : $("", !0)
                    ]),
                    r(_t)(h) ? (s(), u("span", Rl, [
                      l("span", Il, x(r(_t)(h).source), 1),
                      _[16] || (_[16] = l("span", {
                        class: "kx-flow-arrow",
                        "aria-hidden": "true"
                      }, "→", -1)),
                      r(_t)(h).targetPath ? (s(), u("a", {
                        key: 0,
                        class: "kx-flow-target is-link",
                        href: r(_t)(h).targetPath,
                        onClick: re((at) => Ue(r(_t)(h).targetPath), ["stop", "prevent"])
                      }, [
                        tt(x(r(_t)(h).target) + " ", 1),
                        A(r(O), {
                          icon: "tabler:arrow-up-right",
                          "aria-hidden": "true"
                        })
                      ], 8, Tl)) : (s(), u("span", Ml, x(r(_t)(h).target), 1))
                    ])) : (s(), u("span", jl, [
                      l("span", null, x(r(F)(h)?.title || "Automation"), 1),
                      r(jt)(h) ? (s(), u("span", Ol, " · " + x(r(jt)(h)), 1)) : $("", !0)
                    ]))
                  ])
                ], 8, Al),
                l("div", Fl, [
                  r(Ot)(h) ? (s(), u("div", Bl, [
                    l("span", Nl, [
                      (s(!0), u(q, null, ut(r(Ot)(h).dots, (at, ct) => (s(), u("span", {
                        key: ct,
                        class: N(["kx-spark-dot", `kx-spark-dot--${at}`])
                      }, null, 2))), 128))
                    ]),
                    l("span", Ul, x(r(Ot)(h).label), 1)
                  ])) : $("", !0),
                  He(h) ? (s(), u("div", Hl, x(He(h)), 1)) : $("", !0)
                ]),
                l("div", Vl, [
                  l("div", Kl, [
                    A(r(Re), {
                      severity: r(Vn)(r(rt)(h).kind),
                      class: "kx-badge kx-tag-sm"
                    }, {
                      default: K(() => [
                        r(rt)(h).kind === "live" ? (s(), U(r(O), {
                          key: 0,
                          icon: "tabler:loader-2",
                          class: "spin",
                          "aria-hidden": "true"
                        })) : $("", !0),
                        tt(" " + x(r(rt)(h).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ]),
                  l("div", Wl, [
                    r(Ct)(h) && !r(gt)(h) && !r(H)(h) ? (s(), U(r(Z), {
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
                      onClick: (at) => po(h)
                    }, {
                      icon: K(({ class: at }) => [
                        A(r(O), {
                          icon: "tabler:player-play-filled",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["disabled", "aria-label", "onClick"])) : $("", !0),
                    (r(mt)(h, "pause") || r(mt)(h, "resume")) && !r(H)(h) ? (s(), U(r(Z), {
                      key: 1,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      disabled: !!h.deleting_at || p.value === h.id,
                      "aria-label": `${r(gt)(h) ? "Resume" : "Pause"} ${r(T)(h)}`,
                      title: r(gt)(h) ? "Resume" : "Pause",
                      label: r(gt)(h) ? "Resume" : void 0,
                      onClick: (at) => bo(h)
                    }, {
                      icon: K(({ class: at }) => [
                        A(r(O), {
                          icon: r(gt)(h) ? "tabler:player-play-filled" : "tabler:player-pause",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["icon", "class"])
                      ]),
                      _: 2
                    }, 1032, ["disabled", "aria-label", "title", "label", "onClick"])) : $("", !0),
                    A(Mn, {
                      items: r(k)(h),
                      name: r(T)(h),
                      busy: !!h.deleting_at || p.value === h.id,
                      onSelect: (at) => Ve(h, at)
                    }, null, 8, ["items", "name", "busy", "onSelect"])
                  ])
                ]),
                h.deleting_at || r(ot)(h) || r(b)(h).length || r(z)(h).length ? (s(), u("div", ql, [
                  A(kr, {
                    state: h,
                    onRetry: (at) => We(h)
                  }, null, 8, ["state", "onRetry"]),
                  r(ot)(h) ? (s(), u("div", {
                    key: 0,
                    class: N(["kx-rowmsg", `kx-rowmsg-${r(ot)(h)?.tone}`])
                  }, [
                    A(r(O), {
                      icon: r(ot)(h)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("span", {
                      class: "kx-rowmsg-txt",
                      title: r(ot)(h)?.text
                    }, x(r(ot)(h)?.text), 9, Gl),
                    r(ot)(h)?.tone === "error" && r(I)(h) ? (s(), U(r(Z), {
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
                      onClick: (at) => Ke(h)
                    }, {
                      icon: K(({ class: at }) => [
                        A(r(O), {
                          icon: "tabler:rotate-clockwise-2",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
                  ], 2)) : $("", !0),
                  A(ti, {
                    face: r(z)(h),
                    detail: r(b)(h)
                  }, null, 8, ["face", "detail"])
                ])) : $("", !0)
              ], 2))), 128))
            ]))
          ], 8, wl))), 128))
        ])) : (s(), u("div", _l, [
          _[13] || (_[13] = l("div", { class: "kx-empty-title" }, "No matches", -1)),
          _[14] || (_[14] = l("div", { class: "kx-empty-sub" }, "No automations match the current filters.", -1)),
          io() ? (s(), U(r(Z), {
            key: 0,
            type: "button",
            severity: "secondary",
            outlined: "",
            size: "small",
            label: "Reset filters",
            onClick: so
          })) : $("", !0)
        ])) : (s(), u("div", yl, [
          l("div", kl, [
            A(r(O), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[11] || (_[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[12] || (_[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ], 544)),
      r(At) ? (s(), U(qs, {
        key: 3,
        automation: r(At),
        type: r(ve),
        "initial-tab": J.value,
        "tab-nonce": G.value,
        busy: p.value === r(At).id,
        "modal-open": !!ht.value || !!xt.value || r(Dt).showInstall.value,
        onClose: lo,
        onAction: uo,
        onRecover: co,
        onChanged: r(Ft),
        onNavigate: Ue
      }, null, 8, ["automation", "type", "initial-tab", "tab-nonce", "busy", "modal-open", "onChanged"])) : $("", !0),
      A(Wa, {
        flow: r(Dt),
        "component-mode": ee.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      xt.value ? (s(), U(r(de), {
        key: 4,
        visible: !!xt.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(T)(xt.value)}`,
        "onUpdate:visible": _[5] || (_[5] = (S) => {
          S || Ne();
        })
      }, {
        header: K(() => [
          l("span", Yl, [
            A(r(O), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", Zl, [
            l("span", Xl, "Share " + x(r(T)(xt.value)), 1),
            st((s(), u("span", Jl, [
              tt(x(r(F)(xt.value)?.title || "Automation"), 1)
            ])), [
              [r(wt)]
            ])
          ])
        ]),
        default: K(() => [
          l("div", Ql, [
            A(Ae, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: eo(xt.value),
              onClose: Ne,
              onChange: r(Ft)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      ht.value ? (s(), U(r(de), {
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
        footer: K(() => [
          A(r(Z), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Bt.value,
            onClick: _[6] || (_[6] = (S) => ht.value = null)
          }, null, 8, ["disabled"]),
          A(r(Z), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Bt.value,
            disabled: Bt.value,
            onClick: fo
          }, {
            icon: K(({ class: S }) => [
              A(r(O), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(S)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: K(() => [
          l("div", tu, [
            l("p", null, [
              _[17] || (_[17] = tt(" Delete ", -1)),
              l("strong", null, x(r(T)(ht.value)), 1),
              _[18] || (_[18] = tt("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            _e(ht.value).length ? (s(), u("div", eu, [
              (s(!0), u(q, null, ut(_e(ht.value), (S) => (s(), u("label", {
                key: S.key,
                class: "kx-delopt"
              }, [
                st(l("input", {
                  "onUpdate:modelValue": (h) => ne.value[S.key] = h,
                  type: "checkbox"
                }, null, 8, nu), [
                  [gn, ne.value[S.key]]
                ]),
                l("span", ou, [
                  l("span", ru, x(S.title || S.key), 1),
                  S.description ? (s(), u("span", au, x(S.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            Lt.value ? (s(), u("div", iu, x(Lt.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ], 2));
  }
}), gu = {
  rootComponent: su,
  plugins: [Lo]
};
export {
  gu as mountConfig
};
//# sourceMappingURL=lazy-mount-DPM1WrOK.js.map
