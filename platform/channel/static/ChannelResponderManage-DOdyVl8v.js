import { openBlock as i, createElementBlock as u, mergeProps as w, renderSlot as F, createTextVNode as g, toDisplayString as m, resolveComponent as q, resolveDirective as Et, withDirectives as x, createBlock as st, resolveDynamicComponent as Ft, withCtx as qt, createCommentVNode as v, normalizeClass as kt, defineComponent as Dt, computed as I, ref as s, onMounted as Jt, watch as Kt, withModifiers as ct, createElementVNode as r, createVNode as k, unref as E, Fragment as h, vModelText as M, renderList as Wt, vModelCheckbox as Qt } from "vue";
import { Icon as xt } from "@iconify/vue";
import { B as zt, b as Pt, s as Gt, c as $t, f as et, R as Ht, u as Xt, a as Yt } from "./wc-runtime-Vcu3yWjv.js";
import { b as Zt, a as tn, s as nn, _ as on, e as wt } from "./advancedChanges-CQ6eQgE-.js";
import { loadByTagName as bt, api as ot } from "@wippy-fe/proxy";
var en = `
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
`, rn = {
  root: function(e) {
    var a = e.props, l = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Gt(a.value) && String(a.value).length === 1,
      "p-badge-dot": Pt(a.value) && !l.$slots.default,
      "p-badge-sm": a.size === "small",
      "p-badge-lg": a.size === "large",
      "p-badge-xl": a.size === "xlarge",
      "p-badge-info": a.severity === "info",
      "p-badge-success": a.severity === "success",
      "p-badge-warn": a.severity === "warn",
      "p-badge-danger": a.severity === "danger",
      "p-badge-secondary": a.severity === "secondary",
      "p-badge-contrast": a.severity === "contrast"
    }];
  }
}, an = zt.extend({
  name: "badge",
  style: en,
  classes: rn
}), ln = {
  name: "BaseBadge",
  extends: $t,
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
  style: an,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function D(n) {
  "@babel/helpers - typeof";
  return D = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, D(n);
}
function St(n, e, a) {
  return (e = dn(e)) in n ? Object.defineProperty(n, e, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : n[e] = a, n;
}
function dn(n) {
  var e = un(n, "string");
  return D(e) == "symbol" ? e : e + "";
}
function un(n, e) {
  if (D(n) != "object" || !n) return n;
  var a = n[Symbol.toPrimitive];
  if (a !== void 0) {
    var l = a.call(n, e);
    if (D(l) != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(n);
}
var Ct = {
  name: "Badge",
  extends: ln,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return et(St(St({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, sn = ["data-p"];
function cn(n, e, a, l, rt, f) {
  return i(), u("span", w({
    class: n.cx("root"),
    "data-p": f.dataP
  }, n.ptmi("root")), [F(n.$slots, "default", {}, function() {
    return [g(m(n.value), 1)];
  })], 16, sn);
}
Ct.render = cn;
var bn = `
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
function J(n) {
  "@babel/helpers - typeof";
  return J = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, J(n);
}
function y(n, e, a) {
  return (e = pn(e)) in n ? Object.defineProperty(n, e, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : n[e] = a, n;
}
function pn(n) {
  var e = gn(n, "string");
  return J(e) == "symbol" ? e : e + "";
}
function gn(n, e) {
  if (J(n) != "object" || !n) return n;
  var a = n[Symbol.toPrimitive];
  if (a !== void 0) {
    var l = a.call(n, e);
    if (J(l) != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(n);
}
var vn = {
  root: function(e) {
    var a = e.instance, l = e.props;
    return ["p-button p-component", y(y(y(y(y(y(y(y(y({
      "p-button-icon-only": a.hasIcon && !l.label && !l.badge,
      "p-button-vertical": (l.iconPos === "top" || l.iconPos === "bottom") && l.label,
      "p-button-loading": l.loading,
      "p-button-link": l.link || l.variant === "link"
    }, "p-button-".concat(l.severity), l.severity), "p-button-raised", l.raised), "p-button-rounded", l.rounded), "p-button-text", l.text || l.variant === "text"), "p-button-outlined", l.outlined || l.variant === "outlined"), "p-button-sm", l.size === "small"), "p-button-lg", l.size === "large"), "p-button-plain", l.plain), "p-button-fluid", a.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var a = e.props;
    return ["p-button-icon", y({}, "p-button-icon-".concat(a.iconPos), a.label)];
  },
  label: "p-button-label"
}, fn = zt.extend({
  name: "button",
  style: bn,
  classes: vn
}), hn = {
  name: "BaseButton",
  extends: $t,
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
  style: fn,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function K(n) {
  "@babel/helpers - typeof";
  return K = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, K(n);
}
function p(n, e, a) {
  return (e = yn(e)) in n ? Object.defineProperty(n, e, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : n[e] = a, n;
}
function yn(n) {
  var e = mn(n, "string");
  return K(e) == "symbol" ? e : e + "";
}
function mn(n, e) {
  if (K(n) != "object" || !n) return n;
  var a = n[Symbol.toPrimitive];
  if (a !== void 0) {
    var l = a.call(n, e);
    if (K(l) != "object") return l;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(n);
}
var pt = {
  name: "Button",
  extends: hn,
  inheritAttrs: !1,
  inject: {
    $pcFluid: {
      default: null
    }
  },
  methods: {
    getPTOptions: function(e) {
      var a = e === "root" ? this.ptmi : this.ptm;
      return a(e, {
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
      return w(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Pt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return et(p(p(p(p(p(p(p(p(p(p({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return et(p(p({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return et(p(p({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Zt,
    Badge: Ct
  },
  directives: {
    ripple: Ht
  }
}, kn = ["data-p"], xn = ["data-p"];
function wn(n, e, a, l, rt, f) {
  var C = q("SpinnerIcon"), A = q("Badge"), at = Et("ripple");
  return n.asChild ? F(n.$slots, "default", {
    key: 1,
    class: kt(n.cx("root")),
    a11yAttrs: f.a11yAttrs
  }) : x((i(), st(Ft(n.as), w({
    key: 0,
    class: n.cx("root"),
    "data-p": f.dataP
  }, f.attrs), {
    default: qt(function() {
      return [F(n.$slots, "default", {}, function() {
        return [n.loading ? F(n.$slots, "loadingicon", w({
          key: 0,
          class: [n.cx("loadingIcon"), n.cx("icon")]
        }, n.ptm("loadingIcon")), function() {
          return [n.loadingIcon ? (i(), u("span", w({
            key: 0,
            class: [n.cx("loadingIcon"), n.cx("icon"), n.loadingIcon]
          }, n.ptm("loadingIcon")), null, 16)) : (i(), st(C, w({
            key: 1,
            class: [n.cx("loadingIcon"), n.cx("icon")],
            spin: ""
          }, n.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : F(n.$slots, "icon", w({
          key: 1,
          class: [n.cx("icon")]
        }, n.ptm("icon")), function() {
          return [n.icon ? (i(), u("span", w({
            key: 0,
            class: [n.cx("icon"), n.icon, n.iconClass],
            "data-p": f.dataIconP
          }, n.ptm("icon")), null, 16, kn)) : v("", !0)];
        }), n.label ? (i(), u("span", w({
          key: 2,
          class: n.cx("label")
        }, n.ptm("label"), {
          "data-p": f.dataLabelP
        }), m(n.label), 17, xn)) : v("", !0), n.badge ? (i(), st(A, {
          key: 3,
          value: n.badge,
          class: kt(n.badgeClass),
          severity: n.badgeSeverity,
          unstyled: n.unstyled,
          pt: n.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : v("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[at]]);
}
pt.render = wn;
const Sn = { class: "kx-cr-head" }, zn = { class: "kx-cr-ico" }, Pn = { class: "kx-cr-title" }, $n = { class: "kx-id" }, Cn = {
  key: 0,
  class: "kx-note"
}, An = { class: "kx-field" }, _n = { class: "kx-field" }, In = {
  class: "kx-input kx-input-ro",
  role: "textbox",
  "aria-readonly": "true"
}, Mn = { class: "kx-id" }, Bn = { class: "kx-field" }, Nn = { class: "kx-field" }, jn = { class: "kx-adv" }, Tn = {
  key: 0,
  class: "kx-adv-badge kx-tag-sm"
}, On = {
  key: 0,
  class: "kx-adv-body"
}, Un = { class: "kx-field" }, Vn = {
  key: 0,
  class: "kx-field"
}, Ln = {
  key: 1,
  class: "kx-field"
}, Rn = {
  key: 2,
  class: "kx-field"
}, En = { class: "kx-field" }, Fn = { class: "kx-field-lbl" }, qn = {
  key: 0,
  class: "kx-id"
}, Dn = { class: "kx-field" }, Jn = { class: "kx-check kx-check-control" }, Kn = { class: "kx-field" }, Wn = { class: "kx-inline-control kx-inline-control-standalone" }, Qn = {
  key: 2,
  class: "kx-error"
}, Gn = { class: "kx-actions" }, no = /* @__PURE__ */ Dt({
  __name: "ChannelResponderManage",
  setup(n) {
    function e(o) {
      return (o.title || "").trim() || "Unknown capability";
    }
    async function a(o, t) {
      const c = t ? { parent_id: t } : {}, { data: b } = await ot.post(`/api/v1/connections/${encodeURIComponent(o)}/discover_resources`, c);
      return Array.isArray(b?.items) ? b.items : [];
    }
    async function l(o, t, c) {
      for (const b of c)
        if (String(b.id ?? "") === t) return String(b.label || "").trim() || null;
      for (const b of c) {
        const $ = String(b.id ?? "");
        if (!$ || b.selectable === !0 || b.drillable !== !0) continue;
        const d = await l(o, t, await a(o, $));
        if (d) return d;
      }
      return null;
    }
    async function rt(o, t) {
      if (!o || !t) return null;
      try {
        return await l(o, t, await a(o));
      } catch {
        return null;
      }
    }
    const f = Xt(), C = Yt(), A = I(() => {
      const o = [f.value.config, f.value.value];
      for (const t of o) {
        if (t && typeof t == "object" && typeof t.id == "string")
          return String(t.id);
        if (typeof t == "string")
          try {
            const c = JSON.parse(t);
            if (c && typeof c.id == "string") return c.id;
          } catch {
          }
      }
      return "";
    });
    function at() {
      const o = f.value.config;
      return o && typeof o == "object" && !Array.isArray(o) ? o : {};
    }
    function At() {
      const o = at().automation;
      return o && typeof o == "object" && !Array.isArray(o) ? o : {};
    }
    const j = s(!0), W = s(!1), S = s(""), T = s(""), lt = s(""), _ = s(""), dt = s(""), it = s(""), Q = s(!1), G = I(() => lt.value || it.value), B = s(""), ut = s(""), gt = s(!1), z = s([]), P = s({}), H = s([]), O = s(""), N = s(!0), U = s(120), V = s(10), L = s("immediate"), _t = [
      { label: "Immediate", value: "immediate" },
      { label: "Lazy", value: "lazy" }
    ], X = s(8), Y = s("class:fast"), Z = s("Only reply when the accumulated channel messages are relevant to the agent. Ignore noise, acknowledgements, and unrelated chatter."), tt = s(""), R = s(!1), It = I(() => H.value.filter((o) => !!o.web_component && z.value.includes(o.id))), nt = I(() => L.value === "lazy"), vt = I(() => tn({
      lazy: nt.value,
      traits: z.value,
      context: O.value,
      rotateAfterIdle: N.value,
      idleMinutes: U.value,
      runtimeIdleMinutes: V.value
    })), ft = I(() => T.value.trim() ? B.value ? "" : "An agent is required." : "Name is required."), ht = I(() => !ft.value);
    function Mt(o) {
      const t = o.detail, c = t && Array.isArray(t.selected) ? t.selected.map(String) : [], b = t && Array.isArray(t.labels) ? t.labels.map(String) : [];
      B.value = c[0] || "", ut.value = (b[0] || "").trim();
    }
    async function yt(o) {
      if (!o.length) {
        H.value = [];
        return;
      }
      try {
        const { data: t } = await ot.get(`/api/v1/agents/traits?ids=${o.map(encodeURIComponent).join(",")}`);
        H.value = t?.traits || [];
      } catch (t) {
        H.value = [], C("error", { message: "failed to load capabilities", error: t });
      }
    }
    function Bt(o) {
      const t = o.detail, c = t && Array.isArray(t.selected) ? t.selected.map(String) : [];
      z.value = c;
      const b = {};
      for (const $ of c) $ in P.value && (b[$] = P.value[$]);
      P.value = b, yt(c);
    }
    function Nt(o, t) {
      P.value = { ...P.value, [o]: t };
    }
    function jt() {
      const o = {};
      for (const t of z.value) {
        const c = P.value[t];
        c && typeof c == "object" && (o[t] = c);
      }
      return o;
    }
    async function Tt() {
      if (!(lt.value || !dt.value || !_.value)) {
        Q.value = !0;
        try {
          it.value = await rt(dt.value, _.value) || "";
        } finally {
          Q.value = !1;
        }
      }
    }
    function Ot(o, t) {
      T.value = String(o.title || At().title || ""), lt.value = String(o.channel_name || t.channel || ""), _.value = String(o.channel_id || ""), dt.value = String(o.connection_id || ""), it.value = "", Tt(), B.value = String(o.agent_id || ""), ut.value = String(o.agent_name || t.agent || ""), gt.value = o.paused === !0, z.value = Array.isArray(o.traits) ? o.traits.map(String) : [], P.value = o.trait_contexts && typeof o.trait_contexts == "object" ? o.trait_contexts : {}, O.value = String(o.context || ""), N.value = o.session_policy?.rotate_after_idle !== !1, U.value = Math.max(1, Math.min(43200, Number(o.session_policy?.idle_seconds || 7200) / 60)), V.value = Math.max(1, Math.min(1440, Number(o.session_policy?.runtime_idle_seconds || 600) / 60)), L.value = o.response_policy?.mode === "lazy" ? "lazy" : "immediate", X.value = Math.max(1, Math.min(120, Math.floor(Number(o.response_policy?.wait_seconds) || 8))), Y.value = String(o.response_policy?.assessor_model || "class:fast"), Z.value = String(o.response_policy?.prompt || "Only reply when the accumulated channel messages are relevant to the agent. Ignore noise, acknowledgements, and unrelated chatter."), tt.value = String(o.system_prompt || ""), R.value = !1, yt(z.value);
    }
    async function mt() {
      if (!A.value) {
        S.value = "Automation id is required.", j.value = !1;
        return;
      }
      j.value = !0, S.value = "";
      try {
        const { data: o } = await ot.post(`/api/v1/automations/${encodeURIComponent(A.value)}/actions/read_config`, {}), t = o?.result?.state || {}, c = o?.result?.public_state || {};
        Ot(t, c);
      } catch (o) {
        S.value = wt(o, "failed to load responder");
      } finally {
        j.value = !1;
      }
    }
    async function Ut() {
      if (!ht.value) {
        S.value = ft.value;
        return;
      }
      W.value = !0, S.value = "";
      try {
        const o = {
          title: T.value.trim(),
          agent_id: B.value,
          agent_name: ut.value,
          target: "channel",
          traits: [...z.value],
          trait_contexts: jt(),
          context: O.value.trim(),
          session_policy: {
            rotate_after_idle: N.value,
            idle_seconds: Math.max(60, Math.min(2592e3, Math.floor((Number(U.value) || 120) * 60))),
            runtime_idle_seconds: Math.max(60, Math.min(86400, Math.floor((Number(V.value) || 10) * 60)))
          },
          response_policy: {
            mode: L.value,
            wait_seconds: Math.max(1, Math.min(120, Math.floor(Number(X.value) || 8))),
            assessor_model: Y.value || "class:fast",
            prompt: Z.value.trim()
          },
          system_prompt: tt.value.trim()
        }, { data: t } = await ot.post(`/api/v1/automations/${encodeURIComponent(A.value)}/actions/configure`, { input: o });
        C("change", { id: A.value, state: t?.result?.state }), C("close", {});
      } catch (o) {
        const t = wt(o, "save failed");
        S.value = t, C("error", { message: t, error: o });
      } finally {
        W.value = !1;
      }
    }
    function Vt() {
      C("close", {});
    }
    Jt(() => {
      bt("wc-agent-picker", { timeoutMs: 8e3 }).catch(() => {
      }), bt("wc-model-picker", { timeoutMs: 8e3 }).catch(() => {
      }), bt("wc-multiselect", { timeoutMs: 8e3 }).catch(() => {
      }), mt();
    }), Kt(A, mt);
    function Lt(o) {
      Y.value = String(o.detail || "class:fast");
    }
    return (o, t) => {
      const c = q("wc-agent-picker"), b = q("wc-model-picker"), $ = q("wc-multiselect");
      return i(), u("form", {
        class: "kx-cr",
        onSubmit: ct(Ut, ["prevent"])
      }, [
        r("div", Sn, [
          r("span", zn, [
            k(E(xt), {
              icon: "tabler:message-2-bolt",
              "aria-hidden": "true"
            })
          ]),
          r("div", Pn, [
            t[13] || (t[13] = r("h2", null, "Channel responder", -1)),
            r("span", null, [
              G.value ? (i(), u(h, { key: 0 }, [
                g(m(G.value), 1)
              ], 64)) : Q.value ? (i(), u(h, { key: 1 }, [
                g("Resolving…")
              ], 64)) : _.value ? (i(), u(h, { key: 2 }, [
                t[12] || (t[12] = g("Unknown channel", -1)),
                r("span", $n, m(_.value), 1)
              ], 64)) : (i(), u(h, { key: 3 }, [
                g("Channel")
              ], 64)),
              gt.value ? (i(), u(h, { key: 4 }, [
                g(" · paused")
              ], 64)) : v("", !0)
            ])
          ])
        ]),
        j.value ? (i(), u("div", Cn, "Loading responder settings…")) : (i(), u(h, { key: 1 }, [
          r("label", An, [
            t[14] || (t[14] = r("span", { class: "kx-field-lbl" }, "Name", -1)),
            x(r("input", {
              "onUpdate:modelValue": t[0] || (t[0] = (d) => T.value = d),
              class: "kx-input",
              type: "text",
              placeholder: "Support channel responder"
            }, null, 512), [
              [M, T.value]
            ])
          ]),
          r("label", _n, [
            t[16] || (t[16] = r("span", { class: "kx-field-lbl" }, "Channel", -1)),
            r("div", In, [
              G.value ? (i(), u(h, { key: 0 }, [
                g(m(G.value), 1)
              ], 64)) : Q.value ? (i(), u(h, { key: 1 }, [
                g("Resolving…")
              ], 64)) : _.value ? (i(), u(h, { key: 2 }, [
                t[15] || (t[15] = g("Unknown channel", -1)),
                r("span", Mn, m(_.value), 1)
              ], 64)) : (i(), u(h, { key: 3 }, [
                g("Channel")
              ], 64))
            ])
          ]),
          r("div", Bn, [
            t[17] || (t[17] = r("span", { class: "kx-field-lbl" }, "Agent", -1)),
            k(c, {
              placeholder: "Pick an agent…",
              multi: "false",
              selected: B.value ? JSON.stringify([B.value]) : "[]",
              onChange: Mt
            }, null, 8, ["selected"])
          ]),
          r("label", Nn, [
            t[18] || (t[18] = r("span", { class: "kx-field-lbl" }, "System prompt", -1)),
            x(r("textarea", {
              "onUpdate:modelValue": t[1] || (t[1] = (d) => tt.value = d),
              class: "kx-input kx-textarea kx-textarea-lg",
              rows: "7",
              placeholder: "Instructions applied to every channel turn."
            }, null, 512), [
              [M, tt.value]
            ])
          ]),
          r("div", jn, [
            r("button", {
              type: "button",
              class: "kx-adv-toggle",
              onClick: t[2] || (t[2] = (d) => R.value = !R.value)
            }, [
              k(E(xt), {
                icon: R.value ? "tabler:chevron-down" : "tabler:chevron-right",
                "aria-hidden": "true"
              }, null, 8, ["icon"]),
              t[19] || (t[19] = g(" Advanced ", -1)),
              vt.value ? (i(), u("span", Tn, m(vt.value) + " changed", 1)) : v("", !0)
            ]),
            R.value ? (i(), u("div", On, [
              r("div", Un, [
                t[20] || (t[20] = r("span", { class: "kx-field-lbl" }, "Response mode", -1)),
                k(E(nn), {
                  modelValue: L.value,
                  "onUpdate:modelValue": t[3] || (t[3] = (d) => L.value = d),
                  class: "kx-select",
                  options: _t,
                  "option-label": "label",
                  "option-value": "value",
                  "aria-label": "Response mode"
                }, null, 8, ["modelValue"])
              ]),
              nt.value ? (i(), u("label", Vn, [
                t[21] || (t[21] = r("span", { class: "kx-field-lbl" }, "Quiet window seconds", -1)),
                x(r("input", {
                  "onUpdate:modelValue": t[4] || (t[4] = (d) => X.value = d),
                  class: "kx-input",
                  type: "number",
                  min: "1",
                  max: "120",
                  step: "1"
                }, null, 512), [
                  [
                    M,
                    X.value,
                    void 0,
                    { number: !0 }
                  ]
                ])
              ])) : v("", !0),
              nt.value ? (i(), u("div", Ln, [
                t[22] || (t[22] = r("span", { class: "kx-field-lbl" }, "Assessment model", -1)),
                k(b, {
                  value: Y.value,
                  capability: "generate",
                  onSelect: Lt
                }, null, 8, ["value"])
              ])) : v("", !0),
              nt.value ? (i(), u("label", Rn, [
                t[23] || (t[23] = r("span", { class: "kx-field-lbl" }, "Lazy response prompt", -1)),
                x(r("textarea", {
                  "onUpdate:modelValue": t[5] || (t[5] = (d) => Z.value = d),
                  class: "kx-input kx-textarea",
                  rows: "4",
                  placeholder: "Tell the responder when to stay quiet and when to answer."
                }, null, 512), [
                  [M, Z.value]
                ])
              ])) : v("", !0),
              r("div", En, [
                t[24] || (t[24] = r("span", { class: "kx-field-lbl" }, "Additional capabilities", -1)),
                k($, {
                  source: "/api/v1/agents/traits",
                  "response-key": "traits",
                  "label-key": "title",
                  "desc-key": "description",
                  placeholder: "Add capabilities on top of the agent's own…",
                  selected: JSON.stringify(z.value),
                  onChange: Bt
                }, null, 8, ["selected"])
              ]),
              (i(!0), u(h, null, Wt(It.value, (d) => (i(), u("div", {
                key: d.id,
                class: "kx-field kx-trait-cfg"
              }, [
                r("span", Fn, [
                  g(m(e(d)), 1),
                  d.title?.trim() ? v("", !0) : (i(), u("span", qn, m(d.id), 1))
                ]),
                k(on, {
                  tag: d.web_component || "",
                  config: P.value[d.id] || {},
                  provider: d.provider,
                  onChange: (Rt) => Nt(d.id, Rt)
                }, null, 8, ["tag", "config", "provider", "onChange"])
              ]))), 128)),
              r("label", Dn, [
                t[25] || (t[25] = r("span", { class: "kx-field-lbl" }, "Additional prompt context", -1)),
                x(r("textarea", {
                  "onUpdate:modelValue": t[6] || (t[6] = (d) => O.value = d),
                  class: "kx-input kx-textarea",
                  rows: "3",
                  placeholder: "Stable prompt context for every reply in this channel."
                }, null, 512), [
                  [M, O.value]
                ])
              ]),
              r("label", Jn, [
                x(r("input", {
                  "onUpdate:modelValue": t[7] || (t[7] = (d) => N.value = d),
                  type: "checkbox"
                }, null, 512), [
                  [Qt, N.value]
                ]),
                r("span", null, [
                  t[28] || (t[28] = r("strong", null, "Start a new chat after quiet time", -1)),
                  t[29] || (t[29] = r("small", null, "When the channel is quiet for the selected time, the next message starts a fresh chat history.", -1)),
                  N.value ? (i(), u("span", {
                    key: 0,
                    class: "kx-inline-control",
                    onClick: t[10] || (t[10] = ct(() => {
                    }, ["stop"]))
                  }, [
                    t[26] || (t[26] = r("span", null, "After", -1)),
                    x(r("input", {
                      "onUpdate:modelValue": t[8] || (t[8] = (d) => U.value = d),
                      class: "kx-input kx-number-sm",
                      type: "number",
                      min: "1",
                      max: "43200",
                      step: "1",
                      onClick: t[9] || (t[9] = ct(() => {
                      }, ["stop"]))
                    }, null, 512), [
                      [
                        M,
                        U.value,
                        void 0,
                        { number: !0 }
                      ]
                    ]),
                    t[27] || (t[27] = r("span", null, "minutes", -1))
                  ])) : v("", !0)
                ])
              ]),
              r("label", Kn, [
                t[31] || (t[31] = r("span", { class: "kx-field-lbl" }, "Stop idle responder after", -1)),
                r("span", Wn, [
                  x(r("input", {
                    "onUpdate:modelValue": t[11] || (t[11] = (d) => V.value = d),
                    class: "kx-input kx-number-sm",
                    type: "number",
                    min: "1",
                    max: "1440",
                    step: "1"
                  }, null, 512), [
                    [
                      M,
                      V.value,
                      void 0,
                      { number: !0 }
                    ]
                  ]),
                  t[30] || (t[30] = r("span", null, "minutes without activity", -1))
                ]),
                t[32] || (t[32] = r("small", { class: "kx-field-help" }, "Ends the live responder process; the next channel message starts it again.", -1))
              ])
            ])) : v("", !0)
          ])
        ], 64)),
        S.value ? (i(), u("div", Qn, m(S.value), 1)) : v("", !0),
        r("div", Gn, [
          k(E(pt), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            onClick: Vt
          }),
          k(E(pt), {
            type: "submit",
            label: "Save",
            loading: W.value,
            disabled: j.value || W.value || !ht.value
          }, null, 8, ["loading", "disabled"])
        ])
      ], 32);
    };
  }
});
export {
  no as default
};
//# sourceMappingURL=ChannelResponderManage-DOdyVl8v.js.map
