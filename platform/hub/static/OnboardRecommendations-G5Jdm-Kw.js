import { mergeProps as F, resolveDirective as kt, withDirectives as oe, openBlock as d, createBlock as ve, resolveDynamicComponent as Ze, withCtx as Ne, renderSlot as Ae, normalizeClass as G, createElementBlock as b, createElementVNode as c, createCommentVNode as A, defineComponent as ye, unref as h, createVNode as x, Fragment as K, renderList as q, createTextVNode as H, toDisplayString as k, ref as O, computed as C, useModel as dt, withKeys as Jt, withModifiers as en, vModelText as ut, normalizeStyle as $t, mergeModels as bt, watch as pt, onMounted as tn, onBeforeUnmount as nn, vShow as Ge } from "vue";
import { Icon as L } from "@iconify/vue";
import { api as Je } from "@wippy-fe/proxy";
import { B as _e, R as Ct, c as st, f as it, p as on, d as an, Q as Oe, z as Pe, s as St, o as Ye, T as sn, C as rn, K as Me, j as ln, V as ft, A as cn } from "./wc-runtime-D9o8nEJ7.js";
import { g as ae, m as ce, b as Z, v as At, F as dn, a as Y, E as un, s as bn, x as pn, w as fn, u as hn, t as gn } from "./requiredSetup-BqtrYH78.js";
var mn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, vn = _e.extend({
  name: "tab",
  classes: mn
}), yn = {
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
  style: vn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Tt = {
  name: "Tab",
  extends: yn,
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
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Pe(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Oe(o, "data-p-disabled") || Oe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Pe(o, '[data-pc-name="tab"]') : null;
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
      an(n), this.scrollInView(n);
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
      return on((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return F(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
    ripple: Ct
  }
};
function wn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return e.asChild ? Ae(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: G(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : oe((d(), ve(Ze(e.as), F({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Ne(function() {
      return [Ae(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
Tt.render = wn;
var xt = {
  name: "ChevronLeftIcon",
  extends: St
};
function kn(e) {
  return An(e) || Sn(e) || Cn(e) || $n();
}
function $n() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Cn(e, t) {
  if (e) {
    if (typeof e == "string") return et(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? et(e, t) : void 0;
  }
}
function Sn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function An(e) {
  if (Array.isArray(e)) return et(e);
}
function et(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Tn(e, t, n, o, a, s) {
  return d(), b("svg", F({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), kn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
xt.render = Tn;
var Bt = {
  name: "ChevronRightIcon",
  extends: St
};
function xn(e) {
  return On(e) || In(e) || Ln(e) || Bn();
}
function Bn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ln(e, t) {
  if (e) {
    if (typeof e == "string") return tt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? tt(e, t) : void 0;
  }
}
function In(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function On(e) {
  if (Array.isArray(e)) return tt(e);
}
function tt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Mn(e, t, n, o, a, s) {
  return d(), b("svg", F({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), xn(t[0] || (t[0] = [c("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Bt.render = Mn;
var Nn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Pn = _e.extend({
  name: "tablist",
  classes: Nn
}), En = {
  name: "BaseTabList",
  extends: st,
  props: {},
  style: Pn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Lt = {
  name: "TabList",
  extends: En,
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
      t.scrollLeft = ft(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = Ye(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
      t.scrollLeft = ft(t) ? -1 * i : i;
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
      var n = this.$refs.content, o = Pe(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = Pe(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = rn(s) + "px", o.style.top = Me(s).top - Me(a).top + "px") : (o.style.width = ln(s) + "px", o.style.left = Me(s).left - Me(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, u = Math.abs(o.scrollLeft), f = [Ye(o), sn(o)], w = f[0], v = f[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - v) : (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(u) !== s - w);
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
    ChevronLeftIcon: xt,
    ChevronRightIcon: Bt
  },
  directives: {
    ripple: Ct
  }
}, _n = ["data-p"], Rn = ["aria-label", "tabindex"], zn = ["data-p"], Fn = ["aria-orientation"], Kn = ["aria-label", "tabindex"];
function Vn(e, t, n, o, a, s) {
  var r = kt("ripple");
  return d(), b("div", F({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? oe((d(), b("button", F({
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
  }), [(d(), ve(Ze(s.templates.previcon || "ChevronLeftIcon"), F({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Rn)), [[r]]) : A("", !0), c("div", F({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", F({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Ae(e.$slots, "default"), c("span", F({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Fn)], 16, zn), s.showNavigators && a.isNextButtonEnabled ? oe((d(), b("button", F({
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
  }), [(d(), ve(Ze(s.templates.nexticon || "ChevronRightIcon"), F({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Kn)), [[r]]) : A("", !0)], 16, _n);
}
Lt.render = Vn;
var Dn = `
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
`, jn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, qn = _e.extend({
  name: "tabs",
  style: Dn,
  classes: jn
}), Un = {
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
  style: qn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, It = {
  name: "Tabs",
  extends: Un,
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
function Wn(e, t, n, o, a, s) {
  return d(), b("div", F({
    class: e.cx("root")
  }, e.ptmi("root")), [Ae(e.$slots, "default")], 16);
}
It.render = Wn;
const Hn = {
  key: 0,
  class: "kx-system-tab-count"
}, Gn = /* @__PURE__ */ ye({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (d(), ve(h(It), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        x(h(Lt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (d(!0), b(K, null, q(e.items, (o) => (d(), ve(h(Tt), F({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                H(k(o.label), 1),
                o.count !== void 0 ? (d(), b("b", Hn, k(o.count), 1)) : A("", !0)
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
}), Yn = () => cn(), V = (e) => e.trim().toLowerCase();
function rt(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function Ot() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Xn(e) {
  return {
    ...Ot(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Qn(e, t) {
  return { ...e, offers: rt(e.offers, t) };
}
function Zn(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: rt(e.addons[t] || [], V(n)) }
  };
}
function Jn(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = V(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function eo(e, t) {
  return { ...e, connections: rt(e.connections, V(t)) };
}
function to(e, t) {
  const n = t.trim(), o = e.extras.some((a) => V(a) === V(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => V(a) !== V(n)) : [...e.extras, n]
  };
}
function no(e, t) {
  const n = [...e.extras], o = new Set(n.map(V));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(V(s)) || (o.add(V(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Mt(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Nt(e, t, n) {
  return (e.addons[t] || []).includes(V(n));
}
function nt(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function Re(e, t) {
  return e.known && e.keys.has(V(t));
}
function oo(e, t, n) {
  return e.packages.length && e.packages.every((o) => Re(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function ao(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const u = V(i.component);
    !u || s.has(u) || Re(n, i.component) || (s.add(u), a.push(i));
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
        Nt(t, i.id, u.component) && Mt(u, o).available && r(l(u, "addon", i.id));
      for (const u of i.chooseOne) {
        const f = nt(t, i.id, u.id), w = u.options.find((v) => V(v.component) === f);
        w && r(l(w, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const u of i.packages)
        t.connections.includes(V(u.component)) && r(l(u, "connection", i.id));
  for (const i of t.extras) r({ component: i, source: "extra" });
  return a;
}
function so(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(V(o.component)))).map((n) => n.id);
}
function io(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => V(n.component))));
}
const ro = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], ot = "kickside", lo = 60, Pt = 100, co = 240, uo = 8, bo = 48, po = 80, fo = /* @__PURE__ */ new Set([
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
function N(e) {
  return typeof e == "string" ? e.trim() : "";
}
function Se(e, t) {
  return N(e).slice(0, t);
}
function ho(e) {
  return e.slice(0, lo).map((t) => ({
    component: Y(t).trim(),
    title: Se(Z(t), Pt),
    description: Se(t.description, co),
    keywords: (t.keywords || []).slice(0, uo).map((n) => Se(String(n), bo)).filter(Boolean)
  })).filter((t) => t.component);
}
function go(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = Se(Z(l), Pt);
    if (i)
      for (const u of ae(l)) o.has(u) || o.set(u, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, u) => {
    const f = N(l), w = f.toLowerCase();
    if (!f) return;
    const v = o.get(w), m = Se(i, 48), p = a.get(w);
    a.set(w, {
      component: f,
      ...v && v.toLowerCase() !== w || p?.title ? { title: v || p?.title } : {},
      ...m || p?.version ? { version: m || p?.version } : {},
      relationship: u === "root" || p?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of ae(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = ae({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((f) => r.has(f))) continue;
    const u = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && u === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || D(l.component, i.component)).slice(0, po);
}
function D(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function me(e) {
  const t = N(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return N(o.slug) || N(o.name);
  }
  const n = Y(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function mo(e) {
  return ce(e) || me(e).toLowerCase() === ot;
}
function ht(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    fo.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of ro)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function Et(e) {
  return {
    component: Y(e).toLowerCase(),
    title: Z(e).toLowerCase(),
    description: N(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function vo(e, t) {
  if (t.length === 0) return 1;
  const n = Et(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function yo(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = ae(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = ae({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function wo(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = ae(a)[0] || "", l = ae(s)[0] || "";
    return D(r, l) || Number(ce(s)) - Number(ce(a)) || D(me(a), me(s)) || D(Z(a), Z(s)) || D(N(a.description), N(s.description)) || D((a.keywords || []).map(String).sort(D).join("\0"), (s.keywords || []).map(String).sort(D).join("\0")) || Ee(s.total_downloads) - Ee(a.total_downloads) || D(N(a.type), N(s.type)) || D(N(a.latest_version), N(s.latest_version)) || D(N(a.id), N(s.id));
  });
  for (const a of o) {
    if (!At(a) || dn(a)) continue;
    const s = ae(a), r = s[0];
    !r || s.some((l) => t.has(l)) || n.has(r) || n.set(r, a);
  }
  return Array.from(n.values());
}
function gt(e, t, n = 5) {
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
function mt(e, t) {
  const n = Et(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function ko(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => mt(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !mt(i, t)) continue;
      const u = Y(i).trim(), f = u.toLowerCase();
      if (!(!u || a.has(f)) && (a.add(f), o.push(u), o.length >= n))
        return o;
    }
  return o;
}
function Xe(e, t) {
  return e.map((n) => ({ module: n, score: vo(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || Ee(o.module.total_downloads) - Ee(n.module.total_downloads) || D(Z(n.module), Z(o.module)) || D(Y(n.module), Y(o.module))).map((n) => n.module);
}
function Ee(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((u) => !ce(u)), a = Xe(
    o.filter((u) => me(u).toLowerCase() === ot),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((u, f) => D(N(u.name), N(f.name)) || D(N(u.display_name), N(f.display_name)));
  for (const u of l) {
    const f = N(u.name).toLowerCase();
    f && !r.has(f) && r.set(f, u);
  }
  for (const [u, f] of Array.from(r.entries()).sort(([w], [v]) => D(w, v))) {
    const w = Xe(
      e.filter((v) => ce(v) && me(v).toLowerCase() === u),
      t
    );
    w.length && s.push({
      id: `private:${u}`,
      title: `Private modules from ${N(f.display_name) || N(f.name)}`,
      modules: w,
      private: !0
    });
  }
  const i = Xe(
    o.filter((u) => me(u).toLowerCase() !== ot),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const _t = "kickside.hub:onboarding_profile", $o = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, Rt = /^[a-z0-9][a-z0-9._-]*$/i, Co = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function de(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function z(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function le(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function So(e) {
  const t = de(e);
  return { ...de(t.data), ...t };
}
function Ao(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return de(e);
  const t = z(e, 500);
  return t || null;
}
function To(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = de(o), s = z(a.name, 200), r = Ao(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function xo(e) {
  const t = typeof e == "string" ? { component: e } : de(e), n = z(t.component, 200);
  if (!$o.test(n)) return null;
  const o = z(t.title, 100), a = z(t.description, 200), s = z(t.needs_model, 40), r = To(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ...Rt.test(s) ? { needsModel: s } : {}
  };
}
function at(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = xo(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function zt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Bo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = de(a), r = z(s.id, 80), l = z(s.title, 100);
    if (!Rt.test(r) || !l || o.has(r)) continue;
    const i = zt(at(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: z(s.description, 200), options: i }));
  }
  return n;
}
function Lo(e) {
  if (z(e.within, 80)) return "within";
  const t = z(e.placement, 40);
  return Co.has(t) ? t : "offer";
}
function vt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Io(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = So(o), s = de(a.meta);
    if (s.type !== _t || s.private === !0 || a.enabled === !1) continue;
    const r = z(a.profile, 80) || z(a.key, 80) || z(a.id, 160), l = z(a.title, 100);
    if (!r || !l) continue;
    const i = Lo(a), u = /* @__PURE__ */ new Set(), f = zt(at(a.packages, u)), w = i === "offer", v = z(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: z(a.description, 280),
      icon: z(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...v ? { within: v } : {},
      group: z(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: w && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: f,
      addons: w ? at(a.addons, u) : [],
      chooseOne: w ? Bo(a.choose_one, u) : []
    });
  }
  t.sort((o, a) => le(o.id, a.id) || o.order - a.order || le(o.title, a.title) || le(o.description, a.description) || le(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || le(vt(o), vt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || le(o.title, a.title) || le(o.id, a.id));
}
function yt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const wt = 100;
function Oo({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), r = O(!1), l = O(""), i = O(!1), u = O([]), f = O([]), w = O(/* @__PURE__ */ new Set()), v = O([]), m = O([]), p = O([]);
  let P = Promise.resolve();
  const J = C(() => ht(t.value, /* @__PURE__ */ new Set())), ue = C(() => ht(n.value, /* @__PURE__ */ new Set())), be = C(() => io(u.value)), se = C(() => {
    const g = /* @__PURE__ */ new Map();
    for (const $ of u.value)
      if ($.placement !== "administrator")
        for (const S of yt($)) {
          const T = S.component.toLowerCase();
          g.set(T, g.get(T) || !1 || $.publicOnly);
        }
    return g;
  }), M = C(() => wo(f.value, w.value).filter((g) => mo(g) && !be.value.has(j(g)))), U = C(() => new Set(M.value.map(j))), E = C(() => new Set(f.value.filter((g) => g.visibility === "public" && !ce(g) && At(g) && (!g.status || g.status === "published") && !!g.latest_version).map(j))), _ = C(() => f.value.filter((g) => {
    const $ = j(g);
    return be.value.has($) ? !1 : se.value.has($) ? !se.value.get($) || E.value.has($) : U.value.has($);
  })), W = C(() => new Set(_.value.map(j))), X = C(() => Qe(M.value, [], p.value)), pe = C(() => Qe(M.value, J.value, p.value)), ee = C(() => Qe(M.value, ue.value, p.value)), we = C(() => ee.value.reduce((g, $) => g + $.modules.length, 0)), ke = C(() => go(
    v.value,
    m.value,
    f.value
  )), ze = C(() => ({ known: i.value, keys: w.value }));
  function te(g, $) {
    const S = g?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : g instanceof Error && g.message ? g.message : $;
  }
  function j(g) {
    return Y(g).toLowerCase();
  }
  function fe(g) {
    const $ = g.toLowerCase();
    return _.value.find((S) => j(S) === $) || null;
  }
  function Te(g) {
    const $ = g.toLowerCase();
    for (const S of u.value) {
      const T = yt(S).find((R) => R.component.toLowerCase() === $);
      if (T?.title) return T.title;
    }
    return "";
  }
  function Fe(g) {
    const $ = Te(g);
    if ($) return $;
    const S = fe(g);
    return S ? Z(S) : g.split("/").pop() || g;
  }
  function Ke(g) {
    const $ = g.toLowerCase();
    return i.value && w.value.has($) ? "available" : r.value ? W.value.has($) ? "available" : "unavailable" : "checking";
  }
  function ne(g) {
    const $ = new Map(f.value.map((S) => [j(S), S]));
    for (const S of g) {
      const T = j(S);
      T && !$.has(T) && $.set(T, S);
    }
    f.value = Array.from($.values());
  }
  async function $e() {
    const g = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    v.value = g.dependencies || [], m.value = g.modules || [], w.value = yo(
      g.dependencies || [],
      g.modules || []
    ), i.value = !0;
  }
  async function Ve() {
    const g = [];
    for (let $ = 0; ; $ += wt) {
      const { data: S } = await Je.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": _t, limit: wt, offset: $ }
      });
      for (const T of Array.isArray(S?.entries) ? S.entries : []) {
        const R = T && typeof T == "object" ? T.id : void 0;
        typeof R == "string" && R && g.push(R);
      }
      if (S?.has_more !== !0) return g;
    }
  }
  async function Q() {
    try {
      const g = await Ve(), $ = [], S = await Promise.all(g.map(async (T) => {
        try {
          const { data: R } = await Je.get("/api/v1/keeper/registry/entry", { params: { id: T } });
          if (R?.entry) return R.entry;
        } catch {
        }
        return $.push(T), null;
      }));
      u.value = Io(S.filter(Boolean)), $.length ? a.value = `Some setup offers could not be read: ${$.sort().join(", ")}.` : a.value = u.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (g) {
      u.value = [], a.value = te(g, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function ie(g) {
    p.value = g.authenticated && g.expired !== !0 ? g.orgs || [] : [];
    const $ = await Promise.all(p.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of $) ne(S);
  }
  async function De() {
    const g = new Set(f.value.map(j)), $ = [];
    for (const [T, R] of se.value)
      (R ? !E.value.has(T) : !g.has(T)) && $.push([T, R]);
    const S = await Promise.all($.map(([T, R]) => {
      const je = T.split("/").pop() || T;
      return e.browseModules({ query: je, pageSize: 100, ...R ? { visibility: "public" } : {} }).then((qe) => (qe.items || []).filter((Ue) => j(Ue) === T)).catch(() => []);
    }));
    for (const T of S) ne(T);
  }
  async function xe(g, $) {
    ne(await g), await ie(await $), await De();
  }
  async function Ce() {
    o.value = !0, r.value = !1, l.value = "", f.value = [];
    const g = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), $ = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = $e().catch((R) => {
      l.value = te(R, "Installed modules could not be read.");
    }), T = Q().finally(() => {
      o.value = !1;
    });
    P = Promise.all([T, S]).then(() => xe(g, $)).catch((R) => {
      l.value = te(R, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await T;
  }
  function Be() {
    return P;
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
    installed: w,
    installedState: ze,
    installedDependencies: v,
    installedModules: m,
    organizations: p,
    tokens: J,
    browseTokens: ue,
    available: M,
    selectableCandidates: _,
    catalogGroups: X,
    matchingGroups: pe,
    browseGroups: ee,
    browseResultCount: we,
    workspaceComponents: ke,
    apiMessage: te,
    candidateKey: j,
    candidateById: fe,
    queuedLabel: Fe,
    availability: Ke,
    mergeCandidates: ne,
    loadInstalled: $e,
    load: Ce,
    whenCatalogReady: Be
  };
}
function Mo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, apiMessage: u, error: f }) {
  const w = O(!1), v = O(null);
  let m = null;
  async function p() {
    if (w.value) return;
    const M = o.value.slice(0, 6);
    if (M.length) {
      w.value = !0, f.value = "";
      try {
        const U = await Promise.all(M.map((W) => e.browseModules({ query: W, pageSize: 100 }).then((X) => X.items || []).catch(() => [])));
        for (const W of U) l(W);
        const E = a.value.flatMap((W) => W.modules), _ = await ue(E);
        if (_.status !== "success") {
          v.value = {
            tone: "warning",
            message: _.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!_.ids.length) {
          v.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        i(_.ids), v.value = {
          tone: "success",
          message: `${_.ids.length} package${_.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (U) {
        v.value = { tone: "warning", message: u(U, "AI recommendations are unavailable.") };
      } finally {
        w.value = !1;
      }
    }
  }
  function P() {
    return n.value.trim();
  }
  function J(M, U) {
    if (Array.isArray(M)) return { status: "success", ids: gt(M, U) };
    if (!M || typeof M != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const E = M;
    if (E.success === !0) return { status: "success", ids: gt(E.component_ids, U) };
    const _ = typeof E.error == "string" && E.error.trim() ? E.error.trim() : "AI recommendations are unavailable.";
    return { status: E.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: _ };
  }
  async function ue(M) {
    const U = ho(M), E = U.map((W) => W.component);
    if (!E.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    m && m.abort();
    const _ = new AbortController();
    return m = _, new Promise((W) => {
      let X = !1, pe = !1;
      const ee = (ke) => {
        X || (X = !0, clearTimeout(we), m === _ && (m = null), W(J(ke, E)));
      }, we = setTimeout(() => {
        _.abort(), ee({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: P(),
        candidate_ids: [...E],
        candidates: U,
        workspace_context: { configured_components: r.value },
        signal: _.signal,
        accept: () => {
          X || (pe = !0);
        },
        respond: ee
      }), pe || ee({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function be() {
    const M = ko(s.value, o.value);
    if (!M.length) {
      v.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    i(M), v.value = {
      tone: "info",
      message: `${M.length} package${M.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function se() {
    m?.abort(), m = null;
  }
  return { searching: w, recommendationNotice: v, recommend: p, matchCatalog: be, abort: se };
}
const No = 8e3;
function Po(e) {
  const t = O({});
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
    const w = (m) => {
      u || i.signal.aborted || n !== i || (u = !0, clearTimeout(v), o(l, m));
    }, v = setTimeout(() => {
      w({}), i.abort();
    }, No);
    i.signal.addEventListener("abort", () => clearTimeout(v), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        u || (f = !0);
      },
      respond: w
    }), f || w({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function Eo(e, t) {
  const n = O([]), o = O(!1), a = O(""), s = C(() => n.value.flatMap((i) => i.descriptor ? [i.descriptor] : []));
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
        await un(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var _o = `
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
`, Ro = {
  root: {
    position: "relative"
  }
}, zo = {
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
}, Fo = _e.extend({
  name: "toggleswitch",
  style: _o,
  classes: zo,
  inlineStyles: Ro
}), Ko = {
  name: "BaseToggleSwitch",
  extends: bn,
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
  style: Fo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, Ft = {
  name: "ToggleSwitch",
  extends: Ko,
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
}, Vo = ["data-p-checked", "data-p-disabled", "data-p"], Do = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], jo = ["data-p"], qo = ["data-p"];
function Uo(e, t, n, o, a, s) {
  return d(), b("div", F({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", F({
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
  }, s.getPTOptions("input")), null, 16, Do), c("div", F({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", F({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Ae(e.$slots, "handle", {
    checked: s.checked
  })], 16, qo)], 16, jo)], 16, Vo);
}
Ft.render = Uo;
const Wo = ["aria-pressed", "aria-controls", "disabled"], Ho = { class: "obm-offer-icon" }, Go = { class: "obm-offer-copy" }, Yo = { class: "obm-offer-title" }, Xo = { class: "obm-offer-promise" }, Qo = {
  key: 0,
  class: "obm-offer-hint"
}, Zo = { class: "obm-offer-state" }, Jo = ["id"], ea = ["aria-label"], ta = { class: "obm-addon-copy" }, na = { class: "obm-addon-title" }, oa = {
  key: 0,
  class: "obm-addon-desc"
}, aa = ["for"], sa = { class: "obm-addon-title" }, ia = {
  key: 0,
  class: "obm-addon-desc"
}, ra = ["id"], la = { class: "obm-choice-title" }, ca = {
  key: 0,
  class: "obm-choice-desc"
}, da = { class: "obm-choice-options" }, ua = ["name", "value", "checked", "disabled", "onChange"], ba = { key: 0 }, pa = { class: "obm-choice-option is-later" }, fa = ["name", "checked", "disabled", "onChange"], ha = /* @__PURE__ */ ye({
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
    const n = e, o = t, a = C(() => oo(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), r = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), u = C(() => [
      ...n.profile.addons.map((v) => v.title || v.component),
      ...n.profile.chooseOne.map((v) => v.title)
    ].join(" · ")), f = C(() => `obm-offer-${n.profile.id}`);
    function w(v) {
      const m = Mt(v, n.capabilities);
      return m.available ? "" : m.reason === "checking" ? `Checking for a ${m.capability} model` : m.reason === "unchecked" ? `Could not check for a ${m.capability} model` : `Needs a ${m.capability} model`;
    }
    return (v, m) => (d(), b("li", {
      class: G(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? f.value : void 0,
        disabled: e.disabled,
        onClick: m[0] || (m[0] = (p) => o("toggle"))
      }, [
        c("span", Ho, [
          x(h(L), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Go, [
          c("span", Yo, k(e.profile.title), 1),
          c("span", Xo, k(e.profile.description), 1),
          r.value && !s.value ? (d(), b("span", Qo, "Optional: " + k(u.value), 1)) : A("", !0)
        ]),
        c("span", Zo, [
          x(h(L), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          H(" " + k(l.value), 1)
        ])
      ], 8, Wo),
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
          (d(!0), b(K, null, q(e.profile.addons, (p) => (d(), b("li", {
            key: p.component,
            class: "obm-addon"
          }, [
            h(Re)(e.installed, p.component) ? (d(), b(K, { key: 0 }, [
              c("span", ta, [
                c("span", na, k(p.title || p.component), 1),
                p.description ? (d(), b("span", oa, k(p.description), 1)) : A("", !0)
              ]),
              m[1] || (m[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (d(), b(K, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${f.value}-${p.component}`
              }, [
                c("span", sa, k(p.title || p.component), 1),
                p.description ? (d(), b("span", ia, k(p.description), 1)) : A("", !0),
                w(p) ? (d(), b("span", {
                  key: 1,
                  id: `${f.value}-${p.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  x(h(L), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  H(" " + k(w(p)), 1)
                ], 8, ra)) : A("", !0)
              ], 8, aa),
              x(h(Ft), {
                "input-id": `${f.value}-${p.component}`,
                "model-value": h(Nt)(e.selection, e.profile.id, p.component) && !w(p),
                disabled: e.disabled || !!w(p),
                "aria-describedby": w(p) ? `${f.value}-${p.component}-gate` : void 0,
                "onUpdate:modelValue": (P) => o("addon", p.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, ea)) : A("", !0),
        (d(!0), b(K, null, q(e.profile.chooseOne, (p) => (d(), b("fieldset", {
          key: p.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", la, k(p.title), 1),
            p.description ? (d(), b("span", ca, k(p.description), 1)) : A("", !0)
          ]),
          c("div", da, [
            (d(!0), b(K, null, q(p.options, (P) => (d(), b("label", {
              key: P.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${f.value}-${p.id}`,
                value: P.component.toLowerCase(),
                checked: h(nt)(e.selection, e.profile.id, p.id) === P.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (J) => o("choose", p.id, P.component)
              }, null, 40, ua),
              c("span", null, [
                H(k(P.title || P.component) + " ", 1),
                P.description ? (d(), b("small", ba, k(P.description), 1)) : A("", !0)
              ])
            ]))), 128)),
            c("label", pa, [
              c("input", {
                type: "radio",
                name: `${f.value}-${p.id}`,
                value: "",
                checked: !h(nt)(e.selection, e.profile.id, p.id),
                disabled: e.disabled,
                onChange: (P) => o("choose", p.id, null)
              }, null, 40, fa),
              m[2] || (m[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, Jo)) : A("", !0)
    ], 2));
  }
}), ga = { class: "obm-connections" }, ma = { class: "obm-panel-intro" }, va = ["aria-labelledby"], ya = ["id"], wa = { class: "obm-apps" }, ka = { class: "obm-app-copy" }, $a = { class: "obm-app-title" }, Ca = {
  key: 0,
  class: "obm-app-desc"
}, Sa = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, Aa = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Ta = ["aria-pressed", "aria-label", "disabled", "onClick"], xa = /* @__PURE__ */ ye({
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
    return (r, l) => (d(), b("div", ga, [
      c("p", ma, [
        x(h(L), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (d(!0), b(K, null, q(a.value, (i, u) => (d(), b("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${u}`
      }, [
        c("h3", {
          id: `obm-group-${u}`
        }, [
          x(h(L), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          H(" " + k(i.title), 1)
        ], 8, ya),
        c("ul", wa, [
          (d(!0), b(K, null, q(i.apps, (f) => (d(), b("li", {
            key: f.component,
            class: "obm-app"
          }, [
            c("span", ka, [
              c("span", $a, k(f.title || f.component), 1),
              f.description ? (d(), b("span", Ca, k(f.description), 1)) : A("", !0)
            ]),
            h(Re)(e.installed, f.component) ? (d(), b("span", Sa, "Installed")) : (d(), b(K, { key: 1 }, [
              i.needsAccount ? (d(), b("span", Aa, "Needs an account")) : A("", !0),
              c("button", {
                type: "button",
                class: G(["obm-app-add kx-btn sm", s(f.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(f.component),
                "aria-label": `${s(f.component) ? "Remove" : "Add"} ${f.title || f.component}`,
                disabled: e.disabled,
                onClick: (w) => o("toggle", f.component)
              }, [
                x(h(L), {
                  icon: s(f.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                H(" " + k(s(f.component) ? "Added" : "Add"), 1)
              ], 10, Ta)
            ], 64))
          ]))), 128))
        ])
      ], 8, va))), 128))
    ]));
  }
}), Ba = { class: "obm-browse" }, La = ["aria-busy"], Ia = { class: "obm-search" }, Oa = ["disabled"], Ma = ["disabled"], Na = { class: "obm-browse-search" }, Pa = { class: "obm-browse-count" }, Ea = {
  key: 0,
  class: "obm-empty"
}, _a = {
  key: 1,
  class: "obm-groups"
}, Ra = { class: "obm-group-head" }, za = { class: "obm-package-list" }, Fa = { class: "obm-package-icon" }, Ka = { class: "obm-package-body" }, Va = { class: "obm-package-title" }, Da = {
  key: 0,
  class: "obm-private"
}, ja = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], qa = {
  key: 2,
  class: "obm-empty"
}, Ua = { key: 0 }, Wa = /* @__PURE__ */ ye({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ bt({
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
  emits: /* @__PURE__ */ bt(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = dt(e, "prompt"), o = dt(e, "query"), a = t;
    return (s, r) => (d(), b("div", Ba, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ia, [
          x(h(L), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          oe(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = Jt(en((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [ut, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            x(h(L), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: G({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            H(" " + k(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Oa)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (d(), b("div", {
          key: 0,
          class: G(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, k(e.notice.message), 1),
          e.notice.tone === "warning" ? (d(), b("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Ma)) : A("", !0)
        ], 2)) : A("", !0)
      ], 8, La),
      c("div", Na, [
        x(h(L), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        oe(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [ut, o.value]
        ]),
        c("span", Pa, k(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (d(), b("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          x(h(L), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : A("", !0)
      ]),
      e.ready ? e.groups.length ? (d(), b("div", _a, [
        (d(!0), b(K, null, q(e.groups, (l) => (d(), b("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Ra, [
            x(h(L), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, k(l.title), 1),
            c("span", null, k(l.modules.length), 1)
          ]),
          c("ul", za, [
            (d(!0), b(K, null, q(l.modules, (i) => (d(), b("li", {
              key: h(Y)(i),
              class: "obm-package-row",
              style: $t({ "--module-accent": h(pn)(i) })
            }, [
              c("div", Fa, [
                x(h(L), {
                  icon: h(fn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Ka, [
                c("div", Va, [
                  c("strong", null, k(h(Z)(i)), 1),
                  h(ce)(i) ? (d(), b("span", Da, "private")) : A("", !0)
                ]),
                c("code", null, k(h(Y)(i)), 1),
                c("p", null, k(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: G(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${h(Z)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (u) => a("toggle", i)
              }, [
                x(h(L), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                H(" " + k(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, ja)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (d(), b("div", qa, [
        x(h(L), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, k(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (d(), b("span", Ua, "Try another name or clear the search.")) : A("", !0)
      ])) : (d(), b("div", Ea, [
        x(h(L), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ha = { class: "obm-review-head" }, Ga = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Ya = ["aria-expanded", "aria-label"], Xa = ["aria-valuenow"], Qa = {
  id: "obm-review-details",
  class: "obm-review-details"
}, Za = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, Ja = { class: "obm-review-included" }, es = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, ts = {
  key: 0,
  class: "obm-review-note is-warn",
  role: "status"
}, ns = { class: "obm-review-list" }, os = ["title"], as = { class: "obm-review-label" }, ss = { key: 1 }, is = ["title"], rs = {
  key: 2,
  class: "obm-review-block",
  "aria-label": "Packages that will install"
}, ls = {
  key: 0,
  class: "obm-review-list"
}, cs = { class: "obm-review-name" }, ds = {
  key: 1,
  class: "obm-review-empty"
}, us = {
  key: 3,
  class: "obm-review-block is-missing",
  "aria-label": "Not available"
}, bs = { class: "obm-review-list" }, ps = { class: "obm-review-name" }, fs = {
  key: 4,
  class: "obm-review-block",
  "aria-label": "Required setup"
}, hs = {
  key: 0,
  class: "obm-review-error",
  role: "alert"
}, gs = {
  key: 1,
  class: "obm-review-list"
}, ms = { class: "obm-review-name" }, vs = ["disabled"], ys = {
  key: 5,
  class: "obm-review-note"
}, ws = {
  key: 6,
  class: "obm-review-note is-warn",
  role: "status"
}, ks = ["disabled"], $s = {
  key: 1,
  class: "obm-review-foot"
}, Cs = /* @__PURE__ */ ye({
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
    const n = e, o = t, a = O(!1), s = C(() => n.rows.filter((v) => v.availability !== "unavailable")), r = C(() => n.rows.filter((v) => v.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), u = {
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
    function w(v) {
      return v.needsSettings ? v.missing?.length ? `Needs settings: ${v.missing.join(", ")}` : "Needs settings" : v.status === "failed" ? v.detail || "Could not be installed." : "";
    }
    return (v, m) => (d(), b("aside", {
      class: G(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ha, [
        m[4] || (m[4] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Ga, k(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (p) => a.value = !a.value)
        }, [
          x(h(L), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Ya)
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
          style: $t({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Xa)) : A("", !0),
      c("div", Qa, [
        e.included.length ? (d(), b("section", Za, [
          m[5] || (m[5] = c("h3", null, "Already included", -1)),
          c("p", Ja, k(e.included.join(", ")), 1)
        ])) : A("", !0),
        e.ledger.length ? (d(), b("section", es, [
          c("h3", null, k(e.running ? "Installing" : e.interrupted ? "Install stopped" : "Install results"), 1),
          e.interrupted ? (d(), b("p", ts, "The install stopped before it finished. Resume it to install the rest.")) : A("", !0),
          c("ul", ns, [
            (d(!0), b(K, null, q(e.ledger, (p) => (d(), b("li", {
              key: p.component,
              class: G(`is-${p.status}`)
            }, [
              x(h(L), {
                icon: u[p.status],
                class: G({ spin: p.status === "installing" && !e.interrupted }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", {
                class: "obm-review-name",
                title: p.label
              }, [
                c("span", as, k(p.label), 1)
              ], 8, os),
              p.needsSettings ? (d(), b("button", {
                key: 0,
                type: "button",
                class: "kx-btn kx-btn-secondary sm obm-review-settings",
                onClick: m[1] || (m[1] = (P) => o("openModules"))
              }, " Open Modules ")) : (d(), b("em", ss, k(f[p.status]), 1)),
              w(p) ? (d(), b("p", {
                key: 2,
                class: "obm-review-reason",
                title: w(p)
              }, k(w(p)), 9, is)) : A("", !0)
            ], 2))), 128))
          ])
        ])) : (d(), b("section", rs, [
          m[6] || (m[6] = c("h3", null, "Will install", -1)),
          s.value.length ? (d(), b("ul", ls, [
            (d(!0), b(K, null, q(s.value, (p) => (d(), b("li", {
              key: p.component
            }, [
              x(h(L), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", cs, k(p.label), 1)
            ]))), 128))
          ])) : (d(), b("p", ds, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (d(), b("section", us, [
          m[7] || (m[7] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", bs, [
            (d(!0), b(K, null, q(r.value, (p) => (d(), b("li", {
              key: p.component
            }, [
              x(h(L), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", ps, [
                H(k(p.label), 1),
                c("small", null, k(p.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : A("", !0),
        e.setups.length || e.setupError ? (d(), b("section", fs, [
          m[8] || (m[8] = c("h3", null, "Required setup", -1)),
          e.setupError ? (d(), b("p", hs, k(e.setupError), 1)) : A("", !0),
          e.setups.length ? (d(), b("ul", gs, [
            (d(!0), b(K, null, q(e.setups, (p) => (d(), b("li", {
              key: p.requirement
            }, [
              x(h(L), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: G({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ms, [
                H(k(p.title), 1),
                c("small", null, k(p.error || p.descriptor || p.requirement), 1)
              ])
            ]))), 128))
          ])) : A("", !0),
          e.canFinishSetups ? (d(), b("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[2] || (m[2] = (p) => o("finishSetups"))
          }, [
            x(h(L), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: G({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            H(" " + k(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, vs)) : A("", !0)
        ])) : A("", !0),
        e.checking ? (d(), b("p", ys, [
          x(h(L), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[9] || (m[9] = H(" Checking the Hub catalog ", -1))
        ])) : A("", !0),
        e.notice ? (d(), b("p", ws, k(e.notice), 1)) : A("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[3] || (m[3] = (p) => o("action"))
      }, [
        x(h(L), {
          icon: e.action.icon,
          class: G({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        H(" " + k(e.action.label), 1)
      ], 8, ks),
      s.value.length && !e.total ? (d(), b("p", $s, "Nothing installs until you confirm.")) : A("", !0)
    ], 2));
  }
}), Ss = { class: "obm" }, As = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Ts = {
  key: 1,
  class: "obm-note"
}, xs = { class: "obm-layout" }, Bs = { class: "obm-main" }, Ls = {
  id: "obm-panel-offers",
  role: "tabpanel",
  "aria-label": "What you want to do",
  class: "obm-panel"
}, Is = {
  key: 0,
  class: "obm-offers",
  "aria-hidden": "true"
}, Os = {
  key: 1,
  class: "obm-offers",
  "aria-label": "Offers"
}, Ms = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Ns = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ps = { class: "obm-foot" }, Ks = /* @__PURE__ */ ye({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Yn(), n = gn(Je), o = O(""), a = O(""), s = O("offers"), r = O(Ot()), l = Oo({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: u,
      error: f,
      catalogReady: w,
      catalogError: v,
      profiles: m,
      installed: p,
      installedState: P,
      tokens: J,
      catalogGroups: ue,
      matchingGroups: be,
      browseGroups: se,
      browseResultCount: M,
      workspaceComponents: U,
      apiMessage: E,
      candidateKey: _,
      candidateById: W,
      queuedLabel: X,
      availability: pe,
      mergeCandidates: ee,
      loadInstalled: we,
      load: ke,
      whenCatalogReady: ze
    } = l, te = Po(t), j = te.capabilities, fe = C(() => m.value.filter((y) => y.placement === "offer")), Te = C(() => m.value.filter((y) => y.placement === "connection")), Fe = C(() => m.value.filter((y) => y.placement === "included")), Ke = C(() => Te.value.reduce((y, B) => y + B.packages.length, 0)), ne = C(() => ao(m.value, r.value, P.value, j.value)), $e = C(() => ne.value.map((y) => ({
      component: y.component,
      label: y.title || X(y.component),
      availability: pe(y.component)
    }))), Ve = C(() => new Map(ne.value.map((y) => [y.component.toLowerCase(), y.parameters]))), Q = hn(n, p, E), { run: ie, rows: De, failed: xe, completed: Ce, running: Be, interrupted: g, starting: $ } = Q, S = Eo(n, E), { pending: T, finishing: R, setupError: je, runnable: qe, finishSetups: Ue } = S, lt = Mo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: J,
      catalogGroups: ue,
      matchingGroups: be,
      workspaceComponents: U,
      mergeCandidates: ee,
      addQueued: (y) => ge(no(r.value, y.map(Ut))),
      apiMessage: E,
      error: f
    }), { searching: Kt, recommendationNotice: Vt, recommend: Dt, matchCatalog: jt } = lt, re = C(() => Be.value || $.value), We = O(null), he = C(() => !!ie.value?.id && (ie.value.status === "running" || We.value !== ie.value.id)), He = C(() => he.value ? De.value.map((y) => ({ ...y, label: X(y.component) })) : []), Le = C(() => $e.value.filter((y) => y.availability !== "unavailable")), qt = C(() => {
      if (re.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (he.value && g.value) return { label: "Resume install", icon: "tabler:player-play", disabled: !1 };
      if (he.value && xe.value.length) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (Le.value.length) {
        const y = Le.value.length;
        return { label: `Install ${y} package${y === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function Ut(y) {
      const B = W(y);
      return B ? Y(B).trim() : y;
    }
    function ge(y) {
      re.value || (r.value = y, ie.value?.id && (We.value = ie.value.id));
    }
    async function Wt() {
      re.value || (We.value = null, await ze(), await Q.start(Le.value.map((y) => {
        const B = Ve.value.get(y.component.toLowerCase());
        return B?.length ? { component: y.component, parameters: B } : { component: y.component };
      })));
    }
    pt(Ce, () => {
      we();
    }), pt(Be, (y, B) => {
      B && !y && S.refreshSetups();
    });
    function Ht() {
      const y = so(m.value, r.value);
      t("done", {
        status: Ce.value === 0 && y.length === 0 ? "skipped" : "completed",
        installed_count: Ce.value,
        ...y.length === 1 ? { profile: y[0] } : {},
        ...y.length ? { profiles: y } : {}
      });
    }
    function Gt() {
      he.value && g.value ? Q.resume() : he.value && xe.value.length ? Q.retry() : Le.value.length ? Wt() : Ht();
    }
    function ct(y) {
      const B = _(y);
      return ne.value.find((I) => I.component.toLowerCase() === B)?.source ?? null;
    }
    function Yt(y) {
      return ct(y) !== null;
    }
    function Xt(y) {
      const B = ct(y);
      return B !== null && B !== "extra";
    }
    async function Qt() {
      await ke(), r.value = Xn(m.value), te.request(fe.value.flatMap((y) => y.addons.flatMap((B) => B.needsModel ? [B.needsModel] : [])));
    }
    return tn(() => {
      Qt(), Q.refresh(), S.refreshSetups();
    }), nn(() => {
      lt.abort(), te.abort();
    }), (y, B) => (d(), b("div", Ss, [
      h(f) || h(Q).error.value ? (d(), b("div", As, [
        x(h(L), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, k(h(f) || h(Q).error.value), 1)
      ])) : A("", !0),
      h(u) ? (d(), b("div", Ts, [
        x(h(L), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, k(h(u)), 1)
      ])) : A("", !0),
      c("div", xs, [
        c("div", Bs, [
          x(Gn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: fe.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: Ke.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": B[0] || (B[0] = (I) => s.value = I)
          }, null, 8, ["value", "items"]),
          oe(c("div", Ls, [
            h(i) ? (d(), b("ul", Is, [
              (d(), b(K, null, q(4, (I) => c("li", {
                key: I,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (d(), b("ul", Os, [
              (d(!0), b(K, null, q(fe.value, (I) => (d(), ve(ha, {
                key: I.id,
                profile: I,
                selection: r.value,
                installed: h(P),
                capabilities: h(j),
                disabled: re.value,
                onToggle: (Ie) => ge(h(Qn)(r.value, I.id)),
                onAddon: (Ie) => ge(h(Zn)(r.value, I.id, Ie)),
                onChoose: (Ie, Zt) => ge(h(Jn)(r.value, I.id, Ie, Zt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ge, s.value === "offers"]
          ]),
          oe(c("div", Ms, [
            x(xa, {
              profiles: Te.value,
              selection: r.value,
              installed: h(P),
              disabled: re.value,
              onToggle: B[1] || (B[1] = (I) => ge(h(eo)(r.value, I)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ge, s.value === "connections"]
          ]),
          oe(c("div", Ns, [
            x(Wa, {
              prompt: o.value,
              "onUpdate:prompt": B[2] || (B[2] = (I) => o.value = I),
              query: a.value,
              "onUpdate:query": B[3] || (B[3] = (I) => a.value = I),
              groups: h(se),
              "result-count": h(M),
              ready: h(w),
              searching: h(Kt),
              "can-recommend": h(J).length > 0,
              notice: h(Vt),
              disabled: re.value,
              "is-picked": Yt,
              "picked-elsewhere": Xt,
              onRecommend: h(Dt),
              onMatchCatalog: h(jt),
              onToggle: B[4] || (B[4] = (I) => ge(h(to)(r.value, h(Y)(I))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ge, s.value === "browse"]
          ]),
          c("div", Ps, [
            c("button", {
              type: "button",
              class: "obm-back",
              onClick: B[5] || (B[5] = (I) => h(t)("back", void 0))
            }, "‹ Back")
          ])
        ]),
        x(Cs, {
          included: Fe.value.map((I) => I.title),
          rows: $e.value,
          checking: !h(w),
          notice: h(v),
          running: re.value,
          interrupted: he.value && h(g),
          ledger: He.value,
          completed: He.value.filter((I) => I.status === "installed").length,
          total: He.value.length,
          action: qt.value,
          setups: h(T),
          "setup-error": h(je),
          "finishing-setups": h(R),
          "can-finish-setups": h(qe).length > 0,
          onAction: Gt,
          onOpenModules: h(Q).openModules,
          onFinishSetups: h(Ue)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "interrupted", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onOpenModules", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Ks as default
};
//# sourceMappingURL=OnboardRecommendations-G5Jdm-Kw.js.map
