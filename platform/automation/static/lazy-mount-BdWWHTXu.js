import { B as Mt, b as ln, s as un, c as Yt, f as Rt, R as dn, d as cn, L as po, e as Lt, v as Ot, g as fo, U as vo, I as Ke, h as mo, r as bn, i as go, j as ho, k as yo, C as ko, m as _o, S as xo, _ as wo, x as _e, n as $o, u as Co, a as So, o as Po, P as Ao } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as u, mergeProps as V, renderSlot as vt, createTextVNode as Q, toDisplayString as w, resolveComponent as re, resolveDirective as pn, withDirectives as st, createBlock as U, resolveDynamicComponent as ae, withCtx as q, createCommentVNode as $, normalizeClass as N, createElementVNode as l, defineComponent as Dt, computed as D, withModifiers as te, Fragment as W, createVNode as E, unref as r, watch as Pt, onBeforeUnmount as Ee, Transition as zo, isRef as Do, vModelText as $e, renderList as ut, vModelCheckbox as fn, vModelDynamic as Eo, ref as M, nextTick as ee, onMounted as Lo } from "vue";
import { s as Ro, a as Io, b as Mo } from "./index-BSqkwqpC.js";
import { on as vn, api as xt, host as Ce, loadByTagName as To } from "@wippy-fe/proxy";
import { Icon as T } from "@iconify/vue";
import { e as mt, _ as Se } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { _ as mn } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-CU5LLZRq.js";
import { i as gn, a as jo, e as Fo, b as Oo, f as Bo, d as qe, v as No, c as Uo, u as Ho } from "./install-form-6s2z0ljk.js";
import { r as Vo } from "./principals-Bury5BH3.js";
var Ko = `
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
      "p-badge-circle": un(n.value) && String(n.value).length === 1,
      "p-badge-dot": ln(n.value) && !o.$slots.default,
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
}, Wo = Mt.extend({
  name: "badge",
  style: Ko,
  classes: qo
}), Go = {
  name: "BaseBadge",
  extends: Yt,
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
  style: Wo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function Ut(t) {
  "@babel/helpers - typeof";
  return Ut = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ut(t);
}
function We(t, e, n) {
  return (e = Yo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Yo(t) {
  var e = Zo(t, "string");
  return Ut(e) == "symbol" ? e : e + "";
}
function Zo(t, e) {
  if (Ut(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ut(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var hn = {
  name: "Badge",
  extends: Go,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Rt(We(We({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Xo = ["data-p"];
function Jo(t, e, n, o, a, i) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [vt(t.$slots, "default", {}, function() {
    return [Q(w(t.value), 1)];
  })], 16, Xo);
}
hn.render = Jo;
var Qo = `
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
function Ht(t) {
  "@babel/helpers - typeof";
  return Ht = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ht(t);
}
function kt(t, e, n) {
  return (e = tr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function tr(t) {
  var e = er(t, "string");
  return Ht(e) == "symbol" ? e : e + "";
}
function er(t, e) {
  if (Ht(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ht(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var nr = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", kt(kt(kt(kt(kt(kt(kt(kt(kt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", kt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, or = Mt.extend({
  name: "button",
  style: Qo,
  classes: nr
}), rr = {
  name: "BaseButton",
  extends: Yt,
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
  style: or,
  provide: function() {
    return {
      $pcButton: this,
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
function ft(t, e, n) {
  return (e = ar(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ar(t) {
  var e = ir(t, "string");
  return Vt(e) == "symbol" ? e : e + "";
}
function ir(t, e) {
  if (Vt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Vt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Y = {
  name: "Button",
  extends: rr,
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
      return ln(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Rt(ft(ft(ft(ft(ft(ft(ft(ft(ft(ft({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Rt(ft(ft({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Rt(ft(ft({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Ro,
    Badge: hn
  },
  directives: {
    ripple: dn
  }
}, sr = ["data-p"], lr = ["data-p"];
function ur(t, e, n, o, a, i) {
  var c = re("SpinnerIcon"), p = re("Badge"), f = pn("ripple");
  return t.asChild ? vt(t.$slots, "default", {
    key: 1,
    class: N(t.cx("root")),
    a11yAttrs: i.a11yAttrs
  }) : st((s(), U(ae(t.as), V({
    key: 0,
    class: t.cx("root"),
    "data-p": i.dataP
  }, i.attrs), {
    default: q(function() {
      return [vt(t.$slots, "default", {}, function() {
        return [t.loading ? vt(t.$slots, "loadingicon", V({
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
        }) : vt(t.$slots, "icon", V({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), u("span", V({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": i.dataIconP
          }, t.ptm("icon")), null, 16, sr)) : $("", !0)];
        }), t.label ? (s(), u("span", V({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": i.dataLabelP
        }), w(t.label), 17, lr)) : $("", !0), t.badge ? (s(), U(p, {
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
  }, 16, ["class", "data-p"])), [[f]]);
}
Y.render = ur;
var dr = `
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
`, cr = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, br = Mt.extend({
  name: "progressspinner",
  style: dr,
  classes: cr
}), pr = {
  name: "BaseProgressSpinner",
  extends: Yt,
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
  style: br,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, yn = {
  name: "ProgressSpinner",
  extends: pr,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, fr = ["fill", "stroke-width"];
function vr(t, e, n, o, a, i) {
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
  }, t.ptm("circle")), null, 16, fr)], 16))], 16);
}
yn.render = vr;
const mr = { key: 0 }, gr = /* @__PURE__ */ Dt({
  __name: "ComponentDeletion",
  props: {
    state: {}
  },
  emits: ["retry"],
  setup(t) {
    const e = t, n = D(() => e.state.deletion_job === null || ["dead", "cancelled"].includes(e.state.deletion_job?.status || ""));
    return (o, a) => t.state.deleting_at ? (s(), u("span", {
      key: 0,
      class: "component-deletion",
      role: "status",
      onClick: a[1] || (a[1] = te(() => {
      }, ["stop"])),
      onKeydown: a[2] || (a[2] = te(() => {
      }, ["stop"]))
    }, [
      n.value ? (s(), u(W, { key: 0 }, [
        l("span", null, [
          a[3] || (a[3] = Q("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), u("span", mr, ": " + w(t.state.deletion_job.last_error), 1)) : $("", !0)
        ]),
        E(r(Y), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: a[0] || (a[0] = te((i) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), u(W, { key: 1 }, [
        E(r(yn), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        a[4] || (a[4] = l("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : $("", !0);
  }
}), Bt = "data-kx-cut-title";
function hr(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function xe(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && hr(t))
    t.hasAttribute(Bt) || t.setAttribute(Bt, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Bt)) {
    const o = t.getAttribute(Bt) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Bt);
  }
}
const _t = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => xe(t, n.text)), n.observer.observe(t)), xe(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), xe(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
};
function Nt(t) {
  return !!t && typeof t == "object" && !Array.isArray(t);
}
function yr(t, e) {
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
function kr(t, e) {
  if (!e) return t;
  const n = {};
  for (const [o, a] of Object.entries(t))
    n[o] = yr(e[o], a);
  return n;
}
function kn(t, e, n) {
  if (e !== void 0 && !e) return null;
  const o = Nt(t) ? t : {}, a = [
    o,
    Nt(o.data) ? o.data : null,
    Nt(o.payload) ? o.payload : null,
    Nt(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const i of a) {
    if (i.event !== "component.meta.changed" && i.event !== "component.deleting" && i.event !== "component.deleted") continue;
    const c = String(i.component_id || ""), p = String(o.topic || i.topic || "");
    if (e === void 0) {
      if (!c && (!p.startsWith("component.") || p === "component.")) continue;
    } else if (c && c !== e || !c && p !== `component.${e}`) continue;
    const f = c || e || p.slice(10);
    return i.event === "component.deleting" && typeof i.deletion_job_id == "string" && i.deletion_job_id ? { event: i.event, component_id: f, deletion_job_id: i.deletion_job_id } : i.event !== "component.meta.changed" ? { event: i.event, component_id: f } : {
      event: "component.meta.changed",
      component_id: f,
      meta: kr(Nt(i.meta) ? i.meta : {}, n),
      deleted: Array.isArray(i.deleted) ? i.deleted.map(String) : []
    };
  }
  return null;
}
function _r(t, e, n) {
  const o = kn(t, e, n);
  return o?.event === "component.meta.changed" ? o : null;
}
function xr(t, e) {
  const n = kn(t, e);
  return n && n.event !== "component.meta.changed" ? n : null;
}
function wr(t, e, n) {
  if (!t) return null;
  const o = vn(`component.${t}`, (a) => {
    const i = _r(a, t, n);
    i && e(i);
  });
  return typeof o == "function" ? o : null;
}
function $r(t, e, n, o) {
  const a = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
  function c(d, x) {
    const m = t.value.find((Z) => e(Z) === d), v = i.get(d), k = x?.job_id || v?.state.deletion_job_id || m?.deletion_job_id, P = v ? v.state.deletion_job_id : m?.deleting_at ? m.deletion_job_id : void 0;
    if ((v || m?.deleting_at) && k === P || k && v?.superseded.has(k)) return;
    const L = {
      deleting_at: v?.state.deleting_at || m?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: k
    }, J = new Set(v?.superseded);
    for (const Z of [v?.state.deletion_job_id, m?.deletion_job_id])
      Z && Z !== k && J.add(Z);
    i.set(d, { state: L, superseded: J }), m && (Object.assign(m, L), m.deletion_job = void 0);
  }
  const p = Pt(() => t.value, (d, x = []) => {
    const m = d.filter((v) => !a.has(e(v)));
    for (const v of x)
      a.has(e(v)) || m.some((k) => e(k) === e(v)) || v.deleting_at && o?.(e(v));
    if (m.length !== d.length) {
      t.value = m;
      return;
    }
    for (const v of d) {
      v.deleting_at && v.deletion_job === void 0 && !x.includes(v) && (v.deletion_job = null);
      const k = i.get(e(v));
      if (k) {
        const L = v.deletion_job_id;
        v.deleting_at && L && L !== k.state.deletion_job_id && !k.superseded.has(L) && (k.state.deletion_job_id && k.superseded.add(k.state.deletion_job_id), k.state.deletion_job_id = L), L !== k.state.deletion_job_id && (v.deletion_job = void 0), Object.assign(v, k.state);
      }
      const P = x.find((L) => e(L) === e(v));
      v.deletion_job === void 0 && P?.deletion_job_id === v.deletion_job_id && (v.deletion_job = P?.deletion_job);
    }
  }, { immediate: !0 }), f = vn("@message", (d) => {
    const x = xr(d);
    if (!x) return;
    const m = t.value.find((v) => e(v) === x.component_id);
    x.event === "component.deleted" ? (m && !a.has(x.component_id) && o?.(x.component_id), a.add(x.component_id), i.delete(x.component_id), t.value = t.value.filter((v) => e(v) !== x.component_id)) : m && c(x.component_id, { job_id: x.deletion_job_id });
  });
  return Ee(() => {
    p(), typeof f == "function" && f();
  }), { acceptDeletion: c };
}
var _n = {
  name: "WindowMaximizeIcon",
  extends: cn
};
function Cr(t) {
  return zr(t) || Ar(t) || Pr(t) || Sr();
}
function Sr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pr(t, e) {
  if (t) {
    if (typeof t == "string") return Pe(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Pe(t, e) : void 0;
  }
}
function Ar(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function zr(t) {
  if (Array.isArray(t)) return Pe(t);
}
function Pe(t, e) {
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
  }, t.pti()), Cr(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_n.render = Dr;
var xn = {
  name: "WindowMinimizeIcon",
  extends: cn
};
function Er(t) {
  return Mr(t) || Ir(t) || Rr(t) || Lr();
}
function Lr() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Rr(t, e) {
  if (t) {
    if (typeof t == "string") return Ae(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ae(t, e) : void 0;
  }
}
function Ir(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Mr(t) {
  if (Array.isArray(t)) return Ae(t);
}
function Ae(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Tr(t, e, n, o, a, i) {
  return s(), u("svg", V({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Er(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xn.render = Tr;
var jr = Mt.extend({
  name: "focustrap-directive"
}), Fr = fo.extend({
  style: jr
});
function Kt(t) {
  "@babel/helpers - typeof";
  return Kt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Kt(t);
}
function Ge(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Ye(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ge(Object(n), !0).forEach(function(o) {
      Or(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Ge(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Or(t, e, n) {
  return (e = Br(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Br(t) {
  var e = Nr(t, "string");
  return Kt(e) == "symbol" ? e : e + "";
}
function Nr(t, e) {
  if (Kt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Kt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ur = Fr.extend("focustrap", {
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
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(p) {
        p.forEach(function(f) {
          if (f.type === "childList" && !e.contains(document.activeElement)) {
            var d = function(m) {
              var v = Ke(m) ? Ke(m, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? m : Ot(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Ot(m);
              return un(v) ? v : m.nextSibling && d(m.nextSibling);
            };
            Lt(d(f.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(p) {
        return i && i(p);
      }, e.$_pfocustrap_focusoutlistener = function(p) {
        return c && c(p);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: Ye(Ye({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, a = o.autoFocusSelector, i = a === void 0 ? "" : a, c = o.firstFocusableSelector, p = c === void 0 ? "" : c, f = o.autoFocus, d = f === void 0 ? !1 : f, x = Ot(e, "[autofocus]".concat(this.getComputedSelector(i)));
      d && !x && (x = Ot(e, this.getComputedSelector(p))), Lt(x);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? Ot(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Lt(i);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, a = e.relatedTarget, i = a === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(a)) ? po(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Lt(i);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, a = n.value || {}, i = a.tabIndex, c = i === void 0 ? 0 : i, p = a.firstFocusableSelector, f = p === void 0 ? "" : p, d = a.lastFocusableSelector, x = d === void 0 ? "" : d, m = function(L) {
        return vo("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: c,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: L?.bind(o)
        });
      }, v = m(this.onFirstHiddenElementFocus), k = m(this.onLastHiddenElementFocus);
      v.$_pfocustrap_lasthiddenfocusableelement = k, v.$_pfocustrap_focusableselector = f, v.setAttribute("data-pc-section", "firstfocusableelement"), k.$_pfocustrap_firsthiddenfocusableelement = v, k.$_pfocustrap_focusableselector = x, k.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(v), e.append(k);
    }
  }
});
function Ze() {
  go({
    variableName: bn("scrollbar.width").name
  });
}
function Xe() {
  mo({
    variableName: bn("scrollbar.width").name
  });
}
var Hr = `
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
`, Vr = {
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
}, Kr = {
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
  style: Hr,
  classes: Kr,
  inlineStyles: Vr
}), Wr = {
  name: "BaseDialog",
  extends: Yt,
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
}, ie = {
  name: "Dialog",
  extends: Wr,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "hide", "after-hide", "maximize", "unmaximize", "dragstart", "dragend"],
  provide: function() {
    var e = this;
    return {
      dialogRef: D(function() {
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && _e.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && _e.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && $o(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Lt(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && _e.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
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
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Lt(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Ze() : Xe());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ze();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Xe();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", wo(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && xo(document.body, {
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
          var o = yo(e.container), a = ko(e.container), i = n.pageX - e.lastPageX, c = n.pageY - e.lastPageY, p = e.container.getBoundingClientRect(), f = p.left + i, d = p.top + c, x = _o(), m = getComputedStyle(e.container), v = parseFloat(m.marginLeft), k = parseFloat(m.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (f >= e.minX && f + o < x.width && (e.lastPageX = n.pageX, e.container.style.left = f - v + "px"), d >= e.minY && d + a < x.height && (e.lastPageY = n.pageY, e.container.style.top = d - k + "px")) : (e.lastPageX = n.pageX, e.container.style.left = f - v + "px", e.lastPageY = n.pageY, e.container.style.top = d - k + "px");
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
      return Rt({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: dn,
    focustrap: Ur
  },
  components: {
    Button: Y,
    Portal: ho,
    WindowMinimizeIcon: xn,
    WindowMaximizeIcon: _n,
    TimesIcon: Io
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
function Je(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(a) {
      return Object.getOwnPropertyDescriptor(t, a).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function Qe(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Je(Object(n), !0).forEach(function(o) {
      Gr(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Je(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Gr(t, e, n) {
  return (e = Yr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Yr(t) {
  var e = Zr(t, "string");
  return qt(e) == "symbol" ? e : e + "";
}
function Zr(t, e) {
  if (qt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (qt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Xr = ["data-p"], Jr = ["aria-labelledby", "aria-modal", "data-p"], Qr = ["id"], ta = ["data-p"];
function ea(t, e, n, o, a, i) {
  var c = re("Button"), p = re("Portal"), f = pn("focustrap");
  return s(), U(p, {
    appendTo: t.appendTo
  }, {
    default: q(function() {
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
      }, t.ptm("mask")), [E(zo, V({
        name: "p-dialog",
        onEnter: i.onEnter,
        onAfterEnter: i.onAfterEnter,
        onBeforeLeave: i.onBeforeLeave,
        onLeave: i.onLeave,
        onAfterLeave: i.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: q(function() {
          return [t.visible ? st((s(), u("div", V({
            key: 0,
            ref: i.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": i.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": i.dataP
          }, t.ptmi("root")), [t.$slots.container ? vt(t.$slots, "container", {
            key: 0,
            closeCallback: i.close,
            maximizeCallback: function(x) {
              return i.maximize(x);
            },
            initDragCallback: i.initDrag
          }) : (s(), u(W, {
            key: 1
          }, [t.showHeader ? (s(), u("div", V({
            key: 0,
            ref: i.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return i.initDrag && i.initDrag.apply(i, arguments);
            })
          }, t.ptm("header")), [vt(t.$slots, "header", {
            class: N(t.cx("title"))
          }, function() {
            return [t.header ? (s(), u("span", V({
              key: 0,
              id: i.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), w(t.header), 17, Qr)) : $("", !0)];
          }), l("div", V({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? vt(t.$slots, "maximizebutton", {
            key: 0,
            maximized: a.maximized,
            maximizeCallback: function(x) {
              return i.maximize(x);
            }
          }, function() {
            return [E(c, V({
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
              icon: q(function(d) {
                return [vt(t.$slots, "maximizeicon", {
                  maximized: a.maximized
                }, function() {
                  return [(s(), U(ae(i.maximizeIconComponent), V({
                    class: [d.class, a.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? vt(t.$slots, "closebutton", {
            key: 1,
            closeCallback: i.close
          }, function() {
            return [E(c, V({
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
              icon: q(function(d) {
                return [vt(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(ae(t.closeIcon ? "span" : "TimesIcon"), V({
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
          }, Qe(Qe({}, t.contentProps), t.ptm("content"))), [vt(t.$slots, "default")], 16, ta), t.footer || t.$slots.footer ? (s(), u("div", V({
            key: 1,
            ref: i.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [vt(t.$slots, "footer", {}, function() {
            return [Q(w(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, Jr)), [[f, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Xr)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
ie.render = ea;
var na = `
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
`, oa = {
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
}, ra = Mt.extend({
  name: "tag",
  style: na,
  classes: oa
}), aa = {
  name: "BaseTag",
  extends: Yt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: ra,
  provide: function() {
    return {
      $pcTag: this,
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
function ia(t, e, n) {
  return (e = sa(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function sa(t) {
  var e = la(t, "string");
  return Wt(e) == "symbol" ? e : e + "";
}
function la(t, e) {
  if (Wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Le = {
  name: "Tag",
  extends: aa,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Rt(ia({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ua = ["data-p"];
function da(t, e, n, o, a, i) {
  return s(), u("span", V({
    class: t.cx("root"),
    "data-p": i.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (s(), U(ae(t.$slots.icon), V({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (s(), u("span", V({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : $("", !0), t.value != null || t.$slots.default ? vt(t.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", V({
      class: t.cx("label")
    }, t.ptm("label")), w(t.value), 17)];
  }) : $("", !0)], 16, ua);
}
Le.render = da;
function ca(t) {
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
  const n = ca(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), a = e?.suffix ?? !0, i = e?.maxUnit ?? "day", c = e?.future ?? !1, p = 6e4, f = 60 * p, d = 24 * f, x = 30 * d, m = 365 * d, v = o - n;
  if (c && v < 0) {
    const L = -v;
    return L < p ? "in <1m" : L < f ? `in ${Math.floor(L / p)}m` : L < d ? `in ${Math.floor(L / f)}h` : `in ${Math.floor(L / d)}d`;
  }
  const k = Math.max(0, v);
  if (k < p) return "just now";
  const P = a ? " ago" : "";
  return k < f ? `${Math.floor(k / p)}m${P}` : k < d ? `${Math.floor(k / f)}h${P}` : i === "year" ? k < x ? `${Math.floor(k / d)}d${P}` : k < m ? `${Math.floor(k / x)}mo${P}` : `${Math.floor(k / m)}y${P}` : `${Math.floor(k / d)}d${P}`;
}
const ba = "create";
function pa(t) {
  const [e, n, o, ...a] = (t ?? "").split("/");
  if (e !== ba || !n || o === "" || a.length) return null;
  try {
    return {
      typeId: decodeURIComponent(n),
      input: gn(o && decodeURIComponent(o))
    };
  } catch {
    return null;
  }
}
function ze(t) {
  return String(t.description || "").trim();
}
function wn(t) {
  const e = t?.tag_name;
  return typeof e == "string" ? e.trim() : "";
}
function $n(t) {
  const e = typeof t?.base_path == "string" ? t.base_path.trim() : "", n = typeof t?.entry_point == "string" ? t.entry_point.trim() : "";
  return e && n ? `/${e}/${n}` : typeof t?.url == "string" ? t.url.trim() : "";
}
function De(t) {
  return wn(t?.component?.create_ui);
}
function fa(t) {
  return $n(t?.component?.create_ui);
}
function Re(t) {
  return wn(t?.component?.manage_ui);
}
function Cn(t) {
  return $n(t?.component?.manage_ui);
}
function Sn(t, e) {
  return { id: t.id, automation: t, public_state: t.public_state || {}, type: e };
}
let tn = 0;
function va(t) {
  t && (tn += 1, t.setAttribute("submit-nonce", String(tn)));
}
const ma = { class: "kx-modal-head-icon" }, ga = { class: "kx-modal-head-text" }, ha = { class: "kx-modal-head-title" }, ya = { class: "kx-modal-head-sub" }, ka = {
  key: 0,
  class: "kx-2p-l"
}, _a = { class: "kx-cat-search" }, xa = {
  key: 0,
  class: "kx-cat-empty"
}, wa = {
  key: 1,
  class: "kx-cat"
}, $a = ["onClick"], Ca = { class: "kx-cat-ico" }, Sa = { class: "kx-cat-text" }, Pa = { class: "kx-cat-name" }, Aa = {
  key: 0,
  class: "kx-cat-desc"
}, za = { class: "kx-2p-r" }, Da = {
  key: 0,
  class: "kx-2p-r-head"
}, Ea = { class: "kx-2p-r-body" }, La = {
  key: 0,
  class: "kx-2p-r-note"
}, Ra = {
  key: 1,
  class: "kx-2p-r-note"
}, Ia = {
  key: 2,
  class: "kx-form"
}, Ma = { class: "kx-field-lbl" }, Ta = {
  key: 0,
  class: "kx-req",
  "aria-hidden": "true"
}, ja = ["onUpdate:modelValue"], Fa = ["onUpdate:modelValue"], Oa = ["onUpdate:modelValue", "type", "placeholder"], Ba = {
  key: 4,
  class: "kx-field-hint"
}, Na = {
  key: 5,
  class: "kx-field-hint"
}, Ua = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, Ha = /* @__PURE__ */ Dt({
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
      installing: p,
      customSaving: f,
      installError: d,
      customInstallHost: x,
      installSearchInput: m,
      typeSearch: v,
      filteredTypes: k,
      chooseType: P,
      closeInstall: L,
      focusInstallDialog: J,
      onCreate: Z
    } = e.flow;
    return (G, tt) => (s(), U(r(ie), {
      visible: r(a),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: N(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": tt[1] || (tt[1] = (j) => {
        j || r(L)();
      }),
      onShow: r(J)
    }, {
      header: q(() => [
        l("span", ma, [
          E(r(T), {
            icon: r(i) && r(i).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", ga, [
          l("span", ha, w(r(i) ? r(i).title || r(i).name : "Add an automation"), 1),
          st((s(), u("span", ya, [...tt[2] || (tt[2] = [
            Q("Configure an automation.", -1)
          ])])), [
            [r(_t)]
          ])
        ])
      ]),
      footer: q(() => [
        r(d) ? (s(), u("div", Ua, w(r(d)), 1)) : $("", !0),
        E(r(Y), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(p) || r(f),
          onClick: r(L)
        }, null, 8, ["disabled", "onClick"]),
        r(i) ? (s(), U(r(Y), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(p) || r(f) ? "Creating…" : "Create",
          loading: r(p) || r(f),
          disabled: r(p) || r(f),
          onClick: r(Z)
        }, {
          icon: q(({ class: j }) => [
            E(r(T), {
              icon: "tabler:plus",
              class: N(j),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : $("", !0)
      ]),
      default: q(() => [
        l("div", {
          class: N(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), u("div", ka, [
            l("div", _a, [
              E(r(T), {
                icon: "tabler:search",
                "aria-hidden": "true"
              }),
              st(l("input", {
                ref_key: "installSearchInput",
                ref: m,
                "onUpdate:modelValue": tt[0] || (tt[0] = (j) => Do(v) ? v.value = j : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [$e, r(v)]
              ])
            ]),
            r(k).length ? (s(), u("div", wa, [
              (s(!0), u(W, null, ut(r(k), (j) => (s(), u("button", {
                key: j.id,
                class: N(["kx-cat-card", r(i)?.id === j.id && "sel"]),
                onClick: (K) => r(P)(j)
              }, [
                l("span", Ca, [
                  E(r(T), {
                    icon: j.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                l("span", Sa, [
                  l("span", Pa, w(j.title || j.name), 1),
                  r(ze)(j) ? st((s(), u("span", Aa, [
                    Q(w(r(ze)(j)), 1)
                  ])), [
                    [r(_t)]
                  ]) : $("", !0)
                ]),
                E(r(T), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, $a))), 128))
            ])) : (s(), u("div", xa, "No setups match “" + w(r(v)) + "”.", 1))
          ])) : $("", !0),
          l("div", za, [
            r(n) ? (s(), u("div", Da, "Setup")) : $("", !0),
            l("div", Ea, [
              r(i) ? (s(), u(W, { key: 1 }, [
                r(De)(r(i)) ? (s(), u("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: x,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), u("div", Ia, [
                  (s(!0), u(W, null, ut(r(o), ([j, K]) => (s(), u("label", {
                    key: j,
                    class: "kx-field"
                  }, [
                    l("span", Ma, [
                      Q(w(K.title || j) + " ", 1),
                      r(jo)(r(i), j) ? (s(), u("span", Ta, "*")) : $("", !0)
                    ]),
                    K.enum ? (s(), U(r(Mo), {
                      key: 0,
                      class: "kx-select",
                      "model-value": r(c)[j],
                      options: r(Fo)(r(i), j, K),
                      "option-label": "label",
                      "option-value": "value",
                      placeholder: "—",
                      "aria-label": K.title || j,
                      "onUpdate:modelValue": (X) => r(c)[j] = X
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : K.type === "boolean" ? st((s(), u("input", {
                      key: 1,
                      "onUpdate:modelValue": (X) => r(c)[j] = X,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, ja)), [
                      [fn, r(c)[j]]
                    ]) : K.type === "number" || K.type === "integer" ? st((s(), u("input", {
                      key: 2,
                      "onUpdate:modelValue": (X) => r(c)[j] = X,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, Fa)), [
                      [
                        $e,
                        r(c)[j],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : st((s(), u("input", {
                      key: 3,
                      "onUpdate:modelValue": (X) => r(c)[j] = X,
                      class: "kx-input",
                      type: r(Oo)(K),
                      placeholder: K.description || ""
                    }, null, 8, Oa)), [
                      [Eo, r(c)[j]]
                    ]),
                    K.description && !(K.type !== "boolean" && !K.enum) ? (s(), u("span", Ba, w(K.description), 1)) : K.description && K.enum ? (s(), u("span", Na, w(K.description), 1)) : $("", !0)
                  ]))), 128))
                ])) : (s(), u("div", Ra, "This automation needs no configuration."))
              ], 64)) : (s(), u("p", La, "Select an automation type to configure it."))
            ])
          ])
        ], 2)
      ]),
      _: 1
    }, 8, ["visible", "pt", "class", "onShow"]));
  }
}), Va = {
  key: 0,
  class: "kx-metrics"
}, Ka = { class: "kx-metric-k" }, qa = ["title"], Wa = {
  key: 1,
  class: "kx-metric-details"
}, Ga = { class: "kx-metrics kx-metrics-detail" }, Ya = { class: "kx-metric-k" }, Za = ["title"], Xa = /* @__PURE__ */ Dt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), u(W, null, [
      t.face.length ? (s(), u("div", Va, [
        (s(!0), u(W, null, ut(t.face, (o) => (s(), u("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(T), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          l("span", Ka, w(o.label), 1),
          l("span", {
            class: "kx-metric-v",
            title: o.title
          }, w(o.value), 9, qa)
        ]))), 128))
      ])) : $("", !0),
      t.detail.length ? (s(), u("details", Wa, [
        n[0] || (n[0] = l("summary", { class: "kx-metric-more" }, "Details", -1)),
        l("div", Ga, [
          (s(!0), u(W, null, ut(t.detail, (o) => (s(), u("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(T), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : $("", !0),
            l("span", Ya, w(o.label), 1),
            l("span", {
              class: "kx-metric-v",
              title: o.title
            }, w(o.value), 9, Za)
          ]))), 128))
        ])
      ])) : $("", !0)
    ], 64));
  }
}), Ja = /* @__PURE__ */ new Set(["pause", "resume"]), Qa = /* @__PURE__ */ new Set(["reconfigure"]), en = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), we = {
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
function Pn(t) {
  return t.has("run_now") ? "run_now" : t.has("trigger") ? "trigger" : t.has("execute") ? "execute" : "";
}
function ti(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function nn(t) {
  return { label: ti(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
}
function An(t) {
  return new Set([...t?.controls || [], ...t?.actions || []].map((e) => e.name).filter(Boolean));
}
function zn(t) {
  const e = [...An(t)], n = !!Re(t);
  return {
    declared: e,
    requiresKeys: t?.controls?.filter((o) => o.keys_required).map((o) => o.name),
    runNow: Pn(new Set(e)),
    canReconfigure: n,
    // An automation is a component, so it shares through the generic component
    // access endpoints; the server is the authority on who may grant.
    canShare: !0,
    canExport: t?.exportable === !0,
    canDelete: !0
  };
}
function Dn(t) {
  const e = t instanceof Set ? t : new Set(t);
  return e.has("rewind") ? "rewind" : e.has("resync") ? "resync" : "";
}
function En(t) {
  const e = [];
  if (t.runNow) {
    const o = we[t.runNow] || we.trigger;
    e.push({ method: t.runNow, ...o, kind: "call" });
  }
  const n = /* @__PURE__ */ new Set();
  for (const o of t.declared) {
    if (Ja.has(o) || o === t.runNow || t.runNow !== "run_now" && en.has(o) || Qa.has(o) || n.has(o)) continue;
    n.add(o);
    const a = t.runNow === "run_now" && en.has(o) ? { ...nn(o), group: "run" } : we[o] || nn(o);
    e.push({ method: o, ...a, kind: "call", disabled: t.requiresKeys?.includes(o) });
  }
  return t.canReconfigure && e.push({ method: "reconfigure", label: "Reconfigure", description: "Change how this automation is set up.", group: "edit", icon: "tabler:settings", kind: "reconfigure" }), t.canShare && e.push({ method: "share", label: "Share", description: "Give other people access to this automation.", group: "edit", icon: "tabler:users", kind: "share" }), t.canExport && e.push({ method: "export", label: "Export", description: "Download a portable copy to import elsewhere.", group: "edit", icon: "tabler:download", kind: "export" }), t.canDelete && e.push({ method: "delete", label: "Delete", description: "Stop it and remove its setup. This cannot be undone.", group: "delete", icon: "tabler:trash", kind: "delete", danger: !0 }), e;
}
const ei = ["run", "recovery", "edit", "delete"], ni = {
  run: "Run",
  recovery: "Recovery",
  edit: "Edit",
  delete: ""
};
function oi(t) {
  return ei.map((e) => ({ group: e, label: ni[e], items: t.filter((n) => n.group === e) })).filter((e) => e.items.length > 0);
}
function ri(t, e) {
  return t.group === "run" ? `Run ${e} now` : t.method === "reconfigure" ? `Edit ${e}` : `${t.label} ${e}`;
}
const ai = ["aria-label"], ii = {
  key: 1,
  class: "kx-menu-sep",
  role: "separator"
}, si = ["data-testid", "aria-label", "disabled", "onClick"], li = { class: "kx-menu-item-body" }, ui = { class: "kx-menu-item-label" }, di = { class: "kx-menu-item-desc" }, Ln = /* @__PURE__ */ Dt({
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
    const n = t, o = e, a = M(!1), i = M(null), c = D(() => oi(n.items));
    function p() {
      a.value = !a.value;
    }
    function f() {
      a.value = !1;
    }
    function d(x) {
      n.disabled || x.disabled || (f(), o("select", x.method));
    }
    return (x, m) => (s(), u("span", {
      ref_key: "trigger",
      ref: i,
      class: "kx-menu"
    }, [
      E(r(Y), {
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
        onClick: p
      }, {
        icon: q(({ class: v }) => [
          E(r(T), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: N(v)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      E(mn, {
        open: a.value,
        "onUpdate:open": m[0] || (m[0] = (v) => a.value = v),
        anchor: i.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: q(() => [
          l("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), u(W, null, ut(c.value, (v, k) => (s(), u(W, {
              key: v.group
            }, [
              v.label ? (s(), u("div", {
                key: 0,
                class: N(["kx-menu-group", k === 0 && "is-first"])
              }, w(v.label), 3)) : k > 0 ? (s(), u("div", ii)) : $("", !0),
              (s(!0), u(W, null, ut(v.items, (P) => (s(), u("button", {
                key: P.method,
                type: "button",
                role: "menuitem",
                class: N(["kx-menu-item", [P.danger && "is-danger", P.warn && "is-warn"]]),
                "data-testid": `action-${P.method}`,
                "aria-label": r(ri)(P, t.name),
                disabled: t.disabled || P.disabled || t.busy && P.kind === "call",
                onClick: (L) => d(P)
              }, [
                E(r(T), {
                  icon: P.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                l("span", li, [
                  l("span", ui, [
                    Q(w(P.label) + " ", 1),
                    P.warn ? (s(), U(r(T), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ]),
                  l("span", di, w(P.description), 1)
                ])
              ], 10, si))), 128))
            ], 64))), 128))
          ], 8, ai)
        ]),
        _: 1
      }, 8, ["open", "anchor"])
    ], 512));
  }
}), ci = {
  "aria-label": "History",
  class: "kx-history"
}, bi = {
  key: 0,
  role: "status",
  class: "kx-dnote"
}, pi = {
  key: 1,
  role: "alert",
  class: "kx-dnote kx-dnote-err"
}, fi = {
  key: 0,
  class: "kx-dnote"
}, vi = { class: "kx-history-head" }, mi = ["datetime"], gi = {
  key: 0,
  class: "kx-history-actions"
}, hi = { class: "kx-history-state" }, yi = { class: "kx-history-kv" }, ki = { class: "kx-dfact-k" }, _i = ["aria-label"], xi = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, wi = { class: "kx-history-v" }, $i = { class: "kx-history-v" }, Ci = ["href"], Si = {
  key: 0,
  class: "kx-dmsg is-err"
}, Pi = {
  key: 1,
  class: "kx-dmsg is-err"
}, Ai = /* @__PURE__ */ Dt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = M([]), i = M([]), c = M([]), p = M(""), f = M(""), d = M(!1), x = M("");
    let m = 0;
    function v() {
      a.value = [], i.value = [], c.value = [], p.value = "", f.value = "";
    }
    function k(h) {
      return c.value.find((R) => R.type === h?.kind && R.id === h?.id)?.label || "Account unavailable";
    }
    function P(h, R) {
      const I = k(R);
      return h.evidence_status === "inferred" ? `${I} (unverified)` : I;
    }
    function L(h) {
      return h.evidence_status === "absent" ? "Account not recorded" : h.evidence_status === "unresolved" ? "Account unavailable" : P(h, h.evidence?.identity?.principal);
    }
    const J = {
      resolved: "Delivered",
      waiting: "Waiting to retry",
      retrying: "Retrying",
      uncertain: "Needs attention",
      parked: "Access needed",
      dead: "Failed"
    }, Z = {
      pending: "Updating…",
      succeeded: "Accepted",
      failed: "Failed",
      superseded: "Replaced"
    };
    function G(h, R) {
      return h[R] || "Outcome unavailable";
    }
    const tt = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function j(h) {
      return h.workflow_run ? tt[h.workflow_run.status] : G(J, h.state);
    }
    function K(h) {
      return h.state === "dead" || h.workflow_run?.status === "failed";
    }
    function X(h) {
      if (typeof h == "string")
        try {
          const R = new URL(h);
          if (R.protocol === "https:" || R.protocol === "http:") return R.href;
        } catch {
          return;
        }
    }
    const nt = D(() => [
      ...a.value.map((h) => ({
        key: bt(h),
        at: h.round_at,
        outcome: G(J, h.state),
        account: L(h),
        role: "Run by",
        authorizer: h.evidence?.identity?.authorized_by ? P(h, h.evidence.identity.authorized_by) : void 0,
        error: ot(h.error),
        recover: h.awaiting_action ? { drive: h.drive_key, item: h.item_key } : void 0,
        workflowRun: h.workflow_run,
        sourceLink: X(h.source_url)
      })),
      ...i.value.map((h) => ({
        key: `${h.generation}:${h.request_id}`,
        at: h.created_at,
        outcome: G(Z, h.state),
        account: h.initiation ? k({ kind: "user", id: h.initiation.actor_id }) : "Account not recorded",
        role: "Requested by",
        authorizer: void 0,
        error: "",
        recover: void 0,
        workflowRun: void 0,
        sourceLink: void 0
      }))
    ].sort((h, R) => R.at.localeCompare(h.at) || h.key.localeCompare(R.key))), gt = D(() => {
      if (x.value || d.value && !a.value.length) return null;
      const h = [...a.value].sort((R, I) => I.round_at.localeCompare(R.round_at))[0];
      return {
        latest: h ? j(h) : null,
        failed: a.value.filter(K).length,
        more: !!p.value
      };
    });
    Pt(gt, (h) => o("summary", h), { immediate: !0 });
    function bt(h) {
      return JSON.stringify([h.drive_key, h.round_token, h.source_port, h.item_key, h.identity_key]);
    }
    function ot(h) {
      return mt(h, typeof h == "string" ? h : "");
    }
    async function C(h, R, I = "") {
      const { data: b } = await xt.get(
        "/api/v1/automations/" + encodeURIComponent(h) + "/history",
        { params: { kind: R, page_size: 25, ...I ? { page_token: I } : {} } }
      );
      if (!b.success || b.kind !== R || !Array.isArray(b.entries)) throw new Error(b.error?.message || "Could not read execution history");
      if (b.next_page_token && b.next_page_token === I) throw new Error("History page repeats its cursor");
      return b;
    }
    async function B(h, R) {
      const I = /* @__PURE__ */ new Map();
      function b(F) {
        F && (F.kind === "user" || F.kind === "group") && I.set(F.kind + ":" + F.id, { type: F.kind, id: F.id });
      }
      for (const F of h)
        b(F.evidence?.identity?.principal), b(F.evidence?.identity?.authorized_by);
      for (const F of R)
        F.initiation && b({ kind: "user", id: F.initiation.actor_id });
      return Vo([...I.values()]);
    }
    function H(h) {
      v(), x.value = mt(h, "Could not read execution history"), o("error", { message: x.value, error: h });
    }
    async function it() {
      const h = ++m, R = n.root;
      if (v(), x.value = "", d.value = !1, !!R) {
        d.value = !0;
        try {
          const [I, b] = await Promise.all([C(R, "deliveries"), C(R, "controls")]), F = await B(I.entries, b.entries);
          if (h !== m) return;
          a.value = I.entries, i.value = b.entries, c.value = F, p.value = I.next_page_token || "", f.value = b.next_page_token || "";
        } catch (I) {
          h === m && H(I);
        } finally {
          h === m && (d.value = !1);
        }
      }
    }
    async function ht(h, R) {
      if (!d.value) {
        d.value = !0, x.value = "";
        try {
          await xt.post(
            "/api/v1/automations/" + encodeURIComponent(n.root) + "/control",
            { control: h, drive_key: R.drive, keys: [R.item], request_id: crypto.randomUUID() }
          );
        } catch (I) {
          H(I);
          return;
        } finally {
          d.value = !1;
        }
        await it();
      }
    }
    async function wt() {
      if (d.value || !p.value && !f.value) return;
      const h = m, R = n.root;
      d.value = !0, x.value = "";
      try {
        const [I, b] = await Promise.all([
          p.value ? C(R, "deliveries", p.value) : null,
          f.value ? C(R, "controls", f.value) : null
        ]), F = [...a.value, ...I?.entries || []], dt = [...i.value, ...b?.entries || []], rt = await B(F, dt);
        if (h !== m) return;
        a.value = F, i.value = dt, c.value = rt, p.value = I?.next_page_token || "", f.value = b?.next_page_token || "";
      } catch (I) {
        h === m && H(I);
      } finally {
        h === m && (d.value = !1);
      }
    }
    return Pt(() => n.root, () => {
      it();
    }, { immediate: !0 }), Ee(() => {
      m += 1;
    }), (h, R) => (s(), u("section", ci, [
      R[3] || (R[3] = l("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      d.value ? (s(), u("p", bi, "Loading history…")) : $("", !0),
      x.value ? (s(), u("p", pi, w(x.value), 1)) : (s(), u(W, { key: 2 }, [
        !d.value && !nt.value.length ? (s(), u("p", fi, "No history yet.")) : $("", !0),
        (s(!0), u(W, null, ut(nt.value, (I) => (s(), u("article", {
          key: I.key,
          class: "kx-history-entry"
        }, [
          l("div", vi, [
            l("time", {
              class: "kx-history-meta",
              datetime: I.at
            }, w(r(St)(I.at, { future: !0 })), 9, mi),
            I.recover ? (s(), u("span", gi, [
              E(r(Y), {
                type: "button",
                label: "Replay",
                size: "small",
                text: "",
                disabled: d.value,
                "aria-label": "Replay this run",
                onClick: (b) => ht("replay", I.recover)
              }, null, 8, ["disabled", "onClick"]),
              E(r(Y), {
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
            l("span", hi, w(I.outcome), 1)
          ]),
          l("dl", yi, [
            l("dt", ki, w(I.role), 1),
            l("dd", {
              class: "kx-history-v",
              "aria-label": I.role
            }, w(I.account), 9, _i),
            I.authorizer ? (s(), u(W, { key: 0 }, [
              R[0] || (R[0] = l("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              l("dd", xi, w(I.authorizer), 1)
            ], 64)) : $("", !0),
            I.workflowRun ? (s(), u(W, { key: 1 }, [
              R[1] || (R[1] = l("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              l("dd", wi, w(tt[I.workflowRun.status]), 1)
            ], 64)) : $("", !0),
            I.sourceLink ? (s(), u(W, { key: 2 }, [
              R[2] || (R[2] = l("dt", { class: "kx-dfact-k" }, "Source", -1)),
              l("dd", $i, [
                l("a", {
                  href: I.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, Ci)
              ])
            ], 64)) : $("", !0)
          ]),
          I.error ? (s(), u("p", Si, w(I.error), 1)) : $("", !0),
          I.workflowRun?.error ? (s(), u("p", Pi, w(I.workflowRun.error), 1)) : $("", !0)
        ]))), 128)),
        p.value || f.value ? (s(), U(r(Y), {
          key: 1,
          label: "More history",
          severity: "secondary",
          disabled: d.value,
          onClick: wt
        }, null, 8, ["disabled"])) : $("", !0)
      ], 64))
    ]));
  }
});
function It(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function ne(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function zi(t) {
  return It(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Di(t) {
  if (!It(t) || typeof t.drive_key != "string") return !1;
  for (const e of ["source_kind", "phase"])
    if (t[e] !== void 0 && typeof t[e] != "string") return !1;
  if (t.enabled !== void 0 && typeof t.enabled != "boolean") return !1;
  for (const e of ["next_run_at", "last_run_at", "last_round_at"])
    if (t[e] !== void 0 && t[e] !== null && typeof t[e] != "string") return !1;
  for (const e of ["unresolved_count", "uncertain_count"])
    if (t[e] !== void 0 && !ne(t[e])) return !1;
  return !(t.last_error !== void 0 && t.last_error !== null && (!It(t.last_error) || t.last_error.message !== void 0 && typeof t.last_error.message != "string"));
}
function Ei(t) {
  if (!It(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Di) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!It(e) || e.state !== "awaiting_adoption" || !ne(e.unresolved) || !ne(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || It(n) && ne(n.count) && (n.last_error === void 0 || zi(n.last_error));
}
const Rn = {
  blocked_identity: "The account this automation runs as needs to be confirmed.",
  blocked_access: "This automation lost access to something it uses.",
  blocked_declaration: "This automation's settings need to be fixed."
};
function le(t) {
  return (t?.drives || []).filter((e) => e.source_kind !== "none");
}
function oe(t) {
  return t.enabled === !1 || t.phase === "paused";
}
function on(t) {
  return (t.source_kind === "timer" || t.source_kind === "collection") && (t.phase === "pending" || t.phase === "active") && typeof t.next_run_at == "string" && Date.parse(t.next_run_at) > Date.now();
}
function Li(t) {
  const e = le(t);
  if (t?.legacy_adoption) return { kind: "warn", label: "Handoff required" };
  const n = (t?.delivery_failures?.count || 0) > 0;
  if (!e.length) return n ? { kind: "warn", label: "Needs attention" } : null;
  if (e.some((a) => (a.phase || "") in Rn)) return { kind: "warn", label: "Needs attention" };
  if (e.every(oe)) return { kind: "off", label: "Paused" };
  if (n) return { kind: "warn", label: "Needs attention" };
  if (e.some((a) => a.phase === "degraded")) return { kind: "warn", label: "Retrying" };
  if (e.some((a) => a.phase === "backpressure")) return { kind: "live", label: "Catching up" };
  if (e.some((a) => !oe(a) && a.phase === "pending" && !on(a))) return { kind: "neutral", label: "Starting" };
  const o = e.filter((a) => !oe(a) && a.source_kind !== "reconcile");
  return o.length && o.every(on) ? { kind: "on", label: "Scheduled" } : { kind: "on", label: "Active" };
}
function In(t) {
  const e = t?.delivery_failures?.last_error;
  if (e) return `${e.code}: ${e.message}`;
  const n = le(t);
  for (const o of n) {
    const a = Rn[o.phase || ""];
    if (a) return a;
  }
  for (const o of n) {
    if (o.phase !== "degraded") continue;
    return (typeof o.last_error?.message == "string" ? o.last_error.message.trim() : "") || "The last run failed; it is retrying.";
  }
  return "";
}
function Ri(t) {
  const e = le(t), n = [], o = t?.legacy_adoption;
  o && (n.push({ label: "Unresolved deliveries", value: String(o.unresolved) }), o.dependency_blocked && n.push({ label: "Blocked by a dependency", value: String(o.dependency_blocked) }));
  const a = ue(t).next;
  a && n.push({ label: "Next run", value: a, time: !0 });
  const i = e.reduce((c, p) => c + (p.unresolved_count || 0), 0);
  return i > 0 && n.push({ label: "Waiting to retry", value: `${i} ${i === 1 ? "item" : "items"}` }), n;
}
function ue(t) {
  const e = le(t), n = e.map((a) => a.last_run_at).filter((a) => typeof a == "string" && !!a).sort().at(-1), o = e.filter((a) => !oe(a)).map((a) => a.next_run_at).filter((a) => typeof a == "string" && !!a).sort()[0];
  return { last: n, next: o };
}
const Ii = /* @__PURE__ */ new Set(["status", "enabled", "last_error", "last_run_at", "next_run_at"]);
function Mi(t) {
  return t.replace(/_/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Ti(t) {
  return t.replace(/\b\w/g, (e) => e.toUpperCase());
}
function ji(t) {
  return t && t.charAt(0).toUpperCase() + t.slice(1);
}
function Fi(t, e) {
  if (t.type === "boolean") return e === !0 ? "Yes" : "No";
  const n = String(e);
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? St(n, { future: !0 }) || n : t.type === "text" ? ji(n) : n;
}
function Mn(t) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t) || /^[0-9A-HJKMNP-TV-Z]{26}$/i.test(t) ? !0 : /^[a-z][a-z0-9_-]*:[a-z0-9][a-z0-9:_-]*$/i.test(t) && /:[0-9a-f-]{6,}/i.test(t);
}
function Oi(t) {
  return Mn(t) ? { text: t.length > 12 ? `${t.slice(0, 8)}…` : t, title: t } : { text: t };
}
const Bi = [
  { match: /component_id not in scope|not in scope/i, text: "Not part of this workspace" },
  { match: /transform output must be an object/i, text: "Item format not recognized" },
  { match: /trigger events dropped/i, text: "Incoming events were dropped" },
  { match: /requires dest_ref/i, text: "Missing a destination reference" },
  { match: /does not declare sink operation|accepts source payloads only/i, text: "Destination cannot accept this item" },
  { match: /sink write (returned a non-object|did not acknowledge)/i, text: "Destination did not confirm the save" },
  { match: /(sink|source) resolve/i, text: "Source or destination unavailable" }
];
function Ni(t) {
  const e = t.trim();
  if (!e) return { text: "" };
  for (const n of Bi)
    if (n.match.test(e)) return { text: n.text, title: e };
  return { text: "Skipped", title: e };
}
function Tn(t) {
  return /reason/i.test(t);
}
function Ui(t, e) {
  return Tn(t.key) || /(^|_)item(_key)?$/i.test(t.key) ? !0 : typeof e == "string" && Mn(e);
}
function Hi(t, e) {
  const n = Ti(t.label || Mi(t.key));
  if (Tn(t.key)) {
    const { text: i, title: c } = Ni(String(e));
    return { label: n, value: i, title: c, icon: t.icon };
  }
  const { text: o, title: a } = Oi(Fi(t, e));
  return { label: n, value: o, title: a, icon: t.icon };
}
function se(t, e, n) {
  const o = e;
  if (!t || !o) return [];
  const a = [];
  for (const i of t) {
    if (!i?.key || Ii.has(i.key) || i.role === "subtitle") continue;
    const c = o[i.key];
    c == null || c === "" || i.hidden || i.hide_zero && c === 0 || Ui(i, c) === n && a.push(Hi(i, c));
  }
  return a;
}
function Ie(t) {
  return String(t?.status || "").toLowerCase();
}
function Vi(t) {
  return typeof t == "string" && /\b(completed|succeeded|successfully)\b/i.test(t);
}
function jn(t) {
  const e = Ie(t);
  return e === "completed" || e === "failed";
}
function Me(t) {
  const e = Ie(t);
  return e === "failed" || e === "failing" ? !0 : !!t?.last_error && !Vi(t.last_error);
}
function Fn(t, e) {
  if (e?.code === "unavailable") return { tone: "error", text: "Its module is unavailable. Reinstall its module to use this automation." };
  const n = typeof t?.last_error == "string" ? t.last_error.trim() : "";
  return n ? Me(t) ? { tone: "error", text: n } : { tone: "success", text: n } : null;
}
function On(t, e, n, o) {
  if (o?.code === "unavailable") return { kind: "warn", label: "Unavailable" };
  const a = Li(n);
  if (a) return a;
  if (!t)
    return e ? { kind: "neutral", label: "…" } : { kind: "neutral", label: "Installed" };
  const i = Ie(t);
  return Me(t) ? { kind: "warn", label: i === "failed" ? "Failed" : "Failing" } : i === "completed" ? { kind: "done", label: "Completed" } : i === "paused" || t.enabled === !1 ? { kind: "off", label: "Paused" } : i === "running" ? { kind: "live", label: "Running" } : { kind: "on", label: "Active" };
}
function Bn(t) {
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
function Nn(t, e) {
  const n = (t || []).find((a) => a?.role === "subtitle"), o = n ? e?.[n.key] : void 0;
  return typeof o == "string" ? o.trim() : "";
}
async function Un(t) {
  const e = [], n = /* @__PURE__ */ new Set();
  let o, a, i;
  do {
    const c = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: p } = await xt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${c}`);
    if (!Ei(p)) throw new Error("Invalid automation status response");
    if (e.push(...p.drives), a = p.delivery_failures, p.legacy_adoption) {
      const { state: f, unresolved: d, dependency_blocked: x } = p.legacy_adoption;
      i = { state: f, unresolved: d, dependency_blocked: x };
    }
    if (o = p.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: a, legacy_adoption: i };
}
const Ki = [
  { id: "all", label: "All" },
  { id: "scheduled", label: "Scheduled" },
  { id: "event", label: "Event" },
  { id: "sync", label: "Syncs" },
  { id: "channel", label: "Channels" }
], rn = [
  { id: "all", label: "All statuses" },
  { id: "active", label: "Active" },
  { id: "failing", label: "Failing" },
  { id: "paused", label: "Paused" }
], an = [
  { key: "failing", label: "Needs Attention", showKindChip: !0 },
  { key: "scheduled", label: "Scheduled", showKindChip: !1 },
  { key: "event", label: "Event-Driven & Webhooks", showKindChip: !1 },
  { key: "sync", label: "Data Syncs", showKindChip: !1 },
  { key: "channel", label: "Channel Bots", showKindChip: !1 },
  { key: "other", label: "Automations", showKindChip: !1 }
];
function et(t) {
  return typeof t == "string" ? t.trim() : "";
}
function Gt(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function sn(t) {
  const e = et(t);
  if (e && !/^(?:javascript|data|vbscript):/i.test(e) && (e.startsWith("/") || /^[a-z0-9][a-z0-9/_?#=&.-]*$/i.test(e)))
    return e;
}
function Hn(t, e) {
  const n = et(e?.category).toLowerCase();
  if (n === "data" || n === "sync" || n === "syncs") return "sync";
  if (n === "connections" || n === "channel" || n === "channels") return "channel";
  if (n === "scheduled" || n === "recurring" || n === "schedule") return "scheduled";
  if (n === "event" || n === "events" || n === "webhook" || n === "webhooks") return "event";
  const o = `${et(e?.id)} ${et(e?.title)} ${et(t.type)}`;
  if (/\bsync\b|data[\s_-]?sync/i.test(o)) return "sync";
  if (/channel|responder/i.test(o)) return "channel";
  if (/recurring|schedule|cron/i.test(o)) return "scheduled";
  if (/webhook|event[\s_-]?trigger/i.test(o)) return "event";
  const a = t.drive_status?.drives || [];
  if (a.some((p) => p.source_kind === "collection")) return "sync";
  if (a.some((p) => p.source_kind === "event")) return "event";
  if (a.some((p) => p.source_kind === "timer")) return "scheduled";
  const i = Gt(t.public_state) ? t.public_state : void 0, c = et(i?.schedule_type).toLowerCase();
  return c === "trigger" ? "event" : c === "cron" || c === "interval" || c === "ticker" || i?.next_run_at ? "scheduled" : "other";
}
function qi(t) {
  return t === "warn" ? "failing" : t === "off" ? "paused" : "active";
}
function Vn(t, e) {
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
function Kn(t, e) {
  const n = Gt(t.public_state) ? t.public_state : void 0;
  if (!n) return null;
  const o = Gt(n.flow_summary) ? n.flow_summary : void 0;
  if (o) {
    const p = et(o.source_label || o.source), f = et(o.target_label || o.target);
    if (p && f)
      return {
        source: p,
        target: f,
        targetPath: sn(o.target_path || o.target_url)
      };
  }
  const a = et(n.source_label) || et(n.source_name) || et(n.channel) || e.trim(), i = et(n.agent), c = et(n.target_label) || et(n.target_name) || et(n.destination) || et(n.sink_label) || (i ? `Agent: ${i}` : "");
  return !a || !c ? null : {
    source: a,
    target: c,
    targetPath: sn(n.target_path || n.target_url)
  };
}
function Wi(t) {
  const n = (Gt(t) ? et(t.status || t.state) : et(t)).toLowerCase();
  return n === "ok" || n === "success" || n === "succeeded" || n === "completed" || n === "resolved" ? "ok" : n === "err" || n === "error" || n === "failed" || n === "dead" ? "err" : n === "warn" || n === "warning" || n === "skipped" || n === "retrying" ? "warn" : n === "live" || n === "running" || n === "syncing" ? "live" : n === "idle" || n === "paused" || n === "none" ? "idle" : null;
}
function Gi(t, e) {
  const n = Gt(t.public_state) ? t.public_state : void 0, o = n?.recent_runs;
  if (Array.isArray(o) && o.length > 0) {
    const p = o.slice(-5).map(Wi).filter((f) => f !== null);
    if (p.length > 0) {
      const f = p.filter((m) => m === "ok").length, d = p.includes("live"), x = et(n?.recent_runs_label) || (d ? e.label : e.kind === "off" ? "Paused" : `${f}/${p.length} ok`);
      return { dots: p, label: x };
    }
  }
  const i = !!(ue(t.drive_status).last || n?.last_run_at), c = e.kind === "warn" || (t.drive_status?.delivery_failures?.count || 0) > 0;
  return e.kind === "live" ? { dots: ["ok", "ok", "ok", "ok", "live"], label: e.label } : c ? {
    dots: i ? ["ok", "ok", "ok", "ok", "err"] : ["idle", "idle", "idle", "idle", "err"],
    label: e.label
  } : e.kind === "off" ? {
    dots: i ? ["ok", "ok", "ok", "idle", "idle"] : ["idle", "idle", "idle", "idle", "idle"],
    label: "Paused"
  } : e.kind === "done" ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Completed" } : e.kind === "on" && i ? { dots: ["ok", "ok", "ok", "ok", "ok"], label: "Healthy" } : null;
}
function qn(t) {
  const e = et(t?.category).toLowerCase();
  if (e === "data") return "Data Sync module";
  if (e === "connections") return "Channels module";
  const n = et(t?.title);
  return n ? `${n} module` : "Automation module";
}
function Yi(t, e, n) {
  const o = /* @__PURE__ */ new Map();
  for (const a of an) o.set(a.key, []);
  for (const a of t) {
    const c = e(a).kind === "warn" ? "failing" : n(a);
    (o.get(c) || o.get("other")).push(a);
  }
  return an.map((a) => ({ ...a, items: o.get(a.key) || [] })).filter((a) => a.items.length > 0);
}
const Zi = ["aria-label"], Xi = { class: "kx-drawer-head" }, Ji = { class: "kx-drawer-head-top" }, Qi = { class: "kx-drawer-id" }, ts = { class: "kx-drawer-name" }, es = { class: "kx-drawer-sub" }, ns = { class: "kx-drawer-controls" }, os = {
  class: "kx-drawer-tabs",
  role: "tablist"
}, rs = ["aria-selected", "data-testid", "onClick"], as = { class: "kx-drawer-body" }, is = {
  key: 0,
  class: "kx-dsec"
}, ss = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, ls = { class: "kx-errcard-head" }, us = { class: "kx-errcard-cause" }, ds = {
  key: 1,
  class: "kx-drawer-flow"
}, cs = { class: "kx-flow-chip" }, bs = {
  key: 1,
  class: "kx-flow-target"
}, ps = { class: "kx-dgrid" }, fs = { class: "kx-dfact-k" }, vs = { class: "kx-dfact-v" }, ms = {
  key: 2,
  class: "kx-dsub"
}, gs = { class: "kx-metrics" }, hs = { class: "kx-metric-k" }, ys = ["title"], ks = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, _s = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-config-error-card"
}, xs = { class: "kx-errcard-head" }, ws = { class: "kx-errcard-cause" }, $s = { class: "kx-mod-card" }, Cs = { class: "kx-mod-card-bar" }, Ss = { class: "kx-mod-card-title" }, Ps = { class: "kx-mod-card-source" }, As = {
  key: 1,
  class: "kx-dnote"
}, zs = {
  key: 1,
  class: "kx-mod-card",
  "data-testid": "drawer-execution-identity"
}, Ds = { class: "kx-mod-card-inner" }, Es = {
  key: 2,
  class: "kx-dsec"
}, Ls = { class: "kx-dgrid is-three" }, Rs = { class: "kx-dfact" }, Is = { class: "kx-dfact-v" }, Ms = { class: "kx-dfact" }, Ts = { class: "kx-dfact-v" }, js = { class: "kx-dfact" }, Fs = { class: "kx-dfact-v" }, Os = {
  key: 0,
  class: "kx-dsub"
}, Bs = { class: "kx-drawer-foot" }, Ns = { class: "kx-drawer-foot-right" }, Us = /* @__PURE__ */ Dt({
  __name: "DetailDrawer",
  props: {
    automation: { default: () => ({ id: "" }) },
    type: {},
    initialTab: { default: "overview" },
    busy: { type: Boolean, default: !1 }
  },
  emits: ["close", "action", "recover", "changed", "navigate"],
  setup(t, { emit: e }) {
    const n = t, o = e, a = M(n.initialTab), i = [
      { id: "overview", label: "Overview", icon: "tabler:layout-dashboard" },
      { id: "config", label: "Config", icon: "tabler:settings" },
      { id: "activity", label: "Activity", icon: "tabler:history" }
    ], c = D(() => n.automation.title || n.automation.id), p = D(() => n.automation.icon || n.type?.icon || "tabler:bolt"), f = D(() => n.type?.title || "Automation"), d = D(() => n.automation.public_state), x = D(() => zn(n.type)), m = D(() => En(x.value)), v = D(() => x.value.runNow), k = D(() => x.value.declared.includes("status")), P = M(null);
    let L = 0;
    async function J(O) {
      const A = ++L;
      if (!O || !n.automation.drive_status || n.automation.availability) {
        P.value = null;
        return;
      }
      P.value = n.automation.drive_status;
      const z = await Un(O);
      A === L && n.automation.id === O && (P.value = z);
    }
    Pt(
      () => [n.automation.id, n.automation.drive_status, n.automation.availability],
      ([O]) => {
        J(O).catch((A) => Ce.handleError("other", { message: String(A) }));
      },
      { immediate: !0 }
    );
    const Z = D(() => On(d.value, k.value, P.value, n.automation.availability)), G = D(() => Z.value.kind === "off"), tt = D(() => jn(d.value)), j = D(() => (x.value.declared.includes("pause") || x.value.declared.includes("resume")) && !tt.value), K = D(() => !!v.value && !tt.value), X = D(() => Me(d.value)), nt = D(() => Dn(x.value.declared)), gt = D(() => Vn(Hn(n.automation, n.type), Z.value.kind)), bt = D(() => {
      if (n.automation.availability) return Fn(d.value, n.automation.availability)?.text || "";
      const O = In(P.value);
      if (O) return O;
      const A = typeof d.value?.last_error == "string" ? d.value.last_error.trim() : "";
      return X.value ? A : "";
    }), ot = D(() => Nn(n.type?.public_state_schema?.fields, d.value)), C = D(() => Kn(n.automation, ot.value)), B = D(() => qn(n.type)), H = D(() => {
      const O = [f.value];
      ot.value && O.push(ot.value);
      const A = ue(P.value || n.automation.drive_status);
      return A.last && O.push(`Last ran ${St(A.last, { future: !0 })}`), O.join(" · ");
    }), it = D(() => {
      const O = n.type?.public_state_schema?.fields;
      return [...se(O, d.value, !1), ...se(O, d.value, !0)];
    }), ht = D(() => {
      const O = d.value, A = [];
      ot.value && A.push({ label: "When", value: ot.value });
      const z = Ri(P.value);
      !P.value?.legacy_adoption && O?.next_run_at && !z.some((pt) => pt.label === "Next run") && A.push({ label: "Next run", value: St(O.next_run_at, { future: !0 }) });
      for (const pt of z)
        A.push({ label: pt.label, value: pt.time ? St(pt.value, { future: !0 }) : pt.value });
      return A;
    }), wt = D(() => {
      const O = P.value?.drives.flatMap((z) => typeof z.last_round_at == "string" ? [z.last_round_at] : []) || [], A = P.value?.delivery_failures?.last_error?.at;
      return A && O.push(A), O.sort().at(-1) || d.value?.last_run_at;
    }), h = D(() => P.value?.delivery_failures), R = M(null);
    Pt(() => n.automation.id, () => {
      R.value = null;
    });
    const I = D(() => R.value ? R.value.latest || d.value?.status || "—" : h.value?.count ? "Failed delivery" : d.value?.status || "—"), b = D(() => R.value ? `${R.value.failed}${R.value.more ? "+" : ""}` : String(h.value?.count ?? 0)), F = D(() => {
      const O = h.value?.last_error;
      return O ? `${O.code}: ${O.message}` : d.value?.last_error;
    }), dt = D(() => Re(n.type)), rt = D(() => Sn(n.automation, n.type)), At = D(() => ({ location: Cn(n.type) })), Zt = D(
      () => !n.automation.deleting_at && !n.automation.availability && ((n.automation.access_level || 0) & 8) !== 0
    ), lt = M(!1), $t = M(0), zt = D(
      () => $t.value > 0 ? { "submit-nonce": String($t.value) } : void 0
    );
    function Xt() {
      n.automation.deleting_at || (lt.value = !0);
    }
    function de() {
      !lt.value || !dt.value || n.automation.deleting_at || ($t.value += 1);
    }
    function ce() {
      lt.value = !1, o("changed");
    }
    function be() {
      lt.value = !1, a.value = "overview";
    }
    function pe() {
      C.value?.targetPath && o("navigate", C.value.targetPath);
    }
    const fe = D(() => n.automation.id), ve = D(() => ({ root: fe.value }));
    return Pt(() => [n.automation.id, n.initialTab], ([O, A], [z, pt]) => {
      (O !== z || A !== pt) && (a.value = A, lt.value = !1, $t.value = 0);
    }), (O, A) => (s(), u(W, null, [
      l("div", {
        class: "kx-drawer-scrim",
        onClick: A[0] || (A[0] = (z) => o("close"))
      }),
      l("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": c.value,
        "data-testid": "detail-drawer"
      }, [
        l("header", Xi, [
          l("div", Ji, [
            l("span", {
              class: N(["kx-ficon", `kx-ficon--${gt.value}`])
            }, [
              E(r(T), {
                icon: p.value,
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ], 2),
            l("div", Qi, [
              st((s(), u("div", ts, [
                Q(w(c.value), 1)
              ])), [
                [r(_t)]
              ]),
              st((s(), u("div", es, [
                Q(w(H.value), 1)
              ])), [
                [r(_t)]
              ])
            ]),
            E(r(Y), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: A[1] || (A[1] = (z) => o("close"))
            }, {
              icon: q(({ class: z }) => [
                E(r(T), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: N(z)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ]),
          l("div", ns, [
            E(r(Le), {
              severity: r(Bn)(Z.value.kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: q(() => [
                Z.value.kind === "live" ? (s(), U(r(T), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : $("", !0),
                Q(" " + w(Z.value.label), 1)
              ]),
              _: 1
            }, 8, ["severity"]),
            K.value ? (s(), U(r(Y), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "drawer-run-now",
              "aria-label": `Run ${c.value} now`,
              disabled: !!t.automation.deleting_at || t.busy,
              label: "Run now",
              onClick: A[2] || (A[2] = (z) => !t.automation.deleting_at && o("action", v.value))
            }, {
              icon: q(({ class: z }) => [
                E(r(T), {
                  icon: "tabler:player-play-filled",
                  "aria-hidden": "true",
                  class: N(z)
                }, null, 8, ["class"])
              ]),
              _: 1
            }, 8, ["aria-label", "disabled"])) : $("", !0),
            j.value ? (s(), U(r(Y), {
              key: 1,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${G.value ? "Resume" : "Pause"} ${c.value}`,
              title: G.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at || t.busy,
              label: G.value ? "Resume" : "Pause",
              onClick: A[3] || (A[3] = (z) => !t.automation.deleting_at && o("action", G.value ? "resume" : "pause"))
            }, {
              icon: q(({ class: z }) => [
                E(r(T), {
                  icon: G.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: N(z)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled", "label"])) : $("", !0),
            E(Ln, {
              items: m.value,
              name: c.value,
              disabled: !!t.automation.deleting_at,
              onSelect: A[4] || (A[4] = (z) => !t.automation.deleting_at && o("action", z))
            }, null, 8, ["items", "name", "disabled"])
          ])
        ]),
        l("nav", os, [
          (s(), u(W, null, ut(i, (z) => l("button", {
            key: z.id,
            type: "button",
            role: "tab",
            class: N(["kx-drawer-tab", a.value === z.id && "is-active"]),
            "aria-selected": a.value === z.id,
            "data-testid": `drawer-tab-${z.id}`,
            onClick: (pt) => a.value = z.id
          }, [
            E(r(T), {
              icon: z.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            Q(" " + w(z.label), 1)
          ], 10, rs)), 64))
        ]),
        l("div", as, [
          a.value === "overview" ? (s(), u("section", is, [
            bt.value ? (s(), u("div", ss, [
              l("div", ls, [
                E(r(T), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, w(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", us, w(bt.value), 1),
              nt.value ? (s(), U(r(Y), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: A[5] || (A[5] = (z) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: q(({ class: z }) => [
                  E(r(T), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(z)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            C.value ? (s(), u("div", ds, [
              l("span", cs, w(C.value.source), 1),
              A[12] || (A[12] = l("span", {
                class: "kx-flow-arrow",
                "aria-hidden": "true"
              }, "→", -1)),
              C.value.targetPath ? (s(), u("button", {
                key: 0,
                type: "button",
                class: "kx-flow-target is-link",
                onClick: pe
              }, [
                Q(w(C.value.target) + " ", 1),
                E(r(T), {
                  icon: "tabler:arrow-up-right",
                  "aria-hidden": "true"
                })
              ])) : (s(), u("span", bs, w(C.value.target), 1))
            ])) : $("", !0),
            l("div", ps, [
              (s(!0), u(W, null, ut(ht.value, (z) => (s(), u("div", {
                key: z.label,
                class: "kx-dfact"
              }, [
                l("span", fs, w(z.label), 1),
                st((s(), u("strong", vs, [
                  Q(w(z.value), 1)
                ])), [
                  [r(_t)]
                ])
              ]))), 128))
            ]),
            it.value.length ? (s(), u("div", ms, [
              A[13] || (A[13] = l("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              l("div", gs, [
                (s(!0), u(W, null, ut(it.value, (z) => (s(), u("span", {
                  key: z.label,
                  class: "kx-metric"
                }, [
                  z.icon ? (s(), U(r(T), {
                    key: 0,
                    icon: z.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : $("", !0),
                  l("span", hs, w(z.label), 1),
                  l("span", {
                    class: "kx-metric-v",
                    title: z.title
                  }, w(z.value), 9, ys)
                ]))), 128))
              ])
            ])) : $("", !0)
          ])) : a.value === "config" ? (s(), u("section", ks, [
            bt.value ? (s(), u("div", _s, [
              l("div", xs, [
                E(r(T), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                l("span", null, w(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              l("p", ws, w(bt.value), 1),
              nt.value ? (s(), U(r(Y), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${c.value}`,
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: A[6] || (A[6] = (z) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: q(({ class: z }) => [
                  E(r(T), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: N(z)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : $("", !0)
            ])) : $("", !0),
            l("div", $s, [
              l("div", Cs, [
                l("span", Ss, w(f.value) + " Settings", 1),
                l("span", Ps, w(B.value), 1)
              ]),
              l("div", {
                class: "kx-mod-card-inner",
                onInputCapture: Xt,
                onChangeCapture: Xt
              }, [
                dt.value && !t.automation.deleting_at ? (s(), U(Se, {
                  key: 0,
                  class: "kx-manage-host",
                  tag: dt.value,
                  config: rt.value,
                  meta: At.value,
                  attrs: zt.value,
                  onChange: ce,
                  onClose: be
                }, null, 8, ["tag", "config", "meta", "attrs"])) : (s(), u("div", As, "This automation type declares no settings view."))
              ], 32)
            ]),
            Zt.value ? (s(), u("div", zs, [
              A[14] || (A[14] = l("div", { class: "kx-mod-card-bar" }, [
                l("span", { class: "kx-mod-card-title" }, "Execution Identity"),
                l("span", { class: "kx-mod-card-source" }, "Security")
              ], -1)),
              l("div", Ds, [
                E(Se, {
                  tag: "wc-execution-identity-editor",
                  attrs: ve.value,
                  onChange: A[7] || (A[7] = (z) => o("changed"))
                }, null, 8, ["attrs"])
              ])
            ])) : $("", !0)
          ])) : (s(), u("section", Es, [
            l("div", Ls, [
              l("div", Rs, [
                A[15] || (A[15] = l("span", { class: "kx-dfact-k" }, "Last run", -1)),
                st((s(), u("strong", Is, [
                  Q(w(wt.value ? r(St)(wt.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(_t)]
                ])
              ]),
              l("div", Ms, [
                A[16] || (A[16] = l("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                st((s(), u("strong", Ts, [
                  Q(w(I.value), 1)
                ])), [
                  [r(_t)]
                ])
              ]),
              l("div", js, [
                A[17] || (A[17] = l("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                st((s(), u("strong", Fs, [
                  Q(w(b.value), 1)
                ])), [
                  [r(_t)]
                ])
              ])
            ]),
            typeof F.value == "string" && F.value.trim() ? (s(), u("div", Os, [
              A[18] || (A[18] = l("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              l("p", {
                class: N(["kx-dmsg", X.value || h.value?.count ? "is-err" : "is-ok"])
              }, w(F.value), 3)
            ])) : $("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Ai, {
              key: 1,
              root: t.automation.id,
              onSummary: A[8] || (A[8] = (z) => R.value = z),
              onError: A[9] || (A[9] = (z) => r(Ce).handleError("other", { message: z.message }))
            }, null, 8, ["root"])) : $("", !0)
          ]))
        ]),
        l("footer", Bs, [
          E(r(Y), {
            type: "button",
            severity: "danger",
            outlined: "",
            size: "small",
            "data-testid": "drawer-delete",
            label: "Delete",
            disabled: !!t.automation.deleting_at,
            onClick: A[10] || (A[10] = (z) => !t.automation.deleting_at && o("action", "delete"))
          }, {
            icon: q(({ class: z }) => [
              E(r(T), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(z)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["disabled"]),
          l("div", Ns, [
            E(r(Y), {
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              label: "Close",
              onClick: A[11] || (A[11] = (z) => o("close"))
            }),
            a.value === "config" && dt.value && !t.automation.deleting_at ? (s(), U(r(Y), {
              key: 0,
              type: "button",
              size: "small",
              "data-testid": "drawer-save",
              severity: lt.value ? void 0 : "secondary",
              outlined: !lt.value,
              disabled: !lt.value,
              label: "Save changes",
              onClick: de
            }, null, 8, ["severity", "outlined", "disabled"])) : $("", !0)
          ])
        ])
      ], 8, Zi)
    ], 64));
  }
});
function Hs(t) {
  const e = M(!1), n = M(null), o = M({}), a = M(!1), i = M(!1), c = M(""), p = M(null), f = M(null);
  let d = null;
  const x = M(""), m = D(() => t.types.value.filter(
    (C) => C.installable !== !1 && Object.entries(t.inputPreset.value).every(([B, H]) => {
      const it = C.inputs?.properties?.[B];
      return !!it && (!it.enum || typeof H == "string" && it.enum.includes(H));
    })
  )), v = D(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), k = D(() => n.value ? Bo(n.value).filter(([C]) => !(C in t.inputPreset.value)) : []), P = D(() => {
    const C = x.value.trim().toLowerCase();
    return C ? m.value.filter(
      (B) => (B.title || "").toLowerCase().includes(C) || (B.name || "").toLowerCase().includes(C) || ze(B).toLowerCase().includes(C)
    ) : m.value;
  });
  function L(C) {
    nt(), x.value = "", n.value = C || null, o.value = C ? { ...qe(C), ...t.inputPreset.value } : {}, c.value = "", e.value = !0, ee(tt);
  }
  function J(C) {
    nt(), n.value = C, o.value = { ...qe(C), ...t.inputPreset.value }, c.value = "", ee(tt);
  }
  function Z() {
    nt(), e.value = !1, n.value = null, o.value = {}, c.value = "", i.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function G() {
    !v.value || n.value || ee(() => f.value?.focus({ preventScroll: !0 }));
  }
  async function tt() {
    const C = n.value, B = De(C);
    if (!(!B || !C || !p.value))
      try {
        if (await To(B, { timeoutMs: 8e3 }), n.value?.id !== C.id || !p.value) return;
        const H = document.createElement(B);
        H.setAttribute("type-id", C.id), H.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && H.setAttribute("parent-id", t.effectiveParentId.value), H.setAttribute("embedded", "true"), H.addEventListener("automation-installed", X), H.addEventListener("submit-state", j), p.value.innerHTML = "", p.value.appendChild(H), d = H;
      } catch (H) {
        const it = fa(C);
        c.value = `Failed to load setup UI (${B}${it ? ` at ${it}` : ""}): ` + (H instanceof Error ? H.message : String(H));
      }
  }
  function j(C) {
    i.value = !!C.detail?.saving;
  }
  function K() {
    De(n.value) ? va(d) : ot();
  }
  async function X(C) {
    const B = C.detail;
    if (B?.success === !1) {
      c.value = B?.error || "Could not create the automation.", i.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: B?.id });
      return;
    }
    Z(), await t.reload();
  }
  function nt() {
    d && (d.removeEventListener("automation-installed", X), d.removeEventListener("submit-state", j), d.remove(), d = null), p.value && (p.value.innerHTML = "");
  }
  function gt() {
    const C = t.preferredTypeId.value;
    return C ? m.value.find((B) => B.id === C) : void 0;
  }
  function bt() {
    L(gt());
  }
  async function ot() {
    const C = n.value;
    if (!C) return;
    const B = No(C, o.value);
    if (B) {
      c.value = B;
      return;
    }
    a.value = !0, c.value = "";
    try {
      const { data: H } = await xt.post("/api/v1/automations", {
        type: C.id,
        input: Uo(C, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (H?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: H.id });
          return;
        }
        Z(), await t.reload();
      } else
        c.value = mt({ response: { data: H } }, "install failed");
    } catch (H) {
      c.value = mt(H, "install failed");
    } finally {
      a.value = !1;
    }
  }
  return {
    showTypeCatalog: v,
    installFields: k,
    showInstall: e,
    installType: n,
    installForm: o,
    installing: a,
    customSaving: i,
    installError: c,
    customInstallHost: p,
    installSearchInput: f,
    typeSearch: x,
    filteredTypes: P,
    openInstall: L,
    openPreferredInstall: bt,
    chooseType: J,
    closeInstall: Z,
    focusInstallDialog: G,
    onCreate: K,
    unmountCustomInstallUi: nt
  };
}
function Vs({
  automations: t,
  types: e,
  query: n,
  categoryFilter: o,
  statusFilter: a,
  drawerId: i
}) {
  const c = D(() => {
    const b = {};
    for (const F of e.value) b[F.id] = F;
    return b;
  });
  function p(b) {
    return b.title || b.id;
  }
  function f(b) {
    return b.type ? c.value[b.type] : void 0;
  }
  function d(b) {
    return b.icon ? b.icon : f(b)?.icon || "tabler:bolt";
  }
  function x(b) {
    return An(f(b));
  }
  function m(b, F) {
    return x(b).has(F);
  }
  function v(b) {
    return Pn(x(b));
  }
  function k(b) {
    return En(zn(f(b)));
  }
  function P(b) {
    return Dn(x(b));
  }
  function L(b) {
    return Re(f(b));
  }
  function J(b) {
    return Cn(f(b));
  }
  function Z(b) {
    return b ? Sn(b, f(b)) : {};
  }
  function G(b) {
    return b.public_state;
  }
  function tt(b) {
    return se(f(b)?.public_state_schema?.fields, G(b), !1);
  }
  function j(b) {
    return se(f(b)?.public_state_schema?.fields, G(b), !0);
  }
  function K(b) {
    return jn(G(b));
  }
  function X(b) {
    return Fn(G(b), b.availability);
  }
  function nt(b) {
    return On(G(b), m(b, "status"), b.drive_status, b.availability);
  }
  function gt(b) {
    return nt(b).kind === "off";
  }
  function bt(b) {
    return Nn(f(b)?.public_state_schema?.fields, G(b));
  }
  function ot(b) {
    return Hn(b, f(b));
  }
  function C(b) {
    return Vn(ot(b), nt(b).kind);
  }
  function B(b) {
    return Kn(b, bt(b));
  }
  function H(b) {
    return Gi(b, nt(b));
  }
  function it(b) {
    return qn(f(b));
  }
  const ht = D(() => {
    const b = n.value.trim().toLowerCase(), F = o?.value || "all", dt = a?.value || "all";
    return t.value.filter((rt) => {
      if (F !== "all" && ot(rt) !== F || dt !== "all" && qi(nt(rt).kind) !== dt) return !1;
      if (!b) return !0;
      const At = B(rt);
      return [
        rt.title || "",
        rt.description || "",
        rt.type || "",
        f(rt)?.title || "",
        bt(rt),
        At?.source || "",
        At?.target || ""
      ].join(" ").toLowerCase().includes(b);
    });
  }), wt = D(
    () => Yi(ht.value, nt, ot)
  ), h = D(
    () => t.value.filter((b) => !b.deleting_at && nt(b).kind === "warn")
  ), R = D(() => t.value.find((b) => b.id === i.value) || null), I = D(() => R.value ? f(R.value) : void 0);
  return {
    typeById: c,
    filtered: ht,
    groups: wt,
    failingAutomations: h,
    pretty: p,
    typeFor: f,
    iconFor: d,
    declaredActions: x,
    hasAction: m,
    runNowFor: v,
    actionItemsFor: k,
    recoverFor: P,
    manageTag: L,
    manageLocation: J,
    manageConfig: Z,
    statusFor: G,
    metrics: tt,
    detailMetrics: j,
    isTerminal: K,
    rowMessage: X,
    statusOf: nt,
    isPaused: gt,
    subtitleLine: bt,
    categoryFor: ot,
    toneFor: C,
    flowFor: B,
    healthFor: H,
    moduleSourceFor: it,
    drawerAutomation: R,
    drawerType: I
  };
}
function Ks(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let a = 0;
  const i = /* @__PURE__ */ new Map();
  function c(m, v) {
    const k = v.meta, P = t.value.find((L) => L.id === m);
    P && (P.public_state = { ...P.public_state || {}, ...k }, typeof k.title == "string" && (P.title = k.title), typeof k.comment == "string" && (P.description = k.comment), p(m).catch((L) => Ce.handleError("other", { message: String(L) })));
  }
  async function p(m) {
    if (!t.value.some((L) => L.id === m && L.drive_status)) return;
    const v = Symbol(m);
    i.set(m, v);
    const k = await Un(m);
    if (i.get(m) !== v) return;
    i.delete(m);
    const P = t.value.find((L) => L.id === m);
    P && (P.drive_status = k);
  }
  function f(m) {
    const v = {};
    for (const k of e(m)?.public_state_schema?.fields || [])
      k?.key && k.type && (v[k.key] = k.type);
    return v;
  }
  function d() {
    a++, o.clear(), i.clear();
    for (const m of n.values()) m();
    n.clear();
  }
  function x() {
    const m = new Set(t.value.map((k) => k.id).filter(Boolean));
    for (const [k, P] of n)
      m.has(k) || (P(), n.delete(k), i.delete(k));
    const v = a;
    for (const k of m) {
      if (n.has(k) || o.has(k)) continue;
      o.add(k);
      const P = t.value.find((J) => J.id === k), L = wr(k, (J) => c(k, J), P ? f(P) : void 0);
      if (o.delete(k), !!L) {
        if (v !== a || !t.value.some((J) => J.id === k)) {
          L();
          continue;
        }
        n.set(k, L);
      }
    }
  }
  return { syncRealtimeSubscriptions: x, clearRealtimeSubscriptions: d, refreshDriveStatus: p };
}
function qs() {
  let t = 0;
  return () => {
    const e = ++t;
    return () => e === t;
  };
}
function Ws({ automations: t, types: e, loading: n, error: o, parentId: a, syncRealtimeSubscriptions: i }) {
  async function c() {
    try {
      const { data: x } = await xt.get("/api/v1/automations/types");
      e.value = x?.success ? x.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const p = qs();
  async function f() {
    const x = p();
    n.value = !0, o.value = "";
    try {
      const { data: m } = await xt.get("/api/v1/automations", { params: { class: "automation", parent_id: a() } });
      if (!m?.success) throw new Error(mt(m?.error, "failed to load automations"));
      if (!x()) return;
      t.value = m.automations || [], i();
    } catch (m) {
      if (!x()) return;
      i(), o.value = mt(m, "failed to load automations");
    } finally {
      x() && (n.value = !1);
    }
  }
  async function d() {
    await c(), await f();
  }
  return { fetchTypes: c, fetchAutomations: f, reload: d };
}
function Gs(t, e, n) {
  async function o(a) {
    t.value = a.id, e.value = "";
    try {
      const { data: i } = await xt.get(`/api/v1/automations/${encodeURIComponent(a.id)}/export`);
      if (!i?.success || !i.artifact)
        throw new Error(i?.error?.message || i?.error || "Automation export failed.");
      const c = n(a).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", p = new Blob([`${JSON.stringify(i.artifact, null, 2)}
`], { type: "application/json" }), f = URL.createObjectURL(p), d = document.createElement("a");
      d.href = f, d.download = `${c}.automation.json`, document.body.appendChild(d), d.click(), d.remove(), URL.revokeObjectURL(f);
    } catch (i) {
      e.value = mt(i, "Automation export failed.");
    } finally {
      t.value = "";
    }
  }
  return { exportAutomation: o };
}
const Ys = {
  key: 0,
  class: "kx-head kx-topbar"
}, Zs = {
  key: 0,
  class: "kx-tb-brand"
}, Xs = { class: "kx-head-icon" }, Js = {
  class: "kx-tb-count",
  "data-testid": "automations-count"
}, Qs = {
  key: 1,
  class: "kx-seg",
  role: "tablist",
  "aria-label": "Filter automations by category"
}, tl = ["aria-selected", "data-testid", "onClick"], el = { class: "kx-tb-filters" }, nl = { class: "kx-search kx-search-bar" }, ol = ["aria-expanded"], rl = {
  class: "kx-menu-panel kx-status-menu",
  role: "listbox",
  "aria-label": "Status filter"
}, al = ["aria-selected", "data-testid", "onClick"], il = { class: "kx-head-actions" }, sl = {
  key: 1,
  class: "kx-err kx-page-err"
}, ll = {
  key: 0,
  class: "kx-attn-banner",
  "data-testid": "needs-attention-banner"
}, ul = { class: "kx-attn-left" }, dl = { class: "kx-attn-ico" }, cl = { class: "kx-attn-txt" }, bl = { class: "kx-attn-actions" }, pl = {
  key: 1,
  class: "kx-loading"
}, fl = {
  key: 2,
  class: "kx-empty"
}, vl = { class: "kx-empty-ico" }, ml = {
  key: 3,
  class: "kx-empty"
}, gl = {
  key: 4,
  class: "kx-groups"
}, hl = ["data-testid"], yl = ["aria-expanded", "onClick"], kl = { class: "kx-group-title" }, _l = { class: "kx-group-count" }, xl = {
  key: 0,
  class: "kx-group-rows"
}, wl = ["aria-label", "disabled", "onClick"], $l = { class: "kx-id" }, Cl = { class: "kx-title-line" }, Sl = ["title"], Pl = {
  key: 0,
  class: "kx-kind-badge"
}, Al = {
  key: 0,
  class: "kx-flow-pill"
}, zl = { class: "kx-flow-chip" }, Dl = ["href", "onClick"], El = {
  key: 1,
  class: "kx-flow-target"
}, Ll = {
  key: 1,
  class: "kx-sub"
}, Rl = { key: 0 }, Il = { class: "kx-health" }, Ml = {
  key: 0,
  class: "kx-spark-line"
}, Tl = {
  class: "kx-spark-dots",
  title: "Recent runs",
  "aria-hidden": "true"
}, jl = { class: "kx-spark-rate" }, Fl = {
  key: 1,
  class: "kx-timing"
}, Ol = { class: "kx-controls" }, Bl = { class: "kx-status-slot" }, Nl = { class: "kx-actions" }, Ul = {
  key: 0,
  class: "kx-rowfoot"
}, Hl = ["title"], Vl = { class: "kx-modal-head-icon" }, Kl = { class: "kx-modal-head-text" }, ql = { class: "kx-modal-head-title" }, Wl = { class: "kx-modal-head-sub" }, Gl = { class: "kx-modal-body" }, Yl = { class: "kx-modal-body" }, Zl = {
  key: 0,
  class: "kx-delopts"
}, Xl = ["onUpdate:modelValue"], Jl = { class: "kx-delopt-copy" }, Ql = { class: "kx-delopt-t" }, tu = {
  key: 0,
  class: "kx-delopt-d"
}, eu = {
  key: 1,
  class: "kx-err inline",
  role: "alert",
  "data-testid": "automations-delete-error"
}, nu = /* @__PURE__ */ Dt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), a = M(!1), i = M(""), c = M(""), p = M("all"), f = M("all"), d = M(!1), x = M(null), m = M({}), v = M(""), k = /* @__PURE__ */ new Map(), P = M(""), L = M(""), J = M("overview"), Z = M(!1);
    let G = null;
    function tt(g) {
      Z.value = g.matches;
    }
    const j = M(null), K = M(!1);
    function X() {
      const g = j.value;
      if (!g) {
        K.value = !1;
        return;
      }
      K.value = g.scrollHeight - g.clientHeight - g.scrollTop > 4;
    }
    const nt = Vs({
      automations: n,
      types: o,
      query: c,
      categoryFilter: p,
      statusFilter: f,
      drawerId: L
    }), {
      filtered: gt,
      groups: bt,
      failingAutomations: ot,
      pretty: C,
      typeFor: B,
      iconFor: H,
      hasAction: it,
      runNowFor: ht,
      actionItemsFor: wt,
      recoverFor: h,
      metrics: R,
      detailMetrics: I,
      isTerminal: b,
      rowMessage: F,
      statusOf: dt,
      isPaused: rt,
      subtitleLine: At,
      toneFor: Zt,
      flowFor: lt,
      healthFor: $t,
      drawerAutomation: zt,
      drawerType: Xt
    } = nt, de = Ks(n, B), { syncRealtimeSubscriptions: ce, clearRealtimeSubscriptions: be, refreshDriveStatus: pe } = de, fe = Gs(P, i, C), { exportAutomation: ve } = fe, O = Co(), A = So(), z = D(() => O.value?.mode === "create"), pt = D(() => O.value?.mode === "component"), Wn = Ho(O), Te = D(() => String(O.value?.componentId || "").trim()), me = D(() => pa(O.value?.route)), je = D(() => me.value?.typeId || String(O.value?.typeId || "").trim()), Gn = D(() => Te.value || Wn.value), Yn = Ws({
      automations: n,
      types: o,
      loading: a,
      error: i,
      parentId: () => Te.value || void 0,
      syncRealtimeSubscriptions: ce
    }), { fetchAutomations: Tt, reload: Fe } = Yn, jt = Hs({
      types: o,
      createMode: z,
      componentMode: pt,
      effectiveParentId: Gn,
      preferredTypeId: je,
      inputPreset: D(() => me.value?.input ?? gn(O.value?.input)),
      emitHost: (g, _) => A(g, _),
      reload: () => Fe()
    });
    Pt([me, () => o.value.some((g) => g.id === je.value)], ([g, _]) => {
      g && _ && jt.openPreferredInstall();
    }, { immediate: !0 });
    const yt = M(null), Jt = M({}), Ft = M(!1), Et = M(""), Ct = M(null);
    function Zn(g) {
      Ct.value = g;
    }
    function Oe() {
      Ct.value = null;
    }
    function Xn(g) {
      const _ = g?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: g ? C(g) : ""
      };
    }
    const Jn = D(
      () => rn.find((g) => g.id === f.value)?.label || "All statuses"
    );
    function Qn(g) {
      f.value = g, d.value = !1;
    }
    function to(g) {
      m.value = { ...m.value, [g]: !m.value[g] };
    }
    function Be(g) {
      g && A("navigate", { path: g });
    }
    const ge = D(() => ot.value[0] || null), eo = D(() => {
      const g = ge.value;
      if (!g) return "";
      const _ = F(g)?.text || In(g.drive_status);
      return _ ? `${C(g)} — ${_}` : C(g);
    });
    function no() {
      return c.value.trim().length > 0 || p.value !== "all" || f.value !== "all";
    }
    function oo() {
      c.value = "", p.value = "all", f.value = "all";
    }
    function Ne(g) {
      const _ = ue(g.drive_status), S = [];
      return _.last && S.push(`last ran ${St(_.last, { future: !0 })}`), _.next && S.push(`next ${St(_.next, { future: !0 })}`), S.join(" · ");
    }
    function Ue(g, _) {
      if (!g.deleting_at)
        switch (_) {
          case "reconfigure":
            he(g, "config");
            break;
          case "share":
            Zn(g);
            break;
          case "export":
            ve(g);
            break;
          case "delete":
            Ve(g);
            break;
          default:
            Qt(g, _);
        }
    }
    function He(g) {
      if (g.deleting_at) return;
      const _ = h(g);
      _ && Qt(g, _);
    }
    function he(g, _ = "overview") {
      J.value = _, L.value = g.id, Tt();
    }
    function ro() {
      L.value = "";
    }
    function ao(g) {
      const _ = zt.value;
      _ && Ue(_, g);
    }
    function io() {
      const g = zt.value;
      g && He(g);
    }
    async function Qt(g, _) {
      if (g.deleting_at || v.value) return;
      v.value = g.id, i.value = "";
      const S = B(g)?.controls?.some((ct) => ct.name === _) === !0, y = `${g.id}:${_}`, at = S ? k.get(y) || crypto.randomUUID() : "";
      S && k.set(y, at);
      try {
        const { data: ct } = await xt.post(
          `/api/v1/automations/${g.id}/actions/${_}`,
          S ? { request_id: at } : {}
        );
        if (!ct?.success) {
          i.value = mt({ response: { data: ct } }, `${_} failed`);
          return;
        }
        if (S && ct.result?.state === "succeeded" && k.delete(y), ct.result && typeof ct.result == "object") {
          const { success: ke, ...bo } = ct.result;
          g.public_state = { ...g.public_state || {}, ...bo };
        }
        if (g.drive_status?.drives?.length)
          await pe(g.id);
        else if (_ === "pause" || _ === "resume") {
          const ke = typeof ct.result?.paused == "boolean" ? ct.result.paused : _ === "pause";
          g.public_state = {
            ...g.public_state || {},
            enabled: !ke,
            status: ct.result?.status || (ke ? "paused" : "active")
          };
        }
      } catch (ct) {
        i.value = mt(ct, `${_} failed`);
      } finally {
        v.value = "";
      }
    }
    async function so(g) {
      await Qt(g, rt(g) ? "resume" : "pause");
    }
    async function lo(g) {
      const _ = ht(g);
      _ && await Qt(g, _);
    }
    function Ve(g) {
      yt.value = g, Et.value = "";
      const _ = B(g), S = {};
      for (const y of _?.delete_options || []) S[y.key] = !!y.default;
      Jt.value = S;
    }
    function ye(g) {
      return g ? B(g)?.delete_options || [] : [];
    }
    async function uo() {
      const g = yt.value;
      if (g) {
        Ft.value = !0, Et.value = "";
        try {
          const S = ye(g).length ? { options: { ...Jt.value } } : {}, { data: y } = await xt.delete(`/api/v1/automations/${g.id}`, { data: S });
          y?.success ? (L.value === g.id && (L.value = ""), co(g.id, y), yt.value = null, await Tt()) : Et.value = mt({ response: { data: y } }, "failed to delete automation");
        } catch (_) {
          Et.value = mt(_, "failed to delete automation");
        } finally {
          Ft.value = !1;
        }
      }
    }
    Pt(gt, () => {
      ee(X);
    }), Lo(() => {
      typeof window < "u" && typeof window.matchMedia == "function" && (G = window.matchMedia("(max-width: 760px)"), tt(G), G.addEventListener?.("change", tt)), X(), window.addEventListener("resize", X);
    }), Po(async () => {
      try {
        await Fe(), z.value && jt.openPreferredInstall();
      } catch (g) {
        i.value = mt(g, "host API unavailable");
      }
    }), Ee(() => {
      G?.removeEventListener?.("change", tt), window.removeEventListener("resize", X), jt.unmountCustomInstallUi(), be();
    });
    const { acceptDeletion: co } = $r(n, (g) => g.id, void 0, Tt);
    return (g, _) => (s(), u("div", {
      class: N(["kx", { "has-more-below": K.value }])
    }, [
      z.value ? $("", !0) : (s(), u("header", Ys, [
        pt.value ? $("", !0) : (s(), u("div", Zs, [
          l("div", Xs, [
            E(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[8] || (_[8] = l("h1", { class: "kx-head-title" }, "Automations", -1)),
          l("span", Js, w(r(gt).length), 1)
        ])),
        pt.value ? $("", !0) : (s(), u("div", Qs, [
          (s(!0), u(W, null, ut(r(Ki), (S) => (s(), u("button", {
            key: S.id,
            type: "button",
            role: "tab",
            class: N(["kx-seg-btn", { "is-active": p.value === S.id }]),
            "aria-selected": p.value === S.id,
            "data-testid": `cat-tab-${S.id}`,
            onClick: (y) => p.value = S.id
          }, w(S.label), 11, tl))), 128))
        ])),
        _[9] || (_[9] = l("div", { class: "kx-tb-spacer" }, null, -1)),
        l("div", el, [
          l("div", nl, [
            E(r(T), {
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
              [$e, c.value]
            ])
          ]),
          l("span", {
            ref_key: "statusTrigger",
            ref: x,
            class: "kx-status-filter"
          }, [
            l("button", {
              type: "button",
              class: N(["kx-select-btn", { "is-active": d.value || f.value !== "all" }]),
              "aria-haspopup": "listbox",
              "aria-expanded": d.value,
              "aria-label": "Filter by status",
              "data-testid": "status-filter-trigger",
              onClick: _[1] || (_[1] = (S) => d.value = !d.value)
            }, [
              l("span", null, w(Jn.value), 1),
              E(r(T), {
                icon: "tabler:chevron-down",
                class: "kx-select-chev",
                "aria-hidden": "true"
              })
            ], 10, ol),
            E(mn, {
              open: d.value,
              "onUpdate:open": _[2] || (_[2] = (S) => d.value = S),
              anchor: x.value,
              align: "right",
              width: 164,
              gap: 6
            }, {
              default: q(() => [
                l("div", rl, [
                  (s(!0), u(W, null, ut(r(rn), (S) => (s(), u("button", {
                    key: S.id,
                    type: "button",
                    role: "option",
                    class: N(["kx-status-opt", { "is-selected": f.value === S.id }]),
                    "aria-selected": f.value === S.id,
                    "data-testid": `status-opt-${S.id}`,
                    onClick: (y) => Qn(S.id)
                  }, [
                    l("span", null, w(S.label), 1),
                    f.value === S.id ? (s(), U(r(T), {
                      key: 0,
                      icon: "tabler:check",
                      class: "kx-status-opt-check",
                      "aria-hidden": "true"
                    })) : $("", !0)
                  ], 10, al))), 128))
                ])
              ]),
              _: 1
            }, 8, ["open", "anchor"])
          ], 512)
        ]),
        l("div", il, [
          E(r(Y), {
            type: "button",
            "data-testid": "automations-add",
            class: "kx-add-btn",
            label: Z.value ? "Add" : "Add automation",
            "aria-label": "Add automation",
            onClick: _[3] || (_[3] = (S) => r(jt).openPreferredInstall())
          }, {
            icon: q(({ class: S }) => [
              E(r(T), {
                icon: "tabler:plus",
                class: N(S),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["label"])
        ])
      ])),
      !z.value && i.value ? (s(), u("div", sl, w(i.value), 1)) : $("", !0),
      z.value ? $("", !0) : (s(), u("div", {
        key: 2,
        ref_key: "scrollContainer",
        ref: j,
        class: "kx-body",
        onScroll: X
      }, [
        r(ot).length > 0 && f.value !== "paused" ? (s(), u("div", ll, [
          l("div", ul, [
            l("span", dl, [
              E(r(T), {
                icon: "tabler:alert-circle",
                "aria-hidden": "true"
              })
            ]),
            l("div", cl, [
              l("strong", null, w(r(ot).length) + " automation" + w(r(ot).length === 1 ? "" : "s") + " need" + w(r(ot).length === 1 ? "s" : "") + " attention: ", 1),
              l("span", null, w(eo.value), 1)
            ])
          ]),
          l("div", bl, [
            ge.value ? (s(), U(r(Y), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "data-testid": "attn-inspect",
              label: "Inspect & Fix",
              onClick: _[4] || (_[4] = (S) => he(ge.value, "config"))
            })) : $("", !0)
          ])
        ])) : $("", !0),
        a.value && !n.value.length ? (s(), u("div", pl, [
          E(r(T), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[10] || (_[10] = Q(" Loading… ", -1))
        ])) : n.value.length ? r(gt).length ? (s(), u("div", gl, [
          (s(!0), u(W, null, ut(r(bt), (S) => (s(), u("section", {
            key: S.key,
            class: "kx-group",
            "data-testid": `group-${S.key}`
          }, [
            l("button", {
              type: "button",
              class: "kx-group-head",
              "aria-expanded": !m.value[S.key],
              onClick: (y) => to(S.key)
            }, [
              E(r(T), {
                icon: m.value[S.key] ? "tabler:chevron-right" : "tabler:chevron-down",
                class: "kx-group-chev",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              l("span", kl, w(S.label), 1),
              l("span", _l, w(S.items.length), 1),
              _[15] || (_[15] = l("span", {
                class: "kx-group-line",
                "aria-hidden": "true"
              }, null, -1))
            ], 8, yl),
            m.value[S.key] ? $("", !0) : (s(), u("div", xl, [
              (s(!0), u(W, null, ut(S.items, (y) => (s(), u("div", {
                key: y.id,
                class: N(["kx-row", { "is-open": L.value === y.id, "is-failing": r(dt)(y).kind === "warn" }])
              }, [
                l("button", {
                  type: "button",
                  class: "kx-open",
                  "aria-label": `Open ${r(C)(y)} details`,
                  disabled: !!y.deleting_at,
                  onClick: (at) => !y.deleting_at && he(y, "overview")
                }, [
                  l("span", {
                    class: N(["kx-ficon", `kx-ficon--${r(Zt)(y)}`])
                  }, [
                    E(r(T), {
                      icon: r(H)(y),
                      "aria-hidden": "true"
                    }, null, 8, ["icon"])
                  ], 2),
                  l("span", $l, [
                    l("span", Cl, [
                      l("span", {
                        class: "kx-name",
                        title: r(C)(y)
                      }, w(r(C)(y)), 9, Sl),
                      S.showKindChip ? (s(), u("span", Pl, w(r(B)(y)?.title || "Automation"), 1)) : $("", !0)
                    ]),
                    r(lt)(y) ? (s(), u("span", Al, [
                      l("span", zl, w(r(lt)(y).source), 1),
                      _[16] || (_[16] = l("span", {
                        class: "kx-flow-arrow",
                        "aria-hidden": "true"
                      }, "→", -1)),
                      r(lt)(y).targetPath ? (s(), u("a", {
                        key: 0,
                        class: "kx-flow-target is-link",
                        href: r(lt)(y).targetPath,
                        onClick: te((at) => Be(r(lt)(y).targetPath), ["stop", "prevent"])
                      }, [
                        Q(w(r(lt)(y).target) + " ", 1),
                        E(r(T), {
                          icon: "tabler:arrow-up-right",
                          "aria-hidden": "true"
                        })
                      ], 8, Dl)) : (s(), u("span", El, w(r(lt)(y).target), 1))
                    ])) : (s(), u("span", Ll, [
                      l("span", null, w(r(B)(y)?.title || "Automation"), 1),
                      r(At)(y) ? (s(), u("span", Rl, " · " + w(r(At)(y)), 1)) : $("", !0)
                    ]))
                  ])
                ], 8, wl),
                l("div", Il, [
                  r($t)(y) ? (s(), u("div", Ml, [
                    l("span", Tl, [
                      (s(!0), u(W, null, ut(r($t)(y).dots, (at, ct) => (s(), u("span", {
                        key: ct,
                        class: N(["kx-spark-dot", `kx-spark-dot--${at}`])
                      }, null, 2))), 128))
                    ]),
                    l("span", jl, w(r($t)(y).label), 1)
                  ])) : $("", !0),
                  Ne(y) ? (s(), u("div", Fl, w(Ne(y)), 1)) : $("", !0)
                ]),
                l("div", Ol, [
                  l("div", Bl, [
                    E(r(Le), {
                      severity: r(Bn)(r(dt)(y).kind),
                      class: "kx-badge kx-tag-sm"
                    }, {
                      default: q(() => [
                        r(dt)(y).kind === "live" ? (s(), U(r(T), {
                          key: 0,
                          icon: "tabler:loader-2",
                          class: "spin",
                          "aria-hidden": "true"
                        })) : $("", !0),
                        Q(" " + w(r(dt)(y).label), 1)
                      ]),
                      _: 2
                    }, 1032, ["severity"])
                  ]),
                  l("div", Nl, [
                    r(ht)(y) && !r(rt)(y) && !r(b)(y) ? (s(), U(r(Y), {
                      key: 0,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      class: "kx-run-btn",
                      "data-testid": "row-run-now",
                      disabled: !!y.deleting_at || v.value === y.id,
                      "aria-label": `Run ${r(C)(y)} now`,
                      title: "Run now",
                      label: "Run",
                      onClick: (at) => lo(y)
                    }, {
                      icon: q(({ class: at }) => [
                        E(r(T), {
                          icon: "tabler:player-play-filled",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["disabled", "aria-label", "onClick"])) : $("", !0),
                    (r(it)(y, "pause") || r(it)(y, "resume")) && !r(b)(y) ? (s(), U(r(Y), {
                      key: 1,
                      type: "button",
                      severity: "secondary",
                      outlined: "",
                      size: "small",
                      disabled: !!y.deleting_at || v.value === y.id,
                      "aria-label": `${r(rt)(y) ? "Resume" : "Pause"} ${r(C)(y)}`,
                      title: r(rt)(y) ? "Resume" : "Pause",
                      label: r(rt)(y) ? "Resume" : void 0,
                      onClick: (at) => so(y)
                    }, {
                      icon: q(({ class: at }) => [
                        E(r(T), {
                          icon: r(rt)(y) ? "tabler:player-play-filled" : "tabler:player-pause",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["icon", "class"])
                      ]),
                      _: 2
                    }, 1032, ["disabled", "aria-label", "title", "label", "onClick"])) : $("", !0),
                    E(Ln, {
                      items: r(wt)(y),
                      name: r(C)(y),
                      busy: !!y.deleting_at || v.value === y.id,
                      onSelect: (at) => Ue(y, at)
                    }, null, 8, ["items", "name", "busy", "onSelect"])
                  ])
                ]),
                y.deleting_at || r(F)(y) || r(I)(y).length || r(R)(y).length ? (s(), u("div", Ul, [
                  E(gr, {
                    state: y,
                    onRetry: (at) => Ve(y)
                  }, null, 8, ["state", "onRetry"]),
                  r(F)(y) ? (s(), u("div", {
                    key: 0,
                    class: N(["kx-rowmsg", `kx-rowmsg-${r(F)(y)?.tone}`])
                  }, [
                    E(r(T), {
                      icon: r(F)(y)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                      "aria-hidden": "true"
                    }, null, 8, ["icon"]),
                    l("span", {
                      class: "kx-rowmsg-txt",
                      title: r(F)(y)?.text
                    }, w(r(F)(y)?.text), 9, Hl),
                    r(F)(y)?.tone === "error" && r(h)(y) ? (s(), U(r(Y), {
                      key: 0,
                      type: "button",
                      severity: "danger",
                      outlined: "",
                      size: "small",
                      class: "kx-recover",
                      "data-testid": "row-recover",
                      "aria-label": `Recover ${r(C)(y)}`,
                      disabled: !!y.deleting_at || v.value === y.id,
                      label: "Recover",
                      onClick: (at) => He(y)
                    }, {
                      icon: q(({ class: at }) => [
                        E(r(T), {
                          icon: "tabler:rotate-clockwise-2",
                          "aria-hidden": "true",
                          class: N(at)
                        }, null, 8, ["class"])
                      ]),
                      _: 1
                    }, 8, ["aria-label", "disabled", "onClick"])) : $("", !0)
                  ], 2)) : $("", !0),
                  E(Xa, {
                    face: r(R)(y),
                    detail: r(I)(y)
                  }, null, 8, ["face", "detail"])
                ])) : $("", !0)
              ], 2))), 128))
            ]))
          ], 8, hl))), 128))
        ])) : (s(), u("div", ml, [
          _[13] || (_[13] = l("div", { class: "kx-empty-title" }, "No matches", -1)),
          _[14] || (_[14] = l("div", { class: "kx-empty-sub" }, "No automations match the current filters.", -1)),
          no() ? (s(), U(r(Y), {
            key: 0,
            type: "button",
            severity: "secondary",
            outlined: "",
            size: "small",
            label: "Reset filters",
            onClick: oo
          })) : $("", !0)
        ])) : (s(), u("div", fl, [
          l("div", vl, [
            E(r(T), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[11] || (_[11] = l("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[12] || (_[12] = l("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1))
        ]))
      ], 544)),
      r(zt) ? (s(), U(Us, {
        key: 3,
        automation: r(zt),
        type: r(Xt),
        "initial-tab": J.value,
        busy: v.value === r(zt).id,
        onClose: ro,
        onAction: ao,
        onRecover: io,
        onChanged: r(Tt),
        onNavigate: Be
      }, null, 8, ["automation", "type", "initial-tab", "busy", "onChanged"])) : $("", !0),
      E(Ha, {
        flow: r(jt),
        "component-mode": pt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      Ct.value ? (s(), U(r(ie), {
        key: 4,
        visible: !!Ct.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(C)(Ct.value)}`,
        "onUpdate:visible": _[5] || (_[5] = (S) => {
          S || Oe();
        })
      }, {
        header: q(() => [
          l("span", Vl, [
            E(r(T), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          l("span", Kl, [
            l("span", ql, "Share " + w(r(C)(Ct.value)), 1),
            st((s(), u("span", Wl, [
              Q(w(r(B)(Ct.value)?.title || "Automation"), 1)
            ])), [
              [r(_t)]
            ])
          ])
        ]),
        default: q(() => [
          l("div", Gl, [
            E(Se, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: Xn(Ct.value),
              onClose: Oe,
              onChange: r(Tt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : $("", !0),
      yt.value ? (s(), U(r(ie), {
        key: 5,
        visible: !!yt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": _[7] || (_[7] = (S) => {
          S || (yt.value = null);
        })
      }, {
        footer: q(() => [
          E(r(Y), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Ft.value,
            onClick: _[6] || (_[6] = (S) => yt.value = null)
          }, null, 8, ["disabled"]),
          E(r(Y), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Ft.value,
            disabled: Ft.value,
            onClick: uo
          }, {
            icon: q(({ class: S }) => [
              E(r(T), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: N(S)
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: q(() => [
          l("div", Yl, [
            l("p", null, [
              _[17] || (_[17] = Q(" Delete ", -1)),
              l("strong", null, w(r(C)(yt.value)), 1),
              _[18] || (_[18] = Q("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            ye(yt.value).length ? (s(), u("div", Zl, [
              (s(!0), u(W, null, ut(ye(yt.value), (S) => (s(), u("label", {
                key: S.key,
                class: "kx-delopt"
              }, [
                st(l("input", {
                  "onUpdate:modelValue": (y) => Jt.value[S.key] = y,
                  type: "checkbox"
                }, null, 8, Xl), [
                  [fn, Jt.value[S.key]]
                ]),
                l("span", Jl, [
                  l("span", Ql, w(S.title || S.key), 1),
                  S.description ? (s(), u("span", tu, w(S.description), 1)) : $("", !0)
                ])
              ]))), 128))
            ])) : $("", !0),
            Et.value ? (s(), u("div", eu, w(Et.value), 1)) : $("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : $("", !0)
    ], 2));
  }
}), bu = {
  rootComponent: nu,
  plugins: [Ao]
};
export {
  bu as mountConfig
};
//# sourceMappingURL=lazy-mount-BdWWHTXu.js.map
