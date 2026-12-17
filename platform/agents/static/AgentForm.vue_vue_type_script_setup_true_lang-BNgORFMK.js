import { defineComponent as X, openBlock as u, createElementBlock as g, Fragment as N, renderList as ct, withKeys as dt, normalizeClass as U, createBlock as F, unref as h, createCommentVNode as $, createTextVNode as A, toDisplayString as L, mergeProps as _, renderSlot as B, resolveComponent as bt, resolveDirective as Vt, withDirectives as M, resolveDynamicComponent as yt, withCtx as j, createElementVNode as l, computed as E, createVNode as z, Transition as he, ref as H, onMounted as Rt, watch as kt, onBeforeUnmount as me, shallowRef as ve, vModelText as W, isRef as ye, nextTick as ke } from "vue";
import { Icon as R } from "@iconify/vue";
import { v as we, _ as xe } from "./toolCatalog-CJzBi2P8.js";
import { B as at, n as Nt, d as Ht, s as St, f as Y, R as Kt, a as Ut, L as Ce, h as Z, i as Q, o as _e, U as Se, q as Pt, r as $e, t as Wt, w as Ee, c as ze, v as Ie, y as Le, A as Pe, S as De, _ as Be, x as ht, E as Ae } from "./wc-runtime-BREvwtdZ.js";
import { b as Oe, a as Te, s as Me } from "./index-BBQcPOpi.js";
import { loadByTagName as wt, api as mt } from "@wippy-fe/proxy";
import { _ as je } from "./WcMount.vue_vue_type_script_setup_true_lang-CNWT59Oh.js";
const Fe = ["aria-label"], Ve = ["aria-checked", "tabindex", "onClick"], Re = {
  key: 1,
  class: "kx-seg-count"
}, Ne = /* @__PURE__ */ X({
  __name: "KxSegmented",
  props: {
    modelValue: {},
    label: {},
    options: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = t, o = e;
    function s(r, p) {
      const v = n.options.findIndex((w) => w.value === n.modelValue), d = n.options[(v + r + n.options.length) % n.options.length];
      d && (p.preventDefault(), o("update:modelValue", d.value), Promise.resolve().then(() => p.currentTarget?.parentElement?.querySelector('[aria-checked="true"]')?.focus()));
    }
    return (r, p) => (u(), g("div", {
      class: "kx-seg",
      role: "radiogroup",
      "aria-label": t.label
    }, [
      (u(!0), g(N, null, ct(t.options, (v) => (u(), g("button", {
        key: v.value,
        type: "button",
        role: "radio",
        class: U(["kx-seg-opt", { on: v.value === t.modelValue }]),
        "aria-checked": v.value === t.modelValue,
        tabindex: v.value === t.modelValue ? 0 : -1,
        onClick: (d) => o("update:modelValue", v.value),
        onKeydown: [
          p[0] || (p[0] = dt((d) => s(1, d), ["right"])),
          p[1] || (p[1] = dt((d) => s(1, d), ["down"])),
          p[2] || (p[2] = dt((d) => s(-1, d), ["left"])),
          p[3] || (p[3] = dt((d) => s(-1, d), ["up"]))
        ]
      }, [
        v.icon ? (u(), F(h(R), {
          key: 0,
          icon: v.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        A(L(v.label), 1),
        v.count ? (u(), g("span", Re, L(v.count), 1)) : $("", !0)
      ], 42, Ve))), 128))
    ], 8, Fe));
  }
});
var He = `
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
`, Ke = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ht(n.value) && String(n.value).length === 1,
      "p-badge-dot": Nt(n.value) && !o.$slots.default,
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
}, Ue = at.extend({
  name: "badge",
  style: He,
  classes: Ke
}), We = {
  name: "BaseBadge",
  extends: St,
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
  style: Ue,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function tt(t) {
  "@babel/helpers - typeof";
  return tt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, tt(t);
}
function Dt(t, e, n) {
  return (e = Ze(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ze(t) {
  var e = Xe(t, "string");
  return tt(e) == "symbol" ? e : e + "";
}
function Xe(t, e) {
  if (tt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (tt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Zt = {
  name: "Badge",
  extends: We,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return Y(Dt(Dt({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, Ye = ["data-p"];
function Ge(t, e, n, o, s, r) {
  return u(), g("span", _({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [B(t.$slots, "default", {}, function() {
    return [A(L(t.value), 1)];
  })], 16, Ye);
}
Zt.render = Ge;
var qe = `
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
function et(t) {
  "@babel/helpers - typeof";
  return et = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, et(t);
}
function O(t, e, n) {
  return (e = Je(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Je(t) {
  var e = Qe(t, "string");
  return et(e) == "symbol" ? e : e + "";
}
function Qe(t, e) {
  if (et(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (et(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var tn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", O(O(O(O(O(O(O(O(O({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", O({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, en = at.extend({
  name: "button",
  style: qe,
  classes: tn
}), nn = {
  name: "BaseButton",
  extends: St,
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
  style: en,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function nt(t) {
  "@babel/helpers - typeof";
  return nt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, nt(t);
}
function D(t, e, n) {
  return (e = on(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function on(t) {
  var e = rn(t, "string");
  return nt(e) == "symbol" ? e : e + "";
}
function rn(t, e) {
  if (nt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (nt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var pt = {
  name: "Button",
  extends: nn,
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
      return _(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return Nt(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return Y(D(D(D(D(D(D(D(D(D(D({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return Y(D(D({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return Y(D(D({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Oe,
    Badge: Zt
  },
  directives: {
    ripple: Kt
  }
}, an = ["data-p"], ln = ["data-p"];
function sn(t, e, n, o, s, r) {
  var p = bt("SpinnerIcon"), v = bt("Badge"), d = Vt("ripple");
  return t.asChild ? B(t.$slots, "default", {
    key: 1,
    class: U(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : M((u(), F(yt(t.as), _({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: j(function() {
      return [B(t.$slots, "default", {}, function() {
        return [t.loading ? B(t.$slots, "loadingicon", _({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (u(), g("span", _({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (u(), F(p, _({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : B(t.$slots, "icon", _({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (u(), g("span", _({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, an)) : $("", !0)];
        }), t.label ? (u(), g("span", _({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), L(t.label), 17, ln)) : $("", !0), t.badge ? (u(), F(v, {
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
  }, 16, ["class", "data-p"])), [[d]]);
}
pt.render = sn;
var Xt = {
  name: "WindowMaximizeIcon",
  extends: Ut
};
function dn(t) {
  return pn(t) || bn(t) || cn(t) || un();
}
function un() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function cn(t, e) {
  if (t) {
    if (typeof t == "string") return xt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xt(t, e) : void 0;
  }
}
function bn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function pn(t) {
  if (Array.isArray(t)) return xt(t);
}
function xt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function gn(t, e, n, o, s, r) {
  return u(), g("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), dn(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14ZM9.77805 7.42192C9.89013 7.534 10.0415 7.59788 10.2 7.59995C10.3585 7.59788 10.5099 7.534 10.622 7.42192C10.7341 7.30985 10.798 7.15844 10.8 6.99995V3.94242C10.8066 3.90505 10.8096 3.86689 10.8089 3.82843C10.8079 3.77159 10.7988 3.7157 10.7824 3.6623C10.756 3.55552 10.701 3.45698 10.622 3.37798C10.5099 3.2659 10.3585 3.20202 10.2 3.19995H7.00002C6.84089 3.19995 6.68828 3.26317 6.57576 3.37569C6.46324 3.48821 6.40002 3.64082 6.40002 3.79995C6.40002 3.95908 6.46324 4.11169 6.57576 4.22422C6.68828 4.33674 6.84089 4.39995 7.00002 4.39995H8.80006L6.19997 7.00005C6.10158 7.11005 6.04718 7.25246 6.04718 7.40005C6.04718 7.54763 6.10158 7.69004 6.19997 7.80005C6.30202 7.91645 6.44561 7.98824 6.59997 8.00005C6.75432 7.98824 6.89791 7.91645 6.99997 7.80005L9.60002 5.26841V6.99995C9.6021 7.15844 9.66598 7.30985 9.77805 7.42192ZM1.4 14H3.8C4.17066 13.9979 4.52553 13.8498 4.78763 13.5877C5.04973 13.3256 5.1979 12.9707 5.2 12.6V10.2C5.1979 9.82939 5.04973 9.47452 4.78763 9.21242C4.52553 8.95032 4.17066 8.80215 3.8 8.80005H1.4C1.02934 8.80215 0.674468 8.95032 0.412371 9.21242C0.150274 9.47452 0.00210008 9.82939 0 10.2V12.6C0.00210008 12.9707 0.150274 13.3256 0.412371 13.5877C0.674468 13.8498 1.02934 13.9979 1.4 14ZM1.25858 10.0586C1.29609 10.0211 1.34696 10 1.4 10H3.8C3.85304 10 3.90391 10.0211 3.94142 10.0586C3.97893 10.0961 4 10.147 4 10.2V12.6C4 12.6531 3.97893 12.704 3.94142 12.7415C3.90391 12.779 3.85304 12.8 3.8 12.8H1.4C1.34696 12.8 1.29609 12.779 1.25858 12.7415C1.22107 12.704 1.2 12.6531 1.2 12.6V10.2C1.2 10.147 1.22107 10.0961 1.25858 10.0586Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xt.render = gn;
var Yt = {
  name: "WindowMinimizeIcon",
  extends: Ut
};
function fn(t) {
  return yn(t) || vn(t) || mn(t) || hn();
}
function hn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mn(t, e) {
  if (t) {
    if (typeof t == "string") return Ct(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ct(t, e) : void 0;
  }
}
function vn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function yn(t) {
  if (Array.isArray(t)) return Ct(t);
}
function Ct(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function kn(t, e, n, o, s, r) {
  return u(), g("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), fn(e[0] || (e[0] = [l("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M11.8 0H2.2C1.61652 0 1.05694 0.231785 0.644365 0.644365C0.231785 1.05694 0 1.61652 0 2.2V7C0 7.15913 0.063214 7.31174 0.175736 7.42426C0.288258 7.53679 0.44087 7.6 0.6 7.6C0.75913 7.6 0.911742 7.53679 1.02426 7.42426C1.13679 7.31174 1.2 7.15913 1.2 7V2.2C1.2 1.93478 1.30536 1.68043 1.49289 1.49289C1.68043 1.30536 1.93478 1.2 2.2 1.2H11.8C12.0652 1.2 12.3196 1.30536 12.5071 1.49289C12.6946 1.68043 12.8 1.93478 12.8 2.2V11.8C12.8 12.0652 12.6946 12.3196 12.5071 12.5071C12.3196 12.6946 12.0652 12.8 11.8 12.8H7C6.84087 12.8 6.68826 12.8632 6.57574 12.9757C6.46321 13.0883 6.4 13.2409 6.4 13.4C6.4 13.5591 6.46321 13.7117 6.57574 13.8243C6.68826 13.9368 6.84087 14 7 14H11.8C12.3835 14 12.9431 13.7682 13.3556 13.3556C13.7682 12.9431 14 12.3835 14 11.8V2.2C14 1.61652 13.7682 1.05694 13.3556 0.644365C12.9431 0.231785 12.3835 0 11.8 0ZM6.368 7.952C6.44137 7.98326 6.52025 7.99958 6.6 8H9.8C9.95913 8 10.1117 7.93678 10.2243 7.82426C10.3368 7.71174 10.4 7.55913 10.4 7.4C10.4 7.24087 10.3368 7.08826 10.2243 6.97574C10.1117 6.86321 9.95913 6.8 9.8 6.8H8.048L10.624 4.224C10.73 4.11026 10.7877 3.95982 10.7849 3.80438C10.7822 3.64894 10.7192 3.50063 10.6093 3.3907C10.4994 3.28077 10.3511 3.2178 10.1956 3.21506C10.0402 3.21232 9.88974 3.27002 9.776 3.376L7.2 5.952V4.2C7.2 4.04087 7.13679 3.88826 7.02426 3.77574C6.91174 3.66321 6.75913 3.6 6.6 3.6C6.44087 3.6 6.28826 3.66321 6.17574 3.77574C6.06321 3.88826 6 4.04087 6 4.2V7.4C6.00042 7.47975 6.01674 7.55862 6.048 7.632C6.07656 7.70442 6.11971 7.7702 6.17475 7.82524C6.2298 7.88029 6.29558 7.92344 6.368 7.952ZM1.4 8.80005H3.8C4.17066 8.80215 4.52553 8.95032 4.78763 9.21242C5.04973 9.47452 5.1979 9.82939 5.2 10.2V12.6C5.1979 12.9707 5.04973 13.3256 4.78763 13.5877C4.52553 13.8498 4.17066 13.9979 3.8 14H1.4C1.02934 13.9979 0.674468 13.8498 0.412371 13.5877C0.150274 13.3256 0.00210008 12.9707 0 12.6V10.2C0.00210008 9.82939 0.150274 9.47452 0.412371 9.21242C0.674468 8.95032 1.02934 8.80215 1.4 8.80005ZM3.94142 12.7415C3.97893 12.704 4 12.6531 4 12.6V10.2C4 10.147 3.97893 10.0961 3.94142 10.0586C3.90391 10.0211 3.85304 10 3.8 10H1.4C1.34696 10 1.29609 10.0211 1.25858 10.0586C1.22107 10.0961 1.2 10.147 1.2 10.2V12.6C1.2 12.6531 1.22107 12.704 1.25858 12.7415C1.29609 12.779 1.34696 12.8 1.4 12.8H3.8C3.85304 12.8 3.90391 12.779 3.94142 12.7415Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Yt.render = kn;
var wn = at.extend({
  name: "focustrap-directive"
}), xn = _e.extend({
  style: wn
});
function ot(t) {
  "@babel/helpers - typeof";
  return ot = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, ot(t);
}
function Bt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function At(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Bt(Object(n), !0).forEach(function(o) {
      Cn(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Bt(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Cn(t, e, n) {
  return (e = _n(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function _n(t) {
  var e = Sn(t, "string");
  return ot(e) == "symbol" ? e : e + "";
}
function Sn(t, e) {
  if (ot(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (ot(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var $n = xn.extend("focustrap", {
  mounted: function(e, n) {
    var o = n.value || {}, s = o.disabled;
    s || (this.createHiddenFocusableElements(e, n), this.bind(e, n), this.autoElementFocus(e, n)), e.setAttribute("data-pd-focustrap", !0), this.$el = e;
  },
  updated: function(e, n) {
    var o = n.value || {}, s = o.disabled;
    s && this.unbind(e);
  },
  unmounted: function(e) {
    this.unbind(e);
  },
  methods: {
    getComputedSelector: function(e) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(e ?? "");
    },
    bind: function(e, n) {
      var o = this, s = n.value || {}, r = s.onFocusIn, p = s.onFocusOut;
      e.$_pfocustrap_mutationobserver = new MutationObserver(function(v) {
        v.forEach(function(d) {
          if (d.type === "childList" && !e.contains(document.activeElement)) {
            var w = function(f) {
              var y = Pt(f) ? Pt(f, o.getComputedSelector(e.$_pfocustrap_focusableselector)) ? f : Q(e, o.getComputedSelector(e.$_pfocustrap_focusableselector)) : Q(f);
              return Ht(y) ? y : f.nextSibling && w(f.nextSibling);
            };
            Z(w(d.nextSibling));
          }
        });
      }), e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_mutationobserver.observe(e, {
        childList: !0
      }), e.$_pfocustrap_focusinlistener = function(v) {
        return r && r(v);
      }, e.$_pfocustrap_focusoutlistener = function(v) {
        return p && p(v);
      }, e.addEventListener("focusin", e.$_pfocustrap_focusinlistener), e.addEventListener("focusout", e.$_pfocustrap_focusoutlistener);
    },
    unbind: function(e) {
      e.$_pfocustrap_mutationobserver && e.$_pfocustrap_mutationobserver.disconnect(), e.$_pfocustrap_focusinlistener && e.removeEventListener("focusin", e.$_pfocustrap_focusinlistener) && (e.$_pfocustrap_focusinlistener = null), e.$_pfocustrap_focusoutlistener && e.removeEventListener("focusout", e.$_pfocustrap_focusoutlistener) && (e.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(e) {
      this.autoElementFocus(this.$el, {
        value: At(At({}, e), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(e, n) {
      var o = n.value || {}, s = o.autoFocusSelector, r = s === void 0 ? "" : s, p = o.firstFocusableSelector, v = p === void 0 ? "" : p, d = o.autoFocus, w = d === void 0 ? !1 : d, C = Q(e, "[autofocus]".concat(this.getComputedSelector(r)));
      w && !C && (C = Q(e, this.getComputedSelector(v))), Z(C);
    },
    onFirstHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, r = s === o.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Q(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_lasthiddenfocusableelement;
      Z(r);
    },
    onLastHiddenElementFocus: function(e) {
      var n, o = e.currentTarget, s = e.relatedTarget, r = s === o.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Ce(o.parentElement, this.getComputedSelector(o.$_pfocustrap_focusableselector)) : o.$_pfocustrap_firsthiddenfocusableelement;
      Z(r);
    },
    createHiddenFocusableElements: function(e, n) {
      var o = this, s = n.value || {}, r = s.tabIndex, p = r === void 0 ? 0 : r, v = s.firstFocusableSelector, d = v === void 0 ? "" : v, w = s.lastFocusableSelector, C = w === void 0 ? "" : w, f = function(S) {
        return Se("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: S?.bind(o)
        });
      }, y = f(this.onFirstHiddenElementFocus), i = f(this.onLastHiddenElementFocus);
      y.$_pfocustrap_lasthiddenfocusableelement = i, y.$_pfocustrap_focusableselector = d, y.setAttribute("data-pc-section", "firstfocusableelement"), i.$_pfocustrap_firsthiddenfocusableelement = y, i.$_pfocustrap_focusableselector = C, i.setAttribute("data-pc-section", "lastfocusableelement"), e.prepend(y), e.append(i);
    }
  }
});
function Ot() {
  Ee({
    variableName: Wt("scrollbar.width").name
  });
}
function Tt() {
  $e({
    variableName: Wt("scrollbar.width").name
  });
}
var En = `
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
`, zn = {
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
}, In = {
  mask: function(e) {
    var n = e.props, o = ["left", "right", "top", "topleft", "topright", "bottom", "bottomleft", "bottomright"], s = o.find(function(r) {
      return r === n.position;
    });
    return ["p-dialog-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": n.modal
    }, s ? "p-dialog-".concat(s) : ""];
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
}, Ln = at.extend({
  name: "dialog",
  style: En,
  classes: In,
  inlineStyles: zn
}), Pn = {
  name: "BaseDialog",
  extends: St,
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
  style: Ln,
  provide: function() {
    return {
      $pcDialog: this,
      $parentInstance: this
    };
  }
}, Gt = {
  name: "Dialog",
  extends: Pn,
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
    this.unbindDocumentState(), this.unbindGlobalListeners(), this.destroyStyle(), this.mask && this.autoZIndex && ht.clear(this.mask), this.container = null, this.mask = null;
  },
  mounted: function() {
    this.breakpoints && this.createStyle();
  },
  methods: {
    close: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.target = document.activeElement, this.enableDocumentSettings(), this.bindGlobalListeners(), this.autoZIndex && ht.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.focus();
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Ae(this.mask, "p-overlay-mask-leave-active"), this.dragging && this.documentDragEndListener && this.documentDragEndListener();
    },
    onLeave: function() {
      this.$emit("hide"), Z(this.target), this.target = null, this.focusableClose = null, this.focusableMax = null;
    },
    onAfterLeave: function() {
      this.autoZIndex && ht.clear(this.mask), this.containerVisible = !1, this.unbindDocumentState(), this.unbindGlobalListeners(), this.$emit("after-hide");
    },
    onMaskMouseDown: function(e) {
      this.maskMouseDownTarget = e.target;
    },
    onMaskMouseUp: function() {
      this.dismissableMask && this.modal && this.mask === this.maskMouseDownTarget && this.close();
    },
    focus: function() {
      var e = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.footer && e(this.footerContainer);
      n || (n = this.$slots.header && e(this.headerContainer), n || (n = this.$slots.default && e(this.content), n || (this.maximizable ? (this.focusableMax = !0, n = this.maximizableButton) : (this.focusableClose = !0, n = this.closeButton)))), n && Z(n, {
        focusVisible: !0
      });
    },
    maximize: function(e) {
      this.maximized ? (this.maximized = !1, this.$emit("unmaximize", e)) : (this.maximized = !0, this.$emit("maximize", e)), this.modal || (this.maximized ? Ot() : Tt());
    },
    enableDocumentSettings: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Ot();
    },
    unbindDocumentState: function() {
      (this.modal || !this.modal && this.blockScroll || this.maximizable && this.maximized) && Tt();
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
        this.styleElement = document.createElement("style"), this.styleElement.type = "text/css", Be(this.styleElement, "nonce", (e = this.$primevue) === null || e === void 0 || (e = e.config) === null || e === void 0 || (e = e.csp) === null || e === void 0 ? void 0 : e.nonce), document.head.appendChild(this.styleElement);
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
      e.target.closest("div").getAttribute("data-pc-section") !== "headeractions" && this.draggable && (this.dragging = !0, this.lastPageX = e.pageX, this.lastPageY = e.pageY, this.container.style.margin = "0", document.body.setAttribute("data-p-unselectable-text", "true"), !this.isUnstyled && De(document.body, {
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
          var o = Ie(e.container), s = Le(e.container), r = n.pageX - e.lastPageX, p = n.pageY - e.lastPageY, v = e.container.getBoundingClientRect(), d = v.left + r, w = v.top + p, C = Pe(), f = getComputedStyle(e.container), y = parseFloat(f.marginLeft), i = parseFloat(f.marginTop);
          e.container.style.position = "fixed", e.keepInViewport ? (d >= e.minX && d + o < C.width && (e.lastPageX = n.pageX, e.container.style.left = d - y + "px"), w >= e.minY && w + s < C.height && (e.lastPageY = n.pageY, e.container.style.top = w - i + "px")) : (e.lastPageX = n.pageX, e.container.style.left = d - y + "px", e.lastPageY = n.pageY, e.container.style.top = w - i + "px");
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
      return Y({
        maximized: this.maximized,
        modal: this.modal
      });
    }
  },
  directives: {
    ripple: Kt,
    focustrap: $n
  },
  components: {
    Button: pt,
    Portal: ze,
    WindowMinimizeIcon: Yt,
    WindowMaximizeIcon: Xt,
    TimesIcon: Te
  }
};
function rt(t) {
  "@babel/helpers - typeof";
  return rt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, rt(t);
}
function Mt(t, e) {
  var n = Object.keys(t);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(t);
    e && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(t, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function jt(t) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Mt(Object(n), !0).forEach(function(o) {
      Dn(t, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(t, Object.getOwnPropertyDescriptors(n)) : Mt(Object(n)).forEach(function(o) {
      Object.defineProperty(t, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return t;
}
function Dn(t, e, n) {
  return (e = Bn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Bn(t) {
  var e = An(t, "string");
  return rt(e) == "symbol" ? e : e + "";
}
function An(t, e) {
  if (rt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (rt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var On = ["data-p"], Tn = ["aria-labelledby", "aria-modal", "data-p"], Mn = ["id"], jn = ["data-p"];
function Fn(t, e, n, o, s, r) {
  var p = bt("Button"), v = bt("Portal"), d = Vt("focustrap");
  return u(), F(v, {
    appendTo: t.appendTo
  }, {
    default: j(function() {
      return [s.containerVisible ? (u(), g("div", _({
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
      }, t.ptm("mask")), [z(he, _({
        name: "p-dialog",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, t.ptm("transition")), {
        default: j(function() {
          return [t.visible ? M((u(), g("div", _({
            key: 0,
            ref: r.containerRef,
            class: t.cx("root"),
            style: t.sx("root"),
            role: "dialog",
            "aria-labelledby": r.ariaLabelledById,
            "aria-modal": t.modal,
            "data-p": r.dataP
          }, t.ptmi("root")), [t.$slots.container ? B(t.$slots, "container", {
            key: 0,
            closeCallback: r.close,
            maximizeCallback: function(C) {
              return r.maximize(C);
            },
            initDragCallback: r.initDrag
          }) : (u(), g(N, {
            key: 1
          }, [t.showHeader ? (u(), g("div", _({
            key: 0,
            ref: r.headerContainerRef,
            class: t.cx("header"),
            onMousedown: e[0] || (e[0] = function() {
              return r.initDrag && r.initDrag.apply(r, arguments);
            })
          }, t.ptm("header")), [B(t.$slots, "header", {
            class: U(t.cx("title"))
          }, function() {
            return [t.header ? (u(), g("span", _({
              key: 0,
              id: r.ariaLabelledById,
              class: t.cx("title")
            }, t.ptm("title")), L(t.header), 17, Mn)) : $("", !0)];
          }), l("div", _({
            class: t.cx("headerActions")
          }, t.ptm("headerActions")), [t.maximizable ? B(t.$slots, "maximizebutton", {
            key: 0,
            maximized: s.maximized,
            maximizeCallback: function(C) {
              return r.maximize(C);
            }
          }, function() {
            return [z(p, _({
              ref: r.maximizableRef,
              autofocus: s.focusableMax,
              class: t.cx("pcMaximizeButton"),
              onClick: r.maximize,
              tabindex: t.maximizable ? "0" : "-1",
              unstyled: t.unstyled
            }, t.maximizeButtonProps, {
              pt: t.ptm("pcMaximizeButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: j(function(w) {
                return [B(t.$slots, "maximizeicon", {
                  maximized: s.maximized
                }, function() {
                  return [(u(), F(yt(r.maximizeIconComponent), _({
                    class: [w.class, s.maximized ? t.minimizeIcon : t.maximizeIcon]
                  }, t.ptm("pcMaximizeButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "tabindex", "unstyled", "pt"])];
          }) : $("", !0), t.closable ? B(t.$slots, "closebutton", {
            key: 1,
            closeCallback: r.close
          }, function() {
            return [z(p, _({
              ref: r.closeButtonRef,
              autofocus: s.focusableClose,
              class: t.cx("pcCloseButton"),
              onClick: r.close,
              "aria-label": r.closeAriaLabel,
              unstyled: t.unstyled
            }, t.closeButtonProps, {
              pt: t.ptm("pcCloseButton"),
              "data-pc-group-section": "headericon"
            }), {
              icon: j(function(w) {
                return [B(t.$slots, "closeicon", {}, function() {
                  return [(u(), F(yt(t.closeIcon ? "span" : "TimesIcon"), _({
                    class: [t.closeIcon, w.class]
                  }, t.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["autofocus", "class", "onClick", "aria-label", "unstyled", "pt"])];
          }) : $("", !0)], 16)], 16)) : $("", !0), l("div", _({
            ref: r.contentRef,
            class: [t.cx("content"), t.contentClass],
            style: t.contentStyle,
            "data-p": r.dataP
          }, jt(jt({}, t.contentProps), t.ptm("content"))), [B(t.$slots, "default")], 16, jn), t.footer || t.$slots.footer ? (u(), g("div", _({
            key: 1,
            ref: r.footerContainerRef,
            class: t.cx("footer")
          }, t.ptm("footer")), [B(t.$slots, "footer", {}, function() {
            return [A(L(t.footer), 1)];
          })], 16)) : $("", !0)], 64))], 16, Tn)), [[d, {
            disabled: !t.modal
          }]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, On)) : $("", !0)];
    }),
    _: 3
  }, 8, ["appendTo"]);
}
Gt.render = Fn;
var Vn = `
    .p-toggleswitch {
        display: inline-block;
        width: dt('toggleswitch.width');
        height: dt('toggleswitch.height');
    }

    .p-toggleswitch-input {
        cursor: pointer;
        appearance: none;
        position: absolute;
        top: 0;
        inset-inline-start: 0;
        width: 100%;
        height: 100%;
        padding: 0;
        margin: 0;
        opacity: 0;
        z-index: 1;
        outline: 0 none;
        border-radius: dt('toggleswitch.border.radius');
    }

    .p-toggleswitch-slider {
        cursor: pointer;
        width: 100%;
        height: 100%;
        border-width: dt('toggleswitch.border.width');
        border-style: solid;
        border-color: dt('toggleswitch.border.color');
        background: dt('toggleswitch.background');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            border-color dt('toggleswitch.transition.duration'),
            outline-color dt('toggleswitch.transition.duration'),
            box-shadow dt('toggleswitch.transition.duration');
        border-radius: dt('toggleswitch.border.radius');
        outline-color: transparent;
        box-shadow: dt('toggleswitch.shadow');
    }

    .p-toggleswitch-handle {
        position: absolute;
        top: 50%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: dt('toggleswitch.handle.background');
        color: dt('toggleswitch.handle.color');
        width: dt('toggleswitch.handle.size');
        height: dt('toggleswitch.handle.size');
        inset-inline-start: dt('toggleswitch.gap');
        margin-block-start: calc(-1 * calc(dt('toggleswitch.handle.size') / 2));
        border-radius: dt('toggleswitch.handle.border.radius');
        transition:
            background dt('toggleswitch.transition.duration'),
            color dt('toggleswitch.transition.duration'),
            inset-inline-start dt('toggleswitch.slide.duration'),
            box-shadow dt('toggleswitch.slide.duration');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.background');
        border-color: dt('toggleswitch.checked.border.color');
    }

    .p-toggleswitch.p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.background');
        color: dt('toggleswitch.handle.checked.color');
        inset-inline-start: calc(dt('toggleswitch.width') - calc(dt('toggleswitch.handle.size') + dt('toggleswitch.gap')));
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-slider {
        background: dt('toggleswitch.hover.background');
        border-color: dt('toggleswitch.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover) .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.hover.background');
        color: dt('toggleswitch.handle.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-slider {
        background: dt('toggleswitch.checked.hover.background');
        border-color: dt('toggleswitch.checked.hover.border.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:hover).p-toggleswitch-checked .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.checked.hover.background');
        color: dt('toggleswitch.handle.checked.hover.color');
    }

    .p-toggleswitch:not(.p-disabled):has(.p-toggleswitch-input:focus-visible) .p-toggleswitch-slider {
        box-shadow: dt('toggleswitch.focus.ring.shadow');
        outline: dt('toggleswitch.focus.ring.width') dt('toggleswitch.focus.ring.style') dt('toggleswitch.focus.ring.color');
        outline-offset: dt('toggleswitch.focus.ring.offset');
    }

    .p-toggleswitch.p-invalid > .p-toggleswitch-slider {
        border-color: dt('toggleswitch.invalid.border.color');
    }

    .p-toggleswitch.p-disabled {
        opacity: 1;
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-slider {
        background: dt('toggleswitch.disabled.background');
    }

    .p-toggleswitch.p-disabled .p-toggleswitch-handle {
        background: dt('toggleswitch.handle.disabled.background');
    }
`, Rn = {
  root: {
    position: "relative"
  }
}, Nn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": n.checked,
      "p-disabled": o.disabled,
      "p-invalid": n.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, Hn = at.extend({
  name: "toggleswitch",
  style: Vn,
  classes: Nn,
  inlineStyles: Rn
}), Kn = {
  name: "BaseToggleSwitch",
  extends: Me,
  props: {
    trueValue: {
      type: null,
      default: !0
    },
    falseValue: {
      type: null,
      default: !1
    },
    readonly: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: null
    },
    inputId: {
      type: String,
      default: null
    },
    inputClass: {
      type: [String, Object],
      default: null
    },
    inputStyle: {
      type: Object,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    },
    ariaLabel: {
      type: String,
      default: null
    }
  },
  style: Hn,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, _t = {
  name: "ToggleSwitch",
  extends: Kn,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(e) {
      var n = e === "root" ? this.ptmi : this.ptm;
      return n(e, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(e) {
      if (!this.disabled && !this.readonly) {
        var n = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(n, e), this.$emit("change", e);
      }
    },
    onFocus: function(e) {
      this.$emit("focus", e);
    },
    onBlur: function(e) {
      var n, o;
      this.$emit("blur", e), (n = (o = this.formField).onBlur) === null || n === void 0 || n.call(o, e);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return Y({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Un = ["data-p-checked", "data-p-disabled", "data-p"], Wn = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Zn = ["data-p"], Xn = ["data-p"];
function Yn(t, e, n, o, s, r) {
  return u(), g("div", _({
    class: t.cx("root"),
    style: t.sx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [l("input", _({
    id: t.inputId,
    type: "checkbox",
    role: "switch",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    checked: r.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
    "aria-checked": r.checked,
    "aria-labelledby": t.ariaLabelledby,
    "aria-label": t.ariaLabel,
    "aria-invalid": t.invalid || void 0,
    onFocus: e[0] || (e[0] = function() {
      return r.onFocus && r.onFocus.apply(r, arguments);
    }),
    onBlur: e[1] || (e[1] = function() {
      return r.onBlur && r.onBlur.apply(r, arguments);
    }),
    onChange: e[2] || (e[2] = function() {
      return r.onChange && r.onChange.apply(r, arguments);
    })
  }, r.getPTOptions("input")), null, 16, Wn), l("div", _({
    class: t.cx("slider")
  }, r.getPTOptions("slider"), {
    "data-p": r.dataP
  }), [l("div", _({
    class: t.cx("handle")
  }, r.getPTOptions("handle"), {
    "data-p": r.dataP
  }), [B(t.$slots, "handle", {
    checked: r.checked
  })], 16, Xn)], 16, Zn)], 16, Un);
}
_t.render = Yn;
const Gn = {
  class: "kx-nav",
  role: "tablist",
  "aria-label": "Agent sections"
}, qn = ["aria-selected", "onClick"], Jn = { class: "kx-nav-ico" }, Qn = { class: "kx-nav-lbl" }, to = {
  key: 0,
  class: "kx-nav-meta"
}, eo = /* @__PURE__ */ X({
  __name: "AgentNav",
  props: {
    items: {},
    active: {}
  },
  emits: ["select"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, s) => (u(), g("nav", Gn, [
      (u(!0), g(N, null, ct(t.items, (r) => (u(), g("button", {
        key: r.key,
        type: "button",
        role: "tab",
        class: U(["kx-nav-item", t.active === r.key && "kx-nav-item-on"]),
        "aria-selected": t.active === r.key,
        onClick: (p) => n("select", r.key)
      }, [
        l("span", Jn, [
          z(h(R), {
            icon: r.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        l("span", Qn, L(r.label), 1),
        r.meta ? (u(), g("span", to, L(r.meta), 1)) : $("", !0)
      ], 10, qn))), 128))
    ]));
  }
}), no = /* @__PURE__ */ X({
  __name: "IconField",
  props: {
    modelValue: {},
    fallback: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = t, o = e, s = H(null);
    let r = null;
    function p(d) {
      o("update:modelValue", d.detail || "");
    }
    async function v() {
      if (s.value) {
        r && r.removeEventListener("select", p), s.value.innerHTML = "";
        try {
          customElements.get("wc-icon-picker") || await wt("wc-icon-picker", { timeoutMs: 8e3 });
        } catch {
        }
        s.value && (r = document.createElement("wc-icon-picker"), r.setAttribute("value", n.modelValue || ""), n.fallback && r.setAttribute("fallback", n.fallback), r.addEventListener("select", p), s.value.appendChild(r));
      }
    }
    return Rt(v), kt(() => n.modelValue, (d) => {
      r && r.getAttribute("value") !== d && r.setAttribute("value", d || "");
    }), me(() => {
      r && r.removeEventListener("select", p);
    }), (d, w) => (u(), g("div", {
      ref_key: "host",
      ref: s,
      class: "wc-iconfield"
    }, null, 512));
  }
});
function oo({ form: t, traits: e, redirectTrait: n }) {
  const o = E(() => e().filter((f) => f.id !== n)), s = (f) => t.value.traits.includes(f.id), r = E(() => o.value.filter(s));
  function p(f) {
    return !!f && typeof f == "object" && !Array.isArray(f);
  }
  function v(f) {
    const y = p(t.value.trait_contexts[f]) ? t.value.trait_contexts[f] : {}, i = p(t.value.trait_agent_options[f]) ? t.value.trait_agent_options[f] : null;
    return i ? { ...y, agent_options: i } : y;
  }
  function d(f, y) {
    if (p(y) && (Object.prototype.hasOwnProperty.call(y, "context") || Object.prototype.hasOwnProperty.call(y, "agent_options"))) {
      t.value.trait_contexts = { ...t.value.trait_contexts, [f]: p(y.context) ? y.context : {} };
      const k = { ...t.value.trait_agent_options };
      p(y.agent_options) && Object.keys(y.agent_options).length ? k[f] = y.agent_options : delete k[f], t.value.trait_agent_options = k;
      return;
    }
    t.value.trait_contexts = { ...t.value.trait_contexts, [f]: y };
    const i = { ...t.value.trait_agent_options };
    delete i[f], t.value.trait_agent_options = i;
  }
  const w = E(() => t.value.traits.filter((f) => f !== n));
  function C(f) {
    t.value.traits = [...t.value.traits.filter((y) => y === n), ...f];
  }
  return {
    selectableTraits: o,
    selectedCapabilities: w,
    activeTraits: r,
    traitMountConfig: v,
    onTraitConfig: d,
    onCapabilitiesChange: C
  };
}
const vt = "kickside.agents.traits:redirect", ro = "kickside.agents.traits:artifacts", ao = "kickside.uploads.traits:file_manager", ut = "user_agent:";
function io({ form: t, agentId: e, agents: n, redirectTrait: o }) {
  const s = H("delegates");
  function r(k) {
    const S = k.detail;
    return S && Array.isArray(S.selected) ? S.selected.map(String) : [];
  }
  function p(k) {
    const S = new Set([e(), `${ut}${e()}`].filter(Boolean));
    t.value.delegates = k.filter((x) => !S.has(x));
  }
  const v = (k) => k.startsWith(ut) ? k.slice(ut.length) : k, d = E(() => {
    const k = t.value.trait_contexts[o];
    return k && Array.isArray(k.targets) ? k.targets : [];
  }), w = E(() => d.value.map((k) => k.agent_id));
  function C(k) {
    t.value.trait_contexts = { ...t.value.trait_contexts, [o]: { targets: k } };
    const S = t.value.traits.indexOf(o);
    k.length && S < 0 ? t.value.traits.push(o) : !k.length && S >= 0 && t.value.traits.splice(S, 1);
  }
  function f(k) {
    const S = new Set([e(), `${ut}${e()}`].filter(Boolean)), x = k.filter((b) => !S.has(b)), I = new Map(d.value.map((b) => [b.agent_id, b.comment]));
    C(x.map((b) => ({ agent_id: b, comment: I.get(b) || "" })));
  }
  function y(k) {
    const S = v(k);
    return n().find((x) => x.id === S)?.title || S;
  }
  function i(k, S) {
    C(d.value.map((x) => x.agent_id === k ? { ...x, comment: S } : x));
  }
  return { routeView: s, pickIds: r, onDelegatesChange: p, redirectTargets: d, redirectSelectedIds: w, setRedirects: C, onRedirectsChange: f, redirectLabel: y, setRedirectCommentById: i };
}
function Ft(t, e) {
  if (t && typeof t == "object") {
    const n = t, o = n.response?.data?.error;
    if (typeof o == "string") return o;
    if (o && typeof o == "object" && typeof o.message == "string")
      return o.message;
    if (typeof n.message == "string" && n.message) return n.message;
  }
  return e;
}
function lo({ form: t, maxTokens: e, valid: n, tab: o, blank: s, agentId: r, parentId: p, models: v, redirectTrait: d, emitSaved: w }) {
  const C = H(!1), f = H(!1), y = H("");
  async function i(x) {
    C.value = !0, t.value = s(!1);
    try {
      const { data: I } = await mt.get(`/api/v1/user-agents/${x}`);
      if (I?.success && I.agent) {
        const b = I.agent;
        t.value = {
          title: b.title || "",
          description: b.description || "",
          icon: b.icon || "tabler:robot",
          public: b.public === !0,
          prompt: b.prompt || "",
          model: b.model || "",
          temperature: typeof b.temperature == "number" ? b.temperature : null,
          max_tokens: typeof b.max_tokens == "number" ? b.max_tokens : null,
          thinking_effort: typeof b.thinking_effort == "number" ? b.thinking_effort : null,
          traits: Array.isArray(b.traits) ? [...b.traits] : [],
          trait_contexts: b.trait_contexts && typeof b.trait_contexts == "object" ? { ...b.trait_contexts } : {},
          trait_agent_options: b.trait_agent_options && typeof b.trait_agent_options == "object" ? { ...b.trait_agent_options } : {},
          tools: Array.isArray(b.tools) ? [...b.tools] : [],
          delegates: Array.isArray(b.delegates) ? [...b.delegates] : [],
          memory_target_id: b.memory_target_id || "",
          memory_provider_id: b.memory_provider_id || ""
        }, t.value.model || (o.value = "model");
      }
    } catch (I) {
      y.value = Ft(I, "could not load agent");
    } finally {
      C.value = !1;
    }
  }
  function k(x) {
    const I = {};
    for (const b of t.value.traits)
      Object.prototype.hasOwnProperty.call(x, b) && (I[b] = x[b]);
    return I;
  }
  async function S() {
    if (!n.value) {
      y.value = t.value.title.trim() ? "Check the model and token limits." : "Name is required.", t.value.title.trim() && (o.value = "model");
      return;
    }
    f.value = !0, y.value = "";
    const x = {
      title: t.value.title.trim(),
      description: t.value.description,
      icon: t.value.icon,
      public: t.value.public,
      prompt: t.value.prompt,
      model: t.value.model,
      temperature: t.value.temperature ?? !1,
      thinking_effort: t.value.thinking_effort ?? !1,
      traits: t.value.traits,
      trait_contexts: k(t.value.trait_contexts),
      trait_agent_options: k(t.value.trait_agent_options),
      tools: t.value.tools,
      delegates: t.value.delegates,
      memory_target_id: t.value.memory_target_id,
      memory_provider_id: t.value.memory_provider_id
    };
    typeof e.value == "number" && (x.max_tokens = e.value);
    const I = r();
    if (I) {
      const b = /* @__PURE__ */ new Set([I, `user_agent:${I}`]);
      x.delegates = x.delegates.filter((V) => !b.has(V));
      const P = x.trait_contexts?.[d];
      if (P && Array.isArray(P.targets)) {
        const V = P.targets.filter((K) => !b.has(K.agent_id));
        x.trait_contexts = { ...x.trait_contexts, [d]: { ...P, targets: V } }, V.length || (x.traits = x.traits.filter((K) => K !== d));
      }
    }
    try {
      let b = I || "";
      if (I) {
        const { data: P } = await mt.put(`/api/v1/user-agents/${I}`, x);
        if (!P?.success) throw new Error(P?.error || "save failed");
      } else {
        const { data: P } = await mt.post("/api/v1/user-agents", { ...x, parent_id: p() || void 0 });
        if (!P?.success) throw new Error(P?.error || "create failed");
        b = P.component_id || "";
      }
      w(b);
    } catch (b) {
      y.value = Ft(b, "save failed");
    } finally {
      f.value = !1;
    }
  }
  return { loading: C, saving: f, error: y, loadAgent: i, save: S };
}
const so = { class: "kx-modal-head" }, uo = { class: "kx-modal-head-icon" }, co = { class: "kx-modal-head-text" }, bo = { class: "kx-modal-head-title" }, po = { class: "kx-modal-head-sub" }, go = {
  key: 0,
  class: "kx-2p"
}, fo = { class: "kx-loading" }, ho = {
  key: 1,
  class: "kx-2p"
}, mo = { class: "kx-2p-l" }, vo = { class: "kx-form" }, yo = { class: "kx-field" }, ko = { class: "kx-name-row" }, wo = { class: "kx-field" }, xo = { class: "kx-2p-r" }, Co = { class: "kx-2p-r-head" }, _o = { class: "kx-2p-r-body" }, So = {
  key: 0,
  class: "kx-form kx-form-grow"
}, $o = { class: "kx-field kx-field-grow" }, Eo = {
  key: 1,
  class: "kx-form"
}, zo = { class: "kx-field" }, Io = ["value"], Lo = {
  key: 0,
  class: "kx-field-err",
  "data-testid": "agent-model-required",
  role: "alert"
}, Po = { class: "kx-field" }, Do = ["placeholder", "aria-invalid"], Bo = {
  key: 0,
  class: "kx-field-err"
}, Ao = { class: "kx-field" }, Oo = { class: "kx-toggle" }, To = {
  key: 0,
  class: "kx-think"
}, Mo = { class: "kx-field-hint-inline" }, jo = { class: "kx-field" }, Fo = {
  key: 0,
  class: "kx-toggle"
}, Vo = {
  key: 1,
  class: "kx-sec-foot"
}, Ro = {
  key: 2,
  class: "kx-think"
}, No = { class: "kx-field-hint-inline" }, Ho = {
  key: 2,
  class: "kx-form"
}, Ko = {
  key: 0,
  class: "kx-group",
  "aria-label": "Existing direct tools"
}, Uo = { class: "kx-group-head" }, Wo = { class: "kx-group-meta" }, Zo = { class: "kx-direct-tools" }, Xo = ["data-tool-id"], Yo = ["aria-label", "onClick"], Go = {
  key: 3,
  class: "kx-form"
}, qo = ["selected"], Jo = ["selected"], Qo = {
  key: 0,
  class: "kx-redirect-comments"
}, tr = { class: "kx-redirect-comment-name" }, er = ["value", "onInput"], nr = { class: "kx-modal-foot" }, or = {
  key: 0,
  class: "kx-err inline kx-foot-err"
}, rr = {
  key: 1,
  class: "kx-embed"
}, ar = {
  class: "kx-modal kx-modal-agent kx-modal-embed",
  role: "dialog",
  "aria-modal": "true"
}, ir = 8e3, gr = /* @__PURE__ */ X({
  __name: "AgentForm",
  props: {
    open: { type: Boolean },
    embedded: { type: Boolean },
    agentId: {},
    traits: {},
    tools: {},
    models: {},
    agents: {},
    parentId: {}
  },
  emits: ["close", "saved"],
  setup(t, { emit: e }) {
    const n = ve(), o = X({
      setup(m, { slots: a }) {
        return n.value = a.default, () => {
        };
      }
    }), s = X({
      render() {
        return n.value ? n.value() : null;
      }
    }), r = t, p = e, v = E(() => {
      switch (d.value) {
        case "model":
          return "Model";
        case "caps":
          return "Capabilities";
        case "routing":
          return "Routing";
        default:
          return "Prompt";
      }
    }), d = H("prompt"), w = ["fast", "nano", "balanced", "premium"], C = E(() => {
      const m = /* @__PURE__ */ new Set();
      for (const a of r.models) for (const c of a.class || []) m.add(c);
      return [...m].sort((a, c) => {
        const T = w.indexOf(a), ft = w.indexOf(c);
        return (T < 0 ? 99 : T) - (ft < 0 ? 99 : ft) || a.localeCompare(c);
      });
    });
    function f() {
      return C.value.includes("fast") ? "class:fast" : C.value.length ? "class:" + C.value[0] : r.models[0]?.name || "";
    }
    function y(m = !0) {
      return {
        title: "",
        description: "",
        icon: "tabler:robot",
        prompt: "",
        public: !1,
        model: f(),
        temperature: null,
        max_tokens: null,
        thinking_effort: null,
        traits: m ? [ro, ao] : [],
        trait_contexts: {},
        trait_agent_options: {},
        tools: [],
        delegates: [],
        memory_target_id: "",
        memory_provider_id: ""
      };
    }
    const i = H(y()), k = E(() => !!r.agentId), S = E(() => i.value.tools.map((m) => ({
      id: m,
      title: r.tools.find((a) => a.id === m)?.title || m
    }))), x = E({
      get: () => r.open,
      set: (m) => {
        m || p("close");
      }
    }), I = H(null);
    function b() {
      ke(() => I.value?.focus({ preventScroll: !0 }));
    }
    const P = E({
      get: () => Math.round((i.value.temperature ?? 0.5) * 50),
      set: (m) => {
        i.value.temperature = Math.max(0, Math.min(2, (Number(m) || 0) / 50));
      }
    }), V = E({
      get: () => i.value.temperature !== null,
      set: (m) => {
        i.value.temperature = m ? i.value.temperature ?? 0.5 : null;
      }
    }), K = E(() => i.value.model.startsWith("class:") ? r.models.filter((m) => m.class?.includes(i.value.model.slice(6))) : r.models.filter((m) => m.name === i.value.model)), $t = E(() => {
      const m = K.value.map((a) => a.output_tokens).filter((a) => typeof a == "number" && Number.isFinite(a) && a > 0);
      return m.length ? Math.max(1, Math.floor(Math.min(ir, ...m))) : void 0;
    }), it = E({
      get: () => i.value.max_tokens ?? $t.value,
      set: (m) => {
        i.value.max_tokens = m;
      }
    }), Et = E(() => !G.value && (K.value.length === 0 || K.value.some((m) => !m.capabilities?.includes("reasoning")))), qt = E(() => G.value ? "Extended thinking sets its own temperature." : "The selected models reason instead of sampling, so temperature is not applied."), lt = E(() => {
      const m = it.value;
      return m !== void 0 && (typeof m != "number" || !Number.isSafeInteger(m) || m < 1);
    }), zt = E(() => i.value.title.trim().length > 0 && !!i.value.model && !lt.value), Jt = lo({
      form: i,
      maxTokens: it,
      valid: zt,
      tab: d,
      blank: y,
      agentId: () => r.agentId,
      parentId: () => r.parentId,
      models: () => r.models,
      redirectTrait: vt,
      emitSaved: (m) => p("saved", m)
    }), { loading: Qt, saving: st, error: gt, loadAgent: te, save: ee } = Jt;
    kt(() => r.models, () => {
      !k.value && !i.value.model && (i.value.model = f());
    }, { immediate: !0 }), Rt(() => {
      wt("wc-model-picker", { timeoutMs: 8e3 }).catch(() => {
      }), wt("wc-agent-picker", { timeoutMs: 8e3 }).catch(() => {
      });
    });
    function ne(m) {
      i.value.model = m.detail;
    }
    const G = E({
      get: () => i.value.thinking_effort !== null,
      set: (m) => {
        i.value.thinking_effort = m ? i.value.thinking_effort ?? 50 : null;
      }
    }), { selectableTraits: oe, selectedCapabilities: re, activeTraits: It, traitMountConfig: ae, onTraitConfig: ie, onCapabilitiesChange: le } = oo({ form: i, traits: () => r.traits, redirectTrait: vt }), se = io({
      form: i,
      agentId: () => r.agentId,
      agents: () => r.agents,
      redirectTrait: vt
    }), {
      routeView: q,
      pickIds: Lt,
      onDelegatesChange: de,
      redirectTargets: J,
      redirectSelectedIds: ue,
      onRedirectsChange: ce,
      redirectLabel: be,
      setRedirectCommentById: pe
    } = se;
    kt(() => [r.open, r.agentId], ([m]) => {
      m && (d.value = "prompt", q.value = "delegates", gt.value = "", r.agentId ? te(r.agentId) : i.value = y());
    }, { immediate: !0 });
    const ge = E(() => [
      { key: "prompt", label: "Prompt", icon: "tabler:keyboard", meta: i.value.prompt.trim() ? "•" : "" },
      { key: "model", label: "Model", icon: "tabler:cpu", meta: "" },
      { key: "caps", label: "Capabilities", icon: "tabler:puzzle", meta: It.value.length ? String(It.value.length) : "" },
      { key: "routing", label: "Routing", icon: "tabler:arrows-split-2", meta: i.value.delegates.length + J.value.length ? String(i.value.delegates.length + J.value.length) : "" }
    ]);
    return (m, a) => (u(), g(N, null, [
      z(h(o), null, {
        default: j(() => [
          l("div", so, [
            l("span", uo, [
              z(h(R), {
                icon: i.value.icon || "tabler:robot",
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", co, [
              l("span", bo, L(k.value ? "Edit agent" : "New agent"), 1),
              M((u(), g("span", po, [
                A(L(i.value.title.trim() || "Configure persona, model and capabilities."), 1)
              ])), [
                [h(we)]
              ])
            ]),
            l("button", {
              class: "kx-modal-x",
              "aria-label": "Close",
              onClick: a[0] || (a[0] = (c) => p("close"))
            }, [
              z(h(R), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])
          ]),
          h(Qt) ? (u(), g("div", go, [
            l("div", fo, [
              z(h(R), {
                icon: "tabler:loader-2",
                class: "spin",
                "aria-hidden": "true"
              }),
              a[16] || (a[16] = A(" Loading…", -1))
            ])
          ])) : (u(), g("div", ho, [
            l("div", mo, [
              l("div", vo, [
                l("div", yo, [
                  a[17] || (a[17] = l("span", { class: "kx-field-lbl" }, "Name", -1)),
                  l("div", ko, [
                    z(no, {
                      class: "kx-name-icon",
                      modelValue: i.value.icon,
                      "onUpdate:modelValue": a[1] || (a[1] = (c) => i.value.icon = c),
                      fallback: "tabler:robot"
                    }, null, 8, ["modelValue"]),
                    M(l("input", {
                      ref_key: "agentNameInput",
                      ref: I,
                      "onUpdate:modelValue": a[2] || (a[2] = (c) => i.value.title = c),
                      class: "kx-input",
                      "data-agent-name": "",
                      "aria-label": "Agent name",
                      placeholder: "e.g. Research assistant"
                    }, null, 512), [
                      [W, i.value.title]
                    ])
                  ])
                ]),
                l("label", wo, [
                  a[18] || (a[18] = l("span", { class: "kx-field-lbl" }, [
                    A("Description "),
                    l("span", { class: "kx-field-hint-inline" }, "— shown in pickers")
                  ], -1)),
                  M(l("textarea", {
                    "onUpdate:modelValue": a[3] || (a[3] = (c) => i.value.description = c),
                    class: "kx-input kx-textarea kx-textarea-sm",
                    rows: "2",
                    placeholder: "What this agent is for."
                  }, null, 512), [
                    [W, i.value.description]
                  ])
                ])
              ]),
              z(eo, {
                items: ge.value,
                active: d.value,
                onSelect: a[4] || (a[4] = (c) => d.value = c)
              }, null, 8, ["items", "active"])
            ]),
            l("div", xo, [
              l("div", Co, L(v.value), 1),
              l("div", _o, [
                d.value === "prompt" ? (u(), g("div", So, [
                  l("label", $o, [
                    a[19] || (a[19] = l("span", { class: "kx-field-lbl" }, [
                      A("System prompt "),
                      l("span", { class: "kx-field-hint-inline" }, "— the agent's persona and instructions")
                    ], -1)),
                    M(l("textarea", {
                      "onUpdate:modelValue": a[5] || (a[5] = (c) => i.value.prompt = c),
                      class: "kx-input kx-textarea kx-textarea-lg",
                      placeholder: "You are a helpful assistant that…"
                    }, null, 512), [
                      [W, i.value.prompt]
                    ])
                  ]),
                  a[20] || (a[20] = l("p", { class: "kx-sec-foot" }, "Keep the prompt clear and operational. Capabilities and routing are configured in their own sections.", -1))
                ])) : d.value === "model" ? (u(), g("div", Eo, [
                  l("div", zo, [
                    a[21] || (a[21] = l("span", { class: "kx-field-lbl" }, "Model", -1)),
                    l("wc-model-picker", {
                      value: i.value.model || "",
                      onSelect: ne
                    }, null, 40, Io),
                    i.value.model ? $("", !0) : (u(), g("span", Lo, "Choose a model. This agent cannot be started without one."))
                  ]),
                  l("label", Po, [
                    a[22] || (a[22] = l("span", { class: "kx-field-lbl" }, [
                      A("Max tokens "),
                      l("span", { class: "kx-field-hint-inline" }, "— requested response cap")
                    ], -1)),
                    M(l("input", {
                      "onUpdate:modelValue": a[6] || (a[6] = (c) => it.value = c),
                      type: "number",
                      min: "1",
                      step: "1",
                      placeholder: $t.value === void 0 ? "Model default" : void 0,
                      class: U(["kx-input", lt.value && "kx-input-err"]),
                      "aria-invalid": lt.value || void 0
                    }, null, 10, Do), [
                      [
                        W,
                        it.value,
                        void 0,
                        { number: !0 }
                      ]
                    ]),
                    lt.value ? (u(), g("span", Bo, "Enter a positive whole number that can be saved accurately.")) : $("", !0)
                  ]),
                  l("div", Ao, [
                    l("div", Oo, [
                      z(h(_t), {
                        modelValue: G.value,
                        "onUpdate:modelValue": a[7] || (a[7] = (c) => G.value = c),
                        "input-id": "agent-thinking"
                      }, null, 8, ["modelValue"]),
                      a[23] || (a[23] = l("label", {
                        for: "agent-thinking",
                        class: "kx-toggle-copy"
                      }, [
                        l("span", { class: "kx-field-lbl" }, "Extended thinking")
                      ], -1))
                    ]),
                    G.value ? (u(), g("div", To, [
                      l("span", Mo, "Effort: " + L(i.value.thinking_effort) + "%", 1),
                      M(l("input", {
                        "onUpdate:modelValue": a[8] || (a[8] = (c) => i.value.thinking_effort = c),
                        type: "range",
                        min: "0",
                        max: "100",
                        step: "5",
                        class: "kx-range"
                      }, null, 512), [
                        [
                          W,
                          i.value.thinking_effort,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ])) : $("", !0)
                  ]),
                  l("div", jo, [
                    Et.value ? (u(), g("div", Fo, [
                      z(h(_t), {
                        modelValue: V.value,
                        "onUpdate:modelValue": a[9] || (a[9] = (c) => V.value = c),
                        "input-id": "agent-temperature"
                      }, null, 8, ["modelValue"]),
                      a[24] || (a[24] = l("label", {
                        for: "agent-temperature",
                        class: "kx-toggle-copy"
                      }, [
                        l("span", { class: "kx-field-lbl" }, "Custom temperature")
                      ], -1))
                    ])) : (u(), g("p", Vo, L(qt.value), 1)),
                    Et.value && V.value ? (u(), g("div", Ro, [
                      l("span", No, L(P.value) + "% · higher is more creative · unsupported on most current models", 1),
                      M(l("input", {
                        "onUpdate:modelValue": a[10] || (a[10] = (c) => P.value = c),
                        type: "range",
                        min: "0",
                        max: "100",
                        step: "1",
                        class: "kx-range"
                      }, null, 512), [
                        [
                          W,
                          P.value,
                          void 0,
                          { number: !0 }
                        ]
                      ])
                    ])) : $("", !0)
                  ])
                ])) : d.value === "caps" ? (u(), g("div", Ho, [
                  z(xe, {
                    traits: h(oe),
                    tools: t.tools,
                    selected: h(re),
                    onChange: h(le)
                  }, {
                    config: j(({ trait: c }) => [
                      c.web_component ? (u(), F(je, {
                        key: 0,
                        tag: c.web_component,
                        config: h(ae)(c.id),
                        schema: c.context_schema,
                        provider: c.provider,
                        onChange: (T) => h(ie)(c.id, T)
                      }, null, 8, ["tag", "config", "schema", "provider", "onChange"])) : $("", !0)
                    ]),
                    _: 1
                  }, 8, ["traits", "tools", "selected", "onChange"]),
                  i.value.tools.length ? (u(), g("section", Ko, [
                    l("div", Uo, [
                      a[25] || (a[25] = l("span", { class: "kx-group-title" }, "Existing direct tools", -1)),
                      l("span", Wo, L(i.value.tools.length), 1)
                    ]),
                    l("ul", Zo, [
                      (u(!0), g(N, null, ct(S.value, ({ id: c, title: T }) => (u(), g("li", {
                        key: c,
                        "data-tool-id": c
                      }, [
                        l("span", null, L(T), 1),
                        l("button", {
                          type: "button",
                          class: "kx-trait-x",
                          "aria-label": `Remove ${T} tool`,
                          onClick: (ft) => i.value.tools = i.value.tools.filter((fe) => fe !== c)
                        }, [
                          z(h(R), {
                            icon: "tabler:x",
                            "aria-hidden": "true"
                          })
                        ], 8, Yo)
                      ], 8, Xo))), 128))
                    ])
                  ])) : $("", !0)
                ])) : d.value === "routing" ? (u(), g("div", Go, [
                  z(Ne, {
                    modelValue: h(q),
                    "onUpdate:modelValue": a[11] || (a[11] = (c) => ye(q) ? q.value = c : null),
                    label: "Routing",
                    options: [
                      { value: "delegates", label: "Delegates", icon: "tabler:arrow-ramp-right-3", count: i.value.delegates.length },
                      { value: "redirects", label: "Redirects", icon: "tabler:arrows-split-2", count: h(J).length }
                    ]
                  }, null, 8, ["modelValue", "options"]),
                  h(q) === "delegates" ? (u(), g(N, { key: 0 }, [
                    a[26] || (a[26] = l("p", { class: "kx-sec-foot" }, "When this agent decides a task belongs to another, it can hand off while keeping the chat. Pick the agents it may delegate to.", -1)),
                    l("wc-agent-picker", {
                      placeholder: "Search agents to delegate to…",
                      selected: JSON.stringify(i.value.delegates),
                      onChange: a[12] || (a[12] = (c) => h(de)(h(Lt)(c)))
                    }, null, 40, qo)
                  ], 64)) : (u(), g(N, { key: 1 }, [
                    a[27] || (a[27] = l("p", { class: "kx-sec-foot" }, [
                      A("A redirect is not a delegate: it "),
                      l("strong", null, "transfers the whole chat"),
                      A(" — the target agent takes over and this one stops. Pick the agents it may hand off to, and note when (injected into the prompt).")
                    ], -1)),
                    l("wc-agent-picker", {
                      placeholder: "Search agents to redirect to…",
                      selected: JSON.stringify(h(ue)),
                      onChange: a[13] || (a[13] = (c) => h(ce)(h(Lt)(c)))
                    }, null, 40, Jo),
                    h(J).length ? (u(), g("div", Qo, [
                      (u(!0), g(N, null, ct(h(J), (c) => (u(), g("div", {
                        key: c.agent_id,
                        class: "kx-redirect-comment-row"
                      }, [
                        l("span", tr, [
                          z(h(R), {
                            icon: "tabler:arrows-split-2",
                            "aria-hidden": "true"
                          }),
                          A(" " + L(h(be)(c.agent_id)), 1)
                        ]),
                        l("input", {
                          value: c.comment,
                          class: "kx-input kx-redirect-comment",
                          placeholder: "When to redirect here (injected into the prompt)…",
                          onInput: (T) => h(pe)(c.agent_id, T.target.value)
                        }, null, 40, er)
                      ]))), 128))
                    ])) : $("", !0)
                  ], 64))
                ])) : $("", !0)
              ])
            ])
          ])),
          l("div", nr, [
            h(gt) ? (u(), g("div", or, L(h(gt)), 1)) : $("", !0),
            z(h(pt), {
              type: "button",
              label: "Cancel",
              severity: "secondary",
              outlined: "",
              disabled: h(st),
              onClick: a[14] || (a[14] = (c) => p("close"))
            }, null, 8, ["disabled"]),
            z(h(pt), {
              type: "button",
              "data-testid": "agent-form-save",
              label: h(st) ? k.value ? "Saving…" : "Creating…" : k.value ? "Save changes" : "Create agent",
              loading: h(st),
              disabled: h(st) || !zt.value,
              onClick: h(ee)
            }, {
              icon: j(({ class: c }) => [
                z(h(R), {
                  icon: k.value ? "tabler:device-floppy" : "tabler:plus",
                  class: U(c),
                  "aria-hidden": "true"
                }, null, 8, ["icon", "class"])
              ]),
              _: 1
            }, 8, ["label", "loading", "disabled", "onClick"])
          ])
        ]),
        _: 1
      }),
      t.embedded ? t.open ? (u(), g("div", rr, [
        l("div", ar, [
          z(h(s))
        ])
      ])) : $("", !0) : (u(), F(h(Gt), {
        key: 0,
        visible: x.value,
        "onUpdate:visible": a[15] || (a[15] = (c) => x.value = c),
        modal: "",
        "block-scroll": "",
        "show-header": !1,
        "dismissable-mask": !0,
        draggable: !1,
        pt: { root: { class: "kx-modal kx-modal-agent", role: "dialog", "aria-modal": "true", "aria-label": k.value ? "Edit agent" : "New agent" }, content: { class: "kx-modal-content" } },
        onShow: b
      }, {
        default: j(() => [
          z(h(s))
        ]),
        _: 1
      }, 8, ["visible", "pt"]))
    ], 64));
  }
});
export {
  gr as _,
  Ft as e,
  pt as s
};
//# sourceMappingURL=AgentForm.vue_vue_type_script_setup_true_lang-BNgORFMK.js.map
