import { openBlock as h, createElementBlock as b, mergeProps as I, createElementVNode as O, renderSlot as $, resolveComponent as q, Fragment as Q, renderList as ce, createCommentVNode as B, createVNode as v, resolveDirective as lt, createTextVNode as Y, toDisplayString as K, normalizeClass as te, createBlock as Z, resolveDynamicComponent as Me, withCtx as T, Transition as rt, normalizeProps as at, createSlots as dt, withDirectives as pe, withModifiers as $e, defineComponent as ne, unref as y, ref as M, computed as oe, vModelText as _e, reactive as ut, watch as ye, useModel as ct, mergeModels as pt, onMounted as ft, onBeforeUnmount as ht, vShow as mt } from "vue";
import { Icon as se } from "@iconify/vue";
import { g as vt, h as Ne, j as E, k as G, f as Pe, a as Ee, l as gt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-B11468vc.js";
import { a as ve, B as ge, s as Fe, f as ue, z as Ge, g as Ie, c as le, T as re, h as bt, R as yt, i as be, F as It, M as Be, k as Ot, j as wt, b as J, Y as St, m as kt, I as Ct, v as Lt, D as xt, x as we, S as Vt, O as zt, L as Tt, n as $t, $ as Ft, J as At, p as ie } from "./wc-runtime-DbNRIFJ8.js";
import { loadByTagName as Mt, api as H } from "@wippy-fe/proxy";
var We = {
  name: "BlankIcon",
  extends: ve
};
function Pt(e) {
  return Dt(e) || Kt(e) || Bt(e) || Et();
}
function Et() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Bt(e, t) {
  if (e) {
    if (typeof e == "string") return ke(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ke(e, t) : void 0;
  }
}
function Kt(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Dt(e) {
  if (Array.isArray(e)) return ke(e);
}
function ke(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Rt(e, t, n, o, s, i) {
  return h(), b("svg", I({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Pt(t[0] || (t[0] = [O("rect", {
    width: "1",
    height: "1",
    fill: "currentColor",
    "fill-opacity": "0"
  }, null, -1)])), 16);
}
We.render = Rt;
var qe = {
  name: "CheckIcon",
  extends: ve
};
function Ht(e) {
  return Nt(e) || _t(e) || Ut(e) || jt();
}
function jt() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ut(e, t) {
  if (e) {
    if (typeof e == "string") return Ce(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ce(e, t) : void 0;
  }
}
function _t(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Nt(e) {
  if (Array.isArray(e)) return Ce(e);
}
function Ce(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Gt(e, t, n, o, s, i) {
  return h(), b("svg", I({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ht(t[0] || (t[0] = [O("path", {
    d: "M4.86199 11.5948C4.78717 11.5923 4.71366 11.5745 4.64596 11.5426C4.57826 11.5107 4.51779 11.4652 4.46827 11.4091L0.753985 7.69483C0.683167 7.64891 0.623706 7.58751 0.580092 7.51525C0.536478 7.44299 0.509851 7.36177 0.502221 7.27771C0.49459 7.19366 0.506156 7.10897 0.536046 7.03004C0.565935 6.95111 0.613367 6.88 0.674759 6.82208C0.736151 6.76416 0.8099 6.72095 0.890436 6.69571C0.970973 6.67046 1.05619 6.66385 1.13966 6.67635C1.22313 6.68886 1.30266 6.72017 1.37226 6.76792C1.44186 6.81567 1.4997 6.8786 1.54141 6.95197L4.86199 10.2503L12.6397 2.49483C12.7444 2.42694 12.8689 2.39617 12.9932 2.40745C13.1174 2.41873 13.2343 2.47141 13.3251 2.55705C13.4159 2.64268 13.4753 2.75632 13.4938 2.87973C13.5123 3.00315 13.4888 3.1292 13.4271 3.23768L5.2557 11.4091C5.20618 11.4652 5.14571 11.5107 5.07801 11.5426C5.01031 11.5745 4.9368 11.5923 4.86199 11.5948Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qe.render = Gt;
var Ze = {
  name: "ChevronDownIcon",
  extends: ve
};
function Wt(e) {
  return Yt(e) || Jt(e) || Zt(e) || qt();
}
function qt() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zt(e, t) {
  if (e) {
    if (typeof e == "string") return Le(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0;
  }
}
function Jt(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Yt(e) {
  if (Array.isArray(e)) return Le(e);
}
function Le(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Qt(e, t, n, o, s, i) {
  return h(), b("svg", I({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Wt(t[0] || (t[0] = [O("path", {
    d: "M7.01744 10.398C6.91269 10.3985 6.8089 10.378 6.71215 10.3379C6.61541 10.2977 6.52766 10.2386 6.45405 10.1641L1.13907 4.84913C1.03306 4.69404 0.985221 4.5065 1.00399 4.31958C1.02276 4.13266 1.10693 3.95838 1.24166 3.82747C1.37639 3.69655 1.55301 3.61742 1.74039 3.60402C1.92777 3.59062 2.11386 3.64382 2.26584 3.75424L7.01744 8.47394L11.769 3.75424C11.9189 3.65709 12.097 3.61306 12.2748 3.62921C12.4527 3.64535 12.6199 3.72073 12.7498 3.84328C12.8797 3.96582 12.9647 4.12842 12.9912 4.30502C13.0177 4.48162 12.9841 4.662 12.8958 4.81724L7.58083 10.1322C7.50996 10.2125 7.42344 10.2775 7.32656 10.3232C7.22968 10.3689 7.12449 10.3944 7.01744 10.398Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ze.render = Qt;
var Je = {
  name: "SearchIcon",
  extends: ve
};
function Xt(e) {
  return on(e) || nn(e) || tn(e) || en();
}
function en() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function tn(e, t) {
  if (e) {
    if (typeof e == "string") return xe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xe(e, t) : void 0;
  }
}
function nn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function on(e) {
  if (Array.isArray(e)) return xe(e);
}
function xe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function sn(e, t, n, o, s, i) {
  return h(), b("svg", I({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Xt(t[0] || (t[0] = [O("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M2.67602 11.0265C3.6661 11.688 4.83011 12.0411 6.02086 12.0411C6.81149 12.0411 7.59438 11.8854 8.32483 11.5828C8.87005 11.357 9.37808 11.0526 9.83317 10.6803L12.9769 13.8241C13.0323 13.8801 13.0983 13.9245 13.171 13.9548C13.2438 13.985 13.3219 14.0003 13.4007 14C13.4795 14.0003 13.5575 13.985 13.6303 13.9548C13.7031 13.9245 13.7691 13.8801 13.8244 13.8241C13.9367 13.7116 13.9998 13.5592 13.9998 13.4003C13.9998 13.2414 13.9367 13.089 13.8244 12.9765L10.6807 9.8328C11.053 9.37773 11.3573 8.86972 11.5831 8.32452C11.8857 7.59408 12.0414 6.81119 12.0414 6.02056C12.0414 4.8298 11.6883 3.66579 11.0268 2.67572C10.3652 1.68564 9.42494 0.913972 8.32483 0.45829C7.22472 0.00260857 6.01418 -0.116618 4.84631 0.115686C3.67844 0.34799 2.60568 0.921393 1.76369 1.76338C0.921698 2.60537 0.348296 3.67813 0.115991 4.84601C-0.116313 6.01388 0.00291375 7.22441 0.458595 8.32452C0.914277 9.42464 1.68595 10.3649 2.67602 11.0265ZM3.35565 2.0158C4.14456 1.48867 5.07206 1.20731 6.02086 1.20731C7.29317 1.20731 8.51338 1.71274 9.41304 2.6124C10.3127 3.51206 10.8181 4.73226 10.8181 6.00457C10.8181 6.95337 10.5368 7.88088 10.0096 8.66978C9.48251 9.45868 8.73328 10.0736 7.85669 10.4367C6.98011 10.7997 6.01554 10.8947 5.08496 10.7096C4.15439 10.5245 3.2996 10.0676 2.62869 9.39674C1.95778 8.72583 1.50089 7.87104 1.31579 6.94046C1.13068 6.00989 1.22568 5.04532 1.58878 4.16874C1.95187 3.29215 2.56675 2.54292 3.35565 2.0158Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Je.render = sn;
var Ye = {
  name: "TimesIcon",
  extends: ve
};
function ln(e) {
  return un(e) || dn(e) || an(e) || rn();
}
function rn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function an(e, t) {
  if (e) {
    if (typeof e == "string") return Ve(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ve(e, t) : void 0;
  }
}
function dn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function un(e) {
  if (Array.isArray(e)) return Ve(e);
}
function Ve(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function cn(e, t, n, o, s, i) {
  return h(), b("svg", I({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), ln(t[0] || (t[0] = [O("path", {
    d: "M8.01186 7.00933L12.27 2.75116C12.341 2.68501 12.398 2.60524 12.4375 2.51661C12.4769 2.42798 12.4982 2.3323 12.4999 2.23529C12.5016 2.13827 12.4838 2.0419 12.4474 1.95194C12.4111 1.86197 12.357 1.78024 12.2884 1.71163C12.2198 1.64302 12.138 1.58893 12.0481 1.55259C11.9581 1.51625 11.8617 1.4984 11.7647 1.50011C11.6677 1.50182 11.572 1.52306 11.4834 1.56255C11.3948 1.60204 11.315 1.65898 11.2488 1.72997L6.99067 5.98814L2.7325 1.72997C2.59553 1.60234 2.41437 1.53286 2.22718 1.53616C2.03999 1.53946 1.8614 1.61529 1.72901 1.74767C1.59663 1.88006 1.5208 2.05865 1.5175 2.24584C1.5142 2.43303 1.58368 2.61419 1.71131 2.75116L5.96948 7.00933L1.71131 11.2675C1.576 11.403 1.5 11.5866 1.5 11.7781C1.5 11.9696 1.576 12.1532 1.71131 12.2887C1.84679 12.424 2.03043 12.5 2.2219 12.5C2.41338 12.5 2.59702 12.424 2.7325 12.2887L6.99067 8.03052L11.2488 12.2887C11.3843 12.424 11.568 12.5 11.7594 12.5C11.9509 12.5 12.1346 12.424 12.27 12.2887C12.4053 12.1532 12.4813 11.9696 12.4813 11.7781C12.4813 11.5866 12.4053 11.403 12.27 11.2675L8.01186 7.00933Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ye.render = cn;
var pn = `
    .p-iconfield {
        position: relative;
        display: block;
    }

    .p-inputicon {
        position: absolute;
        top: 50%;
        margin-top: calc(-1 * (dt('icon.size') / 2));
        color: dt('iconfield.icon.color');
        line-height: 1;
        z-index: 1;
    }

    .p-iconfield .p-inputicon:first-child {
        inset-inline-start: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputicon:last-child {
        inset-inline-end: dt('form.field.padding.x');
    }

    .p-iconfield .p-inputtext:not(:first-child),
    .p-iconfield .p-inputwrapper:not(:first-child) .p-inputtext {
        padding-inline-start: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield .p-inputtext:not(:last-child) {
        padding-inline-end: calc((dt('form.field.padding.x') * 2) + dt('icon.size'));
    }

    .p-iconfield:has(.p-inputfield-sm) .p-inputicon {
        font-size: dt('form.field.sm.font.size');
        width: dt('form.field.sm.font.size');
        height: dt('form.field.sm.font.size');
        margin-top: calc(-1 * (dt('form.field.sm.font.size') / 2));
    }

    .p-iconfield:has(.p-inputfield-lg) .p-inputicon {
        font-size: dt('form.field.lg.font.size');
        width: dt('form.field.lg.font.size');
        height: dt('form.field.lg.font.size');
        margin-top: calc(-1 * (dt('form.field.lg.font.size') / 2));
    }
`, fn = {
  root: "p-iconfield"
}, hn = ge.extend({
  name: "iconfield",
  style: pn,
  classes: fn
}), mn = {
  name: "BaseIconField",
  extends: Fe,
  style: hn,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Qe = {
  name: "IconField",
  extends: mn,
  inheritAttrs: !1
};
function vn(e, t, n, o, s, i) {
  return h(), b("div", I({
    class: e.cx("root")
  }, e.ptmi("root")), [$(e.$slots, "default")], 16);
}
Qe.render = vn;
var gn = {
  root: "p-inputicon"
}, bn = ge.extend({
  name: "inputicon",
  classes: gn
}), yn = {
  name: "BaseInputIcon",
  extends: Fe,
  style: bn,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Xe = {
  name: "InputIcon",
  extends: yn,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function In(e, t, n, o, s, i) {
  return h(), b("span", I({
    class: i.containerClass
  }, e.ptmi("root"), {
    "aria-hidden": "true"
  }), [$(e.$slots, "default")], 16);
}
Xe.render = In;
var et = {
  name: "BaseInput",
  extends: vt,
  props: {
    size: {
      type: String,
      default: null
    },
    fluid: {
      type: Boolean,
      default: null
    },
    variant: {
      type: String,
      default: null
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcFluid: {
      default: void 0
    }
  },
  computed: {
    $variant: function() {
      var t;
      return (t = this.variant) !== null && t !== void 0 ? t : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var t;
      return (t = this.fluid) !== null && t !== void 0 ? t : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, On = `
    .p-inputtext {
        font-family: inherit;
        font-feature-settings: inherit;
        font-size: 1rem;
        color: dt('inputtext.color');
        background: dt('inputtext.background');
        padding-block: dt('inputtext.padding.y');
        padding-inline: dt('inputtext.padding.x');
        border: 1px solid dt('inputtext.border.color');
        transition:
            background dt('inputtext.transition.duration'),
            color dt('inputtext.transition.duration'),
            border-color dt('inputtext.transition.duration'),
            outline-color dt('inputtext.transition.duration'),
            box-shadow dt('inputtext.transition.duration');
        appearance: none;
        border-radius: dt('inputtext.border.radius');
        outline-color: transparent;
        box-shadow: dt('inputtext.shadow');
    }

    .p-inputtext:enabled:hover {
        border-color: dt('inputtext.hover.border.color');
    }

    .p-inputtext:enabled:focus {
        border-color: dt('inputtext.focus.border.color');
        box-shadow: dt('inputtext.focus.ring.shadow');
        outline: dt('inputtext.focus.ring.width') dt('inputtext.focus.ring.style') dt('inputtext.focus.ring.color');
        outline-offset: dt('inputtext.focus.ring.offset');
    }

    .p-inputtext.p-invalid {
        border-color: dt('inputtext.invalid.border.color');
    }

    .p-inputtext.p-variant-filled {
        background: dt('inputtext.filled.background');
    }

    .p-inputtext.p-variant-filled:enabled:hover {
        background: dt('inputtext.filled.hover.background');
    }

    .p-inputtext.p-variant-filled:enabled:focus {
        background: dt('inputtext.filled.focus.background');
    }

    .p-inputtext:disabled {
        opacity: 1;
        background: dt('inputtext.disabled.background');
        color: dt('inputtext.disabled.color');
    }

    .p-inputtext::placeholder {
        color: dt('inputtext.placeholder.color');
    }

    .p-inputtext.p-invalid::placeholder {
        color: dt('inputtext.invalid.placeholder.color');
    }

    .p-inputtext-sm {
        font-size: dt('inputtext.sm.font.size');
        padding-block: dt('inputtext.sm.padding.y');
        padding-inline: dt('inputtext.sm.padding.x');
    }

    .p-inputtext-lg {
        font-size: dt('inputtext.lg.font.size');
        padding-block: dt('inputtext.lg.padding.y');
        padding-inline: dt('inputtext.lg.padding.x');
    }

    .p-inputtext-fluid {
        width: 100%;
    }
`, wn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": o.size === "small",
      "p-inputtext-lg p-inputfield-lg": o.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, Sn = ge.extend({
  name: "inputtext",
  style: On,
  classes: wn
}), kn = {
  name: "BaseInputText",
  extends: et,
  style: Sn,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function fe(e) {
  "@babel/helpers - typeof";
  return fe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, fe(e);
}
function Cn(e, t, n) {
  return (t = Ln(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ln(e) {
  var t = xn(e, "string");
  return fe(t) == "symbol" ? t : t + "";
}
function xn(e, t) {
  if (fe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (fe(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "InputText",
  extends: kn,
  inheritAttrs: !1,
  methods: {
    onInput: function(t) {
      this.writeValue(t.target.value, t);
    }
  },
  computed: {
    attrs: function() {
      return I(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return ue(Cn({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Vn = ["value", "name", "disabled", "aria-invalid", "data-p"];
function zn(e, t, n, o, s, i) {
  return h(), b("input", I({
    type: "text",
    class: e.cx("root"),
    value: e.d_value,
    name: e.name,
    disabled: e.disabled,
    "aria-invalid": e.$invalid || void 0,
    "data-p": i.dataP,
    onInput: t[0] || (t[0] = function() {
      return i.onInput && i.onInput.apply(i, arguments);
    })
  }, i.attrs), null, 16, Vn);
}
tt.render = zn;
var Tn = `
    .p-virtualscroller-loader {
        background: dt('virtualscroller.loader.mask.background');
        color: dt('virtualscroller.loader.mask.color');
    }

    .p-virtualscroller-loading-icon {
        font-size: dt('virtualscroller.loader.icon.size');
        width: dt('virtualscroller.loader.icon.size');
        height: dt('virtualscroller.loader.icon.size');
    }
`, $n = `
.p-virtualscroller {
    position: relative;
    overflow: auto;
    contain: strict;
    transform: translateZ(0);
    will-change: scroll-position;
    outline: 0 none;
}

.p-virtualscroller-content {
    position: absolute;
    top: 0;
    left: 0;
    min-height: 100%;
    min-width: 100%;
    will-change: transform;
}

.p-virtualscroller-spacer {
    position: absolute;
    top: 0;
    left: 0;
    height: 1px;
    width: 1px;
    transform-origin: 0 0;
    pointer-events: none;
}

.p-virtualscroller-loader {
    position: sticky;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.p-virtualscroller-loader-mask {
    display: flex;
    align-items: center;
    justify-content: center;
}

.p-virtualscroller-horizontal > .p-virtualscroller-content {
    display: flex;
}

.p-virtualscroller-inline .p-virtualscroller-content {
    position: static;
}

.p-virtualscroller .p-virtualscroller-loading {
    transform: none !important;
    min-height: 0;
    position: sticky;
    inset-block-start: 0;
    inset-inline-start: 0;
}
`, Ke = ge.extend({
  name: "virtualscroller",
  css: $n,
  style: Tn
}), Fn = {
  name: "BaseVirtualScroller",
  extends: Fe,
  props: {
    id: {
      type: String,
      default: null
    },
    style: null,
    class: null,
    items: {
      type: Array,
      default: null
    },
    itemSize: {
      type: [Number, Array],
      default: 0
    },
    scrollHeight: null,
    scrollWidth: null,
    orientation: {
      type: String,
      default: "vertical"
    },
    numToleratedItems: {
      type: Number,
      default: null
    },
    delay: {
      type: Number,
      default: 0
    },
    resizeDelay: {
      type: Number,
      default: 10
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    loaderDisabled: {
      type: Boolean,
      default: !1
    },
    columns: {
      type: Array,
      default: null
    },
    loading: {
      type: Boolean,
      default: !1
    },
    showSpacer: {
      type: Boolean,
      default: !0
    },
    showLoader: {
      type: Boolean,
      default: !1
    },
    tabindex: {
      type: Number,
      default: 0
    },
    inline: {
      type: Boolean,
      default: !1
    },
    step: {
      type: Number,
      default: 0
    },
    appendOnly: {
      type: Boolean,
      default: !1
    },
    autoSize: {
      type: Boolean,
      default: !1
    }
  },
  style: Ke,
  provide: function() {
    return {
      $pcVirtualScroller: this,
      $parentInstance: this
    };
  },
  beforeMount: function() {
    var t;
    Ke.loadCSS({
      nonce: (t = this.$primevueConfig) === null || t === void 0 || (t = t.csp) === null || t === void 0 ? void 0 : t.nonce
    });
  }
};
function he(e) {
  "@babel/helpers - typeof";
  return he = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, he(e);
}
function De(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function ae(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? De(Object(n), !0).forEach(function(o) {
      nt(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : De(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function nt(e, t, n) {
  return (t = An(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function An(e) {
  var t = Mn(e, "string");
  return he(t) == "symbol" ? t : t + "";
}
function Mn(e, t) {
  if (he(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (he(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var it = {
  name: "VirtualScroller",
  extends: Fn,
  inheritAttrs: !1,
  emits: ["update:numToleratedItems", "scroll", "scroll-index-change", "lazy-load"],
  data: function() {
    var t = this.isBoth();
    return {
      first: t ? {
        rows: 0,
        cols: 0
      } : 0,
      last: t ? {
        rows: 0,
        cols: 0
      } : 0,
      page: t ? {
        rows: 0,
        cols: 0
      } : 0,
      numItemsInViewport: t ? {
        rows: 0,
        cols: 0
      } : 0,
      lastScrollPos: t ? {
        top: 0,
        left: 0
      } : 0,
      d_numToleratedItems: this.numToleratedItems,
      d_loading: this.loading,
      loaderArr: [],
      spacerStyle: {},
      contentStyle: {}
    };
  },
  element: null,
  content: null,
  lastScrollPos: null,
  scrollTimeout: null,
  resizeTimeout: null,
  defaultWidth: 0,
  defaultHeight: 0,
  defaultContentWidth: 0,
  defaultContentHeight: 0,
  isRangeChanged: !1,
  lazyLoadState: {},
  resizeListener: null,
  resizeObserver: null,
  initialized: !1,
  watch: {
    numToleratedItems: function(t) {
      this.d_numToleratedItems = t;
    },
    loading: function(t, n) {
      this.lazy && t !== n && t !== this.d_loading && (this.d_loading = t);
    },
    items: {
      handler: function(t, n) {
        (!n || n.length !== (t || []).length) && (this.init(), this.calculateAutoSize());
      },
      deep: !0
    },
    itemSize: function() {
      this.init(), this.calculateAutoSize();
    },
    orientation: function() {
      this.lastScrollPos = this.isBoth() ? {
        top: 0,
        left: 0
      } : 0;
    },
    scrollHeight: function() {
      this.init(), this.calculateAutoSize();
    },
    scrollWidth: function() {
      this.init(), this.calculateAutoSize();
    }
  },
  mounted: function() {
    this.viewInit(), this.lastScrollPos = this.isBoth() ? {
      top: 0,
      left: 0
    } : 0, this.lazyLoadState = this.lazyLoadState || {};
  },
  updated: function() {
    !this.initialized && this.viewInit();
  },
  unmounted: function() {
    this.unbindResizeListener(), this.initialized = !1;
  },
  methods: {
    viewInit: function() {
      Ie(this.element) && (this.setContentEl(this.content), this.init(), this.calculateAutoSize(), this.defaultWidth = le(this.element), this.defaultHeight = re(this.element), this.defaultContentWidth = le(this.content), this.defaultContentHeight = re(this.content), this.initialized = !0), this.element && this.bindResizeListener();
    },
    init: function() {
      this.disabled || (this.setSize(), this.calculateOptions(), this.setSpacerSize());
    },
    isVertical: function() {
      return this.orientation === "vertical";
    },
    isHorizontal: function() {
      return this.orientation === "horizontal";
    },
    isBoth: function() {
      return this.orientation === "both";
    },
    scrollTo: function(t) {
      this.element && this.element.scrollTo(t);
    },
    scrollToIndex: function(t) {
      var n = this, o = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "auto", s = this.isBoth(), i = this.isHorizontal(), l = s ? t.every(function(x) {
        return x > -1;
      }) : t > -1;
      if (l) {
        var c = this.first, p = this.element, f = p.scrollTop, d = f === void 0 ? 0 : f, a = p.scrollLeft, r = a === void 0 ? 0 : a, u = this.calculateNumItems(), k = u.numToleratedItems, V = this.getContentPosition(), S = this.itemSize, w = function() {
          var z = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, N = arguments.length > 1 ? arguments[1] : void 0;
          return z <= N ? 0 : z;
        }, P = function(z, N, _) {
          return z * N + _;
        }, D = function() {
          var z = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, N = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.scrollTo({
            left: z,
            top: N,
            behavior: o
          });
        }, C = s ? {
          rows: 0,
          cols: 0
        } : 0, W = !1, R = !1;
        s ? (C = {
          rows: w(t[0], k[0]),
          cols: w(t[1], k[1])
        }, D(P(C.cols, S[1], V.left), P(C.rows, S[0], V.top)), R = this.lastScrollPos.top !== d || this.lastScrollPos.left !== r, W = C.rows !== c.rows || C.cols !== c.cols) : (C = w(t, k), i ? D(P(C, S, V.left), d) : D(r, P(C, S, V.top)), R = this.lastScrollPos !== (i ? r : d), W = C !== c), this.isRangeChanged = W, R && (this.first = C);
      }
    },
    scrollInView: function(t, n) {
      var o = this, s = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "auto";
      if (n) {
        var i = this.isBoth(), l = this.isHorizontal(), c = i ? t.every(function(S) {
          return S > -1;
        }) : t > -1;
        if (c) {
          var p = this.getRenderedRange(), f = p.first, d = p.viewport, a = function() {
            var w = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, P = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
            return o.scrollTo({
              left: w,
              top: P,
              behavior: s
            });
          }, r = n === "to-start", u = n === "to-end";
          if (r) {
            if (i)
              d.first.rows - f.rows > t[0] ? a(d.first.cols * this.itemSize[1], (d.first.rows - 1) * this.itemSize[0]) : d.first.cols - f.cols > t[1] && a((d.first.cols - 1) * this.itemSize[1], d.first.rows * this.itemSize[0]);
            else if (d.first - f > t) {
              var k = (d.first - 1) * this.itemSize;
              l ? a(k, 0) : a(0, k);
            }
          } else if (u) {
            if (i)
              d.last.rows - f.rows <= t[0] + 1 ? a(d.first.cols * this.itemSize[1], (d.first.rows + 1) * this.itemSize[0]) : d.last.cols - f.cols <= t[1] + 1 && a((d.first.cols + 1) * this.itemSize[1], d.first.rows * this.itemSize[0]);
            else if (d.last - f <= t + 1) {
              var V = (d.first + 1) * this.itemSize;
              l ? a(V, 0) : a(0, V);
            }
          }
        }
      } else
        this.scrollToIndex(t, s);
    },
    getRenderedRange: function() {
      var t = function(a, r) {
        return Math.floor(a / (r || a));
      }, n = this.first, o = 0;
      if (this.element) {
        var s = this.isBoth(), i = this.isHorizontal(), l = this.element, c = l.scrollTop, p = l.scrollLeft;
        if (s)
          n = {
            rows: t(c, this.itemSize[0]),
            cols: t(p, this.itemSize[1])
          }, o = {
            rows: n.rows + this.numItemsInViewport.rows,
            cols: n.cols + this.numItemsInViewport.cols
          };
        else {
          var f = i ? p : c;
          n = t(f, this.itemSize), o = n + this.numItemsInViewport;
        }
      }
      return {
        first: this.first,
        last: this.last,
        viewport: {
          first: n,
          last: o
        }
      };
    },
    calculateNumItems: function() {
      var t = this.isBoth(), n = this.isHorizontal(), o = this.itemSize, s = this.getContentPosition(), i = this.element ? this.element.offsetWidth - s.left : 0, l = this.element ? this.element.offsetHeight - s.top : 0, c = function(r, u) {
        return Math.ceil(r / (u || r));
      }, p = function(r) {
        return Math.ceil(r / 2);
      }, f = t ? {
        rows: c(l, o[0]),
        cols: c(i, o[1])
      } : c(n ? i : l, o), d = this.d_numToleratedItems || (t ? [p(f.rows), p(f.cols)] : p(f));
      return {
        numItemsInViewport: f,
        numToleratedItems: d
      };
    },
    calculateOptions: function() {
      var t = this, n = this.isBoth(), o = this.first, s = this.calculateNumItems(), i = s.numItemsInViewport, l = s.numToleratedItems, c = function(d, a, r) {
        var u = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
        return t.getLast(d + a + (d < r ? 2 : 3) * r, u);
      }, p = n ? {
        rows: c(o.rows, i.rows, l[0]),
        cols: c(o.cols, i.cols, l[1], !0)
      } : c(o, i, l);
      this.last = p, this.numItemsInViewport = i, this.d_numToleratedItems = l, this.$emit("update:numToleratedItems", this.d_numToleratedItems), this.showLoader && (this.loaderArr = n ? Array.from({
        length: i.rows
      }).map(function() {
        return Array.from({
          length: i.cols
        });
      }) : Array.from({
        length: i
      })), this.lazy && Promise.resolve().then(function() {
        var f;
        t.lazyLoadState = {
          first: t.step ? n ? {
            rows: 0,
            cols: o.cols
          } : 0 : o,
          last: Math.min(t.step ? t.step : p, ((f = t.items) === null || f === void 0 ? void 0 : f.length) || 0)
        }, t.$emit("lazy-load", t.lazyLoadState);
      });
    },
    calculateAutoSize: function() {
      var t = this;
      this.autoSize && !this.d_loading && Promise.resolve().then(function() {
        if (t.content) {
          var n = t.isBoth(), o = t.isHorizontal(), s = t.isVertical();
          t.content.style.minHeight = t.content.style.minWidth = "auto", t.content.style.position = "relative", t.element.style.contain = "none";
          var i = [le(t.element), re(t.element)], l = i[0], c = i[1];
          (n || o) && (t.element.style.width = l < t.defaultWidth ? l + "px" : t.scrollWidth || t.defaultWidth + "px"), (n || s) && (t.element.style.height = c < t.defaultHeight ? c + "px" : t.scrollHeight || t.defaultHeight + "px"), t.content.style.minHeight = t.content.style.minWidth = "", t.content.style.position = "", t.element.style.contain = "";
        }
      });
    },
    getLast: function() {
      var t, n, o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, s = arguments.length > 1 ? arguments[1] : void 0;
      return this.items ? Math.min(s ? ((t = this.columns || this.items[0]) === null || t === void 0 ? void 0 : t.length) || 0 : ((n = this.items) === null || n === void 0 ? void 0 : n.length) || 0, o) : 0;
    },
    getContentPosition: function() {
      if (this.content) {
        var t = getComputedStyle(this.content), n = parseFloat(t.paddingLeft) + Math.max(parseFloat(t.left) || 0, 0), o = parseFloat(t.paddingRight) + Math.max(parseFloat(t.right) || 0, 0), s = parseFloat(t.paddingTop) + Math.max(parseFloat(t.top) || 0, 0), i = parseFloat(t.paddingBottom) + Math.max(parseFloat(t.bottom) || 0, 0);
        return {
          left: n,
          right: o,
          top: s,
          bottom: i,
          x: n + o,
          y: s + i
        };
      }
      return {
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        x: 0,
        y: 0
      };
    },
    setSize: function() {
      var t = this;
      if (this.element) {
        var n = this.isBoth(), o = this.isHorizontal(), s = this.element.parentElement, i = this.scrollWidth || "".concat(this.element.offsetWidth || s.offsetWidth, "px"), l = this.scrollHeight || "".concat(this.element.offsetHeight || s.offsetHeight, "px"), c = function(f, d) {
          return t.element.style[f] = d;
        };
        n || o ? (c("height", l), c("width", i)) : c("height", l);
      }
    },
    setSpacerSize: function() {
      var t = this, n = this.items;
      if (n) {
        var o = this.isBoth(), s = this.isHorizontal(), i = this.getContentPosition(), l = function(p, f, d) {
          var a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : 0;
          return t.spacerStyle = ae(ae({}, t.spacerStyle), nt({}, "".concat(p), (f || []).length * d + a + "px"));
        };
        o ? (l("height", n, this.itemSize[0], i.y), l("width", this.columns || n[1], this.itemSize[1], i.x)) : s ? l("width", this.columns || n, this.itemSize, i.x) : l("height", n, this.itemSize, i.y);
      }
    },
    setContentPosition: function(t) {
      var n = this;
      if (this.content && !this.appendOnly) {
        var o = this.isBoth(), s = this.isHorizontal(), i = t ? t.first : this.first, l = function(d, a) {
          return d * a;
        }, c = function() {
          var d = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 0, a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
          return n.contentStyle = ae(ae({}, n.contentStyle), {
            transform: "translate3d(".concat(d, "px, ").concat(a, "px, 0)")
          });
        };
        if (o)
          c(l(i.cols, this.itemSize[1]), l(i.rows, this.itemSize[0]));
        else {
          var p = l(i, this.itemSize);
          s ? c(p, 0) : c(0, p);
        }
      }
    },
    onScrollPositionChange: function(t) {
      var n = this, o = t.target, s = this.isBoth(), i = this.isHorizontal(), l = this.getContentPosition(), c = function(F, j) {
        return F ? F > j ? F - j : F : 0;
      }, p = function(F, j) {
        return Math.floor(F / (j || F));
      }, f = function(F, j, g, m, L, A) {
        return F <= L ? L : A ? g - m - L : j + L - 1;
      }, d = function(F, j, g, m, L, A, U, st) {
        if (F <= A) return 0;
        var Oe = Math.max(0, U ? F < j ? g : F - A : F > j ? g : F - 2 * A), Ae = n.getLast(Oe, st);
        return Oe > Ae ? Ae - L : Oe;
      }, a = function(F, j, g, m, L, A) {
        var U = j + m + 2 * L;
        return F >= L && (U += L + 1), n.getLast(U, A);
      }, r = c(o.scrollTop, l.top), u = c(o.scrollLeft, l.left), k = s ? {
        rows: 0,
        cols: 0
      } : 0, V = this.last, S = !1, w = this.lastScrollPos;
      if (s) {
        var P = this.lastScrollPos.top <= r, D = this.lastScrollPos.left <= u;
        if (!this.appendOnly || this.appendOnly && (P || D)) {
          var C = {
            rows: p(r, this.itemSize[0]),
            cols: p(u, this.itemSize[1])
          }, W = {
            rows: f(C.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], P),
            cols: f(C.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D)
          };
          k = {
            rows: d(C.rows, W.rows, this.first.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0], P),
            cols: d(C.cols, W.cols, this.first.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], D, !0)
          }, V = {
            rows: a(C.rows, k.rows, this.last.rows, this.numItemsInViewport.rows, this.d_numToleratedItems[0]),
            cols: a(C.cols, k.cols, this.last.cols, this.numItemsInViewport.cols, this.d_numToleratedItems[1], !0)
          }, S = k.rows !== this.first.rows || V.rows !== this.last.rows || k.cols !== this.first.cols || V.cols !== this.last.cols || this.isRangeChanged, w = {
            top: r,
            left: u
          };
        }
      } else {
        var R = i ? u : r, x = this.lastScrollPos <= R;
        if (!this.appendOnly || this.appendOnly && x) {
          var z = p(R, this.itemSize), N = f(z, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, x);
          k = d(z, N, this.first, this.last, this.numItemsInViewport, this.d_numToleratedItems, x), V = a(z, k, this.last, this.numItemsInViewport, this.d_numToleratedItems), S = k !== this.first || V !== this.last || this.isRangeChanged, w = R;
        }
      }
      return {
        first: k,
        last: V,
        isRangeChanged: S,
        scrollPos: w
      };
    },
    onScrollChange: function(t) {
      var n = this.onScrollPositionChange(t), o = n.first, s = n.last, i = n.isRangeChanged, l = n.scrollPos;
      if (i) {
        var c = {
          first: o,
          last: s
        };
        if (this.setContentPosition(c), this.first = o, this.last = s, this.lastScrollPos = l, this.$emit("scroll-index-change", c), this.lazy && this.isPageChanged(o)) {
          var p, f, d = {
            first: this.step ? Math.min(this.getPageByFirst(o) * this.step, (((p = this.items) === null || p === void 0 ? void 0 : p.length) || 0) - this.step) : o,
            last: Math.min(this.step ? (this.getPageByFirst(o) + 1) * this.step : s, ((f = this.items) === null || f === void 0 ? void 0 : f.length) || 0)
          }, a = this.lazyLoadState.first !== d.first || this.lazyLoadState.last !== d.last;
          a && this.$emit("lazy-load", d), this.lazyLoadState = d;
        }
      }
    },
    onScroll: function(t) {
      var n = this;
      if (this.$emit("scroll", t), this.delay) {
        if (this.scrollTimeout && clearTimeout(this.scrollTimeout), this.isPageChanged()) {
          if (!this.d_loading && this.showLoader) {
            var o = this.onScrollPositionChange(t), s = o.isRangeChanged, i = s || (this.step ? this.isPageChanged() : !1);
            i && (this.d_loading = !0);
          }
          this.scrollTimeout = setTimeout(function() {
            n.onScrollChange(t), n.d_loading && n.showLoader && (!n.lazy || n.loading === void 0) && (n.d_loading = !1, n.page = n.getPageByFirst());
          }, this.delay);
        }
      } else
        this.onScrollChange(t);
    },
    onResize: function() {
      var t = this;
      this.resizeTimeout && clearTimeout(this.resizeTimeout), this.resizeTimeout = setTimeout(function() {
        if (Ie(t.element)) {
          var n = t.isBoth(), o = t.isVertical(), s = t.isHorizontal(), i = [le(t.element), re(t.element)], l = i[0], c = i[1], p = l !== t.defaultWidth, f = c !== t.defaultHeight, d = n ? p || f : s ? p : o ? f : !1;
          d && (t.d_numToleratedItems = t.numToleratedItems, t.defaultWidth = l, t.defaultHeight = c, t.defaultContentWidth = le(t.content), t.defaultContentHeight = re(t.content), t.init());
        }
      }, this.resizeDelay);
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = this.onResize.bind(this), window.addEventListener("resize", this.resizeListener), window.addEventListener("orientationchange", this.resizeListener), this.resizeObserver = new ResizeObserver(function() {
        t.onResize();
      }), this.resizeObserver.observe(this.element));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), window.removeEventListener("orientationchange", this.resizeListener), this.resizeListener = null), this.resizeObserver && (this.resizeObserver.disconnect(), this.resizeObserver = null);
    },
    getOptions: function(t) {
      var n = (this.items || []).length, o = this.isBoth() ? this.first.rows + t : this.first + t;
      return {
        index: o,
        count: n,
        first: o === 0,
        last: o === n - 1,
        even: o % 2 === 0,
        odd: o % 2 !== 0
      };
    },
    getLoaderOptions: function(t, n) {
      var o = this.loaderArr.length;
      return ae({
        index: t,
        count: o,
        first: t === 0,
        last: t === o - 1,
        even: t % 2 === 0,
        odd: t % 2 !== 0
      }, n);
    },
    getPageByFirst: function(t) {
      return Math.floor(((t ?? this.first) + this.d_numToleratedItems * 4) / (this.step || 1));
    },
    isPageChanged: function(t) {
      return this.step && !this.lazy ? this.page !== this.getPageByFirst(t ?? this.first) : !0;
    },
    setContentEl: function(t) {
      this.content = t || this.content || Ge(this.element, '[data-pc-section="content"]');
    },
    elementRef: function(t) {
      this.element = t;
    },
    contentRef: function(t) {
      this.content = t;
    }
  },
  computed: {
    containerClass: function() {
      return ["p-virtualscroller", this.class, {
        "p-virtualscroller-inline": this.inline,
        "p-virtualscroller-both p-both-scroll": this.isBoth(),
        "p-virtualscroller-horizontal p-horizontal-scroll": this.isHorizontal()
      }];
    },
    contentClass: function() {
      return ["p-virtualscroller-content", {
        "p-virtualscroller-loading": this.d_loading
      }];
    },
    loaderClass: function() {
      return ["p-virtualscroller-loader", {
        "p-virtualscroller-loader-mask": !this.$slots.loader
      }];
    },
    loadedItems: function() {
      var t = this;
      return this.items && !this.d_loading ? this.isBoth() ? this.items.slice(this.appendOnly ? 0 : this.first.rows, this.last.rows).map(function(n) {
        return t.columns ? n : n.slice(t.appendOnly ? 0 : t.first.cols, t.last.cols);
      }) : this.isHorizontal() && this.columns ? this.items : this.items.slice(this.appendOnly ? 0 : this.first, this.last) : [];
    },
    loadedRows: function() {
      return this.d_loading ? this.loaderDisabled ? this.loaderArr : [] : this.loadedItems;
    },
    loadedColumns: function() {
      if (this.columns) {
        var t = this.isBoth(), n = this.isHorizontal();
        if (t || n)
          return this.d_loading && this.loaderDisabled ? t ? this.loaderArr[0] : this.loaderArr : this.columns.slice(t ? this.first.cols : this.first, t ? this.last.cols : this.last);
      }
      return this.columns;
    }
  },
  components: {
    SpinnerIcon: Ne
  }
}, Pn = ["tabindex"];
function En(e, t, n, o, s, i) {
  var l = q("SpinnerIcon");
  return e.disabled ? (h(), b(Q, {
    key: 1
  }, [$(e.$slots, "default"), $(e.$slots, "content", {
    items: e.items,
    rows: e.items,
    columns: i.loadedColumns
  })], 64)) : (h(), b("div", I({
    key: 0,
    ref: i.elementRef,
    class: i.containerClass,
    tabindex: e.tabindex,
    style: e.style,
    onScroll: t[0] || (t[0] = function() {
      return i.onScroll && i.onScroll.apply(i, arguments);
    })
  }, e.ptmi("root")), [$(e.$slots, "content", {
    styleClass: i.contentClass,
    items: i.loadedItems,
    getItemOptions: i.getOptions,
    loading: s.d_loading,
    getLoaderOptions: i.getLoaderOptions,
    itemSize: e.itemSize,
    rows: i.loadedRows,
    columns: i.loadedColumns,
    contentRef: i.contentRef,
    spacerStyle: s.spacerStyle,
    contentStyle: s.contentStyle,
    vertical: i.isVertical(),
    horizontal: i.isHorizontal(),
    both: i.isBoth()
  }, function() {
    return [O("div", I({
      ref: i.contentRef,
      class: i.contentClass,
      style: s.contentStyle
    }, e.ptm("content")), [(h(!0), b(Q, null, ce(i.loadedItems, function(c, p) {
      return $(e.$slots, "item", {
        key: p,
        item: c,
        options: i.getOptions(p)
      });
    }), 128))], 16)];
  }), e.showSpacer ? (h(), b("div", I({
    key: 0,
    class: "p-virtualscroller-spacer",
    style: s.spacerStyle
  }, e.ptm("spacer")), null, 16)) : B("", !0), !e.loaderDisabled && e.showLoader && s.d_loading ? (h(), b("div", I({
    key: 1,
    class: i.loaderClass
  }, e.ptm("loader")), [e.$slots && e.$slots.loader ? (h(!0), b(Q, {
    key: 0
  }, ce(s.loaderArr, function(c, p) {
    return $(e.$slots, "loader", {
      key: p,
      options: i.getLoaderOptions(p, i.isBoth() && {
        numCols: e.d_numItemsInViewport.cols
      })
    });
  }), 128)) : B("", !0), $(e.$slots, "loadingicon", {}, function() {
    return [v(l, I({
      spin: "",
      class: "p-virtualscroller-loading-icon"
    }, e.ptm("loadingIcon")), null, 16)];
  })], 16)) : B("", !0)], 16, Pn));
}
it.render = En;
var Bn = `
    .p-select {
        display: inline-flex;
        cursor: pointer;
        position: relative;
        user-select: none;
        background: dt('select.background');
        border: 1px solid dt('select.border.color');
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            outline-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration');
        border-radius: dt('select.border.radius');
        outline-color: transparent;
        box-shadow: dt('select.shadow');
    }

    .p-select:not(.p-disabled):hover {
        border-color: dt('select.hover.border.color');
    }

    .p-select:not(.p-disabled).p-focus {
        border-color: dt('select.focus.border.color');
        box-shadow: dt('select.focus.ring.shadow');
        outline: dt('select.focus.ring.width') dt('select.focus.ring.style') dt('select.focus.ring.color');
        outline-offset: dt('select.focus.ring.offset');
    }

    .p-select.p-variant-filled {
        background: dt('select.filled.background');
    }

    .p-select.p-variant-filled:not(.p-disabled):hover {
        background: dt('select.filled.hover.background');
    }

    .p-select.p-variant-filled:not(.p-disabled).p-focus {
        background: dt('select.filled.focus.background');
    }

    .p-select.p-invalid {
        border-color: dt('select.invalid.border.color');
    }

    .p-select.p-disabled {
        opacity: 1;
        background: dt('select.disabled.background');
    }

    .p-select-clear-icon {
        align-self: center;
        color: dt('select.clear.icon.color');
        inset-inline-end: dt('select.dropdown.width');
    }

    .p-select-dropdown {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        background: transparent;
        color: dt('select.dropdown.color');
        width: dt('select.dropdown.width');
        border-start-end-radius: dt('select.border.radius');
        border-end-end-radius: dt('select.border.radius');
    }

    .p-select-label {
        display: block;
        white-space: nowrap;
        overflow: hidden;
        flex: 1 1 auto;
        width: 1%;
        padding: dt('select.padding.y') dt('select.padding.x');
        text-overflow: ellipsis;
        cursor: pointer;
        color: dt('select.color');
        background: transparent;
        border: 0 none;
        outline: 0 none;
        font-size: 1rem;
    }

    .p-select-label.p-placeholder {
        color: dt('select.placeholder.color');
    }

    .p-select.p-invalid .p-select-label.p-placeholder {
        color: dt('select.invalid.placeholder.color');
    }

    .p-select.p-disabled .p-select-label {
        color: dt('select.disabled.color');
    }

    .p-select-label-empty {
        overflow: hidden;
        opacity: 0;
    }

    input.p-select-label {
        cursor: default;
    }

    .p-select-overlay {
        position: absolute;
        top: 0;
        left: 0;
        background: dt('select.overlay.background');
        color: dt('select.overlay.color');
        border: 1px solid dt('select.overlay.border.color');
        border-radius: dt('select.overlay.border.radius');
        box-shadow: dt('select.overlay.shadow');
        min-width: 100%;
        transform-origin: inherit;
        will-change: transform;
    }

    .p-select-header {
        padding: dt('select.list.header.padding');
    }

    .p-select-filter {
        width: 100%;
    }

    .p-select-list-container {
        overflow: auto;
    }

    .p-select-option-group {
        cursor: auto;
        margin: 0;
        padding: dt('select.option.group.padding');
        background: dt('select.option.group.background');
        color: dt('select.option.group.color');
        font-weight: dt('select.option.group.font.weight');
    }

    .p-select-list {
        margin: 0;
        padding: 0;
        list-style-type: none;
        padding: dt('select.list.padding');
        gap: dt('select.list.gap');
        display: flex;
        flex-direction: column;
    }

    .p-select-option {
        cursor: pointer;
        font-weight: normal;
        white-space: nowrap;
        position: relative;
        overflow: hidden;
        display: flex;
        align-items: center;
        padding: dt('select.option.padding');
        border: 0 none;
        color: dt('select.option.color');
        background: transparent;
        transition:
            background dt('select.transition.duration'),
            color dt('select.transition.duration'),
            border-color dt('select.transition.duration'),
            box-shadow dt('select.transition.duration'),
            outline-color dt('select.transition.duration');
        border-radius: dt('select.option.border.radius');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled).p-focus {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option:not(.p-select-option-selected):not(.p-disabled):hover {
        background: dt('select.option.focus.background');
        color: dt('select.option.focus.color');
    }

    .p-select-option.p-select-option-selected {
        background: dt('select.option.selected.background');
        color: dt('select.option.selected.color');
    }

    .p-select-option.p-select-option-selected.p-focus {
        background: dt('select.option.selected.focus.background');
        color: dt('select.option.selected.focus.color');
    }
   
    .p-select-option-blank-icon {
        flex-shrink: 0;
    }

    .p-select-option-check-icon {
        position: relative;
        flex-shrink: 0;
        margin-inline-start: dt('select.checkmark.gutter.start');
        margin-inline-end: dt('select.checkmark.gutter.end');
        color: dt('select.checkmark.color');
    }

    .p-select-empty-message {
        padding: dt('select.empty.message.padding');
    }

    .p-select-fluid {
        display: flex;
        width: 100%;
    }

    .p-select-sm .p-select-label {
        font-size: dt('select.sm.font.size');
        padding-block: dt('select.sm.padding.y');
        padding-inline: dt('select.sm.padding.x');
    }

    .p-select-sm .p-select-dropdown .p-icon {
        font-size: dt('select.sm.font.size');
        width: dt('select.sm.font.size');
        height: dt('select.sm.font.size');
    }

    .p-select-lg .p-select-label {
        font-size: dt('select.lg.font.size');
        padding-block: dt('select.lg.padding.y');
        padding-inline: dt('select.lg.padding.x');
    }

    .p-select-lg .p-select-dropdown .p-icon {
        font-size: dt('select.lg.font.size');
        width: dt('select.lg.font.size');
        height: dt('select.lg.font.size');
    }

    .p-floatlabel-in .p-select-filter {
        padding-block-start: dt('select.padding.y');
        padding-block-end: dt('select.padding.y');
    }
`, Kn = {
  root: function(t) {
    var n = t.instance, o = t.props, s = t.state;
    return ["p-select p-component p-inputwrapper", {
      "p-disabled": o.disabled,
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-focus": s.focused,
      "p-inputwrapper-filled": n.$filled,
      "p-inputwrapper-focus": s.focused || s.overlayVisible,
      "p-select-open": s.overlayVisible,
      "p-select-fluid": n.$fluid,
      "p-select-sm p-inputfield-sm": o.size === "small",
      "p-select-lg p-inputfield-lg": o.size === "large"
    }];
  },
  label: function(t) {
    var n, o = t.instance, s = t.props;
    return ["p-select-label", {
      "p-placeholder": !s.editable && o.label === s.placeholder,
      "p-select-label-empty": !s.editable && !o.$slots.value && (o.label === "p-emptylabel" || ((n = o.label) === null || n === void 0 ? void 0 : n.length) === 0)
    }];
  },
  clearIcon: "p-select-clear-icon",
  dropdown: "p-select-dropdown",
  loadingicon: "p-select-loading-icon",
  dropdownIcon: "p-select-dropdown-icon",
  overlay: "p-select-overlay p-component",
  header: "p-select-header",
  pcFilter: "p-select-filter",
  listContainer: "p-select-list-container",
  list: "p-select-list",
  optionGroup: "p-select-option-group",
  optionGroupLabel: "p-select-option-group-label",
  option: function(t) {
    var n = t.instance, o = t.props, s = t.state, i = t.option, l = t.focusedOption;
    return ["p-select-option", {
      "p-select-option-selected": n.isSelected(i) && o.highlightOnSelect,
      "p-focus": s.focusedOptionIndex === l,
      "p-disabled": n.isOptionDisabled(i)
    }];
  },
  optionLabel: "p-select-option-label",
  optionCheckIcon: "p-select-option-check-icon",
  optionBlankIcon: "p-select-option-blank-icon",
  emptyMessage: "p-select-empty-message"
}, Dn = ge.extend({
  name: "select",
  style: Bn,
  classes: Kn
}), Rn = {
  name: "BaseSelect",
  extends: et,
  props: {
    options: Array,
    optionLabel: [String, Function],
    optionValue: [String, Function],
    optionDisabled: [String, Function],
    optionGroupLabel: [String, Function],
    optionGroupChildren: [String, Function],
    scrollHeight: {
      type: String,
      default: "14rem"
    },
    filter: Boolean,
    filterPlaceholder: String,
    filterLocale: String,
    filterMatchMode: {
      type: String,
      default: "contains"
    },
    filterFields: {
      type: Array,
      default: null
    },
    editable: Boolean,
    placeholder: {
      type: String,
      default: null
    },
    dataKey: null,
    showClear: {
      type: Boolean,
      default: !1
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
    labelId: {
      type: String,
      default: null
    },
    labelClass: {
      type: [String, Object],
      default: null
    },
    labelStyle: {
      type: Object,
      default: null
    },
    panelClass: {
      type: [String, Object],
      default: null
    },
    overlayStyle: {
      type: Object,
      default: null
    },
    overlayClass: {
      type: [String, Object],
      default: null
    },
    panelStyle: {
      type: Object,
      default: null
    },
    appendTo: {
      type: [String, Object],
      default: "body"
    },
    loading: {
      type: Boolean,
      default: !1
    },
    clearIcon: {
      type: String,
      default: void 0
    },
    dropdownIcon: {
      type: String,
      default: void 0
    },
    filterIcon: {
      type: String,
      default: void 0
    },
    loadingIcon: {
      type: String,
      default: void 0
    },
    resetFilterOnHide: {
      type: Boolean,
      default: !1
    },
    resetFilterOnClear: {
      type: Boolean,
      default: !1
    },
    virtualScrollerOptions: {
      type: Object,
      default: null
    },
    autoOptionFocus: {
      type: Boolean,
      default: !1
    },
    autoFilterFocus: {
      type: Boolean,
      default: !1
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    },
    focusOnHover: {
      type: Boolean,
      default: !0
    },
    highlightOnSelect: {
      type: Boolean,
      default: !0
    },
    checkmark: {
      type: Boolean,
      default: !1
    },
    filterMessage: {
      type: String,
      default: null
    },
    selectionMessage: {
      type: String,
      default: null
    },
    emptySelectionMessage: {
      type: String,
      default: null
    },
    emptyFilterMessage: {
      type: String,
      default: null
    },
    emptyMessage: {
      type: String,
      default: null
    },
    tabindex: {
      type: Number,
      default: 0
    },
    ariaLabel: {
      type: String,
      default: null
    },
    ariaLabelledby: {
      type: String,
      default: null
    }
  },
  style: Dn,
  provide: function() {
    return {
      $pcSelect: this,
      $parentInstance: this
    };
  }
};
function me(e) {
  "@babel/helpers - typeof";
  return me = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, me(e);
}
function Hn(e) {
  return Nn(e) || _n(e) || Un(e) || jn();
}
function jn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Un(e, t) {
  if (e) {
    if (typeof e == "string") return ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ze(e, t) : void 0;
  }
}
function _n(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Nn(e) {
  if (Array.isArray(e)) return ze(e);
}
function ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Re(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    t && (o = o.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, o);
  }
  return n;
}
function He(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Re(Object(n), !0).forEach(function(o) {
      ee(e, o, n[o]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Re(Object(n)).forEach(function(o) {
      Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(n, o));
    });
  }
  return e;
}
function ee(e, t, n) {
  return (t = Gn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Gn(e) {
  var t = Wn(e, "string");
  return me(t) == "symbol" ? t : t + "";
}
function Wn(e, t) {
  if (me(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(e, t);
    if (me(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ot = {
  name: "Select",
  extends: Rn,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur", "before-show", "before-hide", "show", "hide", "filter"],
  outsideClickListener: null,
  scrollHandler: null,
  resizeListener: null,
  labelClickListener: null,
  matchMediaOrientationListener: null,
  overlay: null,
  list: null,
  virtualScroller: null,
  searchTimeout: null,
  searchValue: null,
  isModelValueChanged: !1,
  data: function() {
    return {
      clicked: !1,
      focused: !1,
      focusedOptionIndex: -1,
      filterValue: null,
      overlayVisible: !1,
      queryOrientation: null
    };
  },
  watch: {
    modelValue: function() {
      this.isModelValueChanged = !0;
    },
    options: function() {
      this.autoUpdateModel();
    }
  },
  mounted: function() {
    this.autoUpdateModel(), this.bindLabelClickListener(), this.bindMatchMediaOrientationListener();
  },
  updated: function() {
    this.overlayVisible && this.isModelValueChanged && this.scrollInView(this.findSelectedOptionIndex()), this.isModelValueChanged = !1;
  },
  beforeUnmount: function() {
    this.unbindOutsideClickListener(), this.unbindResizeListener(), this.unbindLabelClickListener(), this.unbindMatchMediaOrientationListener(), this.scrollHandler && (this.scrollHandler.destroy(), this.scrollHandler = null), this.overlay && (we.clear(this.overlay), this.overlay = null);
  },
  methods: {
    getOptionIndex: function(t, n) {
      return this.virtualScrollerDisabled ? t : n && n(t).index;
    },
    getOptionLabel: function(t) {
      return this.optionLabel ? ie(t, this.optionLabel) : t;
    },
    getOptionValue: function(t) {
      return this.optionValue ? ie(t, this.optionValue) : t;
    },
    getOptionRenderKey: function(t, n) {
      return (this.dataKey ? ie(t, this.dataKey) : this.getOptionLabel(t)) + "_" + n;
    },
    getPTItemOptions: function(t, n, o, s) {
      return this.ptm(s, {
        context: {
          option: t,
          index: o,
          selected: this.isSelected(t),
          focused: this.focusedOptionIndex === this.getOptionIndex(o, n),
          disabled: this.isOptionDisabled(t)
        }
      });
    },
    isOptionDisabled: function(t) {
      return this.optionDisabled ? ie(t, this.optionDisabled) : !1;
    },
    isOptionGroup: function(t) {
      return this.optionGroupLabel && t.optionGroup && t.group;
    },
    getOptionGroupLabel: function(t) {
      return ie(t, this.optionGroupLabel);
    },
    getOptionGroupChildren: function(t) {
      return ie(t, this.optionGroupChildren);
    },
    getAriaPosInset: function(t) {
      var n = this;
      return (this.optionGroupLabel ? t - this.visibleOptions.slice(0, t).filter(function(o) {
        return n.isOptionGroup(o);
      }).length : t) + 1;
    },
    show: function(t) {
      this.$emit("before-show"), this.overlayVisible = !0, this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), t && J(this.$refs.focusInput);
    },
    hide: function(t) {
      var n = this, o = function() {
        n.$emit("before-hide"), n.overlayVisible = !1, n.clicked = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.resetFilterOnHide && (n.filterValue = null), t && J(n.$refs.focusInput);
      };
      setTimeout(function() {
        o();
      }, 0);
    },
    onFocus: function(t) {
      this.disabled || (this.focused = !0, this.overlayVisible && (this.focusedOptionIndex = this.focusedOptionIndex !== -1 ? this.focusedOptionIndex : this.autoOptionFocus ? this.findFirstFocusedOptionIndex() : this.editable ? -1 : this.findSelectedOptionIndex(), this.scrollInView(this.focusedOptionIndex)), this.$emit("focus", t));
    },
    onBlur: function(t) {
      var n = this;
      setTimeout(function() {
        var o, s;
        n.focused = !1, n.focusedOptionIndex = -1, n.searchValue = "", n.$emit("blur", t), (o = (s = n.formField).onBlur) === null || o === void 0 || o.call(s, t);
      }, 100);
    },
    onKeyDown: function(t) {
      var n = this;
      if (this.disabled) {
        t.preventDefault();
        return;
      }
      if (Ft())
        switch (t.code) {
          case "Backspace":
            this.onBackspaceKey(t, this.editable);
            break;
          case "Enter":
          case "NumpadDecimal":
            this.onEnterKey(t);
            break;
          default:
            t.preventDefault();
            return;
        }
      var o = t.metaKey || t.ctrlKey;
      switch (t.code) {
        case "ArrowDown":
          this.onArrowDownKey(t);
          break;
        case "ArrowUp":
          this.onArrowUpKey(t, this.editable);
          break;
        case "ArrowLeft":
        case "ArrowRight":
          this.onArrowLeftKey(t, this.editable);
          break;
        case "Home":
          this.onHomeKey(t, this.editable);
          break;
        case "End":
          this.onEndKey(t, this.editable);
          break;
        case "PageDown":
          this.onPageDownKey(t);
          break;
        case "PageUp":
          this.onPageUpKey(t);
          break;
        case "Space":
          this.onSpaceKey(t, this.editable);
          break;
        case "Enter":
        case "NumpadEnter":
          this.onEnterKey(t);
          break;
        case "Escape":
          this.onEscapeKey(t);
          break;
        case "Tab":
          this.onTabKey(t);
          break;
        case "Backspace":
          this.onBackspaceKey(t, this.editable);
          break;
        case "ShiftLeft":
        case "ShiftRight":
          break;
        default:
          !o && At(t.key) && (!this.overlayVisible && this.show(), !this.editable && this.searchOptions(t, t.key), this.filter && this.$nextTick(function() {
            n.$refs.filterInput && J(n.$refs.filterInput.$el);
          }));
          break;
      }
      this.clicked = !1;
    },
    onEditableInput: function(t) {
      var n = t.target.value;
      this.searchValue = "";
      var o = this.searchOptions(t, n);
      !o && (this.focusedOptionIndex = -1), this.updateModel(t, n), !this.overlayVisible && be(n) && this.show();
    },
    onContainerClick: function(t) {
      this.disabled || this.loading || t.target.tagName === "INPUT" || t.target.getAttribute("data-pc-section") === "clearicon" || t.target.closest('[data-pc-section="clearicon"]') || ((!this.overlay || !this.overlay.contains(t.target)) && (this.overlayVisible ? this.hide(!0) : this.show(!0)), this.clicked = !0);
    },
    onClearClick: function(t) {
      this.updateModel(t, null), this.resetFilterOnClear && (this.filterValue = null);
    },
    onFirstHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? $t(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      J(n);
    },
    onLastHiddenFocus: function(t) {
      var n = t.relatedTarget === this.$refs.focusInput ? Tt(this.overlay, ':not([data-p-hidden-focusable="true"])') : this.$refs.focusInput;
      J(n);
    },
    onOptionSelect: function(t, n) {
      var o = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      if (this.overlayVisible) {
        var s = this.getOptionValue(n);
        this.updateModel(t, s), o && this.hide(!0);
      }
    },
    onOptionMouseMove: function(t, n) {
      this.focusOnHover && this.changeFocusedOptionIndex(t, n);
    },
    onFilterChange: function(t) {
      var n = t.target.value;
      this.filterValue = n, this.focusedOptionIndex = -1, this.$emit("filter", {
        originalEvent: t,
        value: n
      }), !this.virtualScrollerDisabled && this.virtualScroller.scrollToIndex(0);
    },
    onFilterKeyDown: function(t) {
      if (!t.isComposing)
        switch (t.code) {
          case "ArrowDown":
            this.onArrowDownKey(t);
            break;
          case "ArrowUp":
            this.onArrowUpKey(t, !0);
            break;
          case "ArrowLeft":
          case "ArrowRight":
            this.onArrowLeftKey(t, !0);
            break;
          case "Home":
            this.onHomeKey(t, !0);
            break;
          case "End":
            this.onEndKey(t, !0);
            break;
          case "Enter":
          case "NumpadEnter":
            this.onEnterKey(t);
            break;
          case "Escape":
            this.onEscapeKey(t);
            break;
          case "Tab":
            this.onTabKey(t);
            break;
        }
    },
    onFilterBlur: function() {
      this.focusedOptionIndex = -1;
    },
    onFilterUpdated: function() {
      this.overlayVisible && this.alignOverlay();
    },
    onOverlayClick: function(t) {
      zt.emit("overlay-click", {
        originalEvent: t,
        target: this.$el
      });
    },
    onOverlayKeyDown: function(t) {
      switch (t.code) {
        case "Escape":
          this.onEscapeKey(t);
          break;
      }
    },
    onArrowDownKey: function(t) {
      if (!this.overlayVisible)
        this.show(), this.editable && this.changeFocusedOptionIndex(t, this.findSelectedOptionIndex());
      else {
        var n = this.focusedOptionIndex !== -1 ? this.findNextOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findFirstOptionIndex() : this.findFirstFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, n);
      }
      t.preventDefault();
    },
    onArrowUpKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (t.altKey && !n)
        this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(), t.preventDefault();
      else {
        var o = this.focusedOptionIndex !== -1 ? this.findPrevOptionIndex(this.focusedOptionIndex) : this.clicked ? this.findLastOptionIndex() : this.findLastFocusedOptionIndex();
        this.changeFocusedOptionIndex(t, o), !this.overlayVisible && this.show(), t.preventDefault();
      }
    },
    onArrowLeftKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && (this.focusedOptionIndex = -1);
    },
    onHomeKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var o = t.currentTarget;
        t.shiftKey ? o.setSelectionRange(0, t.target.selectionStart) : (o.setSelectionRange(0, 0), this.focusedOptionIndex = -1);
      } else
        this.changeFocusedOptionIndex(t, this.findFirstOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onEndKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (n) {
        var o = t.currentTarget;
        if (t.shiftKey)
          o.setSelectionRange(t.target.selectionStart, o.value.length);
        else {
          var s = o.value.length;
          o.setSelectionRange(s, s), this.focusedOptionIndex = -1;
        }
      } else
        this.changeFocusedOptionIndex(t, this.findLastOptionIndex()), !this.overlayVisible && this.show();
      t.preventDefault();
    },
    onPageUpKey: function(t) {
      this.scrollInView(0), t.preventDefault();
    },
    onPageDownKey: function(t) {
      this.scrollInView(this.visibleOptions.length - 1), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.overlayVisible ? (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.hide(!0)) : (this.focusedOptionIndex = -1, this.onArrowDownKey(t)), t.preventDefault();
    },
    onSpaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      !n && this.onEnterKey(t);
    },
    onEscapeKey: function(t) {
      this.overlayVisible && this.hide(!0), t.preventDefault(), t.stopPropagation();
    },
    onTabKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n || (this.overlayVisible && this.hasFocusableElements() ? (J(this.$refs.firstHiddenFocusableElementOnOverlay), t.preventDefault()) : (this.focusedOptionIndex !== -1 && this.onOptionSelect(t, this.visibleOptions[this.focusedOptionIndex]), this.overlayVisible && this.hide(this.filter)));
    },
    onBackspaceKey: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      n && !this.overlayVisible && this.show();
    },
    onOverlayEnter: function(t) {
      var n = this;
      we.set("overlay", t, this.$primevue.config.zIndex.overlay), Vt(t, {
        position: "absolute",
        top: "0"
      }), this.alignOverlay(), this.scrollInView(), this.$attrSelector && t.setAttribute(this.$attrSelector, ""), setTimeout(function() {
        n.autoFilterFocus && n.filter && J(n.$refs.filterInput.$el), n.autoUpdateModel();
      }, 1);
    },
    onOverlayAfterEnter: function() {
      this.bindOutsideClickListener(), this.bindScrollListener(), this.bindResizeListener(), this.$emit("show");
    },
    onOverlayLeave: function(t) {
      var n = this;
      t.style.pointerEvents = "none", this.unbindOutsideClickListener(), this.unbindScrollListener(), this.unbindResizeListener(), this.autoFilterFocus && this.filter && !this.editable && this.$nextTick(function() {
        n.$refs.filterInput && J(n.$refs.filterInput.$el);
      }), this.$emit("hide"), this.overlay = null;
    },
    onOverlayAfterLeave: function(t) {
      we.clear(t);
    },
    alignOverlay: function() {
      this.appendTo === "self" ? Ct(this.overlay, this.$el) : this.overlay && (this.overlay.style.minWidth = Lt(this.$el) + "px", xt(this.overlay, this.$el));
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        var o = n.composedPath();
        t.overlayVisible && t.overlay && !o.includes(t.$el) && !o.includes(t.overlay) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    bindScrollListener: function() {
      var t = this;
      this.scrollHandler || (this.scrollHandler = new kt(this.$refs.container, function() {
        t.overlayVisible && t.hide();
      })), this.scrollHandler.bindScrollListener();
    },
    unbindScrollListener: function() {
      this.scrollHandler && this.scrollHandler.unbindScrollListener();
    },
    bindResizeListener: function() {
      var t = this;
      this.resizeListener || (this.resizeListener = function() {
        t.overlayVisible && !St() && t.hide();
      }, window.addEventListener("resize", this.resizeListener));
    },
    unbindResizeListener: function() {
      this.resizeListener && (window.removeEventListener("resize", this.resizeListener), this.resizeListener = null);
    },
    bindLabelClickListener: function() {
      var t = this;
      if (!this.editable && !this.labelClickListener) {
        var n = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        n && Ie(n) && (this.labelClickListener = function() {
          J(t.$refs.focusInput);
        }, n.addEventListener("click", this.labelClickListener));
      }
    },
    unbindLabelClickListener: function() {
      if (this.labelClickListener) {
        var t = document.querySelector('label[for="'.concat(this.labelId, '"]'));
        t && Ie(t) && t.removeEventListener("click", this.labelClickListener);
      }
    },
    bindMatchMediaOrientationListener: function() {
      var t = this;
      if (!this.matchMediaOrientationListener) {
        var n = matchMedia("(orientation: portrait)");
        this.queryOrientation = n, this.matchMediaOrientationListener = function() {
          t.alignOverlay();
        }, this.queryOrientation.addEventListener("change", this.matchMediaOrientationListener);
      }
    },
    unbindMatchMediaOrientationListener: function() {
      this.matchMediaOrientationListener && (this.queryOrientation.removeEventListener("change", this.matchMediaOrientationListener), this.queryOrientation = null, this.matchMediaOrientationListener = null);
    },
    hasFocusableElements: function() {
      return wt(this.overlay, ':not([data-p-hidden-focusable="true"])').length > 0;
    },
    isOptionExactMatched: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale)) == this.searchValue.toLocaleLowerCase(this.filterLocale);
    },
    isOptionStartsWith: function(t) {
      var n;
      return this.isValidOption(t) && typeof this.getOptionLabel(t) == "string" && ((n = this.getOptionLabel(t)) === null || n === void 0 ? void 0 : n.toLocaleLowerCase(this.filterLocale).startsWith(this.searchValue.toLocaleLowerCase(this.filterLocale)));
    },
    isValidOption: function(t) {
      return be(t) && !(this.isOptionDisabled(t) || this.isOptionGroup(t));
    },
    isValidSelectedOption: function(t) {
      return this.isValidOption(t) && this.isSelected(t);
    },
    isSelected: function(t) {
      return Ot(this.d_value, this.getOptionValue(t), this.equalityKey);
    },
    findFirstOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidOption(n);
      });
    },
    findLastOptionIndex: function() {
      var t = this;
      return Be(this.visibleOptions, function(n) {
        return t.isValidOption(n);
      });
    },
    findNextOptionIndex: function(t) {
      var n = this, o = t < this.visibleOptions.length - 1 ? this.visibleOptions.slice(t + 1).findIndex(function(s) {
        return n.isValidOption(s);
      }) : -1;
      return o > -1 ? o + t + 1 : t;
    },
    findPrevOptionIndex: function(t) {
      var n = this, o = t > 0 ? Be(this.visibleOptions.slice(0, t), function(s) {
        return n.isValidOption(s);
      }) : -1;
      return o > -1 ? o : t;
    },
    findSelectedOptionIndex: function() {
      var t = this;
      return this.visibleOptions.findIndex(function(n) {
        return t.isValidSelectedOption(n);
      });
    },
    findFirstFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findFirstOptionIndex() : t;
    },
    findLastFocusedOptionIndex: function() {
      var t = this.findSelectedOptionIndex();
      return t < 0 ? this.findLastOptionIndex() : t;
    },
    searchOptions: function(t, n) {
      var o = this;
      this.searchValue = (this.searchValue || "") + n;
      var s = -1, i = !1;
      return be(this.searchValue) && (s = this.visibleOptions.findIndex(function(l) {
        return o.isOptionExactMatched(l);
      }), s === -1 && (s = this.visibleOptions.findIndex(function(l) {
        return o.isOptionStartsWith(l);
      })), s !== -1 && (i = !0), s === -1 && this.focusedOptionIndex === -1 && (s = this.findFirstFocusedOptionIndex()), s !== -1 && this.changeFocusedOptionIndex(t, s)), this.searchTimeout && clearTimeout(this.searchTimeout), this.searchTimeout = setTimeout(function() {
        o.searchValue = "", o.searchTimeout = null;
      }, 500), i;
    },
    changeFocusedOptionIndex: function(t, n) {
      this.focusedOptionIndex !== n && (this.focusedOptionIndex = n, this.scrollInView(), this.selectOnFocus && this.onOptionSelect(t, this.visibleOptions[n], !1));
    },
    scrollInView: function() {
      var t = this, n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : -1;
      this.$nextTick(function() {
        var o = n !== -1 ? "".concat(t.$id, "_").concat(n) : t.focusedOptionId, s = Ge(t.list, 'li[id="'.concat(o, '"]'));
        s ? s.scrollIntoView && s.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }) : t.virtualScrollerDisabled || t.virtualScroller && t.virtualScroller.scrollToIndex(n !== -1 ? n : t.focusedOptionIndex);
      });
    },
    autoUpdateModel: function() {
      this.autoOptionFocus && (this.focusedOptionIndex = this.findFirstFocusedOptionIndex()), this.selectOnFocus && this.autoOptionFocus && !this.$filled && this.onOptionSelect(null, this.visibleOptions[this.focusedOptionIndex], !1);
    },
    updateModel: function(t, n) {
      this.writeValue(n, t), this.$emit("change", {
        originalEvent: t,
        value: n
      });
    },
    flatOptions: function(t) {
      var n = this;
      return (t || []).reduce(function(o, s, i) {
        o.push({
          optionGroup: s,
          group: !0,
          index: i
        });
        var l = n.getOptionGroupChildren(s);
        return l && l.forEach(function(c) {
          return o.push(c);
        }), o;
      }, []);
    },
    overlayRef: function(t) {
      this.overlay = t;
    },
    listRef: function(t, n) {
      this.list = t, n && n(t);
    },
    virtualScrollerRef: function(t) {
      this.virtualScroller = t;
    }
  },
  computed: {
    visibleOptions: function() {
      var t = this, n = this.optionGroupLabel ? this.flatOptions(this.options) : this.options || [];
      if (this.filterValue) {
        var o = It.filter(n, this.searchFields, this.filterValue, this.filterMatchMode, this.filterLocale);
        if (this.optionGroupLabel) {
          var s = this.options || [], i = [];
          return s.forEach(function(l) {
            var c = t.getOptionGroupChildren(l), p = c.filter(function(f) {
              return o.includes(f);
            });
            p.length > 0 && i.push(He(He({}, l), {}, ee({}, typeof t.optionGroupChildren == "string" ? t.optionGroupChildren : "items", Hn(p))));
          }), this.flatOptions(i);
        }
        return o;
      }
      return n;
    },
    // @deprecated use $filled instead
    hasSelectedOption: function() {
      return this.$filled;
    },
    label: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.placeholder || "p-emptylabel";
    },
    editableInputValue: function() {
      var t = this.findSelectedOptionIndex();
      return t !== -1 ? this.getOptionLabel(this.visibleOptions[t]) : this.d_value || "";
    },
    equalityKey: function() {
      return this.optionValue ? null : this.dataKey;
    },
    searchFields: function() {
      return this.filterFields || [this.optionLabel];
    },
    filterResultMessageText: function() {
      return be(this.visibleOptions) ? this.filterMessageText.replaceAll("{0}", this.visibleOptions.length) : this.emptyFilterMessageText;
    },
    filterMessageText: function() {
      return this.filterMessage || this.$primevue.config.locale.searchMessage || "";
    },
    emptyFilterMessageText: function() {
      return this.emptyFilterMessage || this.$primevue.config.locale.emptySearchMessage || this.$primevue.config.locale.emptyFilterMessage || "";
    },
    emptyMessageText: function() {
      return this.emptyMessage || this.$primevue.config.locale.emptyMessage || "";
    },
    selectionMessageText: function() {
      return this.selectionMessage || this.$primevue.config.locale.selectionMessage || "";
    },
    emptySelectionMessageText: function() {
      return this.emptySelectionMessage || this.$primevue.config.locale.emptySelectionMessage || "";
    },
    selectedMessageText: function() {
      return this.$filled ? this.selectionMessageText.replaceAll("{0}", "1") : this.emptySelectionMessageText;
    },
    focusedOptionId: function() {
      return this.focusedOptionIndex !== -1 ? "".concat(this.$id, "_").concat(this.focusedOptionIndex) : null;
    },
    ariaSetSize: function() {
      var t = this;
      return this.visibleOptions.filter(function(n) {
        return !t.isOptionGroup(n);
      }).length;
    },
    isClearIconVisible: function() {
      return this.showClear && this.d_value != null && !this.disabled && !this.loading;
    },
    virtualScrollerDisabled: function() {
      return !this.virtualScrollerOptions;
    },
    containerDataP: function() {
      return ue(ee({
        invalid: this.$invalid,
        disabled: this.disabled,
        focus: this.focused,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    },
    labelDataP: function() {
      return ue(ee(ee({
        placeholder: !this.editable && this.label === this.placeholder,
        clearable: this.showClear,
        disabled: this.disabled,
        editable: this.editable
      }, this.size, this.size), "empty", !this.editable && !this.$slots.value && (this.label === "p-emptylabel" || this.label.length === 0)));
    },
    dropdownIconDataP: function() {
      return ue(ee({}, this.size, this.size));
    },
    overlayDataP: function() {
      return ue(ee({}, "portal-" + this.appendTo, "portal-" + this.appendTo));
    }
  },
  directives: {
    ripple: yt
  },
  components: {
    InputText: tt,
    VirtualScroller: it,
    Portal: bt,
    InputIcon: Xe,
    IconField: Qe,
    TimesIcon: Ye,
    ChevronDownIcon: Ze,
    SpinnerIcon: Ne,
    SearchIcon: Je,
    CheckIcon: qe,
    BlankIcon: We
  }
}, qn = ["id", "data-p"], Zn = ["name", "id", "value", "placeholder", "tabindex", "disabled", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "data-p"], Jn = ["name", "id", "tabindex", "aria-label", "aria-labelledby", "aria-expanded", "aria-controls", "aria-activedescendant", "aria-invalid", "aria-disabled", "data-p"], Yn = ["data-p"], Qn = ["id"], Xn = ["id"], ei = ["id", "aria-label", "aria-selected", "aria-disabled", "aria-setsize", "aria-posinset", "onMousedown", "onMousemove", "data-p-selected", "data-p-focused", "data-p-disabled"];
function ti(e, t, n, o, s, i) {
  var l = q("SpinnerIcon"), c = q("InputText"), p = q("SearchIcon"), f = q("InputIcon"), d = q("IconField"), a = q("CheckIcon"), r = q("BlankIcon"), u = q("VirtualScroller"), k = q("Portal"), V = lt("ripple");
  return h(), b("div", I({
    ref: "container",
    id: e.$id,
    class: e.cx("root"),
    onClick: t[12] || (t[12] = function() {
      return i.onContainerClick && i.onContainerClick.apply(i, arguments);
    }),
    "data-p": i.containerDataP
  }, e.ptmi("root")), [e.editable ? (h(), b("input", I({
    key: 0,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    type: "text",
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    value: i.editableInputValue,
    placeholder: e.placeholder,
    tabindex: e.disabled ? -1 : e.tabindex,
    disabled: e.disabled,
    autocomplete: "off",
    role: "combobox",
    "aria-label": e.ariaLabel,
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": s.overlayVisible,
    "aria-controls": s.overlayVisible ? e.$id + "_list" : void 0,
    "aria-activedescendant": s.focused ? i.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return i.onFocus && i.onFocus.apply(i, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return i.onBlur && i.onBlur.apply(i, arguments);
    }),
    onKeydown: t[2] || (t[2] = function() {
      return i.onKeyDown && i.onKeyDown.apply(i, arguments);
    }),
    onInput: t[3] || (t[3] = function() {
      return i.onEditableInput && i.onEditableInput.apply(i, arguments);
    }),
    "data-p": i.labelDataP
  }, e.ptm("label")), null, 16, Zn)) : (h(), b("span", I({
    key: 1,
    ref: "focusInput",
    name: e.name,
    id: e.labelId || e.inputId,
    class: [e.cx("label"), e.inputClass, e.labelClass],
    style: [e.inputStyle, e.labelStyle],
    tabindex: e.disabled ? -1 : e.tabindex,
    role: "combobox",
    "aria-label": e.ariaLabel || (i.label === "p-emptylabel" ? void 0 : i.label),
    "aria-labelledby": e.ariaLabelledby,
    "aria-haspopup": "listbox",
    "aria-expanded": s.overlayVisible,
    "aria-controls": e.$id + "_list",
    "aria-activedescendant": s.focused ? i.focusedOptionId : void 0,
    "aria-invalid": e.invalid || void 0,
    "aria-disabled": e.disabled,
    onFocus: t[4] || (t[4] = function() {
      return i.onFocus && i.onFocus.apply(i, arguments);
    }),
    onBlur: t[5] || (t[5] = function() {
      return i.onBlur && i.onBlur.apply(i, arguments);
    }),
    onKeydown: t[6] || (t[6] = function() {
      return i.onKeyDown && i.onKeyDown.apply(i, arguments);
    }),
    "data-p": i.labelDataP
  }, e.ptm("label")), [$(e.$slots, "value", {
    value: e.d_value,
    placeholder: e.placeholder
  }, function() {
    var S;
    return [Y(K(i.label === "p-emptylabel" ? " " : (S = i.label) !== null && S !== void 0 ? S : "empty"), 1)];
  })], 16, Jn)), i.isClearIconVisible ? $(e.$slots, "clearicon", {
    key: 2,
    class: te(e.cx("clearIcon")),
    clearCallback: i.onClearClick
  }, function() {
    return [(h(), Z(Me(e.clearIcon ? "i" : "TimesIcon"), I({
      ref: "clearIcon",
      class: [e.cx("clearIcon"), e.clearIcon],
      onClick: i.onClearClick
    }, e.ptm("clearIcon"), {
      "data-pc-section": "clearicon"
    }), null, 16, ["class", "onClick"]))];
  }) : B("", !0), O("div", I({
    class: e.cx("dropdown")
  }, e.ptm("dropdown")), [e.loading ? $(e.$slots, "loadingicon", {
    key: 0,
    class: te(e.cx("loadingIcon"))
  }, function() {
    return [e.loadingIcon ? (h(), b("span", I({
      key: 0,
      class: [e.cx("loadingIcon"), "pi-spin", e.loadingIcon],
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16)) : (h(), Z(l, I({
      key: 1,
      class: e.cx("loadingIcon"),
      spin: "",
      "aria-hidden": "true"
    }, e.ptm("loadingIcon")), null, 16, ["class"]))];
  }) : $(e.$slots, "dropdownicon", {
    key: 1,
    class: te(e.cx("dropdownIcon"))
  }, function() {
    return [(h(), Z(Me(e.dropdownIcon ? "span" : "ChevronDownIcon"), I({
      class: [e.cx("dropdownIcon"), e.dropdownIcon],
      "aria-hidden": "true",
      "data-p": i.dropdownIconDataP
    }, e.ptm("dropdownIcon")), null, 16, ["class", "data-p"]))];
  })], 16), v(k, {
    appendTo: e.appendTo
  }, {
    default: T(function() {
      return [v(rt, I({
        name: "p-anchored-overlay",
        onEnter: i.onOverlayEnter,
        onAfterEnter: i.onOverlayAfterEnter,
        onLeave: i.onOverlayLeave,
        onAfterLeave: i.onOverlayAfterLeave
      }, e.ptm("transition")), {
        default: T(function() {
          return [s.overlayVisible ? (h(), b("div", I({
            key: 0,
            ref: i.overlayRef,
            class: [e.cx("overlay"), e.panelClass, e.overlayClass],
            style: [e.panelStyle, e.overlayStyle],
            onClick: t[10] || (t[10] = function() {
              return i.onOverlayClick && i.onOverlayClick.apply(i, arguments);
            }),
            onKeydown: t[11] || (t[11] = function() {
              return i.onOverlayKeyDown && i.onOverlayKeyDown.apply(i, arguments);
            }),
            "data-p": i.overlayDataP
          }, e.ptm("overlay")), [O("span", I({
            ref: "firstHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[7] || (t[7] = function() {
              return i.onFirstHiddenFocus && i.onFirstHiddenFocus.apply(i, arguments);
            })
          }, e.ptm("hiddenFirstFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16), $(e.$slots, "header", {
            value: e.d_value,
            options: i.visibleOptions
          }), e.filter ? (h(), b("div", I({
            key: 0,
            class: e.cx("header")
          }, e.ptm("header")), [v(d, {
            unstyled: e.unstyled,
            pt: e.ptm("pcFilterContainer")
          }, {
            default: T(function() {
              return [v(c, {
                ref: "filterInput",
                type: "text",
                value: s.filterValue,
                onVnodeMounted: i.onFilterUpdated,
                onVnodeUpdated: i.onFilterUpdated,
                class: te(e.cx("pcFilter")),
                placeholder: e.filterPlaceholder,
                variant: e.variant,
                unstyled: e.unstyled,
                role: "searchbox",
                autocomplete: "off",
                "aria-owns": e.$id + "_list",
                "aria-activedescendant": i.focusedOptionId,
                onKeydown: i.onFilterKeyDown,
                onBlur: i.onFilterBlur,
                onInput: i.onFilterChange,
                pt: e.ptm("pcFilter"),
                formControl: {
                  novalidate: !0
                }
              }, null, 8, ["value", "onVnodeMounted", "onVnodeUpdated", "class", "placeholder", "variant", "unstyled", "aria-owns", "aria-activedescendant", "onKeydown", "onBlur", "onInput", "pt"]), v(f, {
                unstyled: e.unstyled,
                pt: e.ptm("pcFilterIconContainer")
              }, {
                default: T(function() {
                  return [$(e.$slots, "filtericon", {}, function() {
                    return [e.filterIcon ? (h(), b("span", I({
                      key: 0,
                      class: e.filterIcon
                    }, e.ptm("filterIcon")), null, 16)) : (h(), Z(p, at(I({
                      key: 1
                    }, e.ptm("filterIcon"))), null, 16))];
                  })];
                }),
                _: 3
              }, 8, ["unstyled", "pt"])];
            }),
            _: 3
          }, 8, ["unstyled", "pt"]), O("span", I({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenFilterResult"), {
            "data-p-hidden-accessible": !0
          }), K(i.filterResultMessageText), 17)], 16)) : B("", !0), O("div", I({
            class: e.cx("listContainer"),
            style: {
              "max-height": i.virtualScrollerDisabled ? e.scrollHeight : ""
            }
          }, e.ptm("listContainer")), [v(u, I({
            ref: i.virtualScrollerRef
          }, e.virtualScrollerOptions, {
            items: i.visibleOptions,
            style: {
              height: e.scrollHeight
            },
            tabindex: -1,
            disabled: i.virtualScrollerDisabled,
            pt: e.ptm("virtualScroller")
          }), dt({
            content: T(function(S) {
              var w = S.styleClass, P = S.contentRef, D = S.items, C = S.getItemOptions, W = S.contentStyle, R = S.itemSize;
              return [O("ul", I({
                ref: function(z) {
                  return i.listRef(z, P);
                },
                id: e.$id + "_list",
                class: [e.cx("list"), w],
                style: W,
                role: "listbox"
              }, e.ptm("list")), [(h(!0), b(Q, null, ce(D, function(x, z) {
                return h(), b(Q, {
                  key: i.getOptionRenderKey(x, i.getOptionIndex(z, C))
                }, [i.isOptionGroup(x) ? (h(), b("li", I({
                  key: 0,
                  id: e.$id + "_" + i.getOptionIndex(z, C),
                  style: {
                    height: R ? R + "px" : void 0
                  },
                  class: e.cx("optionGroup"),
                  role: "option"
                }, {
                  ref_for: !0
                }, e.ptm("optionGroup")), [$(e.$slots, "optiongroup", {
                  option: x.optionGroup,
                  index: i.getOptionIndex(z, C)
                }, function() {
                  return [O("span", I({
                    class: e.cx("optionGroupLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionGroupLabel")), K(i.getOptionGroupLabel(x.optionGroup)), 17)];
                })], 16, Xn)) : pe((h(), b("li", I({
                  key: 1,
                  id: e.$id + "_" + i.getOptionIndex(z, C),
                  class: e.cx("option", {
                    option: x,
                    focusedOption: i.getOptionIndex(z, C)
                  }),
                  style: {
                    height: R ? R + "px" : void 0
                  },
                  role: "option",
                  "aria-label": i.getOptionLabel(x),
                  "aria-selected": i.isSelected(x),
                  "aria-disabled": i.isOptionDisabled(x),
                  "aria-setsize": i.ariaSetSize,
                  "aria-posinset": i.getAriaPosInset(i.getOptionIndex(z, C)),
                  onMousedown: function(_) {
                    return i.onOptionSelect(_, x);
                  },
                  onMousemove: function(_) {
                    return i.onOptionMouseMove(_, i.getOptionIndex(z, C));
                  },
                  onClick: t[8] || (t[8] = $e(function() {
                  }, ["stop"])),
                  "data-p-selected": !e.checkmark && i.isSelected(x),
                  "data-p-focused": s.focusedOptionIndex === i.getOptionIndex(z, C),
                  "data-p-disabled": i.isOptionDisabled(x)
                }, {
                  ref_for: !0
                }, i.getPTItemOptions(x, C, z, "option")), [e.checkmark ? (h(), b(Q, {
                  key: 0
                }, [i.isSelected(x) ? (h(), Z(a, I({
                  key: 0,
                  class: e.cx("optionCheckIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionCheckIcon")), null, 16, ["class"])) : (h(), Z(r, I({
                  key: 1,
                  class: e.cx("optionBlankIcon")
                }, {
                  ref_for: !0
                }, e.ptm("optionBlankIcon")), null, 16, ["class"]))], 64)) : B("", !0), $(e.$slots, "option", {
                  option: x,
                  selected: i.isSelected(x),
                  index: i.getOptionIndex(z, C)
                }, function() {
                  return [O("span", I({
                    class: e.cx("optionLabel")
                  }, {
                    ref_for: !0
                  }, e.ptm("optionLabel")), K(i.getOptionLabel(x)), 17)];
                })], 16, ei)), [[V]])], 64);
              }), 128)), s.filterValue && (!D || D && D.length === 0) ? (h(), b("li", I({
                key: 0,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [$(e.$slots, "emptyfilter", {}, function() {
                return [Y(K(i.emptyFilterMessageText), 1)];
              })], 16)) : !e.options || e.options && e.options.length === 0 ? (h(), b("li", I({
                key: 1,
                class: e.cx("emptyMessage"),
                role: "option"
              }, e.ptm("emptyMessage"), {
                "data-p-hidden-accessible": !0
              }), [$(e.$slots, "empty", {}, function() {
                return [Y(K(i.emptyMessageText), 1)];
              })], 16)) : B("", !0)], 16, Qn)];
            }),
            _: 2
          }, [e.$slots.loader ? {
            name: "loader",
            fn: T(function(S) {
              var w = S.options;
              return [$(e.$slots, "loader", {
                options: w
              })];
            }),
            key: "0"
          } : void 0]), 1040, ["items", "style", "disabled", "pt"])], 16), $(e.$slots, "footer", {
            value: e.d_value,
            options: i.visibleOptions
          }), !e.options || e.options && e.options.length === 0 ? (h(), b("span", I({
            key: 1,
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenEmptyMessage"), {
            "data-p-hidden-accessible": !0
          }), K(i.emptyMessageText), 17)) : B("", !0), O("span", I({
            role: "status",
            "aria-live": "polite",
            class: "p-hidden-accessible"
          }, e.ptm("hiddenSelectedMessage"), {
            "data-p-hidden-accessible": !0
          }), K(i.selectedMessageText), 17), O("span", I({
            ref: "lastHiddenFocusableElementOnOverlay",
            role: "presentation",
            "aria-hidden": "true",
            class: "p-hidden-accessible p-hidden-focusable",
            tabindex: 0,
            onFocus: t[9] || (t[9] = function() {
              return i.onLastHiddenFocus && i.onLastHiddenFocus.apply(i, arguments);
            })
          }, e.ptm("hiddenLastFocusableEl"), {
            "data-p-hidden-accessible": !0,
            "data-p-hidden-focusable": !0
          }), null, 16)], 16, Yn)) : B("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onLeave", "onAfterLeave"])];
    }),
    _: 3
  }, 8, ["appendTo"])], 16, qn);
}
ot.render = ti;
const ni = /* @__PURE__ */ ne({
  __name: "SelectField",
  props: {
    modelValue: {},
    options: {},
    ariaLabel: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (o, s) => (h(), Z(y(ot), {
      class: "km-select",
      "model-value": e.modelValue,
      options: e.options,
      "option-label": "label",
      "option-value": "value",
      "aria-label": e.ariaLabel,
      placeholder: e.placeholder,
      "onUpdate:modelValue": s[0] || (s[0] = (i) => n("update:modelValue", i))
    }, null, 8, ["model-value", "options", "aria-label", "placeholder"]));
  }
}), de = "data-kx-cut-title";
function ii(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Se(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && ii(e))
    e.hasAttribute(de) || e.setAttribute(de, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(de)) {
    const o = e.getAttribute(de) ?? "";
    o ? e.setAttribute("title", o) : e.removeAttribute("title"), e.removeAttribute(de);
  }
}
const oi = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Se(e, n.text)), n.observer.observe(e)), Se(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Se(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
}, si = { class: "km-taginput-wrap" }, li = { class: "km-tag-label kx-cut" }, ri = ["title", "aria-label", "disabled", "onClick"], ai = ["placeholder", "disabled"], di = {
  key: 0,
  class: "km-tag-sug"
}, ui = ["disabled", "onClick"], je = /* @__PURE__ */ ne({
  __name: "TagInput",
  props: {
    modelValue: {},
    suggestions: { default: () => [] },
    placeholder: {},
    disabled: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = M(""), i = M(null), l = oe(() => {
      const d = s.value.trim().toLowerCase();
      return n.suggestions.filter((a) => !n.modelValue.includes(a)).filter((a) => !d || a.toLowerCase().includes(d));
    });
    function c(d) {
      const a = d.trim();
      if (!a || n.modelValue.includes(a)) {
        s.value = "";
        return;
      }
      o("update:modelValue", [...n.modelValue, a]), s.value = "", i.value?.focus();
    }
    function p(d) {
      o("update:modelValue", n.modelValue.filter((a) => a !== d));
    }
    function f(d) {
      d.key === "Enter" || d.key === "," ? (d.preventDefault(), c(s.value || l.value[0] || "")) : d.key === "Backspace" && !s.value && n.modelValue.length && p(n.modelValue[n.modelValue.length - 1]);
    }
    return (d, a) => (h(), b("div", si, [
      O("div", {
        class: te(["km-taginput", { disabled: e.disabled }]),
        onClick: a[1] || (a[1] = (r) => i.value?.focus())
      }, [
        (h(!0), b(Q, null, ce(e.modelValue, (r) => (h(), b("span", {
          key: r,
          class: "km-tag"
        }, [
          pe((h(), b("span", li, [
            Y(K(r), 1)
          ])), [
            [y(oi)]
          ]),
          O("button", {
            type: "button",
            class: "km-tag-x",
            title: `Remove ${r}`,
            "aria-label": `Remove ${r}`,
            disabled: e.disabled,
            onClick: $e((u) => p(r), ["stop"])
          }, [
            v(y(se), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ], 8, ri)
        ]))), 128)),
        pe(O("input", {
          ref_key: "inputEl",
          ref: i,
          "onUpdate:modelValue": a[0] || (a[0] = (r) => s.value = r),
          class: "km-tag-field",
          type: "text",
          placeholder: e.modelValue.length ? "" : e.placeholder || "Add…",
          disabled: e.disabled,
          spellcheck: "false",
          autocomplete: "off",
          onKeydown: f
        }, null, 40, ai), [
          [_e, s.value]
        ])
      ], 2),
      l.value.length ? (h(), b("div", di, [
        (h(!0), b(Q, null, ce(l.value, (r) => (h(), b("button", {
          key: r,
          type: "button",
          class: "km-tag-sug-item",
          disabled: e.disabled,
          onClick: (u) => c(r)
        }, [
          v(y(se), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          }),
          Y(" " + K(r), 1)
        ], 8, ui))), 128))
      ])) : B("", !0)
    ]));
  }
}), ci = { class: "kx-notice-text" }, pi = /* @__PURE__ */ ne({
  __name: "KxNotice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = oe(() => n.severity === "danger" ? "error" : n.severity), i = oe(
      () => n.severity === "danger" ? "tabler:alert-triangle" : n.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (l, c) => (h(), b("div", {
      class: te(["kx-notice", s.value]),
      role: "status"
    }, [
      v(y(se), {
        icon: i.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      O("span", ci, [
        $(l.$slots, "default")
      ]),
      O("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: c[0] || (c[0] = (p) => o("dismiss"))
      }, [
        v(y(se), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
}), fi = {
  class: "kx-loading kx-loading-centered",
  role: "status"
}, hi = { class: "kx-loading-inner" }, mi = { key: 0 }, ji = /* @__PURE__ */ ne({
  __name: "KxSpinner",
  props: {
    label: {}
  },
  setup(e) {
    return (t, n) => (h(), b("div", fi, [
      O("div", hi, [
        v(y(se), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-label": e.label || "Loading"
        }, null, 8, ["aria-label"]),
        e.label ? (h(), b("span", mi, K(e.label), 1)) : B("", !0)
      ])
    ]));
  }
}), vi = "wippy.llm.openai_compat:provider";
function Ui(e) {
  return e === "healthy" ? "success" : e === "unhealthy" ? "danger" : e === "degraded" ? "warn" : "secondary";
}
const gi = {
  healthy: "Healthy",
  unhealthy: "Unhealthy",
  degraded: "Degraded"
};
function _i(e) {
  return e && gi[e] || "Unknown";
}
function Ni(e) {
  return e === "registry" ? "info" : e === "discovered" ? "success" : e === "overlay" ? "warn" : "secondary";
}
function Gi(e) {
  return e === "registry" ? "built-in" : e || "model";
}
function Wi(e) {
  return !e || e <= 0 ? "Unknown" : e >= 1e3 ? `${Math.round(e / 1e3)}k` : String(e);
}
function qi(e) {
  return e.icon || "tabler:plug";
}
const bi = {
  tools: "tabler:tool",
  tool_use: "tabler:tool",
  function_calling: "tabler:tool",
  vision: "tabler:eye",
  image: "tabler:photo",
  images: "tabler:photo",
  multimodal: "tabler:photo",
  embed: "tabler:vector",
  embedding: "tabler:vector",
  embeddings: "tabler:vector",
  audio: "tabler:microphone",
  speech: "tabler:microphone",
  reasoning: "tabler:bulb",
  thinking: "tabler:bulb"
};
function Zi(e) {
  return bi[e.toLowerCase()] || "";
}
function Ji(e) {
  return e.provider_id === vi;
}
function Yi(e) {
  const t = e.config || {};
  return t.base_url || t.region || t.location || "default endpoint";
}
function Qi(e) {
  return !!(e.has_api_key || e.has_api_key_env || e.secret_fields?.length);
}
function Xi(e, t) {
  const n = e.options?.[t];
  return n == null || n === "" ? "" : String(n);
}
function eo(e, t) {
  const n = (s) => e().find((i) => i.id === s), o = (s) => t().find((i) => i.id === s);
  return {
    adapterFor: n,
    profileFor: o,
    adapterTitle: (s) => n(s)?.title || s || "",
    profileTitle: (s) => o(s)?.name || s || "",
    isDiscoverable: (s) => n(s.provider_id)?.discoverable === !0,
    providerIcon: (s, i) => {
      const l = o(i);
      return l?.provider_id === s && l?.icon || n(s)?.icon || "tabler:cpu";
    }
  };
}
const yi = { class: "km-form-sec" }, Ii = { class: "km-form-id" }, Oi = { class: "km-form-sec" }, wi = { class: "km-form-grid" }, Si = { class: "km-form-sec" }, ki = { class: "km-form-sec" }, Ci = { class: "km-form-grid" }, Li = { class: "km-form-grid" }, xi = { class: "km-form-sec" }, Vi = {
  key: 0,
  class: "km-adv-body"
}, zi = { class: "km-form-grid" }, Ti = ["disabled"], $i = { class: "km-form-foot" }, to = /* @__PURE__ */ ne({
  __name: "ModelEditor",
  props: {
    model: {},
    profiles: {},
    saving: { type: Boolean },
    capabilityOptions: {},
    classOptions: {}
  },
  emits: ["save", "cancel"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = M(""), i = M(!1), l = ut({
      name: "",
      title: "",
      description: "",
      provider_id: "",
      provider_profile_id: "",
      provider_model: "",
      capabilities: [],
      classes: [],
      priority: 10,
      max_tokens: "",
      output_tokens: "",
      dimensions: "",
      reasoning_model_request: !1,
      thinking_effort: "",
      temperature: "",
      options_json: "{}",
      source: "overlay",
      enabled: !0
    });
    ye(() => n.model, (a) => {
      if (s.value = "", i.value = !1, !a) return;
      const r = a.options ?? {};
      l.name = a.name, l.title = a.title || a.name, l.description = a.description || "", l.provider_id = a.provider_id || "", l.provider_profile_id = a.provider_profile_id || "", l.provider_model = a.provider_model || a.name, l.capabilities = [...a.capabilities ?? []], l.classes = [...a.class ?? []], l.priority = Number(a.priority ?? 10), l.max_tokens = String(a.max_tokens ?? ""), l.output_tokens = String(a.output_tokens ?? ""), l.dimensions = String(a.dimensions ?? ""), l.reasoning_model_request = r.reasoning_model_request === !0, l.thinking_effort = typeof r.thinking_effort == "string" || typeof r.thinking_effort == "number" ? r.thinking_effort : "", l.temperature = r.temperature === void 0 ? "" : String(r.temperature), l.options_json = JSON.stringify(r, null, 2), l.source = a.source === "registry" ? "overlay" : a.source || "overlay", l.enabled = a.enabled !== !1;
    }, { immediate: !0 });
    const c = oe(() => n.capabilityOptions ?? []), p = oe(() => n.classOptions ?? []), f = oe(() => [
      { label: "Registry default", value: "" },
      ...n.profiles.map((a) => ({ label: a.name, value: a.id }))
    ]);
    function d() {
      s.value = "";
      let a = {};
      try {
        a = JSON.parse(l.options_json || "{}");
      } catch {
        s.value = "model options JSON is invalid", i.value = !0;
        return;
      }
      l.reasoning_model_request ? a.reasoning_model_request = !0 : delete a.reasoning_model_request;
      const r = String(l.thinking_effort).trim(), u = Number(r);
      if (r === "" || Number.isFinite(u) && u <= 0 ? delete a.thinking_effort : a.thinking_effort = Number.isFinite(u) ? u : r, l.temperature !== "") {
        const k = Number(l.temperature);
        if (!Number.isFinite(k) || k < 0 || k > 2) {
          s.value = "temperature must be between 0 and 2";
          return;
        }
        a.temperature = k;
      } else
        delete a.temperature;
      o("save", {
        name: l.name,
        title: l.title,
        description: l.description,
        provider_id: l.provider_id,
        provider_profile_id: l.provider_profile_id || void 0,
        provider_model: l.provider_model,
        capabilities: [...l.capabilities],
        classes: [...l.classes],
        priority: Number(l.priority),
        max_tokens: l.max_tokens === String(n.model?.max_tokens ?? "") ? void 0 : l.max_tokens,
        output_tokens: l.output_tokens === String(n.model?.output_tokens ?? "") ? void 0 : l.output_tokens,
        dimensions: l.dimensions === String(n.model?.dimensions ?? "") ? void 0 : l.dimensions,
        options: a,
        source: l.source,
        enabled: l.enabled
      });
    }
    return (a, r) => (h(), b("form", {
      class: "km-form",
      onSubmit: $e(d, ["prevent"])
    }, [
      s.value ? (h(), Z(y(pi), {
        key: 0,
        severity: "danger",
        onDismiss: r[0] || (r[0] = (u) => s.value = "")
      }, {
        default: T(() => [
          Y(K(s.value), 1)
        ]),
        _: 1
      })) : B("", !0),
      O("section", yi, [
        r[20] || (r[20] = O("div", { class: "km-form-sec-title" }, "Identity", -1)),
        v(y(E), { label: "Title" }, {
          default: T(() => [
            v(y(G), {
              modelValue: l.title,
              "onUpdate:modelValue": r[1] || (r[1] = (u) => l.title = u),
              disabled: e.saving
            }, null, 8, ["modelValue", "disabled"])
          ]),
          _: 1
        }),
        v(y(E), { label: "Description" }, {
          default: T(() => [
            v(y(G), {
              modelValue: l.description,
              "onUpdate:modelValue": r[2] || (r[2] = (u) => l.description = u),
              disabled: e.saving
            }, null, 8, ["modelValue", "disabled"])
          ]),
          _: 1
        }),
        O("div", Ii, K(l.name), 1)
      ]),
      O("section", Oi, [
        r[21] || (r[21] = O("div", { class: "km-form-sec-title" }, "Routing", -1)),
        O("div", wi, [
          v(y(E), { label: "Provider profile" }, {
            default: T(() => [
              v(y(ni), {
                modelValue: l.provider_profile_id,
                "onUpdate:modelValue": r[3] || (r[3] = (u) => l.provider_profile_id = u),
                options: f.value,
                "aria-label": "Provider profile"
              }, null, 8, ["modelValue", "options"])
            ]),
            _: 1
          }),
          v(y(E), { label: "Provider model" }, {
            default: T(() => [
              v(y(G), {
                modelValue: l.provider_model,
                "onUpdate:modelValue": r[4] || (r[4] = (u) => l.provider_model = u),
                disabled: e.saving
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          })
        ])
      ]),
      O("section", Si, [
        r[22] || (r[22] = O("div", { class: "km-form-sec-title" }, "Capabilities & classes", -1)),
        v(y(E), { label: "Capabilities" }, {
          default: T(() => [
            v(y(je), {
              modelValue: l.capabilities,
              "onUpdate:modelValue": r[5] || (r[5] = (u) => l.capabilities = u),
              suggestions: c.value,
              placeholder: "Add a capability…",
              disabled: e.saving
            }, null, 8, ["modelValue", "suggestions", "disabled"])
          ]),
          _: 1
        }),
        v(y(E), { label: "Classes" }, {
          default: T(() => [
            v(y(je), {
              modelValue: l.classes,
              "onUpdate:modelValue": r[6] || (r[6] = (u) => l.classes = u),
              suggestions: p.value,
              placeholder: "Add a class…",
              disabled: e.saving
            }, null, 8, ["modelValue", "suggestions", "disabled"])
          ]),
          _: 1
        })
      ]),
      O("section", ki, [
        r[23] || (r[23] = O("div", { class: "km-form-sec-title" }, "Request options", -1)),
        v(y(Pe), {
          modelValue: l.reasoning_model_request,
          "onUpdate:modelValue": r[7] || (r[7] = (u) => l.reasoning_model_request = u),
          label: "Reasoning model",
          disabled: e.saving
        }, null, 8, ["modelValue", "disabled"]),
        O("div", Ci, [
          v(y(E), { label: "Thinking effort" }, {
            default: T(() => [
              v(y(G), {
                modelValue: l.thinking_effort,
                "onUpdate:modelValue": r[8] || (r[8] = (u) => l.thinking_effort = u),
                disabled: e.saving
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          }),
          v(y(E), {
            label: "Temperature",
            help: "0–2; blank to leave unset."
          }, {
            default: T(() => [
              v(y(G), {
                modelValue: l.temperature,
                "onUpdate:modelValue": r[9] || (r[9] = (u) => l.temperature = u),
                type: "number",
                min: 0,
                max: 2,
                step: 0.1,
                disabled: e.saving
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          })
        ]),
        O("div", Li, [
          v(y(E), { label: "Context" }, {
            default: T(() => [
              v(y(G), {
                modelValue: l.max_tokens,
                "onUpdate:modelValue": r[10] || (r[10] = (u) => l.max_tokens = u),
                type: "number",
                placeholder: "Unknown",
                min: 1,
                disabled: e.saving
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          }),
          v(y(E), { label: "Output" }, {
            default: T(() => [
              v(y(G), {
                modelValue: l.output_tokens,
                "onUpdate:modelValue": r[11] || (r[11] = (u) => l.output_tokens = u),
                type: "number",
                placeholder: "Unknown",
                min: 1,
                disabled: e.saving
              }, null, 8, ["modelValue", "disabled"])
            ]),
            _: 1
          })
        ])
      ]),
      O("section", xi, [
        O("button", {
          type: "button",
          class: te(["km-adv-toggle", { open: i.value }]),
          onClick: r[12] || (r[12] = (u) => i.value = !i.value)
        }, [
          v(y(se), {
            icon: "tabler:chevron-right",
            class: "km-adv-chev",
            "aria-hidden": "true"
          }),
          r[24] || (r[24] = Y(" Advanced ", -1))
        ], 2),
        i.value ? (h(), b("div", Vi, [
          O("div", zi, [
            v(y(E), { label: "Provider id" }, {
              default: T(() => [
                v(y(G), {
                  modelValue: l.provider_id,
                  "onUpdate:modelValue": r[13] || (r[13] = (u) => l.provider_id = u),
                  disabled: e.saving
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            v(y(E), { label: "Source" }, {
              default: T(() => [
                v(y(G), {
                  modelValue: l.source,
                  "onUpdate:modelValue": r[14] || (r[14] = (u) => l.source = u),
                  disabled: e.saving
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            v(y(E), { label: "Priority" }, {
              default: T(() => [
                v(y(G), {
                  modelValue: l.priority,
                  "onUpdate:modelValue": r[15] || (r[15] = (u) => l.priority = u),
                  type: "number",
                  disabled: e.saving
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            v(y(E), { label: "Dimensions" }, {
              default: T(() => [
                v(y(G), {
                  modelValue: l.dimensions,
                  "onUpdate:modelValue": r[16] || (r[16] = (u) => l.dimensions = u),
                  type: "number",
                  placeholder: "Unknown",
                  min: 1,
                  disabled: e.saving
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            })
          ]),
          v(y(E), {
            label: "Options JSON",
            help: "Raw provider options; merged with the controls above."
          }, {
            default: T(() => [
              pe(O("textarea", {
                "onUpdate:modelValue": r[17] || (r[17] = (u) => l.options_json = u),
                class: "kx-textinput mono",
                disabled: e.saving
              }, null, 8, Ti), [
                [_e, l.options_json]
              ])
            ]),
            _: 1
          })
        ])) : B("", !0)
      ]),
      v(y(Pe), {
        modelValue: l.enabled,
        "onUpdate:modelValue": r[18] || (r[18] = (u) => l.enabled = u),
        label: "Enabled",
        disabled: e.saving
      }, null, 8, ["modelValue", "disabled"]),
      O("div", $i, [
        v(y(Ee), {
          variant: "ghost",
          disabled: e.saving,
          onClick: r[19] || (r[19] = (u) => o("cancel"))
        }, {
          default: T(() => [...r[25] || (r[25] = [
            Y("Cancel", -1)
          ])]),
          _: 1
        }, 8, ["disabled"]),
        v(y(Ee), {
          type: "submit",
          icon: "tabler:device-floppy",
          loading: e.saving
        }, {
          default: T(() => [
            Y(K(e.saving ? "Saving" : "Save model"), 1)
          ]),
          _: 1
        }, 8, ["loading"])
      ])
    ], 32));
  }
}), Fi = /* @__PURE__ */ ne({
  __name: "ProfileIconField",
  props: /* @__PURE__ */ pt({
    fallback: {},
    disabled: { type: Boolean }
  }, {
    modelValue: { required: !0 },
    modelModifiers: {}
  }),
  emits: ["update:modelValue"],
  setup(e) {
    const t = ct(e, "modelValue");
    return (n, o) => (h(), Z(y(E), { label: "Provider icon" }, {
      default: T(() => [
        v(gt, {
          modelValue: t.value,
          "onUpdate:modelValue": o[0] || (o[0] = (s) => t.value = s),
          fallback: e.fallback || "tabler:cpu",
          inert: e.disabled
        }, null, 8, ["modelValue", "fallback", "inert"])
      ]),
      _: 1
    }));
  }
}), Ai = { class: "km-external-editor" }, Mi = {
  key: 0,
  class: "km-empty"
}, Pi = {
  key: 1,
  class: "km-test-result fail"
}, no = /* @__PURE__ */ ne({
  __name: "ExternalProviderEditor",
  props: {
    tag: {},
    mode: {},
    adapter: {},
    preset: {},
    profile: {},
    saving: { type: Boolean },
    testState: {}
  },
  emits: ["save", "cancel", "test"],
  setup(e, { emit: t }) {
    const n = e, o = t, s = M(null), i = M(!1), l = M(""), c = M("");
    let p = null, f = 0;
    function d(S) {
      o("save", { ...S.detail || {}, icon: c.value });
    }
    function a() {
      o("cancel");
    }
    function r() {
      o("test");
    }
    function u() {
      p && (p.removeEventListener("save", d), p.removeEventListener("cancel", a), p.removeEventListener("test", r), p.remove(), p = null);
    }
    function k() {
      p && Object.assign(p, {
        mode: n.mode,
        adapter: n.adapter,
        preset: n.preset,
        profile: n.profile,
        saving: n.saving === !0,
        testState: n.testState
      });
    }
    async function V() {
      const S = ++f;
      if (u(), l.value = "", !(!s.value || !n.tag)) {
        i.value = !0;
        try {
          if (await Mt(n.tag, { timeoutMs: 8e3 }), S !== f || !s.value) return;
          const w = document.createElement(n.tag);
          w.addEventListener("save", d), w.addEventListener("cancel", a), w.addEventListener("test", r), p = w, k(), s.value.replaceChildren(w);
        } catch (w) {
          S === f && (l.value = w instanceof Error ? w.message : String(w));
        } finally {
          S === f && (i.value = !1);
        }
      }
    }
    return ye(() => [n.mode, n.profile, n.preset], () => {
      c.value = n.mode === "edit" ? n.profile?.icon || "" : n.preset?.icon || "";
    }, { immediate: !0 }), ft(V), ye(() => n.tag, V), ye(() => [n.mode, n.adapter, n.preset, n.profile, n.saving, n.testState], k), ht(() => {
      f++, u();
    }), (S, w) => (h(), b("div", Ai, [
      i.value ? (h(), b("div", Mi, "Loading provider editor…")) : B("", !0),
      l.value ? (h(), b("div", Pi, [
        O("span", null, "Provider editor failed to load: " + K(l.value), 1),
        O("button", {
          type: "button",
          class: "km-adv-toggle",
          onClick: V
        }, "Retry")
      ])) : B("", !0),
      !i.value && !l.value ? (h(), Z(Fi, {
        key: 2,
        modelValue: c.value,
        "onUpdate:modelValue": w[0] || (w[0] = (P) => c.value = P),
        fallback: e.adapter?.icon,
        disabled: e.saving
      }, null, 8, ["modelValue", "fallback", "disabled"])) : B("", !0),
      pe(O("div", {
        ref_key: "host",
        ref: s
      }, null, 512), [
        [mt, !i.value && !l.value]
      ])
    ]));
  }
}), Ei = {
  "wippy.llm.claude:provider": "https://platform.claude.com/settings/billing",
  "wippy.llm.openai:provider": "https://platform.openai.com/settings/organization/billing",
  "wippy.llm.google.generative_ai:provider": "https://aistudio.google.com/billing"
};
function Te(e) {
  const t = e?.diagnostics?.error_type;
  return t === "insufficient_credits" || t === "invalid_key" || t === "rate_limited" ? t : void 0;
}
function io(e, t, n) {
  return t === "insufficient_credits" ? {
    message: "The key works, but the provider account has no credits. Add credits, then connect again.",
    errorType: t,
    billingUrl: Ei[n]
  } : t === "invalid_key" ? { message: "The provider does not accept this API key. Check the key and try again.", errorType: t } : t === "rate_limited" ? { message: "The provider is rate limiting requests. Wait a moment and try again.", errorType: t } : { message: e };
}
function X(e, t) {
  const n = e?.response?.data ?? e?.data;
  return typeof n?.error == "string" && n.error ? n.error : typeof n?.message == "string" && n.message ? n.message : e instanceof Error ? e.message : t;
}
function Ue(e) {
  return Te(e?.response?.data ?? e?.data);
}
function oo() {
  const e = M([]), t = M([]), n = M([]), o = M([]), s = M([]), i = M(null), l = M(!0), c = M(!1), p = M(""), f = M(""), d = M("");
  let a = 0, r = 0, u = 0;
  async function k() {
    const g = ++u;
    try {
      const { data: m } = await H.get("/api/v1/models/readiness");
      if (g !== u) return;
      if (typeof m?.ready != "boolean") throw new Error("model readiness returned no answer");
      i.value = { ready: m.ready, ...m.fast ? { fast: m.fast } : {} };
    } catch (m) {
      if (g !== u) return;
      i.value = null, d.value = X(m, "failed to read model readiness");
    }
  }
  async function V() {
    const g = ++a;
    l.value = !0, d.value = "";
    try {
      const { data: m } = await H.get("/api/v1/models/admin");
      if (g !== a) return;
      e.value = m.adapters ?? [], t.value = m.presets ?? [], n.value = m.profiles ?? [], o.value = m.models ?? [], await k();
    } catch (m) {
      g === a && (d.value = X(m, "failed to load models"));
    } finally {
      g === a && (l.value = !1);
    }
  }
  async function S() {
    const g = ++r;
    try {
      const { data: m } = await H.get("/api/v1/models/classes");
      g === r && (s.value = m.classes ?? []);
    } catch {
      g === r && (s.value = []);
    }
    await k();
  }
  async function w(g, m) {
    c.value = !0, d.value = "";
    try {
      return await g(), await V(), !0;
    } catch (L) {
      return d.value = X(L, m), !1;
    } finally {
      c.value = !1;
    }
  }
  async function P(g, m = !1) {
    let L;
    return await w(async () => {
      const { data: A } = await H.post(
        "/api/v1/models/provider-profiles",
        m ? { ...g, test_generation: !0 } : g
      );
      if (!A?.profile?.id) throw new Error("Provider profile creation returned no profile");
      L = { profile: A.profile, check: A.connection_test };
    }, "failed to save profile"), L;
  }
  async function D(g, m, L) {
    return g === "create" ? !!await P(L) : w(async () => {
      await H.put(`/api/v1/models/provider-profiles/${encodeURIComponent(m)}`, L);
    }, "failed to save profile");
  }
  function C(g) {
    return w(() => H.delete(`/api/v1/models/provider-profiles/${encodeURIComponent(g)}`).then(() => {
    }), "failed to delete profile");
  }
  function W(g) {
    return w(() => H.put("/api/v1/models/cards", g).then(() => {
    }), "failed to save model");
  }
  function R(g) {
    return g.length ? w(async () => {
      for (const m of g) await H.put("/api/v1/models/cards", m);
    }, "failed to save models") : Promise.resolve(!0);
  }
  function x(g) {
    return w(() => H.delete(`/api/v1/models/cards?name=${encodeURIComponent(g)}`).then(() => {
    }), "failed to delete model");
  }
  async function z() {
    d.value = "";
    try {
      const { data: g } = await H.get("/api/v1/models/export");
      return g;
    } catch (g) {
      return d.value = X(g, "failed to export models"), null;
    }
  }
  async function N(g) {
    let m = null;
    return await w(async () => {
      const { data: A } = await H.post("/api/v1/models/import", g);
      m = A;
    }, "failed to import models") ? m : null;
  }
  async function _(g) {
    p.value = g, d.value = "";
    try {
      const { data: m } = await H.post(`/api/v1/models/provider-profiles/${encodeURIComponent(g)}/discover`, {});
      return await V(), m && m.success === !1 ? (d.value = m.error || "connection failed", { ok: !1, message: d.value, errorType: Te(m) }) : { ok: !0, message: "Connection succeeded" };
    } catch (m) {
      return d.value = X(m, "connection failed"), { ok: !1, message: d.value, errorType: Ue(m) };
    } finally {
      p.value = "";
    }
  }
  async function F(g, m = !1, L) {
    d.value = "";
    try {
      const A = m ? { generation: !0 } : {};
      L && (A.profile = L);
      const { data: U } = await H.post(`/api/v1/models/provider-profiles/${encodeURIComponent(g)}/test`, A);
      return L || await V(), U && U.success === !1 ? (d.value = U.error || "connection test failed", { ok: !1, message: d.value, errorType: Te(U) }) : { ok: !0, message: U?.message || "Connection test succeeded" };
    } catch (A) {
      const U = X(A, "connection test failed");
      return L || await V(), d.value = U, { ok: !1, message: U, errorType: Ue(A) };
    }
  }
  async function j(g) {
    f.value = g, d.value = "";
    try {
      const { data: m } = await H.post("/api/v1/models/cards/test", { name: g });
      if (m && m.success === !1) {
        const L = m.error || m.message || "model probe failed";
        return { ok: !1, message: L, data: { ...m, error: m.error || m.message || L } };
      }
      return { ok: !0, message: "Model works", data: m };
    } catch (m) {
      const L = X(m, "model probe failed");
      return { ok: !1, message: L, data: { success: !1, model: g, error: L } };
    } finally {
      f.value = "";
    }
  }
  return {
    adapters: e,
    presets: t,
    profiles: n,
    models: o,
    classes: s,
    readiness: i,
    loading: l,
    saving: c,
    discovering: p,
    probing: f,
    error: d,
    load: V,
    loadClasses: S,
    loadReadiness: k,
    createProfile: P,
    saveProfile: D,
    deleteProfile: C,
    saveCard: W,
    saveCards: R,
    deleteCard: x,
    discover: _,
    testProfile: F,
    testModel: j,
    exportSetup: z,
    importSetup: N
  };
}
export {
  ni as _,
  Ui as a,
  Ni as b,
  Zi as c,
  Gi as d,
  qi as e,
  Wi as f,
  pi as g,
  Qi as h,
  Ji as i,
  ji as j,
  no as k,
  to as l,
  eo as m,
  io as n,
  Xi as o,
  Yi as p,
  _i as s,
  oo as u,
  oi as v
};
//# sourceMappingURL=useModelsApi-jM0j-5FQ.js.map
