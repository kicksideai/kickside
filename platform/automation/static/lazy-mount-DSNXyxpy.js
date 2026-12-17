import { B as Pt, b as Be, s as Fe, c as Nt, f as Ct, R as Ne, d as Ue, L as Rn, e as $t, v as At, g as Mn, U as jn, I as Se, h as Tn, r as He, i as On, j as Bn, k as Fn, C as Nn, m as Un, S as Hn, _ as Vn, x as re, n as Kn, u as qn, a as Wn, o as Yn, P as Zn } from "./wc-runtime-CFU5M_Nd.js";
import { openBlock as s, createElementBlock as l, mergeProps as O, renderSlot as at, createTextVNode as V, toDisplayString as $, resolveComponent as Kt, resolveDirective as Ve, withDirectives as W, createBlock as U, resolveDynamicComponent as qt, withCtx as F, createCommentVNode as w, normalizeClass as q, createElementVNode as c, defineComponent as kt, computed as E, withModifiers as ae, Fragment as Y, createVNode as z, unref as r, watch as ht, onBeforeUnmount as me, Transition as Gn, isRef as Xn, vModelText as ue, renderList as dt, vModelCheckbox as Ke, vModelDynamic as Jn, ref as M, nextTick as ie } from "vue";
import { s as Qn, a as to, b as eo } from "./index-BSqkwqpC.js";
import { on as qe, api as vt, host as de, loadByTagName as no } from "@wippy-fe/proxy";
import { Icon as j } from "@iconify/vue";
import { e as ut, _ as Wt } from "./WcMount.vue_vue_type_script_setup_true_lang-DeFg3QZK.js";
import { i as We, a as oo, e as ro, b as ao, f as io, d as Pe, v as so, c as lo, u as uo } from "./install-form-6s2z0ljk.js";
import { _ as co } from "./AnchoredPanel.vue_vue_type_script_setup_true_lang-BLGE3vC0.js";
import { r as bo } from "./principals-Bury5BH3.js";
const Et = "data-kx-cut-title";
function po(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function se(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && po(t))
    t.hasAttribute(Et) || t.setAttribute(Et, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(Et)) {
    const o = t.getAttribute(Et) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(Et);
  }
}
const nt = {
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
var fo = `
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
`, mo = {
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
}, go = Pt.extend({
  name: "badge",
  style: fo,
  classes: mo
}), vo = {
  name: "BaseBadge",
  extends: Nt,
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
  style: go,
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
function ze(t, e, n) {
  return (e = ho(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ho(t) {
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
  extends: vo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Ct(ze(ze({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ko = ["data-p"];
function xo(t, e, n, o, i, a) {
  return s(), l("span", O({
    class: t.cx("root"),
    "data-p": a.dataP
  }, t.ptmi("root")), [at(t.$slots, "default", {}, function() {
    return [V($(t.value), 1)];
  })], 16, ko);
}
Ye.render = xo;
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
function ft(t, e, n) {
  return (e = wo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function wo(t) {
  var e = $o(t, "string");
  return jt(e) == "symbol" ? e : e + "";
}
function $o(t, e) {
  if (jt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (jt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Co = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", ft(ft(ft(ft(ft(ft(ft(ft(ft({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", ft({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, So = Pt.extend({
  name: "button",
  style: _o,
  classes: Co
}), Po = {
  name: "BaseButton",
  extends: Nt,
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
  style: So,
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
function rt(t, e, n) {
  return (e = zo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function zo(t) {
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
var et = {
  name: "Button",
  extends: Po,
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
      return Ct(rt(rt(rt(rt(rt(rt(rt(rt(rt(rt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Ct(rt(rt({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Ct(rt(rt({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Qn,
    Badge: Ye
  },
  directives: {
    ripple: Ne
  }
}, Ao = ["data-p"], Eo = ["data-p"];
function Io(t, e, n, o, i, a) {
  var g = Kt("SpinnerIcon"), f = Kt("Badge"), x = Ve("ripple");
  return t.asChild ? at(t.$slots, "default", {
    key: 1,
    class: q(t.cx("root")),
    a11yAttrs: a.a11yAttrs
  }) : W((s(), U(qt(t.as), O({
    key: 0,
    class: t.cx("root"),
    "data-p": a.dataP
  }, a.attrs), {
    default: F(function() {
      return [at(t.$slots, "default", {}, function() {
        return [t.loading ? at(t.$slots, "loadingicon", O({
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
        }) : at(t.$slots, "icon", O({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (s(), l("span", O({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": a.dataIconP
          }, t.ptm("icon")), null, 16, Ao)) : w("", !0)];
        }), t.label ? (s(), l("span", O({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": a.dataLabelP
        }), $(t.label), 17, Eo)) : w("", !0), t.badge ? (s(), U(f, {
          key: 3,
          value: t.badge,
          class: q(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : w("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[x]]);
}
et.render = Io;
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
`, Ro = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Mo = Pt.extend({
  name: "progressspinner",
  style: Lo,
  classes: Ro
}), jo = {
  name: "BaseProgressSpinner",
  extends: Nt,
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
  style: Mo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ze = {
  name: "ProgressSpinner",
  extends: jo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, To = ["fill", "stroke-width"];
function Oo(t, e, n, o, i, a) {
  return s(), l("div", O({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(s(), l("svg", O({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: a.svgStyle
  }, t.ptm("spin")), [c("circle", O({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, To)], 16))], 16);
}
Ze.render = Oo;
const Bo = { key: 0 }, Fo = /* @__PURE__ */ kt({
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
      n.value ? (s(), l(Y, { key: 0 }, [
        c("span", null, [
          i[3] || (i[3] = V("Deletion failed", -1)),
          t.state.deletion_job?.last_error ? (s(), l("span", Bo, ": " + $(t.state.deletion_job.last_error), 1)) : w("", !0)
        ]),
        z(r(et), {
          label: "Retry deletion",
          severity: "secondary",
          size: "small",
          outlined: "",
          onClick: i[0] || (i[0] = ae((a) => o.$emit("retry"), ["stop"]))
        })
      ], 64)) : (s(), l(Y, { key: 1 }, [
        z(r(Ze), {
          class: "component-deletion-spinner",
          "aria-label": "Deletion in progress"
        }),
        i[4] || (i[4] = c("span", null, "Deleting…", -1))
      ], 64))
    ], 32)) : w("", !0);
  }
});
function It(t) {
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
  const o = It(t) ? t : {}, i = [
    o,
    It(o.data) ? o.data : null,
    It(o.payload) ? o.payload : null,
    It(o.detail) ? o.detail : null
  ].filter(Boolean);
  for (const a of i) {
    if (a.event !== "component.meta.changed" && a.event !== "component.deleting" && a.event !== "component.deleted") continue;
    const g = String(a.component_id || ""), f = String(o.topic || a.topic || "");
    if (e === void 0) {
      if (!g && (!f.startsWith("component.") || f === "component.")) continue;
    } else if (g && g !== e || !g && f !== `component.${e}`) continue;
    const x = g || e || f.slice(10);
    return a.event === "component.deleting" && typeof a.deletion_job_id == "string" && a.deletion_job_id ? { event: a.event, component_id: x, deletion_job_id: a.deletion_job_id } : a.event !== "component.meta.changed" ? { event: a.event, component_id: x } : {
      event: "component.meta.changed",
      component_id: x,
      meta: Uo(It(a.meta) ? a.meta : {}, n),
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
    const h = t.value.find((B) => e(B) === b), m = a.get(b), d = y?.job_id || m?.state.deletion_job_id || h?.deletion_job_id, C = m ? m.state.deletion_job_id : h?.deleting_at ? h.deletion_job_id : void 0;
    if ((m || h?.deleting_at) && d === C || d && m?.superseded.has(d)) return;
    const P = {
      deleting_at: m?.state.deleting_at || h?.deleting_at || (/* @__PURE__ */ new Date()).toISOString(),
      deletion_job_id: d
    }, K = new Set(m?.superseded);
    for (const B of [m?.state.deletion_job_id, h?.deletion_job_id])
      B && B !== d && K.add(B);
    a.set(b, { state: P, superseded: K }), h && (Object.assign(h, P), h.deletion_job = void 0);
  }
  const f = ht(() => t.value, (b, y = []) => {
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
  }, { immediate: !0 }), x = qe("@message", (b) => {
    const y = Vo(b);
    if (!y) return;
    const h = t.value.find((m) => e(m) === y.component_id);
    y.event === "component.deleted" ? (h && !i.has(y.component_id) && o?.(y.component_id), i.add(y.component_id), a.delete(y.component_id), t.value = t.value.filter((m) => e(m) !== y.component_id)) : h && g(y.component_id, { job_id: y.deletion_job_id });
  });
  return me(() => {
    f(), typeof x == "function" && x();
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
  return s(), l("svg", O({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Wo(e[0] || (e[0] = [c("path", {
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
  return s(), l("svg", O({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Qo(e[0] || (e[0] = [c("path", {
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
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(x) {
          if (x.type === "childList" && !e.contains(document.activeElement)) {
            var b = function(h) {
              var m = Se(h) ? Se(h, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? h : At(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : At(h);
              return Fe(m) ? m : h.nextSibling && b(h.nextSibling);
            };
            $t(b(x.nextSibling));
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
        value: Ae(Ae({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, i = o.autoFocusSelector, a = i === void 0 ? "" : i, g = o.firstFocusableSelector, f = g === void 0 ? "" : g, x = o.autoFocus, b = x === void 0 ? !1 : x, y = At(e, "[autofocus]".concat(this.getComputedSelector(a)));
      b && !y && (y = At(e, this.getComputedSelector(f))), $t(y);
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
      var o = this, i = n.value || {}, a = i.tabIndex, g = a === void 0 ? 0 : a, f = i.firstFocusableSelector, x = f === void 0 ? "" : f, b = i.lastFocusableSelector, y = b === void 0 ? "" : b, h = function(P) {
        return jn("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: g,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(o)
        });
      }, m = h(this.onFirstHiddenElementFocus), d = h(this.onLastHiddenElementFocus);
      m.$_pfocustrap_lasthiddenfocusableelement = d, m.$_pfocustrap_focusableselector = x, m.setAttribute("data-pc-section", "firstfocusableelement"), d.$_pfocustrap_firsthiddenfocusableelement = m, d.$_pfocustrap_focusableselector = y, d.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(m), e.append(d);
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
  extends: Nt,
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
          var o = Fn(e.container), i = Nn(e.container), a = n.pageX - e.lastPageX, g = n.pageY - e.lastPageY, f = e.container.getBoundingClientRect(), x = f.left + a, b = f.top + g, y = Un(), h = getComputedStyle(e.container), m = parseFloat(h.marginLeft), d = parseFloat(h.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (x >= e.minX && x + o < y.width && (e.lastPageX = n.pageX, e.container.style.left = x - m + "px"), b >= e.minY && b + i < y.height && (e.lastPageY = n.pageY, e.container.style.top = b - d + "px")) : (e.lastPageX = n.pageX, e.container.style.left = x - m + "px", e.lastPageY = n.pageY, e.container.style.top = b - d + "px");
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
    ripple: Ne,
    focustrap: dr
  },
  components: {
    Button: et,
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
  var e = hr(t, "string");
  return Bt(e) == "symbol" ? e : e + "";
}
function hr(t, e) {
  if (Bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var yr = ["data-p"], kr = ["aria-labelledby", "aria-modal", "data-p"], xr = ["id"], _r = ["data-p"];
function wr(t, e, n, o, i, a) {
  var g = Kt("Button"), f = Kt("Portal"), x = Ve("focustrap");
  return s(), U(f, {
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
      }, t.ptm("mask")), [z(Gn, O({
        name: "p-dialog",
        onEnter: a.onEnter,
        onAfterEnter: a.onAfterEnter,
        onBeforeLeave: a.onBeforeLeave,
        onLeave: a.onLeave,
        onAfterLeave: a.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: F(function() {
          return [t.visible ? W((s(), l("div", O({
            key: 0,
            ref: a.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": a.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": a.dataP
          }, t.ptmi("root")), [t.$slots.container ? at(t.$slots, "container", {
            key: 0,
            closeCallback: a.close,
            maximizeCallback: function(y) {
              return a.maximize(y);
            },
            initDragCallback: a.initDrag
          }) : (s(), l(Y, {
            key: 1
          }, [t.showHeader ? (s(), l("div", O({
            key: 0,
            ref: a.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return a.initDrag && a.initDrag.apply(a, arguments);
            })
          }, t.ptm("header")), [at(t.$slots, "header", {
            class: q(t.cx("title"))
          }, function() {
            return [t.header ? (s(), l("span", O({
              key: 0,
              id: a.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), $(t.header), 17, xr)) : w("", !0)];
          }), c("div", O({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? at(t.$slots, "maximizebutton", {
            key: 0,
            maximized: i.maximized,
            maximizeCallback: function(y) {
              return a.maximize(y);
            }
          }, function() {
            return [z(g, O({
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
                return [at(t.$slots, "maximizeicon", {
                  maximized: i.maximized
                }, function() {
                  return [(s(), U(qt(a.maximizeIconComponent), O({
                    class: [b.class, i.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : w("", !0), t.closable ? at(t.$slots, "closebutton", {
            key: 1,
            closeCallback: a.close
          }, function() {
            return [z(g, O({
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
                return [at(t.$slots, "closeicon", {}, function() {
                  return [(s(), U(qt(t.closeIcon ? "span" : "TimesIcon"), O({
                    class: [t.closeIcon, b.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : w("", !0)], 16)], 16)) : w("", !0), c("div", O({
            ref: a.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": a.dataP
          }, Re(Re({}, t.contentProps), t.ptm("content"))), [at(t.$slots, "default")], 16, _r), t.footer || t.$slots.footer ? (s(), l("div", O({
            key: 1,
            ref: a.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [at(t.$slots, "footer", {}, function() {
            return [V($(t.footer), 1)];
          })], 16)) : w("", !0)], 64))], 16, kr)), [[x, {
            disabled: !t.modal
          }]]) : w("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, yr)) : w("", !0)];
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
  extends: Nt,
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
function zr(t, e, n) {
  return (e = Dr(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Dr(t) {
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
      return Ct(zr({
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
  }, t.ptm("icon")), null, 16)) : w("", !0), t.value != null || t.$slots.default ? at(t.$slots, "default", {
    key: 2
  }, function() {
    return [c("span", O({
      class: t.cx("label")
    }, t.ptm("label")), $(t.value), 17)];
  }) : w("", !0)], 16, Er);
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
function yt(t, e) {
  const n = Lr(t);
  if (n === null) return "";
  const o = e?.now ?? Date.now(), i = e?.suffix ?? !0, a = e?.maxUnit ?? "day", g = e?.future ?? !1, f = 6e4, x = 60 * f, b = 24 * x, y = 30 * b, h = 365 * b, m = o - n;
  if (g && m < 0) {
    const P = -m;
    return P < f ? "in <1m" : P < x ? `in ${Math.floor(P / f)}m` : P < b ? `in ${Math.floor(P / x)}h` : `in ${Math.floor(P / b)}d`;
  }
  const d = Math.max(0, m);
  if (d < f) return "just now";
  const C = i ? " ago" : "";
  return d < x ? `${Math.floor(d / f)}m${C}` : d < b ? `${Math.floor(d / x)}h${C}` : a === "year" ? d < y ? `${Math.floor(d / b)}d${C}` : d < h ? `${Math.floor(d / y)}mo${C}` : `${Math.floor(d / h)}y${C}` : `${Math.floor(d / b)}d${C}`;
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
}, Hr = { class: "kx-search kx-cat-search" }, Vr = {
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
      installing: f,
      customSaving: x,
      installError: b,
      customInstallHost: y,
      installSearchInput: h,
      typeSearch: m,
      filteredTypes: d,
      chooseType: C,
      closeInstall: P,
      focusInstallDialog: K,
      onCreate: B
    } = e.flow;
    return (ct, tt) => (s(), U(r(Rt), {
      visible: r(i),
      modal: !0,
      "block-scroll": !0,
      "dismissable-mask": !0,
      pt: t.dialogPt,
      class: q(["kx-modal kx-modal-2p", { "kx-modal-solo": !r(n) }]),
      "aria-label": "Add an automation",
      "onUpdate:visible": tt[1] || (tt[1] = (R) => {
        R || r(P)();
      }),
      onShow: r(K)
    }, {
      header: F(() => [
        c("span", Or, [
          z(r(j), {
            icon: r(a) && r(a).icon || "tabler:bolt",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Br, [
          c("span", Fr, $(r(a) ? r(a).title || r(a).name : "Add an automation"), 1),
          W((s(), l("span", Nr, [...tt[2] || (tt[2] = [
            V("Configure an automation.", -1)
          ])])), [
            [r(nt)]
          ])
        ])
      ]),
      footer: F(() => [
        r(b) ? (s(), l("div", da, $(r(b)), 1)) : w("", !0),
        z(r(et), {
          type: "button",
          label: "Cancel",
          severity: "secondary",
          outlined: "",
          disabled: r(f) || r(x),
          onClick: r(P)
        }, null, 8, ["disabled", "onClick"]),
        r(a) ? (s(), U(r(et), {
          key: 1,
          type: "button",
          "data-testid": "automations-install-create",
          label: r(f) || r(x) ? "Creating…" : "Create",
          loading: r(f) || r(x),
          disabled: r(f) || r(x),
          onClick: r(B)
        }, {
          icon: F(({ class: R }) => [
            z(r(j), {
              icon: "tabler:plus",
              class: q(R),
              "aria-hidden": "true"
            }, null, 8, ["class"])
          ]),
          _: 1
        }, 8, ["label", "loading", "disabled", "onClick"])) : w("", !0)
      ]),
      default: F(() => [
        c("div", {
          class: q(["kx-2p", { "kx-2p-solo": !r(n) }])
        }, [
          r(n) ? (s(), l("div", Ur, [
            c("div", Hr, [
              z(r(j), {
                icon: "tabler:search",
                class: "kx-search-ico",
                "aria-hidden": "true"
              }),
              W(c("input", {
                class: "kx-search-input",
                ref_key: "installSearchInput",
                ref: h,
                "onUpdate:modelValue": tt[0] || (tt[0] = (R) => Xn(m) ? m.value = R : null),
                "data-modal-initial": "",
                type: "text",
                placeholder: "Search types…",
                "aria-label": "Search automation types"
              }, null, 512), [
                [ue, r(m)]
              ])
            ]),
            r(d).length ? (s(), l("div", Kr, [
              (s(!0), l(Y, null, dt(r(d), (R) => (s(), l("button", {
                key: R.id,
                class: q(["kx-cat-card", r(a)?.id === R.id && "sel"]),
                onClick: (N) => r(C)(R)
              }, [
                c("span", Wr, [
                  z(r(j), {
                    icon: R.icon || "tabler:sparkles",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])
                ]),
                c("span", Yr, [
                  c("span", Zr, $(R.title || R.name), 1),
                  r(pe)(R) ? W((s(), l("span", Gr, [
                    V($(r(pe)(R)), 1)
                  ])), [
                    [r(nt)]
                  ]) : w("", !0)
                ]),
                z(r(j), {
                  icon: "tabler:check",
                  class: "kx-cat-check",
                  "aria-hidden": "true"
                })
              ], 10, qr))), 128))
            ])) : (s(), l("div", Vr, "No setups match “" + $(r(m)) + "”.", 1))
          ])) : w("", !0),
          c("div", Xr, [
            r(n) ? (s(), l("div", Jr, "Setup")) : w("", !0),
            c("div", Qr, [
              r(a) ? (s(), l(Y, { key: 1 }, [
                r(fe)(r(a)) ? (s(), l("div", {
                  key: 0,
                  ref_key: "customInstallHost",
                  ref: y,
                  class: "kx-custom-host"
                }, null, 512)) : r(o).length ? (s(), l("div", na, [
                  (s(!0), l(Y, null, dt(r(o), ([R, N]) => (s(), l("label", {
                    key: R,
                    class: "kx-field"
                  }, [
                    c("span", oa, [
                      V($(N.title || R) + " ", 1),
                      r(oo)(r(a), R) ? (s(), l("span", ra, "*")) : w("", !0)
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
                      "onUpdate:modelValue": (J) => r(g)[R] = J
                    }, null, 8, ["model-value", "options", "aria-label", "onUpdate:modelValue"])) : N.type === "boolean" ? W((s(), l("input", {
                      key: 1,
                      "onUpdate:modelValue": (J) => r(g)[R] = J,
                      class: "kx-check",
                      type: "checkbox"
                    }, null, 8, aa)), [
                      [Ke, r(g)[R]]
                    ]) : N.type === "number" || N.type === "integer" ? W((s(), l("input", {
                      key: 2,
                      "onUpdate:modelValue": (J) => r(g)[R] = J,
                      class: "kx-input",
                      type: "number"
                    }, null, 8, ia)), [
                      [
                        ue,
                        r(g)[R],
                        void 0,
                        { number: !0 }
                      ]
                    ]) : W((s(), l("input", {
                      key: 3,
                      "onUpdate:modelValue": (J) => r(g)[R] = J,
                      class: "kx-input",
                      type: r(ao)(N),
                      placeholder: N.description || ""
                    }, null, 8, sa)), [
                      [Jn, r(g)[R]]
                    ]),
                    N.description && !(N.type !== "boolean" && !N.enum) ? (s(), l("span", la, $(N.description), 1)) : N.description && N.enum ? (s(), l("span", ua, $(N.description), 1)) : w("", !0)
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
}, ga = { class: "kx-metrics kx-metrics-detail" }, va = { class: "kx-metric-k" }, ha = ["title"], ya = /* @__PURE__ */ kt({
  __name: "RowMetrics",
  props: {
    face: { default: () => [] },
    detail: { default: () => [] }
  },
  setup(t) {
    return (e, n) => (s(), l(Y, null, [
      t.face.length ? (s(), l("div", ba, [
        (s(!0), l(Y, null, dt(t.face, (o) => (s(), l("span", {
          key: o.label,
          class: "kx-metric"
        }, [
          o.icon ? (s(), U(r(j), {
            key: 0,
            icon: o.icon,
            class: "kx-metric-i",
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : w("", !0),
          c("span", pa, $(o.label), 1),
          W((s(), l("span", {
            class: "kx-metric-v kx-cut",
            title: o.title
          }, [
            V($(o.value), 1)
          ], 8, fa)), [
            [r(nt)]
          ])
        ]))), 128))
      ])) : w("", !0),
      t.detail.length ? (s(), l("details", ma, [
        n[0] || (n[0] = c("summary", { class: "kx-metric-more" }, "Details", -1)),
        c("div", ga, [
          (s(!0), l(Y, null, dt(t.detail, (o) => (s(), l("span", {
            key: o.label,
            class: "kx-metric"
          }, [
            o.icon ? (s(), U(r(j), {
              key: 0,
              icon: o.icon,
              class: "kx-metric-i",
              "aria-hidden": "true"
            }, null, 8, ["icon"])) : w("", !0),
            c("span", va, $(o.label), 1),
            W((s(), l("span", {
              class: "kx-metric-v kx-cut",
              title: o.title
            }, [
              V($(o.value), 1)
            ], 8, ha)), [
              [r(nt)]
            ])
          ]))), 128))
        ])
      ])) : w("", !0)
    ], 64));
  }
}), ka = /* @__PURE__ */ new Set(["pause", "resume"]), xa = /* @__PURE__ */ new Set(["reconfigure"]), je = /* @__PURE__ */ new Set(["run_now", "trigger", "execute", "run"]), le = {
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
function _a(t) {
  return t.replace(/[._-]+/g, " ").replace(/\b\w/g, (e) => e.toUpperCase());
}
function Te(t) {
  return { label: _a(t), description: "Run this action.", group: "recovery", icon: "tabler:bolt" };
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
    if (ka.has(o) || o === t.runNow || t.runNow !== "run_now" && je.has(o) || xa.has(o) || n.has(o)) continue;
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
}, Da = ["data-testid", "aria-label", "disabled", "onClick"], Aa = { class: "kx-menu-item-body" }, Ea = { class: "kx-menu-item-label" }, Ia = { class: "kx-menu-item-desc" }, un = /* @__PURE__ */ kt({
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
    function f() {
      i.value = !i.value;
    }
    function x() {
      i.value = !1;
    }
    function b(y) {
      n.disabled || y.disabled || (x(), o("select", y.method));
    }
    return (y, h) => (s(), l("span", {
      ref_key: "trigger",
      ref: a,
      class: "kx-menu"
    }, [
      z(r(et), {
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
        onClick: f
      }, {
        icon: F(({ class: m }) => [
          z(r(j), {
            icon: "tabler:dots",
            "aria-hidden": "true",
            class: q(m)
          }, null, 8, ["class"])
        ]),
        _: 1
      }, 8, ["size", "class", "aria-expanded", "aria-label", "disabled"]),
      z(co, {
        open: i.value,
        "onUpdate:open": h[0] || (h[0] = (m) => i.value = m),
        anchor: a.value,
        align: "right",
        width: 264,
        "max-height": 460,
        gap: 6
      }, {
        default: F(() => [
          c("div", {
            class: "kx-menu-panel",
            role: "menu",
            "aria-label": `Actions for ${t.name}`
          }, [
            (s(!0), l(Y, null, dt(g.value, (m, d) => (s(), l(Y, {
              key: m.group
            }, [
              m.label ? (s(), l("div", {
                key: 0,
                class: q(["kx-menu-group", d === 0 && "is-first"])
              }, $(m.label), 3)) : d > 0 ? (s(), l("div", za)) : w("", !0),
              (s(!0), l(Y, null, dt(m.items, (C) => (s(), l("button", {
                key: C.method,
                type: "button",
                role: "menuitem",
                class: q(["kx-menu-item", [C.danger && "is-danger", C.warn && "is-warn"]]),
                "data-testid": `action-${C.method}`,
                "aria-label": r(Sa)(C, t.name),
                disabled: t.disabled || C.disabled || t.busy && C.kind === "call",
                onClick: (P) => b(C)
              }, [
                z(r(j), {
                  icon: C.icon,
                  class: "kx-menu-item-ico",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                c("span", Aa, [
                  c("span", Ea, [
                    V($(C.label) + " ", 1),
                    C.warn ? (s(), U(r(j), {
                      key: 0,
                      icon: "tabler:alert-triangle",
                      class: "kx-menu-item-warn",
                      "aria-hidden": "true"
                    })) : w("", !0)
                  ]),
                  c("span", Ia, $(C.description), 1)
                ])
              ], 10, Da))), 128))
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
}, Ta = { class: "kx-history-head" }, Oa = ["datetime"], Ba = { class: "kx-history-state" }, Fa = { class: "kx-history-kv" }, Na = { class: "kx-dfact-k" }, Ua = ["aria-label"], Ha = {
  class: "kx-history-v",
  "aria-label": "Authorized by"
}, Va = { class: "kx-history-v" }, Ka = { class: "kx-history-v" }, qa = ["href"], Wa = {
  key: 0,
  class: "kx-dmsg is-err"
}, Ya = {
  key: 1,
  class: "kx-dmsg is-err"
}, Za = /* @__PURE__ */ kt({
  __name: "ExecutionHistory",
  props: {
    root: {}
  },
  emits: ["error", "summary"],
  setup(t, { emit: e }) {
    const n = t, o = e, i = M([]), a = M([]), g = M([]), f = M(""), x = M(""), b = M(!1), y = M("");
    let h = 0;
    function m() {
      i.value = [], a.value = [], g.value = [], f.value = "", x.value = "";
    }
    function d(v) {
      return g.value.find((L) => L.type === v?.kind && L.id === v?.id)?.label || "Account unavailable";
    }
    function C(v, L) {
      const A = d(L);
      return v.evidence_status === "inferred" ? `${A} (unverified)` : A;
    }
    function P(v) {
      return v.evidence_status === "absent" ? "Account not recorded" : v.evidence_status === "unresolved" ? "Account unavailable" : C(v, v.evidence?.identity?.principal);
    }
    function K(v) {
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
    const B = {
      pending: "Pending",
      running: "Running",
      completed: "Completed",
      failed: "Failed",
      cancelled: "Cancelled",
      terminated: "Terminated"
    };
    function ct(v) {
      return v.workflow_run ? B[v.workflow_run.status] : K(v.state);
    }
    function tt(v) {
      return v.state === "failed" || v.workflow_run?.status === "failed";
    }
    function R(v) {
      if (typeof v == "string")
        try {
          const L = new URL(v);
          if (L.protocol === "https:" || L.protocol === "http:") return L.href;
        } catch {
          return;
        }
    }
    const N = E(() => [
      ...i.value.map((v) => ({
        key: ot(v),
        at: v.round_at,
        state: v.state,
        account: P(v),
        role: "Run by",
        authorizer: v.evidence?.identity?.authorized_by ? C(v, v.evidence.identity.authorized_by) : void 0,
        error: bt(v.error),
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
    ].sort((v, L) => L.at.localeCompare(v.at) || v.key.localeCompare(L.key))), J = E(() => {
      if (y.value || b.value && !i.value.length) return null;
      const v = [...i.value].sort((L, A) => A.round_at.localeCompare(L.round_at))[0];
      return {
        latest: v ? ct(v) : null,
        failed: i.value.filter(tt).length,
        more: !!f.value
      };
    });
    ht(J, (v) => o("summary", v), { immediate: !0 });
    function ot(v) {
      return JSON.stringify([v.drive_key, v.round_token, v.source_port, v.item_key, v.identity_key]);
    }
    function bt(v) {
      return ut(v, typeof v == "string" ? v : "");
    }
    async function Q(v, L, A = "") {
      const { data: Z } = await vt.get(
        "/api/v1/automations/" + encodeURIComponent(v) + "/history",
        { params: { kind: L, page_size: 25, ...A ? { page_token: A } : {} } }
      );
      if (!Z.success || Z.kind !== L || !Array.isArray(Z.entries)) throw new Error(Z.error?.message || "Could not read execution history");
      if (Z.next_page_token && Z.next_page_token === A) throw new Error("History page repeats its cursor");
      return Z;
    }
    async function it(v, L) {
      const A = /* @__PURE__ */ new Map();
      function Z(G) {
        G && (G.kind === "user" || G.kind === "group") && A.set(G.kind + ":" + G.id, { type: G.kind, id: G.id });
      }
      for (const G of v)
        Z(G.evidence?.identity?.principal), Z(G.evidence?.identity?.authorized_by);
      for (const G of L)
        G.initiation && Z({ kind: "user", id: G.initiation.actor_id });
      return bo([...A.values()]);
    }
    function u(v) {
      m(), y.value = ut(v, "Could not read execution history"), o("error", { message: y.value, error: v });
    }
    async function I() {
      const v = ++h, L = n.root;
      if (m(), y.value = "", b.value = !1, !!L) {
        b.value = !0;
        try {
          const [A, Z] = await Promise.all([Q(L, "deliveries"), Q(L, "controls")]), G = await it(A.entries, Z.entries);
          if (v !== h) return;
          i.value = A.entries, a.value = Z.entries, g.value = G, f.value = A.next_page_token || "", x.value = Z.next_page_token || "";
        } catch (A) {
          v === h && u(A);
        } finally {
          v === h && (b.value = !1);
        }
      }
    }
    async function T() {
      if (b.value || !f.value && !x.value) return;
      const v = h, L = n.root;
      b.value = !0, y.value = "";
      try {
        const [A, Z] = await Promise.all([
          f.value ? Q(L, "deliveries", f.value) : null,
          x.value ? Q(L, "controls", x.value) : null
        ]), G = [...i.value, ...A?.entries || []], H = [...a.value, ...Z?.entries || []], D = await it(G, H);
        if (v !== h) return;
        i.value = G, a.value = H, g.value = D, f.value = A?.next_page_token || "", x.value = Z?.next_page_token || "";
      } catch (A) {
        v === h && u(A);
      } finally {
        v === h && (b.value = !1);
      }
    }
    return ht(() => n.root, () => {
      I();
    }, { immediate: !0 }), me(() => {
      h += 1;
    }), (v, L) => (s(), l("section", La, [
      L[3] || (L[3] = c("h3", { class: "kx-dsub-lbl" }, "History", -1)),
      b.value ? (s(), l("p", Ra, "Loading history…")) : w("", !0),
      y.value ? (s(), l("p", Ma, $(y.value), 1)) : (s(), l(Y, { key: 2 }, [
        !b.value && !N.value.length ? (s(), l("p", ja, "No history yet.")) : w("", !0),
        (s(!0), l(Y, null, dt(N.value, (A) => (s(), l("article", {
          key: A.key,
          class: "kx-history-entry"
        }, [
          c("div", Ta, [
            c("time", {
              class: "kx-history-meta",
              datetime: A.at
            }, $(r(yt)(A.at, { future: !0 })), 9, Oa),
            c("span", Ba, $(K(A.state)), 1)
          ]),
          c("dl", Fa, [
            c("dt", Na, $(A.role), 1),
            c("dd", {
              class: "kx-history-v",
              "aria-label": A.role
            }, $(A.account), 9, Ua),
            A.authorizer ? (s(), l(Y, { key: 0 }, [
              L[0] || (L[0] = c("dt", { class: "kx-dfact-k" }, "Authorized by", -1)),
              c("dd", Ha, $(A.authorizer), 1)
            ], 64)) : w("", !0),
            A.workflowRun ? (s(), l(Y, { key: 1 }, [
              L[1] || (L[1] = c("dt", { class: "kx-dfact-k" }, "Workflow run", -1)),
              c("dd", Va, $(B[A.workflowRun.status]), 1)
            ], 64)) : w("", !0),
            A.sourceLink ? (s(), l(Y, { key: 2 }, [
              L[2] || (L[2] = c("dt", { class: "kx-dfact-k" }, "Source", -1)),
              c("dd", Ka, [
                c("a", {
                  href: A.sourceLink,
                  target: "_blank",
                  rel: "noopener noreferrer"
                }, "Open item", 8, qa)
              ])
            ], 64)) : w("", !0)
          ]),
          A.error ? (s(), l("p", Wa, $(A.error), 1)) : w("", !0),
          A.workflowRun?.error ? (s(), l("p", Ya, $(A.workflowRun.error), 1)) : w("", !0)
        ]))), 128)),
        f.value || x.value ? (s(), U(r(et), {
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
function St(t) {
  return typeof t == "object" && t !== null && !Array.isArray(t);
}
function Ht(t) {
  return typeof t == "number" && Number.isInteger(t) && t >= 0;
}
function Ga(t) {
  return St(t) && typeof t.code == "string" && typeof t.message == "string" && typeof t.at == "string" && (t.item_key === void 0 || typeof t.item_key == "string");
}
function Xa(t) {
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
function Ja(t) {
  if (!St(t) || t.success !== !0 || !Array.isArray(t.drives) || !t.drives.every(Xa) || t.next_page_token !== void 0 && t.next_page_token !== null && (typeof t.next_page_token != "string" || !t.next_page_token)) return !1;
  const e = t.legacy_adoption;
  if (e !== void 0 && (!St(e) || e.state !== "awaiting_adoption" || !Ht(e.unresolved) || !Ht(e.dependency_blocked))) return !1;
  const n = t.delivery_failures;
  return n === void 0 || St(n) && Ht(n.count) && (n.last_error === void 0 || Ga(n.last_error));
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
function Qa(t) {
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
  const a = e.reduce((g, f) => g + (f.unresolved_count || 0), 0);
  return a > 0 && n.push({ label: "Waiting to retry", value: `${a} ${a === 1 ? "item" : "items"}` }), n;
}
function Lt(t) {
  const e = Zt(t), n = e.map((i) => i.last_run_at).filter((i) => typeof i == "string" && !!i).sort().at(-1), o = e.filter((i) => !Vt(i)).map((i) => i.next_run_at).filter((i) => typeof i == "string" && !!i).sort()[0];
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
  return t.key.endsWith("_at") || /^\d{4}-\d{2}-\d{2}T/.test(n) ? yt(n, { future: !0 }) || n : t.type === "text" ? ai(n) : n;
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
    const g = o ? `?page_token=${encodeURIComponent(o)}` : "", { data: f } = await vt.get(`/api/v1/automations/${encodeURIComponent(t)}/status${g}`);
    if (!Ja(f)) throw new Error("Invalid automation status response");
    if (e.push(...f.drives), i = f.delivery_failures, f.legacy_adoption) {
      const { state: x, unresolved: b, dependency_blocked: y } = f.legacy_adoption;
      a = { state: x, unresolved: b, dependency_blocked: y };
    }
    if (o = f.next_page_token || void 0, o && n.has(o)) throw new Error("Automation status repeated a page token");
    o && n.add(o);
  } while (o);
  return { drives: e, delivery_failures: i, legacy_adoption: a };
}
const pi = ["aria-label"], fi = { class: "kx-drawer-head" }, mi = { class: "kx-ficon" }, gi = { class: "kx-drawer-id" }, vi = ["title"], hi = { class: "kx-drawer-sub kx-cut" }, yi = { class: "kx-drawer-controls" }, ki = {
  class: "kx-tabs",
  role: "tablist"
}, xi = ["aria-selected", "data-testid", "onClick"], _i = { class: "kx-drawer-body" }, wi = {
  key: 0,
  class: "kx-dsec"
}, $i = {
  key: 0,
  class: "kx-errcard",
  "data-testid": "drawer-error-card"
}, Ci = { class: "kx-errcard-head" }, Si = { class: "kx-errcard-cause" }, Pi = { class: "kx-dgrid" }, zi = { class: "kx-dfact-k" }, Di = { class: "kx-dfact-v kx-cut" }, Ai = {
  key: 1,
  class: "kx-dsub"
}, Ei = { class: "kx-metrics" }, Ii = { class: "kx-metric-k" }, Li = ["title"], Ri = {
  key: 1,
  class: "kx-dsec",
  "data-testid": "drawer-config"
}, Mi = {
  key: 2,
  class: "kx-dnote"
}, ji = {
  key: 2,
  class: "kx-dsec"
}, Ti = { class: "kx-dgrid is-three" }, Oi = { class: "kx-dfact" }, Bi = { class: "kx-dfact-v kx-cut" }, Fi = { class: "kx-dfact" }, Ni = { class: "kx-dfact-v kx-cut" }, Ui = { class: "kx-dfact" }, Hi = { class: "kx-dfact-v kx-cut" }, Vi = {
  key: 0,
  class: "kx-dsub"
}, Ki = /* @__PURE__ */ kt({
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
    ], g = E(() => n.automation.title || n.automation.id), f = E(() => n.automation.icon || n.type?.icon || "tabler:bolt"), x = E(() => n.type?.title || "Automation"), b = E(() => n.automation.public_state), y = E(() => an(n.type)), h = E(() => ln(y.value)), m = E(() => y.value.declared.includes("status")), d = M(null);
    let C = 0;
    async function P(H) {
      const D = ++C;
      if (!H || !n.automation.drive_status || n.automation.availability) {
        d.value = null;
        return;
      }
      d.value = n.automation.drive_status;
      const S = await hn(H);
      D === C && n.automation.id === H && (d.value = S);
    }
    ht(() => [n.automation.id, n.automation.drive_status, n.automation.availability], ([H]) => {
      P(H).catch((D) => de.handleError("other", { message: String(D) }));
    }, { immediate: !0 });
    const K = E(() => mn(b.value, m.value, d.value, n.automation.availability)), B = E(() => K.value.kind === "off"), ct = E(() => pn(b.value)), tt = E(() => (y.value.declared.includes("pause") || y.value.declared.includes("resume")) && !ct.value), R = E(() => ye(b.value)), N = E(() => sn(y.value.declared)), J = E(() => {
      if (n.automation.availability) return fn(b.value, n.automation.availability)?.text || "";
      const H = ti(d.value);
      if (H) return H;
      const D = typeof b.value?.last_error == "string" ? b.value.last_error.trim() : "";
      return R.value ? D : "";
    }), ot = E(() => vn(n.type?.public_state_schema?.fields, b.value)), bt = E(() => {
      const H = n.type?.public_state_schema?.fields;
      return [...Yt(H, b.value, !1), ...Yt(H, b.value, !0)];
    }), Q = E(() => {
      const H = b.value, D = [];
      ot.value && D.push({ label: "When", value: ot.value });
      const S = ei(d.value);
      !d.value?.legacy_adoption && H?.next_run_at && !S.some((mt) => mt.label === "Next run") && D.push({ label: "Next run", value: yt(H.next_run_at, { future: !0 }) });
      for (const mt of S)
        D.push({ label: mt.label, value: mt.time ? yt(mt.value, { future: !0 }) : mt.value });
      return D;
    }), it = E(() => {
      const H = d.value?.drives.flatMap((S) => typeof S.last_round_at == "string" ? [S.last_round_at] : []) || [], D = d.value?.delivery_failures?.last_error?.at;
      return D && H.push(D), H.sort().at(-1) || b.value?.last_run_at;
    }), u = E(() => d.value?.delivery_failures), I = M(null);
    ht(() => n.automation.id, () => {
      I.value = null;
    });
    const T = E(() => I.value ? I.value.latest || b.value?.status || "—" : u.value?.count ? "Failed delivery" : b.value?.status || "—"), v = E(() => I.value ? `${I.value.failed}${I.value.more ? "+" : ""}` : String(u.value?.count ?? 0)), L = E(() => {
      const H = u.value?.last_error;
      return H ? `${H.code}: ${H.message}` : b.value?.last_error;
    }), A = E(() => ve(n.type)), Z = E(() => nn(n.automation, n.type)), G = E(() => ({ location: en(n.type) }));
    return ht(() => n.automation.id, () => {
      i.value = "overview";
    }), (H, D) => (s(), l(Y, null, [
      c("div", {
        class: "kx-drawer-scrim",
        onClick: D[0] || (D[0] = (S) => o("close"))
      }),
      c("aside", {
        class: "kx-drawer",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": g.value,
        "data-testid": "detail-drawer"
      }, [
        c("header", fi, [
          c("span", mi, [
            z(r(j), {
              icon: f.value,
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          c("div", gi, [
            W((s(), l("div", {
              class: "kx-drawer-name kx-cut",
              title: g.value
            }, [
              V($(g.value), 1)
            ], 8, vi)), [
              [r(nt)]
            ]),
            W((s(), l("div", hi, [
              V($(x.value), 1)
            ])), [
              [r(nt)]
            ])
          ]),
          z(r(ge), {
            severity: r(gn)(K.value.kind),
            class: "kx-badge kx-tag-sm"
          }, {
            default: F(() => [
              K.value.kind === "live" ? (s(), U(r(j), {
                key: 0,
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              })) : w("", !0),
              V(" " + $(K.value.label), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          c("div", yi, [
            tt.value ? (s(), U(r(et), {
              key: 0,
              type: "button",
              severity: "secondary",
              outlined: "",
              size: "small",
              "aria-label": `${B.value ? "Resume" : "Pause"} ${g.value}`,
              title: B.value ? "Resume" : "Pause",
              disabled: !!t.automation.deleting_at,
              onClick: D[1] || (D[1] = (S) => !t.automation.deleting_at && o("action", B.value ? "resume" : "pause"))
            }, {
              icon: F(({ class: S }) => [
                z(r(j), {
                  icon: B.value ? "tabler:player-play-filled" : "tabler:player-pause",
                  "aria-hidden": "true",
                  class: q(S)
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["aria-label", "title", "disabled"])) : w("", !0),
            z(un, {
              items: h.value,
              name: g.value,
              disabled: !!t.automation.deleting_at,
              onSelect: D[2] || (D[2] = (S) => !t.automation.deleting_at && o("action", S))
            }, null, 8, ["items", "name", "disabled"]),
            z(r(et), {
              type: "button",
              severity: "secondary",
              text: "",
              size: "small",
              class: "kx-drawer-close",
              "aria-label": "Close details",
              title: "Close",
              onClick: D[3] || (D[3] = (S) => o("close"))
            }, {
              icon: F(({ class: S }) => [
                z(r(j), {
                  icon: "tabler:x",
                  "aria-hidden": "true",
                  class: q(S)
                }, null, 8, ["class"])
              ]),
              _: 1
            })
          ])
        ]),
        c("nav", ki, [
          (s(), l(Y, null, dt(a, (S) => c("button", {
            key: S.id,
            type: "button",
            role: "tab",
            class: q(["kx-tab", i.value === S.id && "is-active"]),
            "aria-selected": i.value === S.id,
            "data-testid": `drawer-tab-${S.id}`,
            onClick: (mt) => i.value = S.id
          }, [
            z(r(j), {
              icon: S.icon,
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            V(" " + $(S.label), 1)
          ], 10, xi)), 64))
        ]),
        c("div", _i, [
          i.value === "overview" ? (s(), l("section", wi, [
            J.value ? (s(), l("div", $i, [
              c("div", Ci, [
                z(r(j), {
                  icon: "tabler:alert-circle",
                  "aria-hidden": "true"
                }),
                c("span", null, $(n.automation.availability ? "This automation is unavailable" : "This automation is failing"), 1)
              ]),
              c("p", Si, $(J.value), 1),
              N.value ? (s(), U(r(et), {
                key: 0,
                type: "button",
                size: "small",
                severity: "danger",
                "aria-label": `Recover ${g.value}`,
                "data-testid": "drawer-recover",
                label: "Recover",
                disabled: !!t.automation.deleting_at,
                onClick: D[4] || (D[4] = (S) => !t.automation.deleting_at && o("recover"))
              }, {
                icon: F(({ class: S }) => [
                  z(r(j), {
                    icon: "tabler:rotate-clockwise-2",
                    "aria-hidden": "true",
                    class: q(S)
                  }, null, 8, ["class"])
                ]),
                _: 1
              }, 8, ["aria-label", "disabled"])) : w("", !0)
            ])) : w("", !0),
            c("div", Pi, [
              (s(!0), l(Y, null, dt(Q.value, (S) => (s(), l("div", {
                key: S.label,
                class: "kx-dfact"
              }, [
                c("span", zi, $(S.label), 1),
                W((s(), l("strong", Di, [
                  V($(S.value), 1)
                ])), [
                  [r(nt)]
                ])
              ]))), 128))
            ]),
            bt.value.length ? (s(), l("div", Ai, [
              D[10] || (D[10] = c("div", { class: "kx-dsub-lbl" }, "Progress", -1)),
              c("div", Ei, [
                (s(!0), l(Y, null, dt(bt.value, (S) => (s(), l("span", {
                  key: S.label,
                  class: "kx-metric"
                }, [
                  S.icon ? (s(), U(r(j), {
                    key: 0,
                    icon: S.icon,
                    class: "kx-metric-i",
                    "aria-hidden": "true"
                  }, null, 8, ["icon"])) : w("", !0),
                  c("span", Ii, $(S.label), 1),
                  W((s(), l("span", {
                    class: "kx-metric-v kx-cut",
                    title: S.title
                  }, [
                    V($(S.value), 1)
                  ], 8, Li)), [
                    [r(nt)]
                  ])
                ]))), 128))
              ])
            ])) : w("", !0)
          ])) : i.value === "config" ? (s(), l("section", Ri, [
            !t.automation.deleting_at && !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Wt, {
              key: 0,
              tag: "wc-execution-identity-editor",
              attrs: { root: t.automation.id },
              onChange: D[5] || (D[5] = (S) => o("changed"))
            }, null, 8, ["attrs"])) : w("", !0),
            A.value && !t.automation.deleting_at ? (s(), U(Wt, {
              key: 1,
              class: "kx-manage-host",
              tag: A.value,
              config: Z.value,
              meta: G.value,
              onChange: D[6] || (D[6] = (S) => o("changed")),
              onClose: D[7] || (D[7] = (S) => i.value = "overview")
            }, null, 8, ["tag", "config", "meta"])) : (s(), l("div", Mi, "This automation type declares no settings view."))
          ])) : (s(), l("section", ji, [
            c("div", Ti, [
              c("div", Oi, [
                D[11] || (D[11] = c("span", { class: "kx-dfact-k" }, "Last run", -1)),
                W((s(), l("strong", Bi, [
                  V($(it.value ? r(yt)(it.value, { future: !0 }) : "Never"), 1)
                ])), [
                  [r(nt)]
                ])
              ]),
              c("div", Fi, [
                D[12] || (D[12] = c("span", { class: "kx-dfact-k" }, "Last outcome", -1)),
                W((s(), l("strong", Ni, [
                  V($(T.value), 1)
                ])), [
                  [r(nt)]
                ])
              ]),
              c("div", Ui, [
                D[13] || (D[13] = c("span", { class: "kx-dfact-k" }, "Failed runs", -1)),
                W((s(), l("strong", Hi, [
                  V($(v.value), 1)
                ])), [
                  [r(nt)]
                ])
              ])
            ]),
            typeof L.value == "string" && L.value.trim() ? (s(), l("div", Vi, [
              D[14] || (D[14] = c("div", { class: "kx-dsub-lbl" }, "Last message", -1)),
              c("p", {
                class: q(["kx-dmsg", R.value || u.value?.count ? "is-err" : "is-ok"])
              }, $(L.value), 3)
            ])) : w("", !0),
            !t.automation.availability && ((t.automation.access_level || 0) & 8) !== 0 ? (s(), U(Za, {
              key: 1,
              root: t.automation.id,
              onSummary: D[8] || (D[8] = (S) => I.value = S),
              onError: D[9] || (D[9] = (S) => r(de).handleError("other", { message: S.message }))
            }, null, 8, ["root"])) : w("", !0)
          ]))
        ])
      ], 8, pi)
    ], 64));
  }
});
function qi(t) {
  const e = M(!1), n = M(null), o = M({}), i = M(!1), a = M(!1), g = M(""), f = M(null), x = M(null);
  let b = null;
  const y = M(""), h = E(() => t.types.value.filter(
    (u) => u.installable !== !1 && Object.entries(t.inputPreset.value).every(([I, T]) => {
      const v = u.inputs?.properties?.[I];
      return !!v && (!v.enum || typeof T == "string" && v.enum.includes(T));
    })
  )), m = E(() => !t.componentMode.value || !t.preferredTypeId.value || n.value?.id !== t.preferredTypeId.value), d = E(() => n.value ? io(n.value).filter(([u]) => !(u in t.inputPreset.value)) : []), C = E(() => {
    const u = y.value.trim().toLowerCase();
    return u ? h.value.filter(
      (I) => (I.title || "").toLowerCase().includes(u) || (I.name || "").toLowerCase().includes(u) || pe(I).toLowerCase().includes(u)
    ) : h.value;
  });
  function P(u) {
    ot(), y.value = "", n.value = u || null, o.value = u ? { ...Pe(u), ...t.inputPreset.value } : {}, g.value = "", e.value = !0, ie(tt);
  }
  function K(u) {
    ot(), n.value = u, o.value = { ...Pe(u), ...t.inputPreset.value }, g.value = "", ie(tt);
  }
  function B() {
    ot(), e.value = !1, n.value = null, o.value = {}, g.value = "", a.value = !1, t.createMode.value && t.emitHost("close", {});
  }
  function ct() {
    !m.value || n.value || ie(() => x.value?.focus({ preventScroll: !0 }));
  }
  async function tt() {
    const u = n.value, I = fe(u);
    if (!(!I || !u || !f.value))
      try {
        if (await no(I, { timeoutMs: 8e3 }), n.value?.id !== u.id || !f.value) return;
        const T = document.createElement(I);
        T.setAttribute("type-id", u.id), T.setAttribute("input", JSON.stringify(t.inputPreset.value)), t.effectiveParentId.value && T.setAttribute("parent-id", t.effectiveParentId.value), T.setAttribute("embedded", "true"), T.addEventListener("automation-installed", J), T.addEventListener("submit-state", R), f.value.innerHTML = "", f.value.appendChild(T), b = T;
      } catch (T) {
        const v = jr(u);
        g.value = `Failed to load setup UI (${I}${v ? ` at ${v}` : ""}): ` + (T instanceof Error ? T.message : String(T));
      }
  }
  function R(u) {
    a.value = !!u.detail?.saving;
  }
  function N() {
    fe(n.value) ? Tr(b) : it();
  }
  async function J(u) {
    const I = u.detail;
    if (I?.success === !1) {
      g.value = I?.error || "Could not create the automation.", a.value = !1;
      return;
    }
    if (t.createMode.value) {
      t.emitHost("created", { id: I?.id });
      return;
    }
    B(), await t.reload();
  }
  function ot() {
    b && (b.removeEventListener("automation-installed", J), b.removeEventListener("submit-state", R), b.remove(), b = null), f.value && (f.value.innerHTML = "");
  }
  function bt() {
    const u = t.preferredTypeId.value;
    return u ? h.value.find((I) => I.id === u) : void 0;
  }
  function Q() {
    P(bt());
  }
  async function it() {
    const u = n.value;
    if (!u) return;
    const I = so(u, o.value);
    if (I) {
      g.value = I;
      return;
    }
    i.value = !0, g.value = "";
    try {
      const { data: T } = await vt.post("/api/v1/automations", {
        type: u.id,
        input: lo(u, o.value),
        parent_id: t.effectiveParentId.value || void 0
      });
      if (T?.success) {
        if (t.createMode.value) {
          t.emitHost("created", { id: T.id });
          return;
        }
        B(), await t.reload();
      } else
        g.value = ut({ response: { data: T } }, "install failed");
    } catch (T) {
      g.value = ut(T, "install failed");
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
    installSearchInput: x,
    typeSearch: y,
    filteredTypes: C,
    openInstall: P,
    openPreferredInstall: Q,
    chooseType: K,
    closeInstall: B,
    focusInstallDialog: ct,
    onCreate: N,
    unmountCustomInstallUi: ot
  };
}
function Wi({ automations: t, types: e, query: n, drawerId: o }) {
  const i = E(() => {
    const u = {};
    for (const I of e.value) u[I.id] = I;
    return u;
  }), a = E(() => {
    const u = n.value.trim().toLowerCase();
    return u ? t.value.filter(
      (I) => (I.title || "").toLowerCase().includes(u) || (I.description || "").toLowerCase().includes(u) || (I.type || "").toLowerCase().includes(u)
    ) : t.value;
  });
  function g(u) {
    return u.title || u.id;
  }
  function f(u) {
    return u.type ? i.value[u.type] : void 0;
  }
  function x(u) {
    return u.icon ? u.icon : f(u)?.icon || "tabler:bolt";
  }
  function b(u) {
    return rn(f(u));
  }
  function y(u, I) {
    return b(u).has(I);
  }
  function h(u) {
    return on(b(u));
  }
  function m(u) {
    return ln(an(f(u)));
  }
  function d(u) {
    return sn(b(u));
  }
  function C(u) {
    return ve(f(u));
  }
  function P(u) {
    return en(f(u));
  }
  function K(u) {
    return u ? nn(u, f(u)) : {};
  }
  function B(u) {
    return u.public_state;
  }
  function ct(u) {
    return Yt(f(u)?.public_state_schema?.fields, B(u), !1);
  }
  function tt(u) {
    return Yt(f(u)?.public_state_schema?.fields, B(u), !0);
  }
  function R(u) {
    return pn(B(u));
  }
  function N(u) {
    return fn(B(u), u.availability);
  }
  function J(u) {
    return mn(B(u), y(u, "status"), u.drive_status, u.availability);
  }
  function ot(u) {
    return J(u).kind === "off";
  }
  function bt(u) {
    return vn(f(u)?.public_state_schema?.fields, B(u));
  }
  const Q = E(() => t.value.find((u) => u.id === o.value) || null), it = E(() => Q.value ? f(Q.value) : void 0);
  return {
    typeById: i,
    filtered: a,
    pretty: g,
    typeFor: f,
    iconFor: x,
    declaredActions: b,
    hasAction: y,
    runNowFor: h,
    actionItemsFor: m,
    recoverFor: d,
    manageTag: C,
    manageLocation: P,
    manageConfig: K,
    statusFor: B,
    metrics: ct,
    detailMetrics: tt,
    isTerminal: R,
    rowMessage: N,
    statusOf: J,
    isPaused: ot,
    subtitleLine: bt,
    drawerAutomation: Q,
    drawerType: it
  };
}
function Yi(t, e) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
  let i = 0;
  const a = /* @__PURE__ */ new Map();
  function g(h, m) {
    const d = m.meta, C = t.value.find((P) => P.id === h);
    C && (C.public_state = { ...C.public_state || {}, ...d }, typeof d.title == "string" && (C.title = d.title), typeof d.comment == "string" && (C.description = d.comment), f(h).catch((P) => de.handleError("other", { message: String(P) })));
  }
  async function f(h) {
    if (!t.value.some((P) => P.id === h && P.drive_status)) return;
    const m = Symbol(h);
    a.set(h, m);
    const d = await hn(h);
    if (a.get(h) !== m) return;
    a.delete(h);
    const C = t.value.find((P) => P.id === h);
    C && (C.drive_status = d);
  }
  function x(h) {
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
      const C = t.value.find((K) => K.id === d), P = Ko(d, (K) => g(d, K), C ? x(C) : void 0);
      if (o.delete(d), !!P) {
        if (m !== i || !t.value.some((K) => K.id === d)) {
          P();
          continue;
        }
        n.set(d, P);
      }
    }
  }
  return { syncRealtimeSubscriptions: y, clearRealtimeSubscriptions: b, refreshDriveStatus: f };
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
      const { data: y } = await vt.get("/api/v1/automations/types");
      e.value = y?.success ? y.types || [] : [];
    } catch {
      e.value = [];
    }
  }
  const f = Zi();
  async function x() {
    const y = f();
    n.value = !0, o.value = "";
    try {
      const { data: h } = await vt.get("/api/v1/automations", { params: { class: "automation", parent_id: i() } });
      if (!h?.success) throw new Error(ut(h?.error, "failed to load automations"));
      if (!y()) return;
      t.value = h.automations || [], a();
    } catch (h) {
      if (!y()) return;
      a(), o.value = ut(h, "failed to load automations");
    } finally {
      y() && (n.value = !1);
    }
  }
  async function b() {
    await g(), await x();
  }
  return { fetchTypes: g, fetchAutomations: x, reload: b };
}
function Xi(t, e, n) {
  async function o(i) {
    t.value = i.id, e.value = "";
    try {
      const { data: a } = await vt.get(`/api/v1/automations/${encodeURIComponent(i.id)}/export`);
      if (!a?.success || !a.artifact)
        throw new Error(a?.error?.message || a?.error || "Automation export failed.");
      const g = n(i).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "automation", f = new Blob([`${JSON.stringify(a.artifact, null, 2)}
`], { type: "application/json" }), x = URL.createObjectURL(f), b = document.createElement("a");
      b.href = x, b.download = `${g}.automation.json`, document.body.appendChild(b), b.click(), b.remove(), URL.revokeObjectURL(x);
    } catch (a) {
      e.value = ut(a, "Automation export failed.");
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
}, cs = ["aria-label", "onClick", "disabled"], bs = { class: "kx-ficon" }, ps = { class: "kx-id" }, fs = ["title"], ms = { class: "kx-sub kx-cut" }, gs = { key: 0 }, vs = { key: 1 }, hs = { key: 2 }, ys = { class: "kx-actions" }, ks = {
  key: 0,
  class: "kx-rowfoot"
}, xs = ["title"], _s = { class: "kx-modal-head-icon" }, ws = { class: "kx-modal-head-text" }, $s = { class: "kx-modal-head-title" }, Cs = { class: "kx-modal-head-sub" }, Ss = { class: "kx-modal-body" }, Ps = { class: "kx-modal-head-icon" }, zs = { class: "kx-modal-head-text" }, Ds = { class: "kx-modal-head-title" }, As = { class: "kx-modal-head-sub" }, Es = { class: "kx-modal-body" }, Is = { class: "kx-modal-body" }, Ls = {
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
}, Bs = /* @__PURE__ */ kt({
  __name: "automations",
  setup(t) {
    const e = {
      header: { class: "kx-dialog-header" },
      content: { class: "kx-dialog-content" },
      footer: { class: "kx-dialog-footer" }
    }, n = M([]), o = M([]), i = M(!1), a = M(""), g = M(""), f = M(""), x = /* @__PURE__ */ new Map(), b = M(""), y = M(""), h = Wi({ automations: n, types: o, query: g, drawerId: y }), {
      filtered: m,
      pretty: d,
      typeFor: C,
      iconFor: P,
      hasAction: K,
      actionItemsFor: B,
      recoverFor: ct,
      manageTag: tt,
      manageLocation: R,
      manageConfig: N,
      metrics: J,
      detailMetrics: ot,
      isTerminal: bt,
      rowMessage: Q,
      statusOf: it,
      isPaused: u,
      subtitleLine: I,
      drawerAutomation: T,
      drawerType: v
    } = h, L = Yi(n, C), { syncRealtimeSubscriptions: A, clearRealtimeSubscriptions: Z, refreshDriveStatus: G } = L, H = Xi(b, a, d), { exportAutomation: D } = H, S = qn(), mt = Wn(), zt = E(() => S.value?.mode === "create"), Gt = E(() => S.value?.mode === "component"), yn = uo(S), ke = E(() => String(S.value?.componentId || "").trim()), Xt = E(() => Mr(S.value?.route)), xe = E(() => Xt.value?.typeId || String(S.value?.typeId || "").trim()), kn = E(() => ke.value || yn.value), xn = Gi({
      automations: n,
      types: o,
      loading: i,
      error: a,
      parentId: () => ke.value || void 0,
      syncRealtimeSubscriptions: A
    }), { fetchAutomations: xt, reload: Jt } = xn, _t = qi({
      types: o,
      createMode: zt,
      componentMode: Gt,
      effectiveParentId: kn,
      preferredTypeId: xe,
      inputPreset: E(() => Xt.value?.input ?? We(S.value?.input)),
      emitHost: (k, _) => mt(k, _),
      reload: () => Jt()
    });
    ht([Xt, () => o.value.some((k) => k.id === xe.value)], ([k, _]) => {
      k && _ && _t.openPreferredInstall();
    }, { immediate: !0 });
    const pt = M(null), Ut = M({}), Dt = M(!1), wt = M(""), st = M(null), gt = M(null);
    function _n(k) {
      gt.value = k;
    }
    function _e() {
      gt.value = null;
    }
    function wn(k) {
      const _ = k?.id || "";
      return {
        resource_id: _,
        access_url: `/api/v1/component-access/grants/${encodeURIComponent(_)}`,
        share_url: `/api/v1/component-access/share/${encodeURIComponent(_)}`,
        title: k ? d(k) : ""
      };
    }
    function we(k, _) {
      if (!k.deleting_at)
        switch (_) {
          case "reconfigure":
            En(k);
            break;
          case "share":
            _n(k);
            break;
          case "export":
            D(k);
            break;
          case "delete":
            te(k);
            break;
          default:
            Qt(k, _);
        }
    }
    function $e(k) {
      if (k.deleting_at) return;
      const _ = ct(k);
      _ && Qt(k, _);
    }
    function $n(k) {
      y.value = k.id, xt();
    }
    function Cn() {
      y.value = "";
    }
    function Sn(k) {
      const _ = T.value;
      _ && we(_, k);
    }
    function Pn() {
      const k = T.value;
      k && $e(k);
    }
    async function Qt(k, _) {
      if (k.deleting_at || f.value) return;
      f.value = k.id, a.value = "";
      const p = C(k)?.controls?.some((lt) => lt.name === _) === !0, X = `${k.id}:${_}`, Ce = p ? x.get(X) || crypto.randomUUID() : "";
      p && x.set(X, Ce);
      try {
        const { data: lt } = await vt.post(
          `/api/v1/automations/${k.id}/actions/${_}`,
          p ? { request_id: Ce } : {}
        );
        if (!lt?.success) {
          a.value = ut({ response: { data: lt } }, `${_} failed`);
          return;
        }
        if (p && lt.result?.state === "succeeded" && x.delete(X), lt.result && typeof lt.result == "object") {
          const { success: oe, ...Ln } = lt.result;
          k.public_state = { ...k.public_state || {}, ...Ln };
        }
        if (k.drive_status?.drives?.length)
          await G(k.id);
        else if (_ === "pause" || _ === "resume") {
          const oe = typeof lt.result?.paused == "boolean" ? lt.result.paused : _ === "pause";
          k.public_state = {
            ...k.public_state || {},
            enabled: !oe,
            status: lt.result?.status || (oe ? "paused" : "active")
          };
        }
      } catch (lt) {
        a.value = ut(lt, `${_} failed`);
      } finally {
        f.value = "";
      }
    }
    async function zn(k) {
      await Qt(k, u(k) ? "resume" : "pause");
    }
    function te(k) {
      pt.value = k, wt.value = "";
      const _ = C(k), p = {};
      for (const X of _?.delete_options || []) p[X.key] = !!X.default;
      Ut.value = p;
    }
    function ee(k) {
      return k ? C(k)?.delete_options || [] : [];
    }
    function Dn(k) {
      st.value = null, te(k);
    }
    async function An() {
      const k = pt.value;
      if (k) {
        Dt.value = !0, wt.value = "";
        try {
          const p = ee(k).length ? { options: { ...Ut.value } } : {}, { data: X } = await vt.delete(`/api/v1/automations/${k.id}`, { data: p });
          X?.success ? (In(k.id, X), pt.value = null, await xt()) : wt.value = ut({ response: { data: X } }, "failed to delete automation");
        } catch (_) {
          wt.value = ut(_, "failed to delete automation");
        } finally {
          Dt.value = !1;
        }
      }
    }
    function En(k) {
      tt(k) && (st.value = k);
    }
    async function ne(k = !0) {
      st.value = null, k && await Jt();
    }
    Yn(async () => {
      try {
        await Jt(), zt.value && _t.openPreferredInstall();
      } catch (k) {
        a.value = ut(k, "host API unavailable");
      }
    }), me(() => {
      _t.unmountCustomInstallUi(), Z();
    });
    const { acceptDeletion: In } = qo(n, (k) => k.id, void 0, xt);
    return (k, _) => (s(), l("div", Ji, [
      zt.value ? w("", !0) : (s(), l("header", Qi, [
        Gt.value ? w("", !0) : (s(), l(Y, { key: 0 }, [
          c("div", ts, [
            z(r(j), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[10] || (_[10] = c("div", { class: "kx-head-text" }, [
            c("h1", { class: "kx-head-title" }, "Automations"),
            c("p", { class: "kx-head-sub" }, "Scheduled and event-driven jobs that run on their own.")
          ], -1))
        ], 64)),
        c("div", es, [
          c("span", ns, $(n.value.length) + " automation" + $(n.value.length !== 1 ? "s" : ""), 1),
          c("div", os, [
            z(r(j), {
              icon: "tabler:search",
              class: "kx-search-ico",
              "aria-hidden": "true"
            }),
            W(c("input", {
              "onUpdate:modelValue": _[0] || (_[0] = (p) => g.value = p),
              class: "kx-search-input",
              type: "text",
              placeholder: "Search automations…"
            }, null, 512), [
              [ue, g.value]
            ])
          ]),
          z(r(et), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: _[1] || (_[1] = (p) => r(_t).openPreferredInstall())
          }, {
            icon: F(({ class: p }) => [
              z(r(j), {
                icon: "tabler:plus",
                class: q(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ])
      ])),
      !zt.value && a.value ? (s(), l("div", rs, $(a.value), 1)) : w("", !0),
      zt.value ? w("", !0) : (s(), l("div", as, [
        i.value && !n.value.length ? (s(), l("div", is, [
          z(r(j), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          _[11] || (_[11] = V(" Loading… ", -1))
        ])) : n.value.length ? r(m).length ? (s(), l("div", ds, [
          (s(!0), l(Y, null, dt(r(m), (p) => (s(), l("div", {
            key: p.id,
            class: q(["kx-row", y.value === p.id && "is-open"])
          }, [
            c("button", {
              type: "button",
              class: "kx-open",
              "aria-label": `Open ${r(d)(p)} details`,
              onClick: (X) => !p.deleting_at && $n(p),
              disabled: !!p.deleting_at
            }, [
              c("span", bs, [
                z(r(j), {
                  icon: r(P)(p),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("span", ps, [
                W((s(), l("span", {
                  class: "kx-name kx-cut",
                  title: r(d)(p)
                }, [
                  V($(r(d)(p)), 1)
                ], 8, fs)), [
                  [r(nt)]
                ]),
                W((s(), l("span", ms, [
                  c("span", null, $(r(C)(p)?.title || "Automation"), 1),
                  r(I)(p) ? (s(), l("span", gs, " · " + $(r(I)(p)), 1)) : w("", !0),
                  r(Lt)(p.drive_status).last ? (s(), l("span", vs, " · last ran " + $(r(yt)(r(Lt)(p.drive_status).last, { future: !0 })), 1)) : w("", !0),
                  r(Lt)(p.drive_status).next ? (s(), l("span", hs, " · next " + $(r(yt)(r(Lt)(p.drive_status).next, { future: !0 })), 1)) : w("", !0)
                ])), [
                  [r(nt)]
                ])
              ])
            ], 8, cs),
            z(r(ge), {
              severity: r(gn)(r(it)(p).kind),
              class: "kx-badge kx-tag-sm"
            }, {
              default: F(() => [
                r(it)(p).kind === "live" ? (s(), U(r(j), {
                  key: 0,
                  icon: "tabler:loader-2",
                  class: "spin",
                  "aria-hidden": "true"
                })) : w("", !0),
                V(" " + $(r(it)(p).label), 1)
              ]),
              _: 2
            }, 1032, ["severity"]),
            c("div", ys, [
              (r(K)(p, "pause") || r(K)(p, "resume")) && !r(bt)(p) ? (s(), U(r(et), {
                key: 0,
                type: "button",
                severity: "secondary",
                outlined: "",
                size: "small",
                disabled: !!p.deleting_at || f.value === p.id,
                "aria-label": `${r(u)(p) ? "Resume" : "Pause"} ${r(d)(p)}`,
                title: r(u)(p) ? "Resume" : "Pause",
                onClick: (X) => zn(p)
              }, {
                icon: F(({ class: X }) => [
                  z(r(j), {
                    icon: r(u)(p) ? "tabler:player-play-filled" : "tabler:player-pause",
                    "aria-hidden": "true",
                    class: q(X)
                  }, null, 8, ["icon", "class"])
                ]),
                _: 2
              }, 1032, ["disabled", "aria-label", "title", "onClick"])) : w("", !0),
              z(un, {
                items: r(B)(p),
                name: r(d)(p),
                busy: !!p.deleting_at || f.value === p.id,
                onSelect: (X) => we(p, X)
              }, null, 8, ["items", "name", "busy", "onSelect"])
            ]),
            p.deleting_at || r(Q)(p) || r(ot)(p).length || r(J)(p).length ? (s(), l("div", ks, [
              z(Fo, {
                state: p,
                onRetry: (X) => te(p)
              }, null, 8, ["state", "onRetry"]),
              r(Q)(p) ? (s(), l("div", {
                key: 0,
                class: q(["kx-rowmsg", `kx-rowmsg-${r(Q)(p)?.tone}`])
              }, [
                z(r(j), {
                  icon: r(Q)(p)?.tone === "error" ? "tabler:alert-circle" : "tabler:circle-check",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                W((s(), l("span", {
                  class: "kx-rowmsg-txt kx-cut",
                  title: r(Q)(p)?.text
                }, [
                  V($(r(Q)(p)?.text), 1)
                ], 8, xs)), [
                  [r(nt)]
                ]),
                r(Q)(p)?.tone === "error" && r(ct)(p) ? (s(), U(r(et), {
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
                  onClick: (X) => $e(p)
                }, {
                  icon: F(({ class: X }) => [
                    z(r(j), {
                      icon: "tabler:rotate-clockwise-2",
                      "aria-hidden": "true",
                      class: q(X)
                    }, null, 8, ["class"])
                  ]),
                  _: 1
                }, 8, ["aria-label", "disabled", "onClick"])) : w("", !0)
              ], 2)) : w("", !0),
              z(ya, {
                face: r(J)(p),
                detail: r(ot)(p)
              }, null, 8, ["face", "detail"])
            ])) : w("", !0)
          ], 2))), 128))
        ])) : (s(), l("div", us, [..._[14] || (_[14] = [
          c("div", { class: "kx-empty-title" }, "No matches", -1),
          c("div", { class: "kx-empty-sub" }, "No automations match the current search.", -1)
        ])])) : (s(), l("div", ss, [
          c("div", ls, [
            z(r(j), {
              icon: "tabler:bolt",
              "aria-hidden": "true"
            })
          ]),
          _[12] || (_[12] = c("div", { class: "kx-empty-title" }, "No automations yet", -1)),
          _[13] || (_[13] = c("div", { class: "kx-empty-sub" }, "Choose an automation type to get started.", -1)),
          z(r(et), {
            type: "button",
            "data-testid": "automations-add",
            label: "Add automation",
            onClick: _[2] || (_[2] = (p) => r(_t).openPreferredInstall())
          }, {
            icon: F(({ class: p }) => [
              z(r(j), {
                icon: "tabler:plus",
                class: q(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]))
      ])),
      r(T) ? (s(), U(Ki, {
        key: 3,
        automation: r(T),
        type: r(v),
        onClose: Cn,
        onAction: Sn,
        onRecover: Pn,
        onChanged: r(xt)
      }, null, 8, ["automation", "type", "onChanged"])) : w("", !0),
      z(ca, {
        flow: r(_t),
        "component-mode": Gt.value,
        "dialog-pt": e
      }, null, 8, ["flow", "component-mode"]),
      st.value ? (s(), U(r(Rt), {
        key: 4,
        visible: !!st.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal kx-modal-manage",
        "aria-label": r(d)(st.value),
        "onUpdate:visible": _[6] || (_[6] = (p) => {
          p || ne(!1);
        })
      }, {
        header: F(() => [
          c("span", _s, [
            z(r(j), {
              icon: r(P)(st.value),
              "aria-hidden": "true"
            }, null, 8, ["icon"])
          ]),
          c("span", ws, [
            c("span", $s, $(r(d)(st.value)), 1),
            W((s(), l("span", Cs, [
              V($(r(C)(st.value)?.title || "Automation"), 1)
            ])), [
              [r(nt)]
            ])
          ])
        ]),
        footer: F(() => [
          z(r(et), {
            type: "button",
            class: "kx-foot-delete",
            severity: "danger",
            outlined: "",
            label: "Delete",
            onClick: _[5] || (_[5] = (p) => Dn(st.value))
          }, {
            icon: F(({ class: p }) => [
              z(r(j), {
                icon: "tabler:trash",
                "aria-hidden": "true",
                class: q(p)
              }, null, 8, ["class"])
            ]),
            _: 1
          })
        ]),
        default: F(() => [
          c("div", Ss, [
            z(Wt, {
              class: "kx-manage-host",
              tag: r(tt)(st.value),
              config: r(N)(st.value),
              meta: { location: r(R)(st.value) },
              onCreated: _[3] || (_[3] = (p) => ne(!0)),
              onClose: _[4] || (_[4] = (p) => ne(!0)),
              onChange: r(xt)
            }, null, 8, ["tag", "config", "meta", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : w("", !0),
      gt.value ? (s(), U(r(Rt), {
        key: 5,
        visible: !!gt.value,
        modal: "",
        pt: e,
        class: "kx-modal",
        "aria-label": `Share ${r(d)(gt.value)}`,
        "onUpdate:visible": _[7] || (_[7] = (p) => {
          p || _e();
        })
      }, {
        header: F(() => [
          c("span", Ps, [
            z(r(j), {
              icon: "tabler:users",
              "aria-hidden": "true"
            })
          ]),
          c("span", zs, [
            c("span", Ds, "Share " + $(r(d)(gt.value)), 1),
            W((s(), l("span", As, [
              V($(r(C)(gt.value)?.title || "Automation"), 1)
            ])), [
              [r(nt)]
            ])
          ])
        ]),
        default: F(() => [
          c("div", Es, [
            z(Wt, {
              class: "kx-manage-host",
              tag: "kickside-share",
              config: wn(gt.value),
              onClose: _e,
              onChange: r(xt)
            }, null, 8, ["config", "onChange"])
          ])
        ]),
        _: 1
      }, 8, ["visible", "aria-label"])) : w("", !0),
      pt.value ? (s(), U(r(Rt), {
        key: 6,
        visible: !!pt.value,
        modal: !0,
        "dismissable-mask": !0,
        pt: e,
        class: "kx-modal",
        header: "Delete automation",
        "aria-label": "Delete automation",
        "onUpdate:visible": _[9] || (_[9] = (p) => {
          p || (pt.value = null);
        })
      }, {
        footer: F(() => [
          z(r(et), {
            type: "button",
            label: "Cancel",
            severity: "secondary",
            outlined: "",
            disabled: Dt.value,
            onClick: _[8] || (_[8] = (p) => pt.value = null)
          }, null, 8, ["disabled"]),
          z(r(et), {
            type: "button",
            "data-testid": "automations-confirm-delete",
            severity: "danger",
            label: "Delete",
            loading: Dt.value,
            disabled: Dt.value,
            onClick: An
          }, {
            icon: F(({ class: p }) => [
              z(r(j), {
                icon: "tabler:trash",
                class: q(p),
                "aria-hidden": "true"
              }, null, 8, ["class"])
            ]),
            _: 1
          }, 8, ["loading", "disabled"])
        ]),
        default: F(() => [
          c("div", Is, [
            c("p", null, [
              _[15] || (_[15] = V(" Delete ", -1)),
              c("strong", null, $(r(d)(pt.value)), 1),
              _[16] || (_[16] = V("? It will stop running and its setup will be removed. This can't be undone. ", -1))
            ]),
            ee(pt.value).length ? (s(), l("div", Ls, [
              (s(!0), l(Y, null, dt(ee(pt.value), (p) => (s(), l("label", {
                key: p.key,
                class: "kx-delopt"
              }, [
                W(c("input", {
                  "onUpdate:modelValue": (X) => Ut.value[p.key] = X,
                  type: "checkbox"
                }, null, 8, Rs), [
                  [Ke, Ut.value[p.key]]
                ]),
                c("span", Ms, [
                  c("span", js, $(p.title || p.key), 1),
                  p.description ? (s(), l("span", Ts, $(p.description), 1)) : w("", !0)
                ])
              ]))), 128))
            ])) : w("", !0),
            wt.value ? (s(), l("div", Os, $(wt.value), 1)) : w("", !0)
          ])
        ]),
        _: 1
      }, 8, ["visible"])) : w("", !0)
    ]));
  }
}), Zs = {
  rootComponent: Bs,
  plugins: [Zn]
};
export {
  Zs as mountConfig
};
//# sourceMappingURL=lazy-mount-DSNXyxpy.js.map
