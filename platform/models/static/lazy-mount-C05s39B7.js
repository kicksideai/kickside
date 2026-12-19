import { B as Q, R as Ke, s as re, f as pe, k as kt, b as G, Q as ie, z as ce, a as Me, c as he, T as gt, C as wt, K as se, v as $t, V as Ie, L as Ct, d as ee, e as St, U as xt, I as Ae, g as Bt, h as Tt, r as Ue, i as _t, j as Lt, x as ye, m as Pt, u as Et, P as It } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as T, resolveDirective as Se, withDirectives as ue, openBlock as i, createBlock as C, resolveDynamicComponent as te, withCtx as x, renderSlot as I, normalizeClass as W, createElementBlock as c, createElementVNode as l, createCommentVNode as g, defineComponent as O, unref as r, createVNode as k, Fragment as N, renderList as K, createTextVNode as L, toDisplayString as m, getCurrentInstance as At, computed as $, createSlots as He, resolveComponent as Oe, Transition as Ot, normalizeStyle as Dt, reactive as Ft, toRef as Vt, watch as We, ref as z } from "vue";
import { host as De } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as xe, _ as Be, a as Te, e as zt, b as Nt, i as Rt, c as jt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as Kt, p as Mt, h as Ut, a as Ht, b as Wt, m as _e, o as Zt, c as qt, d as Jt, e as Gt, f as le, _ as de, i as Fe, g as Ve, u as Qt, j as ze, k as Xt, l as Yt, n as en, q as tn } from "./useModelsApi-DB0329Kj.js";
var nn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, an = Q.extend({
  name: "tab",
  classes: nn
}), on = {
  name: "BaseTab",
  extends: re,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    as: {
      type: [String, Object],
      default: "BUTTON"
    },
    asChild: {
      type: Boolean,
      default: !1
    }
  },
  style: an,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ze = {
  name: "Tab",
  extends: on,
  inheritAttrs: !1,
  inject: ["$pcTabs", "$pcTabList"],
  methods: {
    onFocus: function() {
      this.$pcTabs.selectOnFocus && this.changeActiveValue();
    },
    onClick: function() {
      this.changeActiveValue();
    },
    onKeydown: function(t) {
      switch (t.code) {
        case "ArrowRight":
          this.onArrowRightKey(t);
          break;
        case "ArrowLeft":
          this.onArrowLeftKey(t);
          break;
        case "Home":
          this.onHomeKey(t);
          break;
        case "End":
          this.onEndKey(t);
          break;
        case "PageDown":
          this.onPageDownKey(t);
          break;
        case "PageUp":
          this.onPageUpKey(t);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(t);
          break;
      }
    },
    onArrowRightKey: function(t) {
      var n = this.findNextTab(t.currentTarget);
      n ? this.changeFocusedTab(t, n) : this.onHomeKey(t), t.preventDefault();
    },
    onArrowLeftKey: function(t) {
      var n = this.findPrevTab(t.currentTarget);
      n ? this.changeFocusedTab(t, n) : this.onEndKey(t), t.preventDefault();
    },
    onHomeKey: function(t) {
      var n = this.findFirstTab();
      this.changeFocusedTab(t, n), t.preventDefault();
    },
    onEndKey: function(t) {
      var n = this.findLastTab();
      this.changeFocusedTab(t, n), t.preventDefault();
    },
    onPageDownKey: function(t) {
      this.scrollInView(this.findLastTab()), t.preventDefault();
    },
    onPageUpKey: function(t) {
      this.scrollInView(this.findFirstTab()), t.preventDefault();
    },
    onEnterKey: function(t) {
      this.changeActiveValue();
    },
    findNextTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.nextElementSibling;
      return a ? ie(a, "data-p-disabled") || ie(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : ce(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? ie(a, "data-p-disabled") || ie(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : ce(a, '[data-pc-name="tab"]') : null;
    },
    findFirstTab: function() {
      return this.findNextTab(this.$pcTabList.$refs.tabs.firstElementChild, !0);
    },
    findLastTab: function() {
      return this.findPrevTab(this.$pcTabList.$refs.tabs.lastElementChild, !0);
    },
    changeActiveValue: function() {
      this.$pcTabs.updateValue(this.value);
    },
    changeFocusedTab: function(t, n) {
      G(n), this.scrollInView(n);
    },
    scrollInView: function(t) {
      var n;
      t == null || (n = t.scrollIntoView) === null || n === void 0 || n.call(t, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var t;
      return kt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
    },
    id: function() {
      var t;
      return "".concat((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.$id, "_tab_").concat(this.value);
    },
    ariaControls: function() {
      var t;
      return "".concat((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.$id, "_tabpanel_").concat(this.value);
    },
    attrs: function() {
      return T(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
    },
    asAttrs: function() {
      return this.as === "BUTTON" ? {
        type: "button",
        disabled: this.disabled
      } : void 0;
    },
    a11yAttrs: function() {
      return {
        id: this.id,
        tabindex: this.active ? this.$pcTabs.tabindex : -1,
        role: "tab",
        "aria-selected": this.active,
        "aria-controls": this.ariaControls,
        "data-pc-name": "tab",
        "data-p-disabled": this.disabled,
        "data-p-active": this.active,
        onFocus: this.onFocus,
        onKeydown: this.onKeydown
      };
    },
    ptParams: function() {
      return {
        context: {
          active: this.active
        }
      };
    },
    dataP: function() {
      return pe({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Ke
  }
};
function rn(e, t, n, a, s, o) {
  var u = Se("ripple");
  return e.asChild ? I(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: W(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : ue((i(), C(te(e.as), T({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: x(function() {
      return [I(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[u]]);
}
Ze.render = rn;
var qe = {
  name: "ChevronLeftIcon",
  extends: Me
};
function sn(e) {
  return un(e) || cn(e) || dn(e) || ln();
}
function ln() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dn(e, t) {
  if (e) {
    if (typeof e == "string") return we(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? we(e, t) : void 0;
  }
}
function cn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function un(e) {
  if (Array.isArray(e)) return we(e);
}
function we(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function pn(e, t, n, a, s, o) {
  return i(), c("svg", T({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), sn(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
qe.render = pn;
var Je = {
  name: "ChevronRightIcon",
  extends: Me
};
function bn(e) {
  return hn(e) || mn(e) || vn(e) || fn();
}
function fn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vn(e, t) {
  if (e) {
    if (typeof e == "string") return $e(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $e(e, t) : void 0;
  }
}
function mn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hn(e) {
  if (Array.isArray(e)) return $e(e);
}
function $e(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function yn(e, t, n, a, s, o) {
  return i(), c("svg", T({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), bn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Je.render = yn;
var kn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, gn = Q.extend({
  name: "tablist",
  classes: kn
}), wn = {
  name: "BaseTabList",
  extends: re,
  props: {},
  style: gn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ge = {
  name: "TabList",
  extends: wn,
  inheritAttrs: !1,
  inject: ["$pcTabs"],
  data: function() {
    return {
      isPrevButtonEnabled: !1,
      isNextButtonEnabled: !0
    };
  },
  resizeObserver: void 0,
  inkBarObserver: void 0,
  watch: {
    showNavigators: function(t) {
      t ? this.bindResizeObserver() : this.unbindResizeObserver();
    },
    activeValue: {
      flush: "post",
      handler: function() {
        this.updateInkBar(), this.bindInkBarObserver();
      }
    }
  },
  mounted: function() {
    var t = this;
    setTimeout(function() {
      t.updateInkBar(), t.bindInkBarObserver();
    }, 150), this.showNavigators && (this.updateButtonState(), this.bindResizeObserver());
  },
  updated: function() {
    this.showNavigators && this.updateButtonState();
  },
  beforeUnmount: function() {
    this.unbindResizeObserver(), this.unbindInkBarObserver();
  },
  methods: {
    onScroll: function(t) {
      this.showNavigators && this.updateButtonState(), t.preventDefault();
    },
    onPrevButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = he(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s - o, b = Math.max(u, 0);
      t.scrollLeft = Ie(t) ? -1 * b : b;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = he(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s + o, b = t.scrollWidth - a, f = Math.min(u, b);
      t.scrollLeft = Ie(t) ? -1 * f : f;
    },
    bindResizeObserver: function() {
      var t = this;
      this.resizeObserver = new ResizeObserver(function() {
        return t.updateButtonState();
      }), this.resizeObserver.observe(this.$refs.list);
    },
    unbindResizeObserver: function() {
      var t;
      (t = this.resizeObserver) === null || t === void 0 || t.unobserve(this.$refs.list), this.resizeObserver = void 0;
    },
    bindInkBarObserver: function() {
      var t = this;
      this.unbindInkBarObserver();
      var n = this.$refs.content, a = ce(n, '[data-pc-name="tab"][data-p-active="true"]');
      a && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(a));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, a = t.inkbar, s = t.tabs;
      if (a) {
        var o = ce(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = wt(o) + "px", a.style.top = se(o).top - se(s).top + "px") : (a.style.width = $t(o) + "px", a.style.left = se(o).left - se(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, u = a.scrollHeight, b = a.offsetWidth, f = a.offsetHeight, S = Math.abs(a.scrollLeft), B = [he(a), gt(a)], v = B[0], p = B[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= f && parseInt(s) !== u - p) : (this.isPrevButtonEnabled = S !== 0, this.isNextButtonEnabled = n.offsetWidth >= b && parseInt(S) !== o - v);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, a = t.nextButton, s = 0;
      return this.showNavigators && (s = (n?.offsetWidth || 0) + (a?.offsetWidth || 0)), s;
    }
  },
  computed: {
    templates: function() {
      return this.$pcTabs.$slots;
    },
    activeValue: function() {
      return this.$pcTabs.d_value;
    },
    showNavigators: function() {
      return this.$pcTabs.showNavigators;
    },
    prevButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.previous : void 0;
    },
    nextButtonAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.next : void 0;
    },
    dataP: function() {
      return pe({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: qe,
    ChevronRightIcon: Je
  },
  directives: {
    ripple: Ke
  }
}, $n = ["data-p"], Cn = ["aria-label", "tabindex"], Sn = ["data-p"], xn = ["aria-orientation"], Bn = ["aria-label", "tabindex"];
function Tn(e, t, n, a, s, o) {
  var u = Se("ripple");
  return i(), c("div", T({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? ue((i(), c("button", T({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": o.prevButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return o.onPrevButtonClick && o.onPrevButtonClick.apply(o, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(i(), C(te(o.templates.previcon || "ChevronLeftIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Cn)), [[u]]) : g("", !0), l("div", T({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [l("div", T({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [I(e.$slots, "default"), l("span", T({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, xn)], 16, Sn), o.showNavigators && s.isNextButtonEnabled ? ue((i(), c("button", T({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": o.nextButtonAriaLabel,
    tabindex: o.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return o.onNextButtonClick && o.onNextButtonClick.apply(o, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(i(), C(te(o.templates.nexticon || "ChevronRightIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Bn)), [[u]]) : g("", !0)], 16, $n);
}
Ge.render = Tn;
var _n = `
    .p-tabs {
        display: flex;
        flex-direction: column;
    }

    .p-tablist {
        display: flex;
        position: relative;
        overflow: hidden;
        background: dt('tabs.tablist.background');
    }

    .p-tablist-viewport {
        overflow-x: auto;
        overflow-y: hidden;
        scroll-behavior: smooth;
        scrollbar-width: none;
        overscroll-behavior: contain auto;
    }

    .p-tablist-viewport::-webkit-scrollbar {
        display: none;
    }

    .p-tablist-tab-list {
        position: relative;
        display: flex;
        border-style: solid;
        border-color: dt('tabs.tablist.border.color');
        border-width: dt('tabs.tablist.border.width');
    }

    .p-tablist-content {
        flex-grow: 1;
    }

    .p-tablist-nav-button {
        all: unset;
        position: absolute !important;
        flex-shrink: 0;
        inset-block-start: 0;
        z-index: 2;
        height: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: dt('tabs.nav.button.background');
        color: dt('tabs.nav.button.color');
        width: dt('tabs.nav.button.width');
        transition:
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        box-shadow: dt('tabs.nav.button.shadow');
        outline-color: transparent;
        cursor: pointer;
    }

    .p-tablist-nav-button:focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.nav.button.focus.ring.shadow');
        outline: dt('tabs.nav.button.focus.ring.width') dt('tabs.nav.button.focus.ring.style') dt('tabs.nav.button.focus.ring.color');
        outline-offset: dt('tabs.nav.button.focus.ring.offset');
    }

    .p-tablist-nav-button:hover {
        color: dt('tabs.nav.button.hover.color');
    }

    .p-tablist-prev-button {
        inset-inline-start: 0;
    }

    .p-tablist-next-button {
        inset-inline-end: 0;
    }

    .p-tablist-prev-button:dir(rtl),
    .p-tablist-next-button:dir(rtl) {
        transform: rotate(180deg);
    }

    .p-tab {
        flex-shrink: 0;
        cursor: pointer;
        user-select: none;
        position: relative;
        border-style: solid;
        white-space: nowrap;
        gap: dt('tabs.tab.gap');
        background: dt('tabs.tab.background');
        border-width: dt('tabs.tab.border.width');
        border-color: dt('tabs.tab.border.color');
        color: dt('tabs.tab.color');
        padding: dt('tabs.tab.padding');
        font-weight: dt('tabs.tab.font.weight');
        transition:
            background dt('tabs.transition.duration'),
            border-color dt('tabs.transition.duration'),
            color dt('tabs.transition.duration'),
            outline-color dt('tabs.transition.duration'),
            box-shadow dt('tabs.transition.duration');
        margin: dt('tabs.tab.margin');
        outline-color: transparent;
    }

    .p-tab:not(.p-disabled):focus-visible {
        z-index: 1;
        box-shadow: dt('tabs.tab.focus.ring.shadow');
        outline: dt('tabs.tab.focus.ring.width') dt('tabs.tab.focus.ring.style') dt('tabs.tab.focus.ring.color');
        outline-offset: dt('tabs.tab.focus.ring.offset');
    }

    .p-tab:not(.p-tab-active):not(.p-disabled):hover {
        background: dt('tabs.tab.hover.background');
        border-color: dt('tabs.tab.hover.border.color');
        color: dt('tabs.tab.hover.color');
    }

    .p-tab-active {
        background: dt('tabs.tab.active.background');
        border-color: dt('tabs.tab.active.border.color');
        color: dt('tabs.tab.active.color');
    }

    .p-tabpanels {
        background: dt('tabs.tabpanel.background');
        color: dt('tabs.tabpanel.color');
        padding: dt('tabs.tabpanel.padding');
        outline: 0 none;
    }

    .p-tabpanel:focus-visible {
        box-shadow: dt('tabs.tabpanel.focus.ring.shadow');
        outline: dt('tabs.tabpanel.focus.ring.width') dt('tabs.tabpanel.focus.ring.style') dt('tabs.tabpanel.focus.ring.color');
        outline-offset: dt('tabs.tabpanel.focus.ring.offset');
    }

    .p-tablist-active-bar {
        z-index: 1;
        display: block;
        position: absolute;
        inset-block-end: dt('tabs.active.bar.bottom');
        height: dt('tabs.active.bar.height');
        background: dt('tabs.active.bar.background');
        transition: 250ms cubic-bezier(0.35, 0, 0.25, 1);
    }
`, Ln = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Pn = Q.extend({
  name: "tabs",
  style: _n,
  classes: Ln
}), En = {
  name: "BaseTabs",
  extends: re,
  props: {
    value: {
      type: [String, Number],
      default: void 0
    },
    lazy: {
      type: Boolean,
      default: !1
    },
    scrollable: {
      type: Boolean,
      default: !1
    },
    showNavigators: {
      type: Boolean,
      default: !0
    },
    tabindex: {
      type: Number,
      default: 0
    },
    selectOnFocus: {
      type: Boolean,
      default: !1
    }
  },
  style: Pn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Qe = {
  name: "Tabs",
  extends: En,
  inheritAttrs: !1,
  emits: ["update:value"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(t) {
      this.d_value = t;
    }
  },
  methods: {
    updateValue: function(t) {
      this.d_value !== t && (this.d_value = t, this.$emit("update:value", t));
    },
    isVertical: function() {
      return this.orientation === "vertical";
    }
  }
};
function In(e, t, n, a, s, o) {
  return i(), c("div", T({
    class: e.cx("root")
  }, e.ptmi("root")), [I(e.$slots, "default")], 16);
}
Qe.render = In;
const An = {
  key: 0,
  class: "kx-system-tab-count"
}, On = /* @__PURE__ */ O({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), C(r(Qe), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: x(() => [
        k(r(Ge), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: x(() => [
            (i(!0), c(N, null, K(e.items, (a) => (i(), C(r(Ze), T({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: x(() => [
                L(m(a.label), 1),
                a.count !== void 0 ? (i(), c("b", An, m(a.count), 1)) : g("", !0)
              ]),
              _: 2
            }, 1040, ["value"]))), 128))
          ]),
          _: 1
        }, 8, ["pt"])
      ]),
      _: 1
    }, 8, ["value"]));
  }
}), Dn = { class: "kx-shell" }, Fn = { class: "kx-rail" }, Vn = { class: "kx-main" }, zn = /* @__PURE__ */ O({
  __name: "Shell",
  setup(e) {
    return (t, n) => (i(), c("div", Dn, [
      l("aside", Fn, [
        I(t.$slots, "rail")
      ]),
      l("main", Vn, [
        I(t.$slots, "default")
      ])
    ]));
  }
}), Nn = { class: "kx-railhead" }, Rn = { class: "kx-railhead-title" }, jn = { key: 0 }, Kn = { class: "kx-railhead-acts" }, Mn = /* @__PURE__ */ O({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", Nn, [
      l("span", Rn, [
        L(m(e.title), 1),
        e.count !== void 0 ? (i(), c("b", jn, m(e.count), 1)) : g("", !0)
      ]),
      l("div", Kn, [
        I(t.$slots, "actions")
      ])
    ]));
  }
}), V = /* @__PURE__ */ O({
  __name: "IconButton",
  props: {
    icon: {},
    label: {},
    active: { type: Boolean },
    disabled: { type: Boolean },
    variant: { default: "plain" },
    severity: {},
    size: { default: "md" },
    spin: { type: Boolean }
  },
  emits: ["click"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = At(), o = $(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), u = $(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), b = $(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (f, S) => (i(), C(r(xe), {
      severity: u.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: b.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": o.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: S[0] || (S[0] = (B) => a("click"))
    }, {
      icon: x(() => [
        k(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Un = { class: "km-search" }, Hn = ["value", "placeholder"], Wn = /* @__PURE__ */ O({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), c("div", Un, [
      k(r(F), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "km-search-input",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (o) => n("update:modelValue", o.target.value))
      }, null, 40, Hn),
      e.modelValue ? (i(), c("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (o) => n("update:modelValue", ""))
      }, [
        k(r(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : g("", !0)
    ]));
  }
});
var Zn = `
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
`, qn = {
  root: function(t) {
    var n = t.props;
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
}, Jn = Q.extend({
  name: "tag",
  style: Zn,
  classes: qn
}), Gn = {
  name: "BaseTag",
  extends: re,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Jn,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ne(e) {
  "@babel/helpers - typeof";
  return ne = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ne(e);
}
function Qn(e, t, n) {
  return (t = Xn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Xn(e) {
  var t = Yn(e, "string");
  return ne(t) == "symbol" ? t : t + "";
}
function Yn(e, t) {
  if (ne(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ne(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Xe = {
  name: "Tag",
  extends: Gn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return pe(Qn({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ea = ["data-p"];
function ta(e, t, n, a, s, o) {
  return i(), c("span", T({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(te(e.$slots.icon), T({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", T({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : g("", !0), e.value != null || e.$slots.default ? I(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", T({
      class: e.cx("label")
    }, e.ptm("label")), m(e.value), 17)];
  }) : g("", !0)], 16, ea);
}
Xe.render = ta;
const na = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, R = /* @__PURE__ */ O({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (i(), C(r(Xe), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: x(() => [
        e.dot ? (i(), c("span", na)) : e.icon ? (i(), C(r(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        I(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), aa = { class: "kx-empty" }, oa = { class: "kx-empty-ico" }, ra = { class: "kx-empty-title" }, ia = {
  key: 0,
  class: "kx-empty-sub"
}, Ce = /* @__PURE__ */ O({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (i(), c("div", aa, [
      l("div", oa, [
        k(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      l("div", ra, m(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", ia, [
        I(t.$slots, "hint", {}, () => [
          L(m(e.hint), 1)
        ])
      ])) : g("", !0),
      e.cta ? (i(), C(r(xe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, He({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: x(({ class: a }) => [
            k(r(F), {
              icon: e.ctaIcon,
              class: W(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : g("", !0)
    ]));
  }
});
var sa = Q.extend({
  name: "focustrap-directive"
}), la = St.extend({
  style: sa
});
function ae(e) {
  "@babel/helpers - typeof";
  return ae = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ae(e);
}
function Ne(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ne(Object(n), !0).forEach(function(a) {
      da(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ne(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function da(e, t, n) {
  return (t = ca(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ca(e) {
  var t = ua(e, "string");
  return ae(t) == "symbol" ? t : t + "";
}
function ua(e, t) {
  if (ae(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ae(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var pa = la.extend("focustrap", {
  mounted: function(t, n) {
    var a = n.value || {}, s = a.disabled;
    s || (this.createHiddenFocusableElements(t, n), this.bind(t, n), this.autoElementFocus(t, n)), t.setAttribute("data-pd-focustrap", !0), this.$el = t;
  },
  updated: function(t, n) {
    var a = n.value || {}, s = a.disabled;
    s && this.unbind(t);
  },
  unmounted: function(t) {
    this.unbind(t);
  },
  methods: {
    getComputedSelector: function(t) {
      return ':not(.p-hidden-focusable):not([data-p-hidden-focusable="true"])'.concat(t ?? "");
    },
    bind: function(t, n) {
      var a = this, s = n.value || {}, o = s.onFocusIn, u = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(b) {
        b.forEach(function(f) {
          if (f.type === "childList" && !t.contains(document.activeElement)) {
            var S = function(v) {
              var p = Ae(v) ? Ae(v, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? v : ee(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ee(v);
              return Bt(p) ? p : v.nextSibling && S(v.nextSibling);
            };
            G(S(f.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(b) {
        return o && o(b);
      }, t.$_pfocustrap_focusoutlistener = function(b) {
        return u && u(b);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Re(Re({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, u = a.firstFocusableSelector, b = u === void 0 ? "" : u, f = a.autoFocus, S = f === void 0 ? !1 : f, B = ee(t, "[autofocus]".concat(this.getComputedSelector(o)));
      S && !B && (B = ee(t, this.getComputedSelector(b))), G(B);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ee(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      G(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Ct(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      G(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, u = o === void 0 ? 0 : o, b = s.firstFocusableSelector, f = b === void 0 ? "" : b, S = s.lastFocusableSelector, B = S === void 0 ? "" : S, v = function(E) {
        return xt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: u,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(a)
        });
      }, p = v(this.onFirstHiddenElementFocus), h = v(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = h, p.$_pfocustrap_focusableselector = f, p.setAttribute("data-pc-section", "firstfocusableelement"), h.$_pfocustrap_firsthiddenfocusableelement = p, h.$_pfocustrap_focusableselector = B, h.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(p), t.append(h);
    }
  }
});
function ba() {
  _t({
    variableName: Ue("scrollbar.width").name
  });
}
function fa() {
  Tt({
    variableName: Ue("scrollbar.width").name
  });
}
var va = `
    .p-drawer {
        display: flex;
        flex-direction: column;
        transform: translate3d(0px, 0px, 0px);
        position: relative;
        transition: transform 0.3s;
        background: dt('drawer.background');
        color: dt('drawer.color');
        border-style: solid;
        border-color: dt('drawer.border.color');
        box-shadow: dt('drawer.shadow');
    }

    .p-drawer-content {
        overflow-y: auto;
        flex-grow: 1;
        padding: dt('drawer.content.padding');
    }

    .p-drawer-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
        padding: dt('drawer.header.padding');
    }

    .p-drawer-footer {
        padding: dt('drawer.footer.padding');
    }

    .p-drawer-title {
        font-weight: dt('drawer.title.font.weight');
        font-size: dt('drawer.title.font.size');
    }

    .p-drawer-full .p-drawer {
        transition: none;
        transform: none;
        width: 100vw !important;
        height: 100vh !important;
        max-height: 100%;
        top: 0px !important;
        left: 0px !important;
        border-width: 1px;
    }

    .p-drawer-left .p-drawer-enter-active {
        animation: p-animate-drawer-enter-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-left .p-drawer-leave-active {
        animation: p-animate-drawer-leave-left 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-right .p-drawer-enter-active {
        animation: p-animate-drawer-enter-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-right .p-drawer-leave-active {
        animation: p-animate-drawer-leave-right 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-top .p-drawer-enter-active {
        animation: p-animate-drawer-enter-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-top .p-drawer-leave-active {
        animation: p-animate-drawer-leave-top 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-bottom .p-drawer-enter-active {
        animation: p-animate-drawer-enter-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-bottom .p-drawer-leave-active {
        animation: p-animate-drawer-leave-bottom 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }

    .p-drawer-full .p-drawer-enter-active {
        animation: p-animate-drawer-enter-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    .p-drawer-full .p-drawer-leave-active {
        animation: p-animate-drawer-leave-full 0.5s cubic-bezier(0.32, 0.72, 0, 1);
    }
    
    .p-drawer-left .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-end-width: 1px;
    }

    .p-drawer-right .p-drawer {
        width: 20rem;
        height: 100%;
        border-inline-start-width: 1px;
    }

    .p-drawer-top .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-end-width: 1px;
    }

    .p-drawer-bottom .p-drawer {
        height: 10rem;
        width: 100%;
        border-block-start-width: 1px;
    }

    .p-drawer-left .p-drawer-content,
    .p-drawer-right .p-drawer-content,
    .p-drawer-top .p-drawer-content,
    .p-drawer-bottom .p-drawer-content {
        width: 100%;
        height: 100%;
    }

    .p-drawer-open {
        display: flex;
    }

    .p-drawer-mask:dir(rtl) {
        flex-direction: row-reverse;
    }

    @keyframes p-animate-drawer-enter-left {
        from {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-left {
        to {
            transform: translate3d(-100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-right {
        from {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-right {
        to {
            transform: translate3d(100%, 0px, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-top {
        from {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-top {
        to {
            transform: translate3d(0px, -100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-bottom {
        from {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-leave-bottom {
        to {
            transform: translate3d(0px, 100%, 0px);
        }
    }

    @keyframes p-animate-drawer-enter-full {
        from {
            opacity: 0;
            transform: scale(0.93);
        }
    }

    @keyframes p-animate-drawer-leave-full {
        to {
            opacity: 0;
            transform: scale(0.93);
        }
    }
`, ma = {
  mask: function(t) {
    var n = t.position, a = t.modal;
    return {
      position: "fixed",
      height: "100%",
      width: "100%",
      left: 0,
      top: 0,
      display: "flex",
      justifyContent: n === "left" ? "flex-start" : n === "right" ? "flex-end" : "center",
      alignItems: n === "top" ? "flex-start" : n === "bottom" ? "flex-end" : "center",
      pointerEvents: a ? "auto" : "none"
    };
  },
  root: {
    pointerEvents: "auto"
  }
}, ha = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], o = s.find(function(u) {
      return u === a.position;
    });
    return ["p-drawer-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": a.modal,
      "p-drawer-open": n.containerVisible,
      "p-drawer-full": n.fullScreen
    }, o ? "p-drawer-".concat(o) : ""];
  },
  root: function(t) {
    var n = t.instance;
    return ["p-drawer p-component", {
      "p-drawer-full": n.fullScreen
    }];
  },
  header: "p-drawer-header",
  title: "p-drawer-title",
  pcCloseButton: "p-drawer-close-button",
  content: "p-drawer-content",
  footer: "p-drawer-footer"
}, ya = Q.extend({
  name: "drawer",
  style: va,
  classes: ha,
  inlineStyles: ma
}), ka = {
  name: "BaseDrawer",
  extends: re,
  props: {
    visible: {
      type: Boolean,
      default: !1
    },
    position: {
      type: String,
      default: "left"
    },
    header: {
      type: null,
      default: null
    },
    baseZIndex: {
      type: Number,
      default: 0
    },
    autoZIndex: {
      type: Boolean,
      default: !0
    },
    dismissable: {
      type: Boolean,
      default: !0
    },
    showCloseIcon: {
      type: Boolean,
      default: !0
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
    closeIcon: {
      type: String,
      default: void 0
    },
    modal: {
      type: Boolean,
      default: !0
    },
    blockScroll: {
      type: Boolean,
      default: !1
    },
    closeOnEscape: {
      type: Boolean,
      default: !0
    }
  },
  style: ya,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function oe(e) {
  "@babel/helpers - typeof";
  return oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, oe(e);
}
function ke(e, t, n) {
  return (t = ga(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ga(e) {
  var t = wa(e, "string");
  return oe(t) == "symbol" ? t : t + "";
}
function wa(e, t) {
  if (oe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (oe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ye = {
  name: "Drawer",
  extends: ka,
  inheritAttrs: !1,
  emits: ["update:visible", "show", "after-show", "hide", "after-hide", "before-hide"],
  data: function() {
    return {
      containerVisible: this.visible
    };
  },
  container: null,
  mask: null,
  content: null,
  headerContainer: null,
  footerContainer: null,
  closeButton: null,
  outsideClickListener: null,
  documentKeydownListener: null,
  watch: {
    dismissable: function(t) {
      t && !this.modal ? this.bindOutsideClickListener() : this.unbindOutsideClickListener();
    }
  },
  updated: function() {
    this.visible && (this.containerVisible = this.visible);
  },
  beforeUnmount: function() {
    this.disableDocumentSettings(), this.mask && this.autoZIndex && ye.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && ye.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Pt(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && ye.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.header && t(this.headerContainer);
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && G(n);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && ba();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && fa();
    },
    onKeydown: function(t) {
      t.code === "Escape" && this.closeOnEscape && this.hide();
    },
    containerRef: function(t) {
      this.container = t;
    },
    maskRef: function(t) {
      this.mask = t;
    },
    contentRef: function(t) {
      this.content = t;
    },
    headerContainerRef: function(t) {
      this.headerContainer = t;
    },
    footerContainerRef: function(t) {
      this.footerContainer = t;
    },
    closeButtonRef: function(t) {
      this.closeButton = t ? t.$el : void 0;
    },
    bindDocumentKeyDownListener: function() {
      this.documentKeydownListener || (this.documentKeydownListener = this.onKeydown, document.addEventListener("keydown", this.documentKeydownListener));
    },
    unbindDocumentKeyDownListener: function() {
      this.documentKeydownListener && (document.removeEventListener("keydown", this.documentKeydownListener), this.documentKeydownListener = null);
    },
    bindOutsideClickListener: function() {
      var t = this;
      this.outsideClickListener || (this.outsideClickListener = function(n) {
        t.isOutsideClicked(n) && t.hide();
      }, document.addEventListener("click", this.outsideClickListener, !0));
    },
    unbindOutsideClickListener: function() {
      this.outsideClickListener && (document.removeEventListener("click", this.outsideClickListener, !0), this.outsideClickListener = null);
    },
    isOutsideClicked: function(t) {
      return this.container && !this.container.contains(t.target);
    }
  },
  computed: {
    fullScreen: function() {
      return this.position === "full";
    },
    closeAriaLabel: function() {
      return this.$primevue.config.locale.aria ? this.$primevue.config.locale.aria.close : void 0;
    },
    dataP: function() {
      return pe(ke(ke(ke({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: pa
  },
  components: {
    Button: xe,
    Portal: Lt,
    TimesIcon: Kt
  }
}, $a = ["data-p"], Ca = ["role", "aria-modal", "data-p"];
function Sa(e, t, n, a, s, o) {
  var u = Oe("Button"), b = Oe("Portal"), f = Se("focustrap");
  return i(), C(b, null, {
    default: x(function() {
      return [s.containerVisible ? (i(), c("div", T({
        key: 0,
        ref: o.maskRef,
        onMousedown: t[0] || (t[0] = function() {
          return o.onMaskClick && o.onMaskClick.apply(o, arguments);
        }),
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        "data-p": o.dataP
      }, e.ptm("mask")), [k(Ot, T({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: x(function() {
          return [e.visible ? ue((i(), c("div", T({
            key: 0,
            ref: o.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": o.dataP
          }, e.ptmi("root")), [e.$slots.container ? I(e.$slots, "container", {
            key: 0,
            closeCallback: o.hide
          }) : (i(), c(N, {
            key: 1
          }, [l("div", T({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [I(e.$slots, "header", {
            class: W(e.cx("title"))
          }, function() {
            return [e.header ? (i(), c("div", T({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), m(e.header), 17)) : g("", !0)];
          }), e.showCloseIcon ? I(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [k(u, T({
              ref: o.closeButtonRef,
              type: "button",
              class: e.cx("pcCloseButton"),
              "aria-label": o.closeAriaLabel,
              unstyled: e.unstyled,
              onClick: o.hide
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "iconcontainer"
            }), {
              icon: x(function(S) {
                return [I(e.$slots, "closeicon", {}, function() {
                  return [(i(), C(te(e.closeIcon ? "span" : "TimesIcon"), T({
                    class: [e.closeIcon, S.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : g("", !0)], 16), l("div", T({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [I(e.$slots, "default")], 16), e.$slots.footer ? (i(), c("div", T({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [I(e.$slots, "footer")], 16)) : g("", !0)], 64))], 16, Ca)), [[f]]) : g("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, $a)) : g("", !0)];
    }),
    _: 3
  });
}
Ye.render = Sa;
const xa = { class: "km-drawer-title" }, Ba = /* @__PURE__ */ O({
  __name: "Drawer",
  props: {
    open: { type: Boolean },
    title: {},
    icon: {},
    wide: { type: Boolean },
    back: { type: Boolean }
  },
  emits: ["close", "back"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.wide ? "min(720px, calc(100vw - 36px))" : "min(560px, calc(100vw - 36px))");
    function o(u) {
      u || a("close");
    }
    return (u, b) => (i(), C(r(Ye), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Dt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, He({
      header: x(() => [
        e.back ? (i(), C(V, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: b[0] || (b[0] = (f) => a("back"))
        })) : g("", !0),
        l("span", xa, [
          e.icon ? (i(), C(r(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : g("", !0),
          L(m(e.title), 1)
        ])
      ]),
      default: x(() => [
        I(u.$slots, "default")
      ]),
      _: 2
    }, [
      u.$slots.footer ? {
        name: "footer",
        fn: x(() => [
          I(u.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
});
function Ta(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const n = e.trim();
    if (/^\d+$/.test(n))
      t = Number(n);
    else {
      const a = Date.parse(n);
      return Number.isNaN(a) ? null : a;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function _a(e) {
  const t = Ta(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const La = ["title"], Pa = { class: "km-prow-text" }, Ea = { class: "km-prow-name" }, Ia = ["title"], Aa = { class: "km-prow-sub" }, Oa = { class: "km-prow-acts" }, Da = {
  key: 0,
  class: "km-prow-msg"
}, Fa = /* @__PURE__ */ O({
  __name: "ProviderRow",
  props: {
    profile: {},
    providerIcon: {},
    adapterTitle: {},
    selected: { type: Boolean },
    discoverable: { type: Boolean },
    discovering: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: ["select", "edit", "discover", "delete"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const o = _a(n.profile.last_discovered_at);
      return o ? `Discover models (last ${o})` : "Discover models";
    });
    return (o, u) => (i(), c("div", {
      class: W(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: r(Mt)(e.profile),
        onClick: u[0] || (u[0] = (b) => a("select"))
      }, [
        k(r(Be), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Pa, [
          l("span", Ea, [
            l("span", null, m(e.profile.name), 1),
            r(Ut)(e.profile) ? (i(), C(r(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : g("", !0),
            l("span", {
              class: W(["km-prow-dot", r(Wt)(e.profile.status)]),
              title: r(Ht)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, Ia)
          ]),
          l("span", Aa, m(e.adapterTitle), 1)
        ]),
        e.profile.enabled ? g("", !0) : (i(), C(r(R), {
          key: 0,
          severity: "warn"
        }, {
          default: x(() => [...u[4] || (u[4] = [
            L("off", -1)
          ])]),
          _: 1
        }))
      ], 8, La),
      l("div", Oa, [
        k(r(V), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (b) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        k(r(V), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (b) => a("edit"))
        }, null, 8, ["disabled"]),
        k(r(V), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: u[3] || (u[3] = (b) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? (i(), c("div", Da, m(e.profile.message), 1)) : g("", !0)
    ], 2));
  }
}), Va = { class: "km-plist" }, za = {
  key: 0,
  class: "km-plist-empty"
}, Na = /* @__PURE__ */ O({
  __name: "ProviderList",
  props: {
    profiles: {},
    adapters: {},
    selectedId: {},
    discovering: {},
    busy: { type: Boolean }
  },
  emits: ["select", "edit", "discover", "delete", "add"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = _e(() => n.adapters, () => n.profiles);
    return (o, u) => (i(), c("div", Va, [
      l("button", {
        class: W(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: u[0] || (u[0] = (b) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? g("", !0) : (i(), c("div", za, [
        u[3] || (u[3] = l("p", null, "No providers connected.", -1)),
        k(r(Te), {
          small: "",
          icon: "tabler:plus",
          onClick: u[1] || (u[1] = (b) => a("add"))
        }, {
          default: x(() => [...u[2] || (u[2] = [
            L("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), c(N, null, K(e.profiles, (b) => (i(), C(Fa, {
        key: b.id,
        profile: b,
        "provider-icon": r(s).providerIcon(b.provider_id, b.id),
        "adapter-title": r(s).adapterTitle(b.provider_id),
        selected: e.selectedId === b.id,
        discoverable: r(s).isDiscoverable(b),
        discovering: e.discovering === b.id,
        busy: e.busy,
        onSelect: (f) => a("select", b.id),
        onEdit: (f) => a("edit", b),
        onDiscover: (f) => a("discover", b),
        onDelete: (f) => a("delete", b)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ra = { class: "km-mrow-id" }, ja = { class: "km-mrow-title" }, Ka = { class: "km-mrow-title-text" }, Ma = { class: "km-mrow-sub" }, Ua = { class: "km-mrow-prov" }, Ha = { class: "km-mrow-mono" }, Wa = { class: "km-mrow-tags" }, Za = {
  key: 0,
  class: "km-tag-group km-tag-classes"
}, qa = { class: "km-tag-group km-tag-caps" }, Ja = { class: "km-mrow-limits" }, Ga = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, Qa = { class: "km-mrow-acts" }, Xa = { class: "km-mrow-probe-head" }, Ya = { class: "km-mrow-probe-msg" }, eo = {
  key: 0,
  class: "km-probe-time"
}, to = {
  key: 0,
  class: "km-mrow-probe-body"
}, no = {
  key: 0,
  class: "km-probe-tokens"
}, ao = {
  key: 1,
  class: "km-probe-out"
}, oo = {
  key: 2,
  class: "km-probe-out"
}, je = 5, ro = /* @__PURE__ */ O({
  __name: "ModelRow",
  props: {
    model: {},
    providerIcon: {},
    providerTitle: {},
    profileTitle: {},
    probing: { type: Boolean },
    probeState: {},
    probeDetailsOpen: { type: Boolean },
    busy: { type: Boolean }
  },
  emits: ["edit", "delete", "probe", "toggle-probe-details", "toggle-enabled"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.model.capabilities ?? []), o = $(() => s.value.slice(0, je)), u = $(() => Math.max(0, s.value.length - je)), b = $(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Zt(n.model, "reasoning_model_request") === "true"), f = $(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), S = $(() => n.probeState?.model === n.model.name ? n.probeState : null), B = $(() => S.value?.status || "idle"), v = $(() => B.value === "ok" || B.value === "fail"), p = $(() => B.value === "ok" ? "tabler:circle-check" : B.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), h = $(() => {
      if (B.value === "ok") return "success";
      if (B.value === "fail") return "danger";
    }), D = $(() => n.probing ? `Checking ${n.model.title || n.model.name}` : B.value === "ok" ? "Model check succeeded. View details" : B.value === "fail" ? "Model check failed. View details" : "Run model check"), E = $(() => {
      const A = S.value?.data?.tokens;
      if (!A) return [];
      const w = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], P = /* @__PURE__ */ new Set(), M = [], U = (H) => {
        const q = A[H];
        typeof q == "number" && q > 0 && !P.has(H) && (P.add(H), M.push({ label: H.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: q }));
      };
      return w.forEach(U), Object.keys(A).forEach(U), M;
    });
    function Z() {
      v.value ? a("toggle-probe-details") : a("probe");
    }
    return (A, w) => (i(), c("div", {
      class: W(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      k(r(Be), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", Ra, [
        l("div", ja, [
          l("span", Ka, m(e.model.title || e.model.name), 1),
          k(r(R), {
            severity: r(qt)(e.model.source)
          }, {
            default: x(() => [
              L(m(r(Jt)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(r(R), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: x(() => [...w[4] || (w[4] = [
              L("disabled", -1)
            ])]),
            _: 1
          })) : g("", !0)
        ]),
        l("div", Ma, [
          l("span", Ua, m(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(N, { key: 0 }, [
            L(" · " + m(e.profileTitle), 1)
          ], 64)) : g("", !0),
          l("span", Ha, " · " + m(e.model.name), 1)
        ])
      ]),
      l("div", Wa, [
        (e.model.class || []).length ? (i(), c("span", Za, [
          (i(!0), c(N, null, K(e.model.class || [], (P) => (i(), C(r(R), {
            key: `k-${P}`,
            severity: "",
            icon: "tabler:category-2"
          }, {
            default: x(() => [
              L(m(P), 1)
            ]),
            _: 2
          }, 1024))), 128))
        ])) : g("", !0),
        l("span", qa, [
          b.value ? (i(), C(r(R), {
            key: 0,
            severity: "info",
            icon: "tabler:bulb"
          }, {
            default: x(() => [...w[5] || (w[5] = [
              L("reasoning", -1)
            ])]),
            _: 1
          })) : g("", !0),
          (i(!0), c(N, null, K(o.value, (P) => (i(), C(r(R), {
            key: `c-${P}`,
            severity: "secondary",
            icon: r(Gt)(P) || void 0
          }, {
            default: x(() => [
              L(m(P), 1)
            ]),
            _: 2
          }, 1032, ["icon"]))), 128)),
          u.value ? (i(), C(r(R), {
            key: 1,
            severity: "secondary"
          }, {
            default: x(() => [
              L("+" + m(u.value), 1)
            ]),
            _: 1
          })) : g("", !0)
        ])
      ]),
      l("div", Ja, [
        l("span", null, [
          l("b", null, m(r(le)(e.model.max_tokens)), 1),
          w[6] || (w[6] = L(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(r(le)(e.model.output_tokens)), 1),
          w[7] || (w[7] = L(" out", -1))
        ])
      ]),
      l("div", Ga, [
        l("span", null, [
          l("b", null, m(r(le)(e.model.max_tokens)), 1),
          w[8] || (w[8] = L(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(r(le)(e.model.output_tokens)), 1),
          w[9] || (w[9] = L(" out", -1))
        ])
      ]),
      l("div", Qa, [
        f.value ? (i(), C(r(V), {
          key: 0,
          icon: p.value,
          label: D.value,
          size: "sm",
          variant: "bordered",
          severity: h.value,
          active: v.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !v.value && e.busy,
          onClick: Z
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : g("", !0),
        k(r(V), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: w[0] || (w[0] = (P) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        k(r(V), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: w[1] || (w[1] = (P) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(r(V), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: w[2] || (w[2] = (P) => a("delete"))
        })) : g("", !0)
      ]),
      e.probeDetailsOpen && v.value ? (i(), c("div", {
        key: 0,
        class: W(["km-mrow-probe", B.value])
      }, [
        l("div", Xa, [
          k(r(F), {
            icon: B.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", Ya, m(B.value === "ok" ? "Model works" : "Model check failed"), 1),
          S.value?.data && S.value.data.elapsed_ms != null ? (i(), c("span", eo, m(S.value.data.elapsed_ms) + " ms", 1)) : g("", !0),
          k(r(Te), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: w[3] || (w[3] = (P) => a("probe"))
          }, {
            default: x(() => [...w[10] || (w[10] = [
              L(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        S.value?.data ? (i(), c("div", to, [
          E.value.length ? (i(), c("div", no, [
            w[11] || (w[11] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(N, null, K(E.value, (P) => (i(), c("span", {
              key: P.label,
              class: "km-probe-tok"
            }, [
              l("b", null, m(P.value), 1),
              L(" " + m(P.label), 1)
            ]))), 128))
          ])) : g("", !0),
          S.value.data.output ? (i(), c("div", ao, [
            w[12] || (w[12] = l("span", null, "Output", -1)),
            l("pre", null, m(S.value.data.output), 1)
          ])) : g("", !0),
          S.value.data.error ? (i(), c("div", oo, [
            w[13] || (w[13] = l("span", null, "Error", -1)),
            l("pre", null, m(S.value.data.error), 1)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 2)) : g("", !0)
    ], 2));
  }
}), ge = 120;
function io(e) {
  const t = Ft({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: ge
  }), n = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.capabilities ?? []) v.add(h);
    return Array.from(v).sort();
  }), a = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.class ?? []) v.add(h);
    return Array.from(v).sort();
  }), s = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) p.provider_id && v.add(p.provider_id);
    return Array.from(v).sort();
  }), o = $(() => {
    const v = t.search.trim().toLowerCase();
    return e.value.filter((p) => t.source !== "all" && p.source !== t.source || t.capability !== "all" && !(p.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(p.class ?? []).includes(t.klass) || t.profile !== "all" && (p.provider_profile_id || "") !== t.profile || t.provider !== "all" && (p.provider_id || "") !== t.provider ? !1 : v ? [
      p.name,
      p.title,
      p.provider_model,
      p.provider_id,
      p.provider_profile_id,
      ...p.capabilities ?? [],
      ...p.class ?? []
    ].filter(Boolean).some((h) => String(h).toLowerCase().includes(v)) : !0);
  }), u = $(() => o.value.slice(0, t.limit)), b = $(() => u.value.length < o.value.length), f = $(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function S() {
    t.limit += ge;
  }
  function B() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = ge;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: u,
    hasMore: b,
    activeCount: f,
    more: S,
    reset: B
  };
}
const so = { class: "km-pool kx-system-pane" }, lo = { class: "km-pool-head kx-system-tools" }, co = { class: "km-pool-head-top" }, uo = { class: "km-pool-title" }, po = { class: "km-pool-counts" }, bo = { class: "km-pool-filters" }, fo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, vo = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, mo = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, ho = {
  key: 0,
  class: "km-pool-more"
}, yo = /* @__PURE__ */ O({
  __name: "ModelPool",
  props: {
    models: {},
    profiles: {},
    adapters: {},
    selectedProfileId: {},
    probingModel: {},
    probeState: {},
    probeDetailsModel: {},
    busy: { type: Boolean }
  },
  emits: ["edit", "delete", "probe", "toggle-probe-details", "toggle-enabled", "add"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = _e(() => n.adapters, () => n.profiles), o = io(Vt(n, "models")), u = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], b = $(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((v) => ({ label: s.adapterTitle(v), value: v }))
    ]), f = $(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((v) => ({ label: v, value: v }))
    ]), S = $(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((v) => ({ label: v, value: v }))
    ]), B = $(() => {
      let v = 0, p = 0, h = 0;
      for (const D of n.models)
        D.source === "registry" ? v++ : D.source === "discovered" ? p++ : h++;
      return { registry: v, discovered: p, overlay: h };
    });
    return We(() => n.selectedProfileId, (v) => {
      o.state.profile = v || "all";
    }, { immediate: !0 }), (v, p) => (i(), c("div", so, [
      l("header", lo, [
        l("div", co, [
          l("div", uo, [
            p[8] || (p[8] = l("span", null, "Model pool", -1)),
            l("span", po, [
              k(r(R), { severity: "info" }, {
                default: x(() => [
                  L(m(B.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              k(r(R), { severity: "success" }, {
                default: x(() => [
                  L(m(B.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              k(r(R), { severity: "warn" }, {
                default: x(() => [
                  L(m(B.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          k(r(Wn), {
            modelValue: r(o).state.search,
            "onUpdate:modelValue": p[0] || (p[0] = (h) => r(o).state.search = h),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", bo, [
          k(r(de), {
            modelValue: r(o).state.source,
            "onUpdate:modelValue": p[1] || (p[1] = (h) => r(o).state.source = h),
            options: u,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          k(r(de), {
            modelValue: r(o).state.provider,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => r(o).state.provider = h),
            options: b.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          k(r(de), {
            modelValue: r(o).state.capability,
            "onUpdate:modelValue": p[3] || (p[3] = (h) => r(o).state.capability = h),
            options: f.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          k(r(de), {
            modelValue: r(o).state.klass,
            "onUpdate:modelValue": p[4] || (p[4] = (h) => r(o).state.klass = h),
            options: S.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          r(o).activeCount.value ? (i(), C(r(V), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: p[5] || (p[5] = (h) => r(o).reset())
          })) : g("", !0)
        ])
      ]),
      e.models.length ? r(o).filtered.value.length ? (i(), c("div", mo, [
        p[9] || (p[9] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), c(N, null, K(r(o).visible.value, (h) => (i(), C(ro, {
          key: h.name,
          model: h,
          "provider-icon": r(s).providerIcon(h.provider_id, h.provider_profile_id),
          "provider-title": r(s).adapterTitle(h.provider_id),
          "profile-title": r(s).profileTitle(h.provider_profile_id),
          probing: e.probingModel === h.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === h.name,
          busy: e.busy,
          onEdit: (D) => a("edit", h),
          onDelete: (D) => a("delete", h),
          onProbe: (D) => a("probe", h),
          onToggleProbeDetails: (D) => a("toggle-probe-details", h),
          onToggleEnabled: (D) => a("toggle-enabled", h)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        r(o).hasMore.value ? (i(), c("div", ho, [
          k(r(Te), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: p[7] || (p[7] = (h) => r(o).more())
          }, {
            default: x(() => [
              L(" Show more (" + m(r(o).filtered.value.length - r(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : g("", !0)
      ])) : (i(), c("div", vo, [
        k(r(Ce), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", fo, [
        k(r(Ce), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually.",
          cta: "Add provider",
          "cta-icon": "tabler:plus",
          onCta: p[6] || (p[6] = (h) => a("add"))
        })
      ]))
    ]));
  }
}), ko = { class: "km-classes kx-system-pane" }, go = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, wo = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, $o = { class: "km-class-head" }, Co = { class: "km-class-head-text" }, So = { class: "km-class-title" }, xo = {
  key: 0,
  class: "km-class-desc"
}, Bo = { class: "km-class-meta" }, To = { class: "km-class-count" }, _o = {
  key: 0,
  class: "km-class-members"
}, Lo = {
  key: 1,
  class: "km-class-rank"
}, Po = { class: "km-class-member-name" }, Eo = { class: "km-class-member-pri" }, Io = {
  key: 1,
  class: "km-class-empty"
}, Ao = /* @__PURE__ */ O({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", ko, [
      e.classes.length ? (i(), c("div", wo, [
        (i(!0), c(N, null, K(e.classes, (a) => (i(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", $o, [
            k(r(Be), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", Co, [
              l("div", So, m(a.title || a.name), 1),
              a.description ? (i(), c("div", xo, m(a.description), 1)) : g("", !0)
            ]),
            l("div", Bo, [
              l("span", To, m(a.models.length) + " model" + m(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), c("div", _o, [
            (i(!0), c(N, null, K(a.models, (s, o) => (i(), c("div", {
              key: s.name,
              class: W(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (i(), C(r(R), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: x(() => [...n[0] || (n[0] = [
                  L("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", Lo, m(o + 1), 1)),
              l("span", Po, m(s.title || s.name), 1),
              l("span", Eo, "priority " + m(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Io, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", go, [
        k(r(Ce), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Oo = { class: "km-picker" }, Do = {
  key: 0,
  class: "km-picker-sec"
}, Fo = { class: "km-picker-list" }, Vo = ["onClick"], zo = { class: "km-picker-ico" }, No = { class: "km-picker-body" }, Ro = { class: "km-picker-name" }, jo = { class: "km-picker-desc" }, Ko = {
  key: 1,
  class: "km-picker-sec"
}, Mo = { class: "km-picker-list" }, Uo = ["onClick"], Ho = { class: "km-picker-ico" }, Wo = { class: "km-picker-body" }, Zo = { class: "km-picker-name" }, qo = { class: "km-picker-desc" }, Jo = /* @__PURE__ */ O({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.presets.filter((u) => !Fe(u))), o = $(() => n.presets.filter(Fe));
    return (u, b) => (i(), c("div", Oo, [
      s.value.length ? (i(), c("section", Do, [
        b[0] || (b[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", Fo, [
          (i(!0), c(N, null, K(s.value, (f) => (i(), c("button", {
            key: f.id,
            class: "km-picker-item",
            onClick: (S) => a("pick", f)
          }, [
            l("span", zo, [
              k(r(F), {
                icon: r(Ve)(f),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", No, [
              l("span", Ro, m(f.title), 1),
              l("span", jo, m(f.description), 1)
            ]),
            k(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Vo))), 128))
        ])
      ])) : g("", !0),
      o.value.length ? (i(), c("section", Ko, [
        b[1] || (b[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Mo, [
          (i(!0), c(N, null, K(o.value, (f) => (i(), c("button", {
            key: f.id,
            class: "km-picker-item",
            onClick: (S) => a("pick", f)
          }, [
            l("span", Ho, [
              k(r(F), {
                icon: r(Ve)(f),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Wo, [
              l("span", Zo, m(f.title), 1),
              l("span", qo, m(f.config?.base_url || f.description), 1)
            ]),
            k(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Uo))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), Go = { class: "km" }, Qo = { class: "kx-rail-body" }, Xo = /* @__PURE__ */ O({
  __name: "models",
  setup(e) {
    const t = Qt(), { adapters: n, presets: a, profiles: s, models: o, classes: u, loading: b, saving: f, discovering: S, probing: B, error: v } = t, p = z("models"), h = _e(() => n.value, () => s.value), D = z("all"), E = z("none"), Z = z("create"), A = z(null), w = z(null), P = z(null), M = z({ status: "idle" }), U = z({ status: "idle" }), H = z(""), q = z(null), X = z("");
    function et(d) {
      const y = /* @__PURE__ */ new Set();
      for (const _ of o.value) for (const j of d(_) ?? []) y.add(j);
      return Array.from(y).sort();
    }
    const tt = $(() => et((d) => d.capabilities)), nt = $(() => {
      const d = /* @__PURE__ */ new Set();
      for (const y of u.value) y.name && d.add(y.name);
      for (const y of o.value) for (const _ of y.class ?? []) d.add(_);
      return Array.from(d).sort();
    }), be = $(() => h.adapterFor(w.value?.provider_id || A.value?.provider_id)), fe = $(() => zt(A.value, be.value)), at = $(() => Nt(fe.value)), ot = $(() => Rt(fe.value)), rt = $(() => E.value !== "none"), ve = $(() => E.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : E.value === "provider" ? Z.value === "edit" ? { title: w.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: A.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : E.value === "model" ? { title: P.value?.title || P.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function J() {
      f.value || (E.value = "none", A.value = null, w.value = null, P.value = null, M.value = { status: "idle" });
    }
    function me() {
      Z.value = "create", A.value = null, w.value = null, E.value = "pick";
    }
    function it(d) {
      A.value = d, E.value = "provider";
    }
    function st() {
      A.value = null, E.value = "pick";
    }
    function lt(d) {
      Z.value = "edit", A.value = null, w.value = d, M.value = { status: "idle" }, E.value = "provider";
    }
    async function Le(d) {
      const y = w.value;
      if (!y) return;
      const _ = d instanceof Event ? d.detail : d;
      M.value = { status: "testing" };
      const j = await t.testProfile(y.id, !1, _ && typeof _ == "object" ? _ : void 0), Y = j.ok ? j.message : tn(j.message, j.errorType, y.provider_id).message;
      M.value = { status: j.ok ? "ok" : "fail", message: Y };
    }
    function dt(d) {
      P.value = d, E.value = "model";
    }
    async function Pe(d) {
      const y = d?.detail ?? d;
      await t.saveProfile(Z.value, w.value?.id || "", y) && J();
    }
    async function ct(d) {
      await t.saveCard(d) && J();
    }
    function ut(d) {
      return {
        name: d.name,
        title: d.title || d.name,
        description: d.description || "",
        provider_id: d.provider_id,
        provider_profile_id: d.provider_profile_id || void 0,
        provider_model: d.provider_model || d.name,
        capabilities: [...d.capabilities ?? []],
        classes: [...d.class ?? []],
        priority: Number(d.priority ?? 10),
        pricing: d.pricing ?? {},
        options: d.options ?? {},
        metadata: d.metadata ?? {},
        source: d.source === "registry" ? "overlay" : d.source || "overlay",
        enabled: d.enabled === !1
      };
    }
    async function pt(d) {
      await t.saveCard(ut(d));
    }
    async function bt(d) {
      H.value = "", U.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const y = await t.testModel(d.name);
      U.value = {
        status: y.ok ? "ok" : "fail",
        model: d.name,
        message: y.message,
        data: y.data
      };
    }
    function ft(d) {
      U.value.model === d.name && (U.value.status !== "ok" && U.value.status !== "fail" || (H.value = H.value === d.name ? "" : d.name));
    }
    async function vt() {
      const d = await t.exportSetup();
      if (!d) return;
      const y = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), _ = document.createElement("a");
      _.href = y, _.download = "models-export.json", _.click(), URL.revokeObjectURL(y);
    }
    function Ee(d, y) {
      return `${d}: ${y.created.length} created, ${y.updated.length} updated, ${y.unchanged.length} unchanged`;
    }
    async function mt(d) {
      const y = d.target, _ = y.files?.[0];
      if (y.value = "", !_) return;
      X.value = "";
      let j;
      try {
        j = JSON.parse(await _.text());
      } catch {
        v.value = `${_.name} is not valid JSON`;
        return;
      }
      const Y = await t.importSetup(j);
      Y && (X.value = `${Ee("Providers", Y.profiles)}. ${Ee("Models", Y.cards)}.`);
    }
    async function ht(d) {
      await De.confirm({
        header: "Delete provider",
        message: `Remove “${d.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(d.id);
    }
    async function yt(d) {
      if (d.source === "registry") return;
      const y = d.title || d.name;
      await De.confirm({
        header: "Delete model",
        message: `Remove “${y}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    return We(p, (d) => {
      d === "classes" && t.loadClasses();
    }), Et(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, y) => (i(), c("div", Go, [
      k(On, {
        value: p.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: r(o).length },
          { value: "classes", label: "Classes", count: r(u).length }
        ],
        "onUpdate:value": y[0] || (y[0] = (_) => p.value = _)
      }, null, 8, ["value", "items"]),
      r(v) ? (i(), C(r(ze), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: y[1] || (y[1] = (_) => v.value = "")
      }, {
        default: x(() => [
          L(m(r(v)), 1)
        ]),
        _: 1
      })) : g("", !0),
      X.value ? (i(), C(r(ze), {
        key: 1,
        class: "km-top-notice",
        onDismiss: y[2] || (y[2] = (_) => X.value = "")
      }, {
        default: x(() => [
          L(m(X.value), 1)
        ]),
        _: 1
      })) : g("", !0),
      r(b) && !r(o).length && !r(s).length ? (i(), C(r(Xt), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(r(zn), { key: 3 }, {
        rail: x(() => [
          k(r(Mn), {
            title: "Providers",
            count: r(s).length
          }, {
            actions: x(() => [
              k(r(V), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: r(f),
                onClick: me
              }, null, 8, ["disabled"]),
              k(r(V), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: r(b),
                spin: r(b),
                onClick: r(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              k(r(V), {
                icon: "tabler:download",
                label: "Export models",
                disabled: r(f),
                onClick: vt
              }, null, 8, ["disabled"]),
              k(r(V), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: r(f),
                onClick: y[3] || (y[3] = (_) => q.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: q,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: mt
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", Qo, [
            k(Na, {
              profiles: r(s),
              adapters: r(n),
              "selected-id": D.value,
              discovering: r(S),
              busy: r(f),
              onSelect: y[4] || (y[4] = (_) => D.value = _),
              onAdd: me,
              onEdit: lt,
              onDiscover: y[5] || (y[5] = (_) => r(t).discover(_.id)),
              onDelete: ht
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: x(() => [
          p.value === "models" ? (i(), C(yo, {
            key: 0,
            "selected-profile-id": D.value,
            models: r(o),
            profiles: r(s),
            adapters: r(n),
            "probing-model": r(B),
            "probe-state": U.value,
            "probe-details-model": H.value,
            busy: r(f),
            onEdit: dt,
            onDelete: yt,
            onProbe: bt,
            onToggleProbeDetails: ft,
            onToggleEnabled: pt,
            onAdd: me
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Ao, {
            key: 1,
            classes: r(u)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      k(r(Ba), {
        open: rt.value,
        title: ve.value.title,
        icon: ve.value.icon,
        back: ve.value.back,
        onClose: J,
        onBack: st
      }, {
        default: x(() => [
          E.value === "pick" ? (i(), C(Jo, {
            key: 0,
            presets: r(a),
            onPick: it
          }, null, 8, ["presets"])) : E.value === "provider" && ot.value ? (i(), C(jt, {
            key: 1,
            "spec-key": at.value,
            mode: Z.value,
            adapter: be.value || void 0,
            preset: A.value || void 0,
            profile: w.value,
            saving: r(f),
            "test-state": M.value,
            onSave: Pe,
            onCancel: J,
            onTest: Le
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "provider" ? (i(), C(Yt, {
            key: 2,
            tag: fe.value,
            mode: Z.value,
            adapter: be.value || void 0,
            preset: A.value || void 0,
            profile: w.value,
            saving: r(f),
            "test-state": M.value,
            onSave: Pe,
            onCancel: J,
            onTest: Le
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "model" ? (i(), C(en, {
            key: 3,
            model: P.value,
            profiles: r(s),
            saving: r(f),
            "capability-options": tt.value,
            "class-options": nt.value,
            onSave: ct,
            onCancel: J
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : g("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), rr = {
  rootComponent: Xo,
  plugins: [It]
};
export {
  rr as mountConfig
};
//# sourceMappingURL=lazy-mount-C05s39B7.js.map
