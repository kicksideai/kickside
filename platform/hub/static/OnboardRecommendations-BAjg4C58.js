import { mergeProps as R, resolveDirective as Ct, withDirectives as ae, openBlock as d, createBlock as we, resolveDynamicComponent as Ze, withCtx as Pe, renderSlot as Te, normalizeClass as Y, createElementBlock as b, createElementVNode as c, createCommentVNode as T, defineComponent as ke, unref as h, createVNode as B, Fragment as K, renderList as H, createTextVNode as G, toDisplayString as w, ref as M, computed as C, useModel as ut, withKeys as en, withModifiers as tn, vModelText as bt, normalizeStyle as St, mergeModels as pt, watch as ft, onMounted as nn, onBeforeUnmount as on, vShow as Ge } from "vue";
import { Icon as I } from "@iconify/vue";
import { api as Je } from "@wippy-fe/proxy";
import { B as Re, R as At, c as st, f as it, p as an, d as sn, Q as Me, z as Ee, s as Tt, o as Ye, T as rn, C as ln, K as Ne, j as cn, V as ht, A as dn } from "./wc-runtime-D9o8nEJ7.js";
import { g as se, m as ue, b as J, v as xt, F as un, a as X, E as bn, s as pn, x as fn, w as hn, u as gn, t as mn } from "./requiredSetup-BqtrYH78.js";
var vn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, yn = Re.extend({
  name: "tab",
  classes: vn
}), wn = {
  name: "BaseTab",
  extends: st,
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
  style: yn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Bt = {
  name: "Tab",
  extends: wn,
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
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.nextElementSibling;
      return o ? Me(o, "data-p-disabled") || Me(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Ee(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Me(o, "data-p-disabled") || Me(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Ee(o, '[data-pc-name="tab"]') : null;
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
      sn(n), this.scrollInView(n);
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
      return an((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return R(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return it({
        active: this.active
      });
    }
  },
  directives: {
    ripple: At
  }
};
function kn(e, t, n, o, a, s) {
  var r = Ct("ripple");
  return e.asChild ? Te(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: Y(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ae((d(), we(Ze(e.as), R({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Pe(function() {
      return [Te(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
Bt.render = kn;
var Lt = {
  name: "ChevronLeftIcon",
  extends: Tt
};
function $n(e) {
  return Tn(e) || An(e) || Sn(e) || Cn();
}
function Cn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sn(e, t) {
  if (e) {
    if (typeof e == "string") return et(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0;
  }
}
function An(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Tn(e) {
  if (Array.isArray(e)) return et(e);
}
function et(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function xn(e, t, n, o, a, s) {
  return d(), b("svg", R({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), $n(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Lt.render = xn;
var It = {
  name: "ChevronRightIcon",
  extends: Tt
};
function Bn(e) {
  return Mn(e) || On(e) || In(e) || Ln();
}
function Ln() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function In(e, t) {
  if (e) {
    if (typeof e == "string") return tt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(e, t) : void 0;
  }
}
function On(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Mn(e) {
  if (Array.isArray(e)) return tt(e);
}
function tt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Nn(e, t, n, o, a, s) {
  return d(), b("svg", R({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Bn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
It.render = Nn;
var Pn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, En = Re.extend({
  name: "tablist",
  classes: Pn
}), _n = {
  name: "BaseTabList",
  extends: st,
  props: {},
  style: En,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ot = {
  name: "TabList",
  extends: _n,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a - s, l = Math.max(r, 0);
      t.scrollLeft = ht(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
      t.scrollLeft = ht(t) ? -1 * i : i;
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
      var n = this.$refs.content, o = Ee(n, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, n = t.content, o = t.inkbar, a = t.tabs;
      if (o) {
        var s = Ee(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = ln(s) + "px", o.style.top = Ne(s).top - Ne(a).top + "px") : (o.style.width = cn(s) + "px", o.style.left = Ne(s).left - Ne(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, u = Math.abs(o.scrollLeft), f = [Ye(o), rn(o)], $ = f[0], y = f[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - y) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - $);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, n = t.prevButton, o = t.nextButton, a = 0;
      return this.showNavigators && (a = (n?.offsetWidth || 0) + (o?.offsetWidth || 0)), a;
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
      return it({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Lt,
    ChevronRightIcon: It
  },
  directives: {
    ripple: At
  }
}, Rn = ["data-p"], zn = ["aria-label", "tabindex"], Fn = ["data-p"], Kn = ["aria-orientation"], Vn = ["aria-label", "tabindex"];
function Dn(e, t, n, o, a, s) {
  var r = Ct("ripple");
  return d(), b("div", R({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ae((d(), b("button", R({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": s.prevButtonAriaLabel,
    tabindex: s.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return s.onPrevButtonClick && s.onPrevButtonClick.apply(s, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(d(), we(Ze(s.templates.previcon || "ChevronLeftIcon"), R({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, zn)), [[r]]) : T("", !0), c("div", R({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", R({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Te(e.$slots, "default"), c("span", R({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Kn)], 16, Fn), s.showNavigators && a.isNextButtonEnabled ? ae((d(), b("button", R({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": s.nextButtonAriaLabel,
    tabindex: s.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return s.onNextButtonClick && s.onNextButtonClick.apply(s, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(d(), we(Ze(s.templates.nexticon || "ChevronRightIcon"), R({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Vn)), [[r]]) : T("", !0)], 16, Rn);
}
Ot.render = Dn;
var jn = `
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
`, qn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Un = Re.extend({
  name: "tabs",
  style: jn,
  classes: qn
}), Wn = {
  name: "BaseTabs",
  extends: st,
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
  style: Un,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Mt = {
  name: "Tabs",
  extends: Wn,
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
function Hn(e, t, n, o, a, s) {
  return d(), b("div", R({
    class: e.cx("root")
  }, e.ptmi("root")), [Te(e.$slots, "default")], 16);
}
Mt.render = Hn;
const Gn = {
  key: 0,
  class: "kx-system-tab-count"
}, Yn = /* @__PURE__ */ ke({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), we(h(Mt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Pe(() => [
        B(h(Ot), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Pe(() => [
            (d(!0), b(K, null, H(e.items, (o) => (d(), we(h(Bt), R({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Pe(() => [
                G(w(o.label), 1),
                o.count !== void 0 ? (d(), b("b", Gn, w(o.count), 1)) : T("", !0)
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
}), Xn = () => dn(), V = (e) => e.trim().toLowerCase();
function rt(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Nt() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Qn(e) {
  return {
    ...Nt(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Zn(e, t) {
  return { ...e, offers: rt(e.offers, t) };
}
function Jn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: rt(e.addons[t] || [], V(n)) }
  };
}
function eo(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = V(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function to(e, t) {
  return { ...e, connections: rt(e.connections, V(t)) };
}
function no(e, t) {
  const n = t.trim(), o = e.extras.some((a) => V(a) === V(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => V(a) !== V(n)) : [...e.extras, n]
  };
}
function oo(e, t) {
  const n = [...e.extras], o = new Set(n.map(V));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(V(s)) || (o.add(V(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Pt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Et(e, t, n) {
  return (e.addons[t] || []).includes(V(n));
}
function nt(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(V(t));
}
function ao(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function so(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const u = V(i.component);
    !u || s.has(u) || ze(n, i.component) || (s.add(u), a.push(i));
  }, l = (i, u, f) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: u, profile: f });
  if (n.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const u of i.packages) r(l(u, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !t.offers.includes(i.id))) {
      for (const u of i.packages) r(l(u, "offer", i.id));
      for (const u of i.addons)
        Et(t, i.id, u.component) && Pt(u, o).available && r(l(u, "addon", i.id));
      for (const u of i.chooseOne) {
        const f = nt(t, i.id, u.id), $ = u.options.find((y) => V(y.component) === f);
        $ && r(l($, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const u of i.packages)
        t.connections.includes(V(u.component)) && r(l(u, "connection", i.id));
  for (const i of t.extras) r({ component: i, source: "extra" });
  return a;
}
function io(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(V(o.component)))).map((n) => n.id);
}
function ro(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => V(n.component))));
}
const lo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ot = "kickside", co = 60, _t = 100, uo = 240, bo = 8, po = 48, fo = 80, ho = /* @__PURE__ */ new Set([
  "about",
  "and",
  "for",
  "from",
  "into",
  "that",
  "the",
  "this",
  "with",
  "workspace",
  "want",
  "need",
  "make",
  "have",
  "help",
  "use",
  "using",
  "our",
  "your"
]);
function P(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Ae(e, t) {
  return P(e).slice(0, t);
}
function go(e) {
  return e.slice(0, co).map((t) => ({
    component: X(t).trim(),
    title: Ae(J(t), _t),
    description: Ae(t.description, uo),
    keywords: (t.keywords || []).slice(0, bo).map((n) => Ae(String(n), po)).filter(Boolean)
  })).filter((t) => t.component);
}
function mo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = Ae(J(l), _t);
    if (i)
      for (const u of se(l)) o.has(u) || o.set(u, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, u) => {
    const f = P(l), $ = f.toLowerCase();
    if (!f) return;
    const y = o.get($), m = Ae(i, 48), p = a.get($);
    a.set($, {
      component: f,
      ...y && y.toLowerCase() !== $ || p?.title ? { title: y || p?.title } : {},
      ...m || p?.version ? { version: m || p?.version } : {},
      relationship: u === "root" || p?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of se(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = se({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((f) => r.has(f))) continue;
    const u = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && u === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || q(l.component, i.component)).slice(0, fo);
}
function q(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function ye(e) {
  const t = P(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return P(o.slug) || P(o.name);
  }
  const n = X(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function vo(e) {
  return ue(e) || ye(e).toLowerCase() === ot;
}
function gt(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    ho.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of lo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function Rt(e) {
  return {
    component: X(e).toLowerCase(),
    title: J(e).toLowerCase(),
    description: P(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function yo(e, t) {
  if (t.length === 0) return 1;
  const n = Rt(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function wo(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = se(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = se({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function ko(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = se(a)[0] || "", l = se(s)[0] || "";
    return q(r, l) || Number(ue(s)) - Number(ue(a)) || q(ye(a), ye(s)) || q(J(a), J(s)) || q(P(a.description), P(s.description)) || q((a.keywords || []).map(String).sort(q).join("\0"), (s.keywords || []).map(String).sort(q).join("\0")) || _e(s.total_downloads) - _e(a.total_downloads) || q(P(a.type), P(s.type)) || q(P(a.latest_version), P(s.latest_version)) || q(P(a.id), P(s.id));
  });
  for (const a of o) {
    if (!xt(a) || un(a)) continue;
    const s = se(a), r = s[0];
    !r || s.some((l) => t.has(l)) || n.has(r) || n.set(r, a);
  }
  return Array.from(n.values());
}
function mt(e, t, n = 5) {
  if (!Array.isArray(e)) return [];
  const o = /* @__PURE__ */ new Map();
  for (const r of t) {
    const l = String(r || "").trim();
    l && !o.has(l.toLowerCase()) && o.set(l.toLowerCase(), l);
  }
  const a = [], s = /* @__PURE__ */ new Set();
  for (const r of e) {
    if (typeof r != "string") continue;
    const l = r.trim().toLowerCase(), i = o.get(l);
    if (!(!i || s.has(l)) && (s.add(l), a.push(i), a.length >= n))
      break;
  }
  return a;
}
function vt(e, t) {
  const n = Rt(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function $o(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => vt(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !vt(i, t)) continue;
      const u = X(i).trim(), f = u.toLowerCase();
      if (!(!u || a.has(f)) && (a.add(f), o.push(u), o.length >= n))
        return o;
    }
  return o;
}
function Xe(e, t) {
  return e.map((n) => ({ module: n, score: yo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || _e(o.module.total_downloads) - _e(n.module.total_downloads) || q(J(n.module), J(o.module)) || q(X(n.module), X(o.module))).map((n) => n.module);
}
function _e(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !ue(u)), a = Xe(
    o.filter((u) => ye(u).toLowerCase() === ot),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((u, f) => q(P(u.name), P(f.name)) || q(P(u.display_name), P(f.display_name)));
  for (const u of l) {
    const f = P(u.name).toLowerCase();
    f && !r.has(f) && r.set(f, u);
  }
  for (const [u, f] of Array.from(r.entries()).sort(([$], [y]) => q($, y))) {
    const $ = Xe(
      e.filter((y) => ue(y) && ye(y).toLowerCase() === u),
      t
    );
    $.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${P(f.display_name) || P(f.name)}`,
      modules: $,
      private: !0
    });
  }
  const i = Xe(
    o.filter((u) => ye(u).toLowerCase() !== ot),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const zt = "kickside.hub:onboarding_profile", Co = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Ft = /^[a-z0-9][a-z0-9._-]*$/i, So = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function be(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function _(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function de(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function Ao(e) {
  const t = be(e);
  return { ...be(t.data), ...t };
}
function To(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return be(e);
  const t = _(e, 500);
  return t || null;
}
function xo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = be(o), s = _(a.name, 200), r = To(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function Bo(e) {
  const t = typeof e == "string" ? { component: e } : be(e), n = _(t.component, 200);
  if (!Co.test(n)) return null;
  const o = _(t.title, 100), a = _(t.description, 200), s = _(t.needs_model, 40), r = xo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ...Ft.test(s) ? { needsModel: s } : {}
  };
}
function at(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Bo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Kt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Lo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = be(a), r = _(s.id, 80), l = _(s.title, 100);
    if (!Ft.test(r) || !l || o.has(r)) continue;
    const i = Kt(at(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: _(s.description, 200), options: i }));
  }
  return n;
}
function Io(e) {
  if (_(e.within, 80)) return "within";
  const t = _(e.placement, 40);
  return So.has(t) ? t : "offer";
}
function yt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Oo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = Ao(o), s = be(a.meta);
    if (s.type !== zt || s.private === !0 || a.enabled === !1) continue;
    const r = _(a.profile, 80) || _(a.key, 80) || _(a.id, 160), l = _(a.title, 100);
    if (!r || !l) continue;
    const i = Io(a), u = /* @__PURE__ */ new Set(), f = Kt(at(a.packages, u)), $ = i === "offer", y = _(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: _(a.description, 280),
      icon: _(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...y ? { within: y } : {},
      group: _(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: $ && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: f,
      addons: $ ? at(a.addons, u) : [],
      chooseOne: $ ? Lo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => de(o.id, a.id) || o.order - a.order || de(o.title, a.title) || de(o.description, a.description) || de(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || de(yt(o), yt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || de(o.title, a.title) || de(o.id, a.id));
}
function wt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const kt = 100;
function Mo({ hub: e, prompt: t, browseQuery: n }) {
  const o = M(!0), a = M(""), s = M(""), r = M(!1), l = M(""), i = M(!1), u = M([]), f = M([]), $ = M(/* @__PURE__ */ new Set()), y = M([]), m = M([]), p = M([]);
  let N = Promise.resolve();
  const U = C(() => gt(t.value, /* @__PURE__ */ new Set())), pe = C(() => gt(n.value, /* @__PURE__ */ new Set())), fe = C(() => ro(u.value)), ie = C(() => {
    const g = /* @__PURE__ */ new Map();
    for (const k of u.value)
      if (k.placement !== "administrator")
        for (const S of wt(k)) {
          const x = S.component.toLowerCase();
          g.set(x, g.get(x) || !1 || k.publicOnly);
        }
    return g;
  }), ee = C(() => ko(f.value, $.value).filter((g) => vo(g) && !fe.value.has(j(g)))), $e = C(() => new Set(ee.value.map(j))), ne = C(() => new Set(f.value.filter((g) => g.visibility === "public" && !ue(g) && xt(g) && (!g.status || g.status === "published") && !!g.latest_version).map(j))), L = C(() => f.value.filter((g) => {
    const k = j(g);
    return fe.value.has(k) ? !1 : ie.value.has(k) ? !ie.value.get(k) || ne.value.has(k) : $e.value.has(k);
  })), z = C(() => new Set(L.value.map(j))), F = C(() => Qe(ee.value, [], p.value)), D = C(() => Qe(ee.value, U.value, p.value)), W = C(() => Qe(ee.value, pe.value, p.value)), te = C(() => W.value.reduce((g, k) => g + k.modules.length, 0)), he = C(() => mo(
    y.value,
    m.value,
    f.value
  )), re = C(() => ({ known: i.value, keys: $.value }));
  function Q(g, k) {
    const S = g?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : g instanceof Error && g.message ? g.message : k;
  }
  function j(g) {
    return X(g).toLowerCase();
  }
  function ge(g) {
    const k = g.toLowerCase();
    return L.value.find((S) => j(S) === k) || null;
  }
  function xe(g) {
    const k = g.toLowerCase();
    for (const S of u.value) {
      const x = wt(S).find((E) => E.component.toLowerCase() === k);
      if (x?.title) return x.title;
    }
    return "";
  }
  function Fe(g) {
    const k = xe(g);
    if (k) return k;
    const S = ge(g);
    return S ? J(S) : g.split("/").pop() || g;
  }
  function Ke(g) {
    const k = g.toLowerCase();
    return i.value && $.value.has(k) ? "available" : r.value ? z.value.has(k) ? "available" : "unavailable" : "checking";
  }
  function oe(g) {
    const k = new Map(f.value.map((S) => [j(S), S]));
    for (const S of g) {
      const x = j(S);
      x && !k.has(x) && k.set(x, S);
    }
    f.value = Array.from(k.values());
  }
  async function Ce() {
    const g = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    y.value = g.dependencies || [], m.value = g.modules || [], $.value = wo(
      g.dependencies || [],
      g.modules || []
    ), i.value = !0;
  }
  async function Ve() {
    const g = [];
    for (let k = 0; ; k += kt) {
      const { data: S } = await Je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": zt, limit: kt, offset: k }
      });
      for (const x of Array.isArray(S?.entries) ? S.entries : []) {
        const E = x && typeof x == "object" ? x.id : void 0;
        typeof E == "string" && E && g.push(E);
      }
      if (S?.has_more !== !0) return g;
    }
  }
  async function Z() {
    try {
      const g = await Ve(), k = [], S = await Promise.all(g.map(async (x) => {
        try {
          const { data: E } = await Je.get("/api/v1/keeper/registry/entry", { params: { id: x } });
          if (E?.entry) return E.entry;
        } catch {
        }
        return k.push(x), null;
      }));
      u.value = Oo(S.filter(Boolean)), k.length ? a.value = `Some setup offers could not be read: ${k.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (g) {
      u.value = [], a.value = Q(g, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function le(g) {
    p.value = g.authenticated && g.expired !== !0 ? g.orgs || [] : [];
    const k = await Promise.all(p.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of k) oe(S);
  }
  async function De() {
    const g = new Set(f.value.map(j)), k = [];
    for (const [x, E] of ie.value)
      (E ? !ne.value.has(x) : !g.has(x)) && k.push([x, E]);
    const S = await Promise.all(k.map(([x, E]) => {
      const je = x.split("/").pop() || x;
      return e.browseModules({ query: je, pageSize: 100, ...E ? { visibility: "public" } : {} }).then((qe) => (qe.items || []).filter((Ue) => j(Ue) === x)).catch(() => []);
    }));
    for (const x of S) oe(x);
  }
  async function Be(g, k) {
    oe(await g), await le(await k), await De();
  }
  async function Se() {
    o.value = !0, r.value = !1, l.value = "", f.value = [];
    const g = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), k = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = Ce().catch((E) => {
      l.value = Q(E, "Installed modules could not be read.");
    }), x = Z().finally(() => {
      o.value = !1;
    });
    N = Promise.all([x, S]).then(() => Be(g, k)).catch((E) => {
      l.value = Q(E, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await x;
  }
  function Le() {
    return N;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: r,
    catalogError: l,
    installedKnown: i,
    profiles: u,
    candidates: f,
    installed: $,
    installedState: re,
    installedDependencies: y,
    installedModules: m,
    organizations: p,
    tokens: U,
    browseTokens: pe,
    available: ee,
    selectableCandidates: L,
    catalogGroups: F,
    matchingGroups: D,
    browseGroups: W,
    browseResultCount: te,
    workspaceComponents: he,
    apiMessage: Q,
    candidateKey: j,
    candidateById: ge,
    queuedLabel: Fe,
    availability: Ke,
    mergeCandidates: oe,
    loadInstalled: Ce,
    load: Se,
    whenCatalogReady: Le
  };
}
function $t(e) {
  return `${e} package${e === 1 ? "" : "s"}`;
}
function No({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, isSelected: u, apiMessage: f, error: $ }) {
  const y = M(!1), m = M(null), p = C(() => {
    const L = m.value;
    if (!L) return null;
    if (L.kind === "notice") return L.notice;
    const z = L.ids.filter(u).length;
    return z ? L.source === "assistant" ? { tone: "success", message: `${$t(z)} added to your selection. Review the list, then install when ready.` } : { tone: "info", message: `${$t(z)} matched from catalog metadata and added to your selection.` } : null;
  }), N = (L) => {
    m.value = { kind: "notice", notice: L };
  };
  let U = null;
  async function pe() {
    if (y.value) return;
    const L = o.value.slice(0, 6);
    if (L.length) {
      y.value = !0, $.value = "";
      try {
        const z = await Promise.all(L.map((W) => e.browseModules({ query: W, pageSize: 100 }).then((te) => te.items || []).catch(() => [])));
        for (const W of z) l(W);
        const F = a.value.flatMap((W) => W.modules), D = await ee(F);
        if (D.status !== "success") {
          N({
            tone: "warning",
            message: D.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          });
          return;
        }
        if (!D.ids.length) {
          N({ tone: "info", message: "AI did not find a suitable package in the live catalog." });
          return;
        }
        i(D.ids), m.value = { kind: "added", source: "assistant", ids: D.ids };
      } catch (z) {
        N({ tone: "warning", message: f(z, "AI recommendations are unavailable.") });
      } finally {
        y.value = !1;
      }
    }
  }
  function fe() {
    return n.value.trim();
  }
  function ie(L, z) {
    if (Array.isArray(L)) return { status: "success", ids: mt(L, z) };
    if (!L || typeof L != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const F = L;
    if (F.success === !0) return { status: "success", ids: mt(F.component_ids, z) };
    const D = typeof F.error == "string" && F.error.trim() ? F.error.trim() : "AI recommendations are unavailable.";
    return { status: F.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: D };
  }
  async function ee(L) {
    const z = go(L), F = z.map((W) => W.component);
    if (!F.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    U && U.abort();
    const D = new AbortController();
    return U = D, new Promise((W) => {
      let te = !1, he = !1;
      const re = (j) => {
        te || (te = !0, clearTimeout(Q), U === D && (U = null), W(ie(j, F)));
      }, Q = setTimeout(() => {
        D.abort(), re({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: fe(),
        candidate_ids: [...F],
        candidates: z,
        workspace_context: { configured_components: r.value },
        signal: D.signal,
        accept: () => {
          te || (he = !0);
        },
        respond: re
      }), he || re({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function $e() {
    const L = $o(s.value, o.value);
    if (!L.length) {
      N({ tone: "info", message: "No catalog packages matched. Try another description or browse packages." });
      return;
    }
    i(L), m.value = { kind: "added", source: "catalog", ids: L };
  }
  function ne() {
    U?.abort(), U = null;
  }
  return { searching: y, recommendationNotice: p, recommend: pe, matchCatalog: $e, abort: ne };
}
const Po = 8e3;
function Eo(e) {
  const t = M({});
  let n = null;
  function o(r, l) {
    const i = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    t.value = Object.fromEntries(r.map((u) => {
      const f = Object.hasOwn(i, u) ? i[u] : null;
      return [u, typeof f == "boolean" ? f : null];
    }));
  }
  function a(r) {
    const l = Array.from(new Set(r.filter(Boolean)));
    if (!l.length) return;
    n?.abort();
    const i = new AbortController();
    n = i;
    let u = !1, f = !1;
    const $ = (m) => {
      u || i.signal.aborted || n !== i || (u = !0, clearTimeout(y), o(l, m));
    }, y = setTimeout(() => {
      $({}), i.abort();
    }, Po);
    i.signal.addEventListener("abort", () => clearTimeout(y), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        u || (f = !0);
      },
      respond: $
    }), f || $({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function _o(e, t) {
  const n = M([]), o = M(!1), a = M(""), s = C(() => n.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
  async function r() {
    try {
      n.value = (await e.installedRequiredSetups()).filter((i) => !i.ready);
    } catch (i) {
      a.value = t(i, "The required setup status could not be read. Try again.");
    }
  }
  async function l() {
    if (!(o.value || !s.value.length)) {
      o.value = !0, a.value = "";
      try {
        await bn(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var Ro = `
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
`, zo = {
  root: {
    position: "relative"
  }
}, Fo = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-toggleswitch p-component", {
      "p-toggleswitch-checked": n.checked,
      "p-disabled": o.disabled,
      "p-invalid": n.$invalid
    }];
  },
  input: "p-toggleswitch-input",
  slider: "p-toggleswitch-slider",
  handle: "p-toggleswitch-handle"
}, Ko = Re.extend({
  name: "toggleswitch",
  style: Ro,
  classes: Fo,
  inlineStyles: zo
}), Vo = {
  name: "BaseToggleSwitch",
  extends: pn,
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
  style: Ko,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Vt = {
  name: "ToggleSwitch",
  extends: Vo,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  methods: {
    getPTOptions: function(t) {
      var n = t === "root" ? this.ptmi : this.ptm;
      return n(t, {
        context: {
          checked: this.checked,
          disabled: this.disabled
        }
      });
    },
    onChange: function(t) {
      if (!this.disabled && !this.readonly) {
        var n = this.checked ? this.falseValue : this.trueValue;
        this.writeValue(n, t), this.$emit("change", t);
      }
    },
    onFocus: function(t) {
      this.$emit("focus", t);
    },
    onBlur: function(t) {
      var n, o;
      this.$emit("blur", t), (n = (o = this.formField).onBlur) === null || n === void 0 || n.call(o, t);
    }
  },
  computed: {
    checked: function() {
      return this.d_value === this.trueValue;
    },
    dataP: function() {
      return it({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, Do = ["data-p-checked", "data-p-disabled", "data-p"], jo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], qo = ["data-p"], Uo = ["data-p"];
function Wo(e, t, n, o, a, s) {
  return d(), b("div", R({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", R({
    id: e.inputId,
    type: "checkbox",
    role: "switch",
    class: [e.cx("input"), e.inputClass],
    style: e.inputStyle,
    checked: s.checked,
    tabindex: e.tabindex,
    disabled: e.disabled,
    readonly: e.readonly,
    "aria-checked": s.checked,
    "aria-labelledby": e.ariaLabelledby,
    "aria-label": e.ariaLabel,
    "aria-invalid": e.invalid || void 0,
    onFocus: t[0] || (t[0] = function() {
      return s.onFocus && s.onFocus.apply(s, arguments);
    }),
    onBlur: t[1] || (t[1] = function() {
      return s.onBlur && s.onBlur.apply(s, arguments);
    }),
    onChange: t[2] || (t[2] = function() {
      return s.onChange && s.onChange.apply(s, arguments);
    })
  }, s.getPTOptions("input")), null, 16, jo), c("div", R({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", R({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Te(e.$slots, "handle", {
    checked: s.checked
  })], 16, Uo)], 16, qo)], 16, Do);
}
Vt.render = Wo;
const Ho = ["aria-pressed", "aria-controls", "disabled"], Go = { class: "obm-offer-icon" }, Yo = { class: "obm-offer-copy" }, Xo = { class: "obm-offer-title" }, Qo = { class: "obm-offer-promise" }, Zo = {
  key: 0,
  class: "obm-offer-hint"
}, Jo = { class: "obm-offer-state" }, ea = ["id"], ta = ["aria-label"], na = { class: "obm-addon-copy" }, oa = { class: "obm-addon-title" }, aa = {
  key: 0,
  class: "obm-addon-desc"
}, sa = ["for"], ia = { class: "obm-addon-title" }, ra = {
  key: 0,
  class: "obm-addon-desc"
}, la = ["id"], ca = { class: "obm-choice-title" }, da = {
  key: 0,
  class: "obm-choice-desc"
}, ua = { class: "obm-choice-options" }, ba = ["name", "value", "checked", "disabled", "onChange"], pa = { key: 0 }, fa = { class: "obm-choice-option is-later" }, ha = ["name", "checked", "disabled", "onChange"], ga = /* @__PURE__ */ ke({
  __name: "OnboardOffer",
  props: {
    profile: {},
    selection: {},
    installed: {},
    capabilities: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle", "addon", "choose"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = C(() => ao(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), r = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((y) => y.title || y.component),
      ...n.profile.chooseOne.map((y) => y.title)
    ].join(" · ")), f = C(() => `obm-offer-${n.profile.id}`);
    function $(y) {
      const m = Pt(y, n.capabilities);
      return m.available ? "" : m.reason === "checking" ? `Checking for a ${m.capability} model` : m.reason === "unchecked" ? `Could not check for a ${m.capability} model` : `Needs a ${m.capability} model`;
    }
    return (y, m) => (d(), b("li", {
      class: Y(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? f.value : void 0,
        disabled: e.disabled,
        onClick: m[0] || (m[0] = (p) => o("toggle"))
      }, [
        c("span", Go, [
          B(h(I), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Yo, [
          c("span", Xo, w(e.profile.title), 1),
          c("span", Qo, w(e.profile.description), 1),
          r.value && !s.value ? (d(), b("span", Zo, "Optional: " + w(u.value), 1)) : T("", !0)
        ]),
        c("span", Jo, [
          B(h(I), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          G(" " + w(l.value), 1)
        ])
      ], 8, Ho),
      r.value && s.value ? (d(), b("div", {
        key: 0,
        id: f.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (d(), b("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (d(!0), b(K, null, H(e.profile.addons, (p) => (d(), b("li", {
            key: p.component,
            class: "obm-addon"
          }, [
            h(ze)(e.installed, p.component) ? (d(), b(K, { key: 0 }, [
              c("span", na, [
                c("span", oa, w(p.title || p.component), 1),
                p.description ? (d(), b("span", aa, w(p.description), 1)) : T("", !0)
              ]),
              m[1] || (m[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), b(K, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${f.value}-${p.component}`
              }, [
                c("span", ia, w(p.title || p.component), 1),
                p.description ? (d(), b("span", ra, w(p.description), 1)) : T("", !0),
                $(p) ? (d(), b("span", {
                  key: 1,
                  id: `${f.value}-${p.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  B(h(I), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  G(" " + w($(p)), 1)
                ], 8, la)) : T("", !0)
              ], 8, sa),
              B(h(Vt), {
                "input-id": `${f.value}-${p.component}`,
                "model-value": h(Et)(e.selection, e.profile.id, p.component) && !$(p),
                disabled: e.disabled || !!$(p),
                "aria-describedby": $(p) ? `${f.value}-${p.component}-gate` : void 0,
                "onUpdate:modelValue": (N) => o("addon", p.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, ta)) : T("", !0),
        (d(!0), b(K, null, H(e.profile.chooseOne, (p) => (d(), b("fieldset", {
          key: p.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ca, w(p.title), 1),
            p.description ? (d(), b("span", da, w(p.description), 1)) : T("", !0)
          ]),
          c("div", ua, [
            (d(!0), b(K, null, H(p.options, (N) => (d(), b("label", {
              key: N.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${f.value}-${p.id}`,
                value: N.component.toLowerCase(),
                checked: h(nt)(e.selection, e.profile.id, p.id) === N.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (U) => o("choose", p.id, N.component)
              }, null, 40, ba),
              c("span", null, [
                G(w(N.title || N.component) + " ", 1),
                N.description ? (d(), b("small", pa, w(N.description), 1)) : T("", !0)
              ])
            ]))), 128)),
            c("label", fa, [
              c("input", {
                type: "radio",
                name: `${f.value}-${p.id}`,
                value: "",
                checked: !h(nt)(e.selection, e.profile.id, p.id),
                disabled: e.disabled,
                onChange: (N) => o("choose", p.id, null)
              }, null, 40, ha),
              m[2] || (m[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, ea)) : T("", !0)
    ], 2));
  }
}), ma = { class: "obm-connections" }, va = { class: "obm-panel-intro" }, ya = ["aria-labelledby"], wa = ["id"], ka = { class: "obm-apps" }, $a = { class: "obm-app-copy" }, Ca = { class: "obm-app-title" }, Sa = {
  key: 0,
  class: "obm-app-desc"
}, Aa = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Ta = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, xa = ["aria-pressed", "aria-label", "disabled", "onClick"], Ba = /* @__PURE__ */ ke({
  __name: "OnboardConnections",
  props: {
    profiles: {},
    selection: {},
    installed: {},
    disabled: { type: Boolean }
  },
  emits: ["toggle"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = C(() => {
      const r = [];
      for (const l of n.profiles) {
        const i = r.find((u) => u.title === l.group);
        i ? (i.apps.push(...l.packages), i.needsAccount ||= l.needsAccount) : r.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return r;
    });
    function s(r) {
      return n.selection.connections.includes(r.toLowerCase());
    }
    return (r, l) => (d(), b("div", ma, [
      c("p", va, [
        B(h(I), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (d(!0), b(K, null, H(a.value, (i, u) => (d(), b("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${u}`
      }, [
        c("h3", {
          id: `obm-group-${u}`
        }, [
          B(h(I), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          G(" " + w(i.title), 1)
        ], 8, wa),
        c("ul", ka, [
          (d(!0), b(K, null, H(i.apps, (f) => (d(), b("li", {
            key: f.component,
            class: "obm-app"
          }, [
            c("span", $a, [
              c("span", Ca, w(f.title || f.component), 1),
              f.description ? (d(), b("span", Sa, w(f.description), 1)) : T("", !0)
            ]),
            h(ze)(e.installed, f.component) ? (d(), b("span", Aa, "Installed")) : (d(), b(K, { key: 1 }, [
              i.needsAccount ? (d(), b("span", Ta, "Needs an account")) : T("", !0),
              c("button", {
                type: "button",
                class: Y(["obm-app-add kx-btn sm", s(f.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(f.component),
                "aria-label": `${s(f.component) ? "Remove" : "Add"} ${f.title || f.component}`,
                disabled: e.disabled,
                onClick: ($) => o("toggle", f.component)
              }, [
                B(h(I), {
                  icon: s(f.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                G(" " + w(s(f.component) ? "Added" : "Add"), 1)
              ], 10, xa)
            ], 64))
          ]))), 128))
        ])
      ], 8, ya))), 128))
    ]));
  }
}), La = { class: "obm-browse" }, Ia = ["aria-busy"], Oa = { class: "obm-search" }, Ma = ["disabled"], Na = ["disabled"], Pa = { class: "obm-browse-search" }, Ea = { class: "obm-browse-count" }, _a = {
  key: 0,
  class: "obm-empty"
}, Ra = {
  key: 1,
  class: "obm-groups"
}, za = { class: "obm-group-head" }, Fa = { class: "obm-package-list" }, Ka = { class: "obm-package-icon" }, Va = { class: "obm-package-body" }, Da = { class: "obm-package-title" }, ja = {
  key: 0,
  class: "obm-private"
}, qa = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Ua = {
  key: 2,
  class: "obm-empty"
}, Wa = { key: 0 }, Ha = /* @__PURE__ */ ke({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ pt({
    groups: {},
    resultCount: {},
    ready: { type: Boolean },
    searching: { type: Boolean },
    canRecommend: { type: Boolean },
    notice: {},
    disabled: { type: Boolean },
    isPicked: { type: Function },
    pickedElsewhere: { type: Function }
  }, {
    prompt: { required: !0 },
    promptModifiers: {},
    query: { required: !0 },
    queryModifiers: {}
  }),
  emits: /* @__PURE__ */ pt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = ut(e, "prompt"), o = ut(e, "query"), a = t;
    return (s, r) => (d(), b("div", La, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Oa, [
          B(h(I), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ae(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = en(tn((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [bt, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            B(h(I), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: Y({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            G(" " + w(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Ma)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), b("div", {
          key: 0,
          class: Y(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, w(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), b("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Na)) : T("", !0)
        ], 2)) : T("", !0)
      ], 8, Ia),
      c("div", Pa, [
        B(h(I), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ae(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [bt, o.value]
        ]),
        c("span", Ea, w(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), b("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          B(h(I), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : T("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), b("div", Ra, [
        (d(!0), b(K, null, H(e.groups, (l) => (d(), b("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", za, [
            B(h(I), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, w(l.title), 1),
            c("span", null, w(l.modules.length), 1)
          ]),
          c("ul", Fa, [
            (d(!0), b(K, null, H(l.modules, (i) => (d(), b("li", {
              key: h(X)(i),
              class: "obm-package-row",
              style: St({ "--module-accent": h(fn)(i) })
            }, [
              c("div", Ka, [
                B(h(I), {
                  icon: h(hn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Va, [
                c("div", Da, [
                  c("strong", null, w(h(J)(i)), 1),
                  h(ue)(i) ? (d(), b("span", ja, "private")) : T("", !0)
                ]),
                c("code", null, w(h(X)(i)), 1),
                c("p", null, w(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: Y(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${h(J)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (u) => a("toggle", i)
              }, [
                B(h(I), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                G(" " + w(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, qa)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), b("div", Ua, [
        B(h(I), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, w(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), b("span", Wa, "Try another name or clear the search.")) : T("", !0)
      ])) : (d(), b("div", _a, [
        B(h(I), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ga = { class: "obm-review-head" }, Ya = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Xa = ["aria-expanded", "aria-label"], Qa = ["aria-valuenow"], Za = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Ja = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, es = { class: "obm-review-included" }, ts = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, ns = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, os = { class: "obm-review-list" }, as = ["title"], ss = { class: "obm-review-label" }, is = { key: 1 }, rs = ["title"], ls = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, cs = {
  key: 0,
  class: "obm-review-list"
}, ds = { class: "obm-review-name" }, us = {
  key: 1,
  class: "obm-review-empty"
}, bs = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, ps = { class: "obm-review-list" }, fs = { class: "obm-review-name" }, hs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, gs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, ms = {
  key: 1,
  class: "obm-review-list"
}, vs = { class: "obm-review-name" }, ys = ["disabled"], ws = {
  key: 5,
  class: "obm-review-note"
}, ks = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, $s = ["disabled"], Cs = {
  key: 1,
  class: "obm-review-foot"
}, Ss = /* @__PURE__ */ ke({
  __name: "OnboardReview",
  props: {
    included: {},
    rows: {},
    checking: { type: Boolean },
    notice: {},
    running: { type: Boolean },
    interrupted: { type: Boolean },
    ledger: {},
    completed: {},
    total: {},
    action: {},
    setups: {},
    setupError: {},
    finishingSetups: { type: Boolean },
    canFinishSetups: { type: Boolean }
  },
  emits: ["action", "finishSetups", "openModules"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = M(!1), s = C(() => n.rows.filter((y) => y.availability !== "unavailable")), r = C(() => n.rows.filter((y) => y.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), u = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, f = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    function $(y) {
      return y.needsSettings ? y.missing?.length ? `Needs settings: ${y.missing.join(", ")}` : "Needs settings" : y.status === "failed" ? y.detail || "Could not be installed." : "";
    }
    return (y, m) => (d(), b("aside", {
      class: Y(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ga, [
        m[4] || (m[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Ya, w(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (p) => a.value = !a.value)
        }, [
          B(h(I), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Xa)
      ]),
      e.running || e.total ? (d(), b("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": l.value
      }, [
        c("span", {
          style: St({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Qa)) : T("", !0),
      c("div", Za, [
        e.included.length ? (d(), b("section", Ja, [
          m[5] || (m[5] = c("h3", null, "Already included", -1)),
          c("p", es, w(e.included.join(", ")), 1)
        ])) : T("", !0),
        e.ledger.length ? (d(), b("section", ts, [
          c("h3", null, w(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (d(), b("p", ns, "The install stopped before it finished. Resume it to install the rest.")) : T("", !0),
          c("ul", os, [
            (d(!0), b(K, null, H(e.ledger, (p) => (d(), b("li", {
              key: p.component,
              class: Y(`is-${p.status}`)
            }, [
              B(h(I), {
                icon: u[p.status],
                class: Y({ spin: p.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: p.label
              }, [
                c("span", ss, w(p.label), 1)
              ], 8, as),
              p.needsSettings ? (d(), b("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: m[1] || (m[1] = (N) => o("openModules"))
              }, " Open Modules ")) : (d(), b("em", is, w(f[p.status]), 1)),
              $(p) ? (d(), b("p", {
                key: 2,
                class: "obm-review-reason",
                title: $(p)
              }, w($(p)), 9, rs)) : T("", !0)
            ], 2))), 128))
          ])
        ])) : (d(), b("section", ls, [
          m[6] || (m[6] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), b("ul", cs, [
            (d(!0), b(K, null, H(s.value, (p) => (d(), b("li", {
              key: p.component
            }, [
              B(h(I), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", ds, w(p.label), 1)
            ]))), 128))
          ])) : (d(), b("p", us, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (d(), b("section", bs, [
          m[7] || (m[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", ps, [
            (d(!0), b(K, null, H(r.value, (p) => (d(), b("li", {
              key: p.component
            }, [
              B(h(I), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", fs, [
                G(w(p.label), 1),
                c("small", null, w(p.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : T("", !0),
        e.setups.length || e.setupError ? (d(), b("section", hs, [
          m[8] || (m[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), b("p", gs, w(e.setupError), 1)) : T("", !0),
          e.setups.length ? (d(), b("ul", ms, [
            (d(!0), b(K, null, H(e.setups, (p) => (d(), b("li", {
              key: p.requirement
            }, [
              B(h(I), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: Y({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", vs, [
                G(w(p.title), 1),
                c("small", null, w(p.error || p.descriptor || p.requirement), 1)
              ])
            ]))), 128))
          ])) : T("", !0),
          e.canFinishSetups ? (d(), b("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[2] || (m[2] = (p) => o("finishSetups"))
          }, [
            B(h(I), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: Y({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            G(" " + w(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, ys)) : T("", !0)
        ])) : T("", !0),
        e.checking ? (d(), b("p", ws, [
          B(h(I), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[9] || (m[9] = G(" Checking the Hub catalog ", -1))
        ])) : T("", !0),
        e.notice ? (d(), b("p", ks, w(e.notice), 1)) : T("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[3] || (m[3] = (p) => o("action"))
      }, [
        B(h(I), {
          icon: e.action.icon,
          class: Y({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        G(" " + w(e.action.label), 1)
      ], 8, $s),
      s.value.length && !e.total ? (d(), b("p", Cs, "Nothing installs until you confirm.")) : T("", !0)
    ], 2));
  }
}), As = { class: "obm" }, Ts = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, xs = {
  key: 1,
  class: "obm-note"
}, Bs = { class: "obm-layout" }, Ls = { class: "obm-main" }, Is = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Os = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Ms = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ns = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ps = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Es = { class: "obm-foot" }, Vs = /* @__PURE__ */ ke({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Xn(), n = mn(Je), o = M(""), a = M(""), s = M("offers"), r = M(Nt()), l = Mo({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: u,
      error: f,
      catalogReady: $,
      catalogError: y,
      profiles: m,
      installed: p,
      installedState: N,
      tokens: U,
      catalogGroups: pe,
      matchingGroups: fe,
      browseGroups: ie,
      browseResultCount: ee,
      workspaceComponents: $e,
      apiMessage: ne,
      candidateKey: L,
      candidateById: z,
      queuedLabel: F,
      availability: D,
      mergeCandidates: W,
      loadInstalled: te,
      load: he,
      whenCatalogReady: re
    } = l, Q = Eo(t), j = Q.capabilities, ge = C(() => m.value.filter((v) => v.placement === "offer")), xe = C(() => m.value.filter((v) => v.placement === "connection")), Fe = C(() => m.value.filter((v) => v.placement === "included")), Ke = C(() => xe.value.reduce((v, A) => v + A.packages.length, 0)), oe = C(() => so(m.value, r.value, N.value, j.value)), Ce = C(() => oe.value.map((v) => ({
      component: v.component,
      label: v.title || F(v.component),
      availability: D(v.component)
    }))), Ve = C(() => new Map(oe.value.map((v) => [v.component.toLowerCase(), v.parameters]))), Z = gn(n, p, ne), { run: le, rows: De, failed: Be, completed: Se, running: Le, interrupted: g, starting: k } = Z, S = _o(n, ne), { pending: x, finishing: E, setupError: je, runnable: qe, finishSetups: Ue } = S, lt = No({
      hub: n,
      emit: t,
      prompt: o,
      tokens: U,
      catalogGroups: pe,
      matchingGroups: fe,
      workspaceComponents: $e,
      mergeCandidates: W,
      addQueued: (v) => ve(oo(r.value, v.map(ct))),
      isSelected: (v) => r.value.extras.some((A) => A.toLowerCase() === ct(v).toLowerCase()),
      apiMessage: ne,
      error: f
    }), { searching: Dt, recommendationNotice: jt, recommend: qt, matchCatalog: Ut } = lt, ce = C(() => Le.value || k.value), We = M(null), me = C(() => !!le.value?.id && (le.value.status === "running" || We.value !== le.value.id)), He = C(() => me.value ? De.value.map((v) => ({ ...v, label: F(v.component) })) : []), Ie = C(() => Ce.value.filter((v) => v.availability !== "unavailable")), Wt = C(() => {
      if (ce.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (me.value && g.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (me.value && Be.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (Ie.value.length) {
        const v = Ie.value.length;
        return { label: `Install ${v} package${v === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function ct(v) {
      const A = z(v);
      return A ? X(A).trim() : v;
    }
    function ve(v) {
      ce.value || (r.value = v, le.value?.id && (We.value = le.value.id));
    }
    async function Ht() {
      ce.value || (We.value = null, await re(), await Z.start(Ie.value.map((v) => {
        const A = Ve.value.get(v.component.toLowerCase());
        return A?.length ? { component: v.component, parameters: A } : { component: v.component };
      })));
    }
    ft(Se, () => {
      te();
    }), ft(Le, (v, A) => {
      A && !v && S.refreshSetups();
    });
    function Gt() {
      const v = io(m.value, r.value);
      t("done", {
        status: Se.value === 0 && v.length === 0 ? "skipped" : "completed",
        installed_count: Se.value,
        ...v.length === 1 ? { profile: v[0] } : {},
        ...v.length ? { profiles: v } : {}
      });
    }
    function Yt() {
      me.value && g.value ? Z.resume() : me.value && Be.value.length ? Z.retry() : Ie.value.length ? Ht() : Gt();
    }
    function dt(v) {
      const A = L(v);
      return oe.value.find((O) => O.component.toLowerCase() === A)?.source ?? null;
    }
    function Xt(v) {
      return dt(v) !== null;
    }
    function Qt(v) {
      const A = dt(v);
      return A !== null && A !== "extra";
    }
    async function Zt() {
      await he(), r.value = Qn(m.value), Q.request(ge.value.flatMap((v) => v.addons.flatMap((A) => A.needsModel ? [A.needsModel] : [])));
    }
    return nn(() => {
      Zt(), Z.refresh(), S.refreshSetups();
    }), on(() => {
      lt.abort(), Q.abort();
    }), (v, A) => (d(), b("div", As, [
      h(f) || h(Z).error.value ? (d(), b("div", Ts, [
        B(h(I), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, w(h(f) || h(Z).error.value), 1)
      ])) : T("", !0),
      h(u) ? (d(), b("div", xs, [
        B(h(I), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, w(h(u)), 1)
      ])) : T("", !0),
      c("div", Bs, [
        c("div", Ls, [
          B(Yn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: ge.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: Ke.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": A[0] || (A[0] = (O) => s.value = O)
          }, null, 8, ["value", "items"]),
          ae(c("div", Is, [
            h(i) ? (d(), b("ul", Os, [
              (d(), b(K, null, H(4, (O) => c("li", {
                key: O,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), b("ul", Ms, [
              (d(!0), b(K, null, H(ge.value, (O) => (d(), we(ga, {
                key: O.id,
                profile: O,
                selection: r.value,
                installed: h(N),
                capabilities: h(j),
                disabled: ce.value,
                onToggle: (Oe) => ve(h(Zn)(r.value, O.id)),
                onAddon: (Oe) => ve(h(Jn)(r.value, O.id, Oe)),
                onChoose: (Oe, Jt) => ve(h(eo)(r.value, O.id, Oe, Jt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ge, s.value === "offers"]
          ]),
          ae(c("div", Ns, [
            B(Ba, {
              profiles: xe.value,
              selection: r.value,
              installed: h(N),
              disabled: ce.value,
              onToggle: A[1] || (A[1] = (O) => ve(h(to)(r.value, O)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ge, s.value === "connections"]
          ]),
          ae(c("div", Ps, [
            B(Ha, {
              prompt: o.value,
              "onUpdate:prompt": A[2] || (A[2] = (O) => o.value = O),
              query: a.value,
              "onUpdate:query": A[3] || (A[3] = (O) => a.value = O),
              groups: h(ie),
              "result-count": h(ee),
              ready: h($),
              searching: h(Dt),
              "can-recommend": h(U).length > 0,
              notice: h(jt),
              disabled: ce.value,
              "is-picked": Xt,
              "picked-elsewhere": Qt,
              onRecommend: h(qt),
              onMatchCatalog: h(Ut),
              onToggle: A[4] || (A[4] = (O) => ve(h(no)(r.value, h(X)(O))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ge, s.value === "browse"]
          ]),
          c("div", Es, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: A[5] || (A[5] = (O) => h(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        B(Ss, {
          included: Fe.value.map((O) => O.title),
          rows: Ce.value,
          checking: !h($),
          notice: h(y),
          running: ce.value,
          interrupted: me.value && h(g),
          ledger: He.value,
          completed: He.value.filter((O) => O.status === "installed").length,
          total: He.value.length,
          action: Wt.value,
          setups: h(x),
          "setup-error": h(je),
          "finishing-setups": h(E),
          "can-finish-setups": h(qe).length > 0,
          onAction: Yt,
          onOpenModules: h(Z).openModules,
          onFinishSetups: h(Ue)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Vs as default
};
//# sourceMappingURL=OnboardRecommendations-BAjg4C58.js.map
