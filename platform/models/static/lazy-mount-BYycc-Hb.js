import { B as ee, R as He, s as le, f as fe, k as $t, b as X, Q as de, z as be, a as We, c as ke, T as Ct, C as St, K as ce, v as xt, V as De, L as Tt, d as ne, e as Bt, U as _t, I as Fe, g as Lt, h as Pt, r as Ze, i as Et, j as At, x as ge, m as It, u as Ot, P as Dt } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as B, resolveDirective as Be, withDirectives as K, openBlock as i, createBlock as $, resolveDynamicComponent as oe, withCtx as S, renderSlot as I, normalizeClass as M, createElementBlock as c, createElementVNode as l, createCommentVNode as g, defineComponent as O, unref as r, createVNode as k, Fragment as R, renderList as q, createTextVNode as T, toDisplayString as m, getCurrentInstance as Ft, computed as w, createSlots as qe, resolveComponent as ze, Transition as zt, normalizeStyle as Vt, reactive as Nt, toRef as Rt, watch as Je, ref as N } from "vue";
import { host as Ve } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as _e, _ as Le, a as Pe, e as jt, b as Kt, i as Mt, c as Ut } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as Ht, p as Wt, h as Zt, a as qt, b as Jt, m as Ee, o as Gt, c as Qt, d as Xt, e as Yt, f as ue, _ as pe, i as Ne, g as Re, u as en, j as je, k as tn, l as nn, n as an, q as on } from "./useModelsApi-BnVeWs7W.js";
var rn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, sn = ee.extend({
  name: "tab",
  classes: rn
}), ln = {
  name: "BaseTab",
  extends: le,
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
  style: sn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ge = {
  name: "Tab",
  extends: ln,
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
      return a ? de(a, "data-p-disabled") || de(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : be(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? de(a, "data-p-disabled") || de(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : be(a, '[data-pc-name="tab"]') : null;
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
      X(n), this.scrollInView(n);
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
      return $t((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return B(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return fe({
        active: this.active
      });
    }
  },
  directives: {
    ripple: He
  }
};
function dn(e, t, n, a, s, o) {
  var u = Be("ripple");
  return e.asChild ? I(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: M(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : K((i(), $(oe(e.as), B({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: S(function() {
      return [I(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[u]]);
}
Ge.render = dn;
var Qe = {
  name: "ChevronLeftIcon",
  extends: We
};
function cn(e) {
  return fn(e) || bn(e) || pn(e) || un();
}
function un() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pn(e, t) {
  if (e) {
    if (typeof e == "string") return Se(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0;
  }
}
function bn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fn(e) {
  if (Array.isArray(e)) return Se(e);
}
function Se(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function vn(e, t, n, a, s, o) {
  return i(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), cn(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = vn;
var Xe = {
  name: "ChevronRightIcon",
  extends: We
};
function mn(e) {
  return gn(e) || kn(e) || yn(e) || hn();
}
function hn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yn(e, t) {
  if (e) {
    if (typeof e == "string") return xe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xe(e, t) : void 0;
  }
}
function kn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function gn(e) {
  if (Array.isArray(e)) return xe(e);
}
function xe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function wn(e, t, n, a, s, o) {
  return i(), c("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), mn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = wn;
var $n = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Cn = ee.extend({
  name: "tablist",
  classes: $n
}), Sn = {
  name: "BaseTabList",
  extends: le,
  props: {},
  style: Cn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ye = {
  name: "TabList",
  extends: Sn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s - o, b = Math.max(u, 0);
      t.scrollLeft = De(t) ? -1 * b : b;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s + o, b = t.scrollWidth - a, v = Math.min(u, b);
      t.scrollLeft = De(t) ? -1 * v : v;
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
      var n = this.$refs.content, a = be(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var o = be(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = St(o) + "px", a.style.top = ce(o).top - ce(s).top + "px") : (a.style.width = xt(o) + "px", a.style.left = ce(o).left - ce(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, u = a.scrollHeight, b = a.offsetWidth, v = a.offsetHeight, L = Math.abs(a.scrollLeft), x = [ke(a), Ct(a)], f = x[0], p = x[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= v && parseInt(s) !== u - p) : (this.isPrevButtonEnabled = L !== 0, this.isNextButtonEnabled = n.offsetWidth >= b && parseInt(L) !== o - f);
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
      return fe({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Qe,
    ChevronRightIcon: Xe
  },
  directives: {
    ripple: He
  }
}, xn = ["data-p"], Tn = ["aria-label", "tabindex"], Bn = ["data-p"], _n = ["aria-orientation"], Ln = ["aria-label", "tabindex"];
function Pn(e, t, n, a, s, o) {
  var u = Be("ripple");
  return i(), c("div", B({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? K((i(), c("button", B({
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
  }), [(i(), $(oe(o.templates.previcon || "ChevronLeftIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Tn)), [[u]]) : g("", !0), l("div", B({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [l("div", B({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [I(e.$slots, "default"), l("span", B({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, _n)], 16, Bn), o.showNavigators && s.isNextButtonEnabled ? K((i(), c("button", B({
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
  }), [(i(), $(oe(o.templates.nexticon || "ChevronRightIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Ln)), [[u]]) : g("", !0)], 16, xn);
}
Ye.render = Pn;
var En = `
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
`, An = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, In = ee.extend({
  name: "tabs",
  style: En,
  classes: An
}), On = {
  name: "BaseTabs",
  extends: le,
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
  style: In,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, et = {
  name: "Tabs",
  extends: On,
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
function Dn(e, t, n, a, s, o) {
  return i(), c("div", B({
    class: e.cx("root")
  }, e.ptmi("root")), [I(e.$slots, "default")], 16);
}
et.render = Dn;
const Fn = {
  key: 0,
  class: "kx-system-tab-count"
}, zn = /* @__PURE__ */ O({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), $(r(et), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: S(() => [
        k(r(Ye), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), c(R, null, q(e.items, (a) => (i(), $(r(Ge), B({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: S(() => [
                T(m(a.label), 1),
                a.count !== void 0 ? (i(), c("b", Fn, m(a.count), 1)) : g("", !0)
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
}), Vn = { class: "kx-shell" }, Nn = { class: "kx-rail" }, Rn = { class: "kx-main" }, jn = /* @__PURE__ */ O({
  __name: "Shell",
  setup(e) {
    return (t, n) => (i(), c("div", Vn, [
      l("aside", Nn, [
        I(t.$slots, "rail")
      ]),
      l("main", Rn, [
        I(t.$slots, "default")
      ])
    ]));
  }
}), Kn = { class: "kx-railhead" }, Mn = { class: "kx-railhead-title" }, Un = { key: 0 }, Hn = { class: "kx-railhead-acts" }, Wn = /* @__PURE__ */ O({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", Kn, [
      l("span", Mn, [
        T(m(e.title), 1),
        e.count !== void 0 ? (i(), c("b", Un, m(e.count), 1)) : g("", !0)
      ]),
      l("div", Hn, [
        I(t.$slots, "actions")
      ])
    ]));
  }
}), z = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ft(), o = w(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), u = w(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), b = w(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (v, L) => (i(), $(r(_e), {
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
      onClick: L[0] || (L[0] = (x) => a("click"))
    }, {
      icon: S(() => [
        k(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Zn = { class: "km-search" }, qn = ["value", "placeholder"], Jn = /* @__PURE__ */ O({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), c("div", Zn, [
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
      }, null, 40, qn),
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
var Gn = `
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
`, Qn = {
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
}, Xn = ee.extend({
  name: "tag",
  style: Gn,
  classes: Qn
}), Yn = {
  name: "BaseTag",
  extends: le,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Xn,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function re(e) {
  "@babel/helpers - typeof";
  return re = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, re(e);
}
function ea(e, t, n) {
  return (t = ta(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ta(e) {
  var t = na(e, "string");
  return re(t) == "symbol" ? t : t + "";
}
function na(e, t) {
  if (re(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (re(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "Tag",
  extends: Yn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return fe(ea({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, aa = ["data-p"];
function oa(e, t, n, a, s, o) {
  return i(), c("span", B({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), $(oe(e.$slots.icon), B({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", B({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : g("", !0), e.value != null || e.$slots.default ? I(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", B({
      class: e.cx("label")
    }, e.ptm("label")), m(e.value), 17)];
  }) : g("", !0)], 16, aa);
}
tt.render = oa;
const ra = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Z = /* @__PURE__ */ O({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (i(), $(r(tt), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: S(() => [
        e.dot ? (i(), c("span", ra)) : e.icon ? (i(), $(r(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        I(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), ia = ["role"], sa = { class: "kx-empty-title" }, la = {
  key: 0,
  class: "kx-empty-sub"
}, Te = /* @__PURE__ */ O({
  __name: "EmptyState",
  props: {
    icon: {},
    title: {},
    hint: {},
    cta: {},
    ctaIcon: {},
    tone: {}
  },
  emits: ["cta"],
  setup(e) {
    return (t, n) => (i(), c("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      l("div", {
        class: M(["kx-empty-ico", e.tone])
      }, [
        k(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", sa, m(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", la, [
        I(t.$slots, "hint", {}, () => [
          T(m(e.hint), 1)
        ])
      ])) : g("", !0),
      e.cta ? (i(), $(r(_e), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, qe({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: S(({ class: a }) => [
            k(r(F), {
              icon: e.ctaIcon,
              class: M(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : g("", !0)
    ], 8, ia));
  }
});
var da = ee.extend({
  name: "focustrap-directive"
}), ca = Bt.extend({
  style: da
});
function ie(e) {
  "@babel/helpers - typeof";
  return ie = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ie(e);
}
function Ke(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Me(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ke(Object(n), !0).forEach(function(a) {
      ua(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ke(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function ua(e, t, n) {
  return (t = pa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function pa(e) {
  var t = ba(e, "string");
  return ie(t) == "symbol" ? t : t + "";
}
function ba(e, t) {
  if (ie(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ie(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fa = ca.extend("focustrap", {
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
        b.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var L = function(f) {
              var p = Fe(f) ? Fe(f, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? f : ne(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ne(f);
              return Lt(p) ? p : f.nextSibling && L(f.nextSibling);
            };
            X(L(v.nextSibling));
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
        value: Me(Me({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, u = a.firstFocusableSelector, b = u === void 0 ? "" : u, v = a.autoFocus, L = v === void 0 ? !1 : v, x = ne(t, "[autofocus]".concat(this.getComputedSelector(o)));
      L && !x && (x = ne(t, this.getComputedSelector(b))), X(x);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ne(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      X(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Tt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      X(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, u = o === void 0 ? 0 : o, b = s.firstFocusableSelector, v = b === void 0 ? "" : b, L = s.lastFocusableSelector, x = L === void 0 ? "" : L, f = function(A) {
        return _t("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: u,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: A?.bind(a)
        });
      }, p = f(this.onFirstHiddenElementFocus), h = f(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = h, p.$_pfocustrap_focusableselector = v, p.setAttribute("data-pc-section", "firstfocusableelement"), h.$_pfocustrap_firsthiddenfocusableelement = p, h.$_pfocustrap_focusableselector = x, h.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(p), t.append(h);
    }
  }
});
function va() {
  Et({
    variableName: Ze("scrollbar.width").name
  });
}
function ma() {
  Pt({
    variableName: Ze("scrollbar.width").name
  });
}
var ha = `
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
`, ya = {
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
}, ka = {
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
}, ga = ee.extend({
  name: "drawer",
  style: ha,
  classes: ka,
  inlineStyles: ya
}), wa = {
  name: "BaseDrawer",
  extends: le,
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
  style: ga,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function se(e) {
  "@babel/helpers - typeof";
  return se = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, se(e);
}
function we(e, t, n) {
  return (t = $a(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function $a(e) {
  var t = Ca(e, "string");
  return se(t) == "symbol" ? t : t + "";
}
function Ca(e, t) {
  if (se(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (se(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nt = {
  name: "Drawer",
  extends: wa,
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
    this.disableDocumentSettings(), this.mask && this.autoZIndex && ge.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && ge.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && It(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && ge.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.header && t(this.headerContainer);
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && X(n);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && va();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && ma();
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
      return fe(we(we(we({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: fa
  },
  components: {
    Button: _e,
    Portal: At,
    TimesIcon: Ht
  }
}, Sa = ["data-p"], xa = ["role", "aria-modal", "data-p"];
function Ta(e, t, n, a, s, o) {
  var u = ze("Button"), b = ze("Portal"), v = Be("focustrap");
  return i(), $(b, null, {
    default: S(function() {
      return [s.containerVisible ? (i(), c("div", B({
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
      }, e.ptm("mask")), [k(zt, B({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: S(function() {
          return [e.visible ? K((i(), c("div", B({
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
          }) : (i(), c(R, {
            key: 1
          }, [l("div", B({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [I(e.$slots, "header", {
            class: M(e.cx("title"))
          }, function() {
            return [e.header ? (i(), c("div", B({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), m(e.header), 17)) : g("", !0)];
          }), e.showCloseIcon ? I(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [k(u, B({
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
              icon: S(function(L) {
                return [I(e.$slots, "closeicon", {}, function() {
                  return [(i(), $(oe(e.closeIcon ? "span" : "TimesIcon"), B({
                    class: [e.closeIcon, L.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : g("", !0)], 16), l("div", B({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [I(e.$slots, "default")], 16), e.$slots.footer ? (i(), c("div", B({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [I(e.$slots, "footer")], 16)) : g("", !0)], 64))], 16, xa)), [[v]]) : g("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Sa)) : g("", !0)];
    }),
    _: 3
  });
}
nt.render = Ta;
const Ba = { class: "km-drawer-title" }, _a = /* @__PURE__ */ O({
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
    const n = e, a = t, s = w(() => n.wide ? "min(720px, calc(100vw - 36px))" : "min(560px, calc(100vw - 36px))");
    function o(u) {
      u || a("close");
    }
    return (u, b) => (i(), $(r(nt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Vt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, qe({
      header: S(() => [
        e.back ? (i(), $(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: b[0] || (b[0] = (v) => a("back"))
        })) : g("", !0),
        l("span", Ba, [
          e.icon ? (i(), $(r(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : g("", !0),
          T(m(e.title), 1)
        ])
      ]),
      default: S(() => [
        I(u.$slots, "default")
      ]),
      _: 2
    }, [
      u.$slots.footer ? {
        name: "footer",
        fn: S(() => [
          I(u.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
}), ae = "data-kx-cut-title";
function La(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function $e(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && La(e))
    e.hasAttribute(ae) || e.setAttribute(ae, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(ae)) {
    const a = e.getAttribute(ae) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(ae);
  }
}
const Y = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => $e(e, n.text)), n.observer.observe(e)), $e(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), $e(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function Pa(e) {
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
function Ea(e) {
  const t = Pa(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Aa = ["title"], Ia = { class: "km-prow-text" }, Oa = { class: "km-prow-name" }, Da = ["title"], Fa = { class: "km-prow-sub" }, za = { class: "km-prow-acts" }, Va = {
  key: 0,
  class: "km-prow-msg"
}, Na = /* @__PURE__ */ O({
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
    const n = e, a = t, s = w(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const o = Ea(n.profile.last_discovered_at);
      return o ? `Discover models (last ${o})` : "Discover models";
    });
    return (o, u) => (i(), c("div", {
      class: M(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: r(Wt)(e.profile),
        onClick: u[0] || (u[0] = (b) => a("select"))
      }, [
        k(r(Le), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Ia, [
          l("span", Oa, [
            l("span", null, m(e.profile.name), 1),
            r(Zt)(e.profile) ? (i(), $(r(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : g("", !0),
            l("span", {
              class: M(["km-prow-dot", r(Jt)(e.profile.status)]),
              title: r(qt)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, Da)
          ]),
          l("span", Fa, m(e.adapterTitle), 1)
        ]),
        e.profile.enabled ? g("", !0) : (i(), $(r(Z), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...u[4] || (u[4] = [
            T("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Aa),
      l("div", za, [
        k(r(z), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (b) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        k(r(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (b) => a("edit"))
        }, null, 8, ["disabled"]),
        k(r(z), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: u[3] || (u[3] = (b) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? K((i(), c("div", Va, [
        T(m(e.profile.message), 1)
      ])), [
        [r(Y)]
      ]) : g("", !0)
    ], 2));
  }
}), Ra = { class: "km-plist" }, ja = {
  key: 0,
  class: "km-plist-empty"
}, Ka = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles);
    return (o, u) => (i(), c("div", Ra, [
      l("button", {
        class: M(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: u[0] || (u[0] = (b) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? g("", !0) : (i(), c("div", ja, [
        u[3] || (u[3] = l("p", null, "No providers connected.", -1)),
        k(r(Pe), {
          small: "",
          icon: "tabler:plus",
          onClick: u[1] || (u[1] = (b) => a("add"))
        }, {
          default: S(() => [...u[2] || (u[2] = [
            T("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), c(R, null, q(e.profiles, (b) => (i(), $(Na, {
        key: b.id,
        profile: b,
        "provider-icon": r(s).providerIcon(b.provider_id, b.id),
        "adapter-title": r(s).adapterTitle(b.provider_id),
        selected: e.selectedId === b.id,
        discoverable: r(s).isDiscoverable(b),
        discovering: e.discovering === b.id,
        busy: e.busy,
        onSelect: (v) => a("select", b.id),
        onEdit: (v) => a("edit", b),
        onDiscover: (v) => a("discover", b),
        onDelete: (v) => a("delete", b)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ma = { class: "km-mrow-id" }, Ua = { class: "km-mrow-title" }, Ha = { class: "km-mrow-title-text" }, Wa = { class: "km-mrow-sub" }, Za = { class: "km-mrow-prov" }, qa = { class: "km-mrow-mono" }, Ja = { class: "km-mrow-tags" }, Ga = { class: "km-mrow-limits" }, Qa = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, Xa = { class: "km-mrow-acts" }, Ya = { class: "km-mrow-probe-head" }, eo = { class: "km-mrow-probe-msg" }, to = {
  key: 0,
  class: "km-probe-time"
}, no = {
  key: 0,
  class: "km-mrow-probe-body"
}, ao = {
  key: 0,
  class: "km-probe-tokens"
}, oo = {
  key: 1,
  class: "km-probe-out"
}, ro = {
  key: 2,
  class: "km-probe-out"
}, Ue = 3, io = /* @__PURE__ */ O({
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
    const n = e, a = t, s = w(() => n.model.capabilities ?? []), o = w(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Gt(n.model, "reasoning_model_request") === "true"), u = w(() => [
      ...(n.model.class ?? []).map((E) => ({ key: `k-${E}`, label: E, severity: "", icon: "tabler:category-2" })),
      ...o.value ? [{ key: "reasoning", label: "reasoning", severity: "info", icon: "tabler:bulb" }] : [],
      ...s.value.map((E) => ({ key: `c-${E}`, label: E, severity: "secondary", icon: Qt(E) || void 0 }))
    ]), b = w(() => u.value.slice(0, Ue)), v = w(() => u.value.slice(Ue)), L = w(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), x = w(() => n.probeState?.model === n.model.name ? n.probeState : null), f = w(() => x.value?.status || "idle"), p = w(() => f.value === "ok" || f.value === "fail"), h = w(() => f.value === "ok" ? "tabler:circle-check" : f.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), D = w(() => {
      if (f.value === "ok") return "success";
      if (f.value === "fail") return "danger";
    }), A = w(() => n.probing ? `Checking ${n.model.title || n.model.name}` : f.value === "ok" ? "Model check succeeded. View details" : f.value === "fail" ? "Model check failed. View details" : "Run model check"), U = w(() => {
      const E = x.value?.data?.tokens;
      if (!E) return [];
      const C = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], P = /* @__PURE__ */ new Set(), H = [], J = (G) => {
        const W = E[G];
        typeof W == "number" && W > 0 && !P.has(G) && (P.add(G), H.push({ label: G.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: W }));
      };
      return C.forEach(J), Object.keys(E).forEach(J), H;
    });
    function V() {
      p.value ? a("toggle-probe-details") : a("probe");
    }
    return (E, C) => (i(), c("div", {
      class: M(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      k(r(Le), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", Ma, [
        l("div", Ua, [
          K((i(), c("span", Ha, [
            T(m(e.model.title || e.model.name), 1)
          ])), [
            [r(Y)]
          ]),
          k(r(Z), {
            severity: r(Xt)(e.model.source)
          }, {
            default: S(() => [
              T(m(r(Yt)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), $(r(Z), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...C[4] || (C[4] = [
              T("disabled", -1)
            ])]),
            _: 1
          })) : g("", !0)
        ]),
        K((i(), c("div", Wa, [
          l("span", Za, m(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(R, { key: 0 }, [
            T(" · " + m(e.profileTitle), 1)
          ], 64)) : g("", !0),
          l("span", qa, " · " + m(e.model.name), 1)
        ])), [
          [r(Y)]
        ])
      ]),
      l("div", Ja, [
        (i(!0), c(R, null, q(b.value, (P) => K((i(), $(r(Z), {
          key: P.key,
          severity: P.severity,
          icon: P.icon
        }, {
          default: S(() => [
            T(m(P.label), 1)
          ]),
          _: 2
        }, 1032, ["severity", "icon"])), [
          [r(Y)]
        ])), 128)),
        v.value.length ? (i(), $(r(Z), {
          key: 0,
          severity: "secondary",
          title: v.value.map((P) => P.label).join(", ")
        }, {
          default: S(() => [
            T("+" + m(v.value.length), 1)
          ]),
          _: 1
        }, 8, ["title"])) : g("", !0)
      ]),
      l("div", Ga, [
        l("span", null, [
          l("b", null, m(r(ue)(e.model.max_tokens)), 1),
          C[5] || (C[5] = T(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(r(ue)(e.model.output_tokens)), 1),
          C[6] || (C[6] = T(" out", -1))
        ])
      ]),
      l("div", Qa, [
        l("span", null, [
          l("b", null, m(r(ue)(e.model.max_tokens)), 1),
          C[7] || (C[7] = T(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(r(ue)(e.model.output_tokens)), 1),
          C[8] || (C[8] = T(" out", -1))
        ])
      ]),
      l("div", Xa, [
        L.value ? (i(), $(r(z), {
          key: 0,
          icon: h.value,
          label: A.value,
          size: "sm",
          variant: "bordered",
          severity: D.value,
          active: p.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !p.value && e.busy,
          onClick: V
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : g("", !0),
        k(r(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: C[0] || (C[0] = (P) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        k(r(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: C[1] || (C[1] = (P) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), $(r(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: C[2] || (C[2] = (P) => a("delete"))
        })) : g("", !0)
      ]),
      e.probeDetailsOpen && p.value ? (i(), c("div", {
        key: 0,
        class: M(["km-mrow-probe", f.value])
      }, [
        l("div", Ya, [
          k(r(F), {
            icon: f.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", eo, m(f.value === "ok" ? "Model works" : "Model check failed"), 1),
          x.value?.data && x.value.data.elapsed_ms != null ? (i(), c("span", to, m(x.value.data.elapsed_ms) + " ms", 1)) : g("", !0),
          k(r(Pe), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: C[3] || (C[3] = (P) => a("probe"))
          }, {
            default: S(() => [...C[9] || (C[9] = [
              T(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        x.value?.data ? (i(), c("div", no, [
          U.value.length ? (i(), c("div", ao, [
            C[10] || (C[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(R, null, q(U.value, (P) => (i(), c("span", {
              key: P.label,
              class: "km-probe-tok"
            }, [
              l("b", null, m(P.value), 1),
              T(" " + m(P.label), 1)
            ]))), 128))
          ])) : g("", !0),
          x.value.data.output ? (i(), c("div", oo, [
            C[11] || (C[11] = l("span", null, "Output", -1)),
            l("pre", null, m(x.value.data.output), 1)
          ])) : g("", !0),
          x.value.data.error ? (i(), c("div", ro, [
            C[12] || (C[12] = l("span", null, "Error", -1)),
            l("pre", null, m(x.value.data.error), 1)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 2)) : g("", !0)
    ], 2));
  }
}), Ce = 120;
function so(e) {
  const t = Nt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: Ce
  }), n = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.capabilities ?? []) f.add(h);
    return Array.from(f).sort();
  }), a = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.class ?? []) f.add(h);
    return Array.from(f).sort();
  }), s = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) p.provider_id && f.add(p.provider_id);
    return Array.from(f).sort();
  }), o = w(() => {
    const f = t.search.trim().toLowerCase();
    return e.value.filter((p) => t.source !== "all" && p.source !== t.source || t.capability !== "all" && !(p.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(p.class ?? []).includes(t.klass) || t.profile !== "all" && (p.provider_profile_id || "") !== t.profile || t.provider !== "all" && (p.provider_id || "") !== t.provider ? !1 : f ? [
      p.name,
      p.title,
      p.provider_model,
      p.provider_id,
      p.provider_profile_id,
      ...p.capabilities ?? [],
      ...p.class ?? []
    ].filter(Boolean).some((h) => String(h).toLowerCase().includes(f)) : !0);
  }), u = w(() => o.value.slice(0, t.limit)), b = w(() => u.value.length < o.value.length), v = w(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function L() {
    t.limit += Ce;
  }
  function x() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = Ce;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: u,
    hasMore: b,
    activeCount: v,
    more: L,
    reset: x
  };
}
const lo = { class: "km-pool kx-system-pane" }, co = { class: "km-pool-head kx-system-tools" }, uo = { class: "km-pool-head-top" }, po = { class: "km-pool-title" }, bo = { class: "km-pool-counts" }, fo = { class: "km-pool-filters" }, vo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, mo = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, ho = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, yo = {
  key: 0,
  class: "km-pool-more"
}, ko = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles), o = so(Rt(n, "models")), u = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], b = w(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((f) => ({ label: s.adapterTitle(f), value: f }))
    ]), v = w(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((f) => ({ label: f, value: f }))
    ]), L = w(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((f) => ({ label: f, value: f }))
    ]), x = w(() => {
      let f = 0, p = 0, h = 0;
      for (const D of n.models)
        D.source === "registry" ? f++ : D.source === "discovered" ? p++ : h++;
      return { registry: f, discovered: p, overlay: h };
    });
    return Je(() => n.selectedProfileId, (f) => {
      o.state.profile = f || "all";
    }, { immediate: !0 }), (f, p) => (i(), c("div", lo, [
      l("header", co, [
        l("div", uo, [
          l("div", po, [
            p[7] || (p[7] = l("span", null, "Model pool", -1)),
            l("span", bo, [
              k(r(Z), { severity: "info" }, {
                default: S(() => [
                  T(m(x.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              k(r(Z), { severity: "success" }, {
                default: S(() => [
                  T(m(x.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              k(r(Z), { severity: "warn" }, {
                default: S(() => [
                  T(m(x.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          k(r(Jn), {
            modelValue: r(o).state.search,
            "onUpdate:modelValue": p[0] || (p[0] = (h) => r(o).state.search = h),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", fo, [
          k(r(pe), {
            modelValue: r(o).state.source,
            "onUpdate:modelValue": p[1] || (p[1] = (h) => r(o).state.source = h),
            options: u,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          k(r(pe), {
            modelValue: r(o).state.provider,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => r(o).state.provider = h),
            options: b.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          k(r(pe), {
            modelValue: r(o).state.capability,
            "onUpdate:modelValue": p[3] || (p[3] = (h) => r(o).state.capability = h),
            options: v.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          k(r(pe), {
            modelValue: r(o).state.klass,
            "onUpdate:modelValue": p[4] || (p[4] = (h) => r(o).state.klass = h),
            options: L.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          r(o).activeCount.value ? (i(), $(r(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: p[5] || (p[5] = (h) => r(o).reset())
          })) : g("", !0)
        ])
      ]),
      e.models.length ? r(o).filtered.value.length ? (i(), c("div", ho, [
        p[8] || (p[8] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), c(R, null, q(r(o).visible.value, (h) => (i(), $(io, {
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
        r(o).hasMore.value ? (i(), c("div", yo, [
          k(r(Pe), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: p[6] || (p[6] = (h) => r(o).more())
          }, {
            default: S(() => [
              T(" Show more (" + m(r(o).filtered.value.length - r(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : g("", !0)
      ])) : (i(), c("div", mo, [
        k(r(Te), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", vo, [
        k(r(Te), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), go = { class: "km-classes kx-system-pane" }, wo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, $o = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, Co = { class: "km-class-head" }, So = { class: "km-class-head-text" }, xo = { class: "km-class-title" }, To = {
  key: 0,
  class: "km-class-desc"
}, Bo = { class: "km-class-meta" }, _o = { class: "km-class-count" }, Lo = {
  key: 0,
  class: "km-class-members"
}, Po = {
  key: 1,
  class: "km-class-rank"
}, Eo = { class: "km-class-member-name" }, Ao = { class: "km-class-member-pri" }, Io = {
  key: 1,
  class: "km-class-empty"
}, Oo = /* @__PURE__ */ O({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", go, [
      e.classes.length ? (i(), c("div", $o, [
        (i(!0), c(R, null, q(e.classes, (a) => (i(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", Co, [
            k(r(Le), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", So, [
              l("div", xo, m(a.title || a.name), 1),
              a.description ? (i(), c("div", To, m(a.description), 1)) : g("", !0)
            ]),
            l("div", Bo, [
              l("span", _o, m(a.models.length) + " model" + m(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), c("div", Lo, [
            (i(!0), c(R, null, q(a.models, (s, o) => (i(), c("div", {
              key: s.name,
              class: M(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (i(), $(r(Z), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...n[0] || (n[0] = [
                  T("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", Po, m(o + 1), 1)),
              l("span", Eo, m(s.title || s.name), 1),
              l("span", Ao, "priority " + m(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Io, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", wo, [
        k(r(Te), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Do = { class: "km-picker" }, Fo = {
  key: 0,
  class: "km-picker-sec"
}, zo = { class: "km-picker-list" }, Vo = ["onClick"], No = { class: "km-picker-ico" }, Ro = { class: "km-picker-body" }, jo = { class: "km-picker-name" }, Ko = { class: "km-picker-desc" }, Mo = {
  key: 1,
  class: "km-picker-sec"
}, Uo = { class: "km-picker-list" }, Ho = ["onClick"], Wo = { class: "km-picker-ico" }, Zo = { class: "km-picker-body" }, qo = { class: "km-picker-name" }, Jo = { class: "km-picker-desc" }, Go = /* @__PURE__ */ O({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = w(() => n.presets.filter((u) => !Ne(u))), o = w(() => n.presets.filter(Ne));
    return (u, b) => (i(), c("div", Do, [
      s.value.length ? (i(), c("section", Fo, [
        b[0] || (b[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", zo, [
          (i(!0), c(R, null, q(s.value, (v) => (i(), c("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (L) => a("pick", v)
          }, [
            l("span", No, [
              k(r(F), {
                icon: r(Re)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Ro, [
              l("span", jo, m(v.title), 1),
              K((i(), c("span", Ko, [
                T(m(v.description), 1)
              ])), [
                [r(Y)]
              ])
            ]),
            k(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Vo))), 128))
        ])
      ])) : g("", !0),
      o.value.length ? (i(), c("section", Mo, [
        b[1] || (b[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Uo, [
          (i(!0), c(R, null, q(o.value, (v) => (i(), c("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (L) => a("pick", v)
          }, [
            l("span", Wo, [
              k(r(F), {
                icon: r(Re)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Zo, [
              l("span", qo, m(v.title), 1),
              K((i(), c("span", Jo, [
                T(m(v.config?.base_url || v.description), 1)
              ])), [
                [r(Y)]
              ])
            ]),
            k(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Ho))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), Qo = { class: "km" }, Xo = { class: "kx-rail-body" }, Yo = /* @__PURE__ */ O({
  __name: "models",
  setup(e) {
    const t = en(), { adapters: n, presets: a, profiles: s, models: o, classes: u, loading: b, saving: v, discovering: L, probing: x, error: f } = t, p = N("models"), h = Ee(() => n.value, () => s.value), D = N("all"), A = N("none"), U = N("create"), V = N(null), E = N(null), C = N(null), P = N({ status: "idle" }), H = N({ status: "idle" }), J = N(""), G = N(null), W = N("");
    function at(d) {
      const y = /* @__PURE__ */ new Set();
      for (const _ of o.value) for (const j of d(_) ?? []) y.add(j);
      return Array.from(y).sort();
    }
    const ot = w(() => at((d) => d.capabilities)), rt = w(() => {
      const d = /* @__PURE__ */ new Set();
      for (const y of u.value) y.name && d.add(y.name);
      for (const y of o.value) for (const _ of y.class ?? []) d.add(_);
      return Array.from(d).sort();
    }), ve = w(() => h.adapterFor(E.value?.provider_id || V.value?.provider_id)), me = w(() => jt(V.value, ve.value)), it = w(() => Kt(me.value)), st = w(() => Mt(me.value)), lt = w(() => A.value !== "none"), he = w(() => A.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : A.value === "provider" ? U.value === "edit" ? { title: E.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: V.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : A.value === "model" ? { title: C.value?.title || C.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function Q() {
      v.value || (A.value = "none", V.value = null, E.value = null, C.value = null, P.value = { status: "idle" });
    }
    function ye() {
      U.value = "create", V.value = null, E.value = null, A.value = "pick";
    }
    function dt(d) {
      V.value = d, A.value = "provider";
    }
    function ct() {
      V.value = null, A.value = "pick";
    }
    function ut(d) {
      U.value = "edit", V.value = null, E.value = d, P.value = { status: "idle" }, A.value = "provider";
    }
    async function Ae(d) {
      const y = E.value;
      if (!y) return;
      const _ = d instanceof Event ? d.detail : d;
      P.value = { status: "testing" };
      const j = await t.testProfile(y.id, !1, _ && typeof _ == "object" ? _ : void 0), te = j.ok ? j.message : on(j.message, j.errorType, y.provider_id).message;
      P.value = { status: j.ok ? "ok" : "fail", message: te };
    }
    function pt(d) {
      C.value = d, A.value = "model";
    }
    async function Ie(d) {
      const y = d?.detail ?? d;
      await t.saveProfile(U.value, E.value?.id || "", y) && Q();
    }
    async function bt(d) {
      await t.saveCard(d) && Q();
    }
    function ft(d) {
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
    async function vt(d) {
      await t.saveCard(ft(d));
    }
    async function mt(d) {
      J.value = "", H.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const y = await t.testModel(d.name);
      H.value = {
        status: y.ok ? "ok" : "fail",
        model: d.name,
        message: y.message,
        data: y.data
      };
    }
    function ht(d) {
      H.value.model === d.name && (H.value.status !== "ok" && H.value.status !== "fail" || (J.value = J.value === d.name ? "" : d.name));
    }
    async function yt() {
      const d = await t.exportSetup();
      if (!d) return;
      const y = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), _ = document.createElement("a");
      _.href = y, _.download = "models-export.json", _.click(), URL.revokeObjectURL(y);
    }
    function Oe(d, y) {
      return `${d}: ${y.created.length} created, ${y.updated.length} updated, ${y.unchanged.length} unchanged`;
    }
    async function kt(d) {
      const y = d.target, _ = y.files?.[0];
      if (y.value = "", !_) return;
      W.value = "";
      let j;
      try {
        j = JSON.parse(await _.text());
      } catch {
        f.value = `${_.name} is not valid JSON`;
        return;
      }
      const te = await t.importSetup(j);
      te && (W.value = `${Oe("Providers", te.profiles)}. ${Oe("Models", te.cards)}.`);
    }
    async function gt(d) {
      await Ve.confirm({
        header: "Delete provider",
        message: `Remove “${d.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(d.id);
    }
    async function wt(d) {
      if (d.source === "registry") return;
      const y = d.title || d.name;
      await Ve.confirm({
        header: "Delete model",
        message: `Remove “${y}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    return Je(p, (d) => {
      d === "classes" && t.loadClasses();
    }), Ot(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, y) => (i(), c("div", Qo, [
      k(zn, {
        value: p.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: r(o).length },
          { value: "classes", label: "Classes", count: r(u).length }
        ],
        "onUpdate:value": y[0] || (y[0] = (_) => p.value = _)
      }, null, 8, ["value", "items"]),
      r(f) ? (i(), $(r(je), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: y[1] || (y[1] = (_) => f.value = "")
      }, {
        default: S(() => [
          T(m(r(f)), 1)
        ]),
        _: 1
      })) : g("", !0),
      W.value ? (i(), $(r(je), {
        key: 1,
        class: "km-top-notice",
        onDismiss: y[2] || (y[2] = (_) => W.value = "")
      }, {
        default: S(() => [
          T(m(W.value), 1)
        ]),
        _: 1
      })) : g("", !0),
      r(b) && !r(o).length && !r(s).length ? (i(), $(r(tn), {
        key: 2,
        label: "Loading models…"
      })) : (i(), $(r(jn), { key: 3 }, {
        rail: S(() => [
          k(r(Wn), {
            title: "Providers",
            count: r(s).length
          }, {
            actions: S(() => [
              k(r(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: r(v),
                onClick: ye
              }, null, 8, ["disabled"]),
              k(r(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: r(b),
                spin: r(b),
                onClick: r(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              k(r(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: r(v),
                onClick: yt
              }, null, 8, ["disabled"]),
              k(r(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: r(v),
                onClick: y[3] || (y[3] = (_) => G.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: G,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: kt
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", Xo, [
            k(Ka, {
              profiles: r(s),
              adapters: r(n),
              "selected-id": D.value,
              discovering: r(L),
              busy: r(v),
              onSelect: y[4] || (y[4] = (_) => D.value = _),
              onAdd: ye,
              onEdit: ut,
              onDiscover: y[5] || (y[5] = (_) => r(t).discover(_.id)),
              onDelete: gt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          p.value === "models" ? (i(), $(ko, {
            key: 0,
            "selected-profile-id": D.value,
            models: r(o),
            profiles: r(s),
            adapters: r(n),
            "probing-model": r(x),
            "probe-state": H.value,
            "probe-details-model": J.value,
            busy: r(v),
            onEdit: pt,
            onDelete: wt,
            onProbe: mt,
            onToggleProbeDetails: ht,
            onToggleEnabled: vt,
            onAdd: ye
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), $(Oo, {
            key: 1,
            classes: r(u)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      k(r(_a), {
        open: lt.value,
        title: he.value.title,
        icon: he.value.icon,
        back: he.value.back,
        onClose: Q,
        onBack: ct
      }, {
        default: S(() => [
          A.value === "pick" ? (i(), $(Go, {
            key: 0,
            presets: r(a),
            onPick: dt
          }, null, 8, ["presets"])) : A.value === "provider" && st.value ? (i(), $(Ut, {
            key: 1,
            "spec-key": it.value,
            mode: U.value,
            adapter: ve.value || void 0,
            preset: V.value || void 0,
            profile: E.value,
            saving: r(v),
            "test-state": P.value,
            onSave: Ie,
            onCancel: Q,
            onTest: Ae
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : A.value === "provider" ? (i(), $(nn, {
            key: 2,
            tag: me.value,
            mode: U.value,
            adapter: ve.value || void 0,
            preset: V.value || void 0,
            profile: E.value,
            saving: r(v),
            "test-state": P.value,
            onSave: Ie,
            onCancel: Q,
            onTest: Ae
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : A.value === "model" ? (i(), $(an, {
            key: 3,
            model: C.value,
            profiles: r(s),
            saving: r(v),
            "capability-options": ot.value,
            "class-options": rt.value,
            onSave: bt,
            onCancel: Q
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : g("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), ir = {
  rootComponent: Yo,
  plugins: [Dt]
};
export {
  ir as mountConfig
};
//# sourceMappingURL=lazy-mount-BYycc-Hb.js.map
