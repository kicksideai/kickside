import { mergeProps as U, resolveDirective as yt, withDirectives as ue, openBlock as u, createBlock as $e, resolveDynamicComponent as Ye, withCtx as Ne, renderSlot as Le, normalizeClass as oe, createElementBlock as p, createElementVNode as c, createCommentVNode as x, defineComponent as Ce, unref as f, createVNode as L, Fragment as G, renderList as ee, createTextVNode as J, toDisplayString as k, ref as O, computed as C, useModel as ct, withKeys as Jt, withModifiers as en, vModelText as dt, normalizeStyle as wt, mergeModels as ut, watch as tn, onMounted as nn, onBeforeUnmount as on, vShow as Ue } from "vue";
import { Icon as M } from "@iconify/vue";
import { api as Xe } from "@wippy-fe/proxy";
import { B as Re, R as kt, c as ot, f as at, p as an, d as sn, Q as Pe, z as Me, s as $t, o as He, T as rn, C as ln, K as Ee, j as cn, V as bt, A as dn } from "./wc-runtime-D9o8nEJ7.js";
import { E as un, g as bn, i as fn, G as Ct, a as te, j as be, m as he, b as se, z as St, H as pn, s as hn, x as gn, w as mn, y as vn } from "./requiredSetup-QpdBD0J6.js";
var yn = {
  root: function(t) {
    var n = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, wn = Re.extend({
  name: "tab",
  classes: yn
}), kn = {
  name: "BaseTab",
  extends: ot,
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
  style: wn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, At = {
  name: "Tab",
  extends: kn,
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
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : Me(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? t : t.previousElementSibling;
      return o ? Pe(o, "data-p-disabled") || Pe(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : Me(o, '[data-pc-name="tab"]') : null;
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
      return U(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return at({
        active: this.active
      });
    }
  },
  directives: {
    ripple: kt
  }
};
function $n(e, t, n, o, a, s) {
  var r = yt("ripple");
  return e.asChild ? Le(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: oe(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : ue((u(), $e(Ye(e.as), U({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: Ne(function() {
      return [Le(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[r]]);
}
At.render = $n;
var Tt = {
  name: "ChevronLeftIcon",
  extends: $t
};
function Cn(e) {
  return xn(e) || Tn(e) || An(e) || Sn();
}
function Sn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function An(e, t) {
  if (e) {
    if (typeof e == "string") return Ze(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ze(e, t) : void 0;
  }
}
function Tn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function xn(e) {
  if (Array.isArray(e)) return Ze(e);
}
function Ze(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Ln(e, t, n, o, a, s) {
  return u(), p("svg", U({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Cn(t[0] || (t[0] = [c("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Tt.render = Ln;
var xt = {
  name: "ChevronRightIcon",
  extends: $t
};
function Bn(e) {
  return En(e) || Pn(e) || On(e) || In();
}
function In() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function On(e, t) {
  if (e) {
    if (typeof e == "string") return Je(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Je(e, t) : void 0;
  }
}
function Pn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function En(e) {
  if (Array.isArray(e)) return Je(e);
}
function Je(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, o = Array(t); n < t; n++) o[n] = e[n];
  return o;
}
function Nn(e, t, n, o, a, s) {
  return u(), p("svg", U({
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
xt.render = Nn;
var Mn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, _n = Re.extend({
  name: "tablist",
  classes: Mn
}), Rn = {
  name: "BaseTabList",
  extends: ot,
  props: {},
  style: _n,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Lt = {
  name: "TabList",
  extends: Rn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a - s, l = Math.max(r, 0);
      t.scrollLeft = bt(t) ? -1 * l : l;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), o = He(t) - n, a = Math.abs(t.scrollLeft), s = o * 0.8, r = a + s, l = t.scrollWidth - o, i = Math.min(r, l);
      t.scrollLeft = bt(t) ? -1 * i : i;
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
      var n = this.$refs.content, o = Me(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var s = Me(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = ln(s) + "px", o.style.top = Ee(s).top - Ee(a).top + "px") : (o.style.width = cn(s) + "px", o.style.left = Ee(s).left - Ee(a).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, o = t.content, a = o.scrollTop, s = o.scrollWidth, r = o.scrollHeight, l = o.offsetWidth, i = o.offsetHeight, d = Math.abs(o.scrollLeft), b = [He(o), rn(o)], g = b[0], m = b[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = a !== 0, this.isNextButtonEnabled = n.offsetHeight >= i && parseInt(a) !== r - m) : (this.isPrevButtonEnabled = d !== 0, this.isNextButtonEnabled = n.offsetWidth >= l && parseInt(d) !== s - g);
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
      return at({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Tt,
    ChevronRightIcon: xt
  },
  directives: {
    ripple: kt
  }
}, zn = ["data-p"], Fn = ["aria-label", "tabindex"], Kn = ["data-p"], Vn = ["aria-orientation"], qn = ["aria-label", "tabindex"];
function Dn(e, t, n, o, a, s) {
  var r = yt("ripple");
  return u(), p("div", U({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && a.isPrevButtonEnabled ? ue((u(), p("button", U({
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
  }), [(u(), $e(Ye(s.templates.previcon || "ChevronLeftIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Fn)), [[r]]) : x("", !0), c("div", U({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [c("div", U({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [Le(e.$slots, "default"), c("span", U({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Vn)], 16, Kn), s.showNavigators && a.isNextButtonEnabled ? ue((u(), p("button", U({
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
  }), [(u(), $e(Ye(s.templates.nexticon || "ChevronRightIcon"), U({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, qn)), [[r]]) : x("", !0)], 16, zn);
}
Lt.render = Dn;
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
`, Wn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Un = Re.extend({
  name: "tabs",
  style: jn,
  classes: Wn
}), Hn = {
  name: "BaseTabs",
  extends: ot,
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
}, Bt = {
  name: "Tabs",
  extends: Hn,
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
function Gn(e, t, n, o, a, s) {
  return u(), p("div", U({
    class: e.cx("root")
  }, e.ptmi("root")), [Le(e.$slots, "default")], 16);
}
Bt.render = Gn;
const Qn = {
  key: 0,
  class: "kx-system-tab-count"
}, Yn = /* @__PURE__ */ Ce({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (u(), $e(f(Bt), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: Ne(() => [
        L(f(Lt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: Ne(() => [
            (u(!0), p(G, null, ee(e.items, (o) => (u(), $e(f(At), U({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: Ne(() => [
                J(k(o.label), 1),
                o.count !== void 0 ? (u(), p("b", Qn, k(o.count), 1)) : x("", !0)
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
}), Xn = () => dn(), Q = (e) => e.trim().toLowerCase();
function st(e, t) {
  return e.includes(t) ? e.filter((n) => n !== t) : [...e, t];
}
function It() {
  return { offers: [], addons: {}, choices: {}, connections: [], extras: [] };
}
function Zn(e) {
  return {
    ...It(),
    offers: e.filter((t) => t.placement === "offer" && t.selected).map((t) => t.id)
  };
}
function Jn(e, t) {
  return { ...e, offers: st(e.offers, t) };
}
function eo(e, t, n) {
  return {
    ...e,
    addons: { ...e.addons, [t]: st(e.addons[t] || [], Q(n)) }
  };
}
function to(e, t, n, o) {
  const a = { ...e.choices[t] || {} };
  return o ? a[n] = Q(o) : delete a[n], { ...e, choices: { ...e.choices, [t]: a } };
}
function no(e, t) {
  return { ...e, connections: st(e.connections, Q(t)) };
}
function oo(e, t) {
  const n = t.trim(), o = e.extras.some((a) => Q(a) === Q(n));
  return {
    ...e,
    extras: o ? e.extras.filter((a) => Q(a) !== Q(n)) : [...e.extras, n]
  };
}
function ao(e, t) {
  const n = [...e.extras], o = new Set(n.map(Q));
  for (const a of t) {
    const s = a.trim();
    !s || o.has(Q(s)) || (o.add(Q(s)), n.push(s));
  }
  return { ...e, extras: n };
}
function Ot(e, t) {
  if (!e.needsModel || t[e.needsModel] === !0) return { available: !0 };
  const n = t[e.needsModel], o = n === void 0 ? "checking" : n === null ? "unchecked" : "missing";
  return { available: !1, capability: e.needsModel, reason: o };
}
function Pt(e, t, n) {
  return (e.addons[t] || []).includes(Q(n));
}
function et(e, t, n) {
  return e.choices[t]?.[n] || null;
}
function ze(e, t) {
  return e.known && e.keys.has(Q(t));
}
function so(e, t, n) {
  return e.packages.length && e.packages.every((o) => ze(n, o.component)) ? "installed" : t.offers.includes(e.id) ? "selected" : "add";
}
function io(e, t, n, o) {
  const a = [], s = /* @__PURE__ */ new Set(), r = (i) => {
    const d = Q(i.component);
    !d || s.has(d) || ze(n, i.component) || (s.add(d), a.push(i));
  }, l = (i, d, b) => ({ component: i.component, ...i.title ? { title: i.title } : {}, ...i.parameters?.length ? { parameters: i.parameters } : {}, source: d, profile: b });
  if (n.known) {
    for (const i of e)
      if (i.placement === "included")
        for (const d of i.packages) r(l(d, "included", i.id));
  }
  for (const i of e)
    if (!(i.placement !== "offer" || !t.offers.includes(i.id))) {
      for (const d of i.packages) r(l(d, "offer", i.id));
      for (const d of i.addons)
        Pt(t, i.id, d.component) && Ot(d, o).available && r(l(d, "addon", i.id));
      for (const d of i.chooseOne) {
        const b = et(t, i.id, d.id), g = d.options.find((m) => Q(m.component) === b);
        g && r(l(g, "choice", i.id));
      }
    }
  for (const i of e)
    if (i.placement === "connection")
      for (const d of i.packages)
        t.connections.includes(Q(d.component)) && r(l(d, "connection", i.id));
  for (const i of t.extras) r({ component: i, source: "extra" });
  return a;
}
function ro(e, t) {
  return e.filter((n) => n.placement === "offer" && t.offers.includes(n.id) || n.placement === "connection" && n.packages.some((o) => t.connections.includes(Q(o.component)))).map((n) => n.id);
}
function lo(e) {
  return new Set(e.filter((t) => t.placement === "administrator").flatMap((t) => t.packages.map((n) => Q(n.component))));
}
function co({ hub: e, installed: t, installedCount: n, error: o, selectableCandidates: a, candidateKey: s, candidateById: r, queuedLabel: l, profileParameters: i, loadInstalled: d, apiMessage: b }) {
  const g = O([]), m = O(!1), h = O(0), y = O(0), B = O([]), Z = /* @__PURE__ */ new Map();
  function ae(A) {
    return g.value.some((I) => I.toLowerCase() === s(A));
  }
  function re(A) {
    const I = te(A).trim(), _ = I.toLowerCase();
    !I || !r(I) || m.value || (g.value = ae(A) ? g.value.filter((F) => F.toLowerCase() !== _) : [...g.value, I], E());
  }
  function le(A) {
    const I = [...g.value], _ = new Set(I.map((F) => F.toLowerCase()));
    for (const F of A) {
      const P = r(F);
      if (!P) continue;
      const D = te(P).trim(), Y = D.toLowerCase();
      !D || _.has(Y) || (_.add(Y), I.push(D));
    }
    g.value = I, E();
  }
  function E() {
    h.value = 0, y.value = 0, B.value = [];
  }
  function R(A, I, _) {
    const F = A.toLowerCase();
    B.value = B.value.map((P) => P.component.toLowerCase() === F ? { ...P, status: I, message: _ } : P);
  }
  function V() {
    B.value.length && (B.value = B.value.map((A) => t.value.has(A.component.toLowerCase()) && !Z.has(A.component.toLowerCase()) ? { ...A, status: "installed" } : A), h.value = B.value.filter((A) => A.status === "installed").length);
  }
  async function q() {
    if (m.value || !g.value.length) return;
    m.value = !0, o.value = "";
    try {
      if (await d(), V(), A(), !g.value.length) return;
      (!y.value || !B.value.length) && (h.value = 0, y.value = g.value.length, B.value = g.value.map((P) => ({
        component: P,
        label: l(P),
        status: "pending"
      })));
      const I = [...g.value], _ = [];
      let F = !1;
      g.value = [];
      for (const P of I) {
        R(P, "installing");
        try {
          const D = P.toLowerCase();
          let Y = Z.get(D);
          if (!t.value.has(D) || !Y) {
            const me = i(P), ce = {
              component: P,
              migration_policy: "up",
              ...me?.length ? { parameters: me } : {}
            }, H = Date.now() + 15e3;
            for (; !(await e.securityProjectionStatus()).current; ) {
              const fe = H - Date.now();
              if (fe <= 0) throw new Error("Security permissions do not become current after installation.");
              await new Promise((Se) => setTimeout(Se, Math.min(250, fe)));
            }
            const ie = await e.planInstall(ce);
            Y = un(ie.requirements || []);
            const de = bn(ie);
            if (de) throw new Error(de);
            Y.length && Z.set(D, Y), await fn(e, ie);
          }
          await Ct(e, Y), Z.delete(D);
        } catch (D) {
          const Y = b(D, "Install failed.");
          R(P, "failed", Y), _.push(P);
          continue;
        }
        R(P, "installed"), n.value++, h.value++, window.dispatchEvent(new CustomEvent("kickside:modules-changed")), window.dispatchEvent(new CustomEvent("kickside:nav-changed"));
        try {
          await d(), V();
        } catch {
          F = !0;
        }
      }
      g.value = _, _.length ? o.value = `${_.length} package${_.length === 1 ? "" : "s"} could not be installed. Review the failed item${_.length === 1 ? "" : "s"} below and retry.` : F && (o.value = "Packages were installed, but the installed-module list could not be refreshed. Refresh the page before continuing.");
    } catch (I) {
      o.value = b(I, "Could not refresh installed modules before starting the queue.");
    } finally {
      m.value = !1;
    }
    function A() {
      const I = new Set(a().map(s));
      g.value = g.value.filter((_, F, P) => {
        const D = _.toLowerCase();
        return (I.has(D) || Z.has(D)) && P.findIndex((Y) => Y.toLowerCase() === D) === F;
      });
    }
  }
  return { queue: g, advancing: m, queueCompleted: h, queueTotal: y, queueLedger: B, toggleQueued: re, addQueued: le, isQueued: ae, resetRunProgress: E, setLedgerStatus: R, reconcileLedgerWithInstalled: V, startQueue: q };
}
const uo = [
  { id: "connections", label: "Connect services", terms: ["connection", "integration", "oauth", "provider"] },
  { id: "automation", label: "Build automations", terms: ["automation", "workflow", "sync", "webhook"] },
  { id: "knowledge", label: "Give agents knowledge", terms: ["knowledge", "documents", "search", "memory"] },
  { id: "analysis", label: "Analyze data", terms: ["analysis", "data", "statistics", "reporting"] },
  { id: "crm", label: "Manage customer data", terms: ["crm", "contacts", "customers", "sales"] },
  { id: "agents", label: "Add agent capabilities", terms: ["agents", "tools", "skills", "mcp"] }
], tt = "kickside", bo = 60, Et = 100, fo = 240, po = 8, ho = 48, go = 80, mo = /* @__PURE__ */ new Set([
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
function K(e) {
  return typeof e == "string" ? e.trim() : "";
}
function xe(e, t) {
  return K(e).slice(0, t);
}
function vo(e) {
  return e.slice(0, bo).map((t) => ({
    component: te(t).trim(),
    title: xe(se(t), Et),
    description: xe(t.description, fo),
    keywords: (t.keywords || []).slice(0, po).map((n) => xe(String(n), ho)).filter(Boolean)
  })).filter((t) => t.component);
}
function yo(e, t, n) {
  const o = /* @__PURE__ */ new Map();
  for (const l of n) {
    const i = xe(se(l), Et);
    if (i)
      for (const d of be(l)) o.has(d) || o.set(d, i);
  }
  const a = /* @__PURE__ */ new Map(), s = (l, i, d) => {
    const b = K(l), g = b.toLowerCase();
    if (!b) return;
    const m = o.get(g), h = xe(i, 48), y = a.get(g);
    a.set(g, {
      component: b,
      ...m && m.toLowerCase() !== g || y?.title ? { title: m || y?.title } : {},
      ...h || y?.version ? { version: h || y?.version } : {},
      relationship: d === "root" || y?.relationship === "root" ? "root" : "transitive"
    });
  }, r = /* @__PURE__ */ new Set();
  for (const l of e) {
    if (l.installed === !1) {
      for (const i of be(l)) r.add(i);
      continue;
    }
    s(l.component, l.version, l.is_root === !1 ? "transitive" : "root");
  }
  for (const l of t) {
    const i = be({ module: l.name, name: l.name });
    if (l.installed === !1 || i.some((b) => r.has(b))) continue;
    const d = l.used_by_count ?? l.used_by?.length ?? 0;
    l.is_root !== !0 && l.transitive === !0 && d === 0 || s(
      l.name,
      l.version,
      l.is_root === !0 || l.transitive === !1 ? "root" : "transitive"
    );
  }
  return Array.from(a.values()).sort((l, i) => +(l.relationship === "transitive") - +(i.relationship === "transitive") || X(l.component, i.component)).slice(0, go);
}
function X(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function ke(e) {
  const t = K(e.org);
  if (t) return t;
  if (typeof e.organization == "string") return e.organization.trim();
  if (e.organization && typeof e.organization == "object") {
    const o = e.organization;
    return K(o.slug) || K(o.name);
  }
  const n = te(e);
  return n.includes("/") ? n.split("/")[0] : "";
}
function wo(e) {
  return he(e) || ke(e).toLowerCase() === tt;
}
function ft(e, t) {
  const n = /* @__PURE__ */ new Set();
  for (const a of e.toLowerCase().match(/[a-z0-9][a-z0-9_-]{2,}/g) || [])
    mo.has(a) || n.add(a);
  const o = new Set(Array.from(t, (a) => String(a)));
  for (const a of uo)
    if (o.has(a.id))
      for (const s of a.terms) n.add(s);
  return Array.from(n);
}
function Nt(e) {
  return {
    component: te(e).toLowerCase(),
    title: se(e).toLowerCase(),
    description: K(e.description).toLowerCase(),
    keywords: new Set((e.keywords || []).map((t) => String(t).trim().toLowerCase()).filter(Boolean))
  };
}
function ko(e, t) {
  if (t.length === 0) return 1;
  const n = Nt(e);
  let o = 0;
  for (const a of t)
    n.keywords.has(a) && (o += 40), n.component.split(/[^a-z0-9]+/).includes(a) ? o += 28 : n.component.includes(a) && (o += 12), n.title.split(/[^a-z0-9]+/).includes(a) ? o += 24 : n.title.includes(a) && (o += 10), n.description.includes(a) && (o += 5);
  return o;
}
function $o(e, t = []) {
  const n = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = be(a);
    if (a.installed === !1) {
      for (const r of s) o.add(r);
      continue;
    }
    for (const r of s) n.add(r);
  }
  for (const a of t) {
    if (a.installed === !1) continue;
    const s = be({ module: a.name, name: a.name });
    if (!s.some((r) => o.has(r)))
      for (const r of s) n.add(r);
  }
  return n;
}
function Co(e, t) {
  const n = /* @__PURE__ */ new Map(), o = e.slice().sort((a, s) => {
    const r = be(a)[0] || "", l = be(s)[0] || "";
    return X(r, l) || Number(he(s)) - Number(he(a)) || X(ke(a), ke(s)) || X(se(a), se(s)) || X(K(a.description), K(s.description)) || X((a.keywords || []).map(String).sort(X).join("\0"), (s.keywords || []).map(String).sort(X).join("\0")) || _e(s.total_downloads) - _e(a.total_downloads) || X(K(a.type), K(s.type)) || X(K(a.latest_version), K(s.latest_version)) || X(K(a.id), K(s.id));
  });
  for (const a of o) {
    if (!St(a) || pn(a)) continue;
    const s = be(a), r = s[0];
    !r || s.some((l) => t.has(l)) || n.has(r) || n.set(r, a);
  }
  return Array.from(n.values());
}
function pt(e, t, n = 5) {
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
function ht(e, t) {
  const n = Nt(e);
  return t.some((o) => n.keywords.has(o) || n.component.includes(o) || n.title.includes(o));
}
function So(e, t, n = 3) {
  const o = [], a = /* @__PURE__ */ new Set(), r = e.flatMap((l) => l.modules).some((l) => ht(l, t));
  for (const l of e)
    for (const i of l.modules) {
      if (r && !ht(i, t)) continue;
      const d = te(i).trim(), b = d.toLowerCase();
      if (!(!d || a.has(b)) && (a.add(b), o.push(d), o.length >= n))
        return o;
    }
  return o;
}
function Ge(e, t) {
  return e.map((n) => ({ module: n, score: ko(n, t) })).filter((n) => t.length === 0 || n.score > 0).sort((n, o) => o.score - n.score || _e(o.module.total_downloads) - _e(n.module.total_downloads) || X(se(n.module), se(o.module)) || X(te(n.module), te(o.module))).map((n) => n.module);
}
function _e(e) {
  const t = Number(e);
  return Number.isFinite(t) ? t : 0;
}
function Qe(e, t, n) {
  const o = e.filter((d) => !he(d)), a = Ge(
    o.filter((d) => ke(d).toLowerCase() === tt),
    t
  ), s = [];
  a.length && s.push({ id: "official", title: "Recommended by KickSide", modules: a, private: !1 });
  const r = /* @__PURE__ */ new Map(), l = n.slice().sort((d, b) => X(K(d.name), K(b.name)) || X(K(d.display_name), K(b.display_name)));
  for (const d of l) {
    const b = K(d.name).toLowerCase();
    b && !r.has(b) && r.set(b, d);
  }
  for (const [d, b] of Array.from(r.entries()).sort(([g], [m]) => X(g, m))) {
    const g = Ge(
      e.filter((m) => he(m) && ke(m).toLowerCase() === d),
      t
    );
    g.length && s.push({
      id: `private:${d}`,
      title: `Private modules from ${K(b.display_name) || K(b.name)}`,
      modules: g,
      private: !0
    });
  }
  const i = Ge(
    o.filter((d) => ke(d).toLowerCase() !== tt),
    t
  );
  return i.length && s.push({ id: "community", title: "Other available modules", modules: i, private: !1 }), s;
}
const Mt = "kickside.hub:onboarding_profile", Ao = /^[a-z0-9][a-z0-9._-]*\/[a-z0-9][a-z0-9._-]*$/i, _t = /^[a-z0-9][a-z0-9._-]*$/i, To = /* @__PURE__ */ new Set(["offer", "included", "connection", "administrator"]);
function ge(e) {
  return e && typeof e == "object" && !Array.isArray(e) ? e : {};
}
function W(e, t) {
  return typeof e == "string" ? e.trim().slice(0, t) : "";
}
function pe(e, t) {
  const n = e.trim().toLowerCase(), o = t.trim().toLowerCase();
  return n < o ? -1 : n > o ? 1 : 0;
}
function xo(e) {
  const t = ge(e);
  return { ...ge(t.data), ...t };
}
function Lo(e) {
  if (typeof e == "boolean") return e;
  if (typeof e == "number") return Number.isFinite(e) ? e : null;
  if (Array.isArray(e)) return e;
  if (e && typeof e == "object") return ge(e);
  const t = W(e, 500);
  return t || null;
}
function Bo(e) {
  if (!Array.isArray(e)) return [];
  const t = [], n = /* @__PURE__ */ new Set();
  for (const o of e) {
    const a = ge(o), s = W(a.name, 200), r = Lo(a.value);
    !s || r === null || n.has(s) || (n.add(s), t.push({ name: s, value: r }));
  }
  return t;
}
function Io(e) {
  const t = typeof e == "string" ? { component: e } : ge(e), n = W(t.component, 200);
  if (!Ao.test(n)) return null;
  const o = W(t.title, 100), a = W(t.description, 200), s = W(t.needs_model, 40), r = Bo(t.parameters);
  return {
    component: n,
    ...o ? { title: o } : {},
    ...a ? { description: a } : {},
    ...r.length ? { parameters: r } : {},
    ..._t.test(s) ? { needsModel: s } : {}
  };
}
function nt(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [];
  for (const o of e) {
    const a = Io(o), s = a?.component.toLowerCase();
    !a || !s || t.has(s) || (t.add(s), n.push(a));
  }
  return n;
}
function Rt(e) {
  return e.map(({ needsModel: t, ...n }) => n);
}
function Oo(e, t) {
  if (!Array.isArray(e)) return [];
  const n = [], o = /* @__PURE__ */ new Set();
  for (const a of e) {
    const s = ge(a), r = W(s.id, 80), l = W(s.title, 100);
    if (!_t.test(r) || !l || o.has(r)) continue;
    const i = Rt(nt(s.options, t));
    i.length < 2 || (o.add(r), n.push({ id: r, title: l, description: W(s.description, 200), options: i }));
  }
  return n;
}
function Po(e) {
  if (W(e.within, 80)) return "within";
  const t = W(e.placement, 40);
  return To.has(t) ? t : "offer";
}
function gt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((n) => n.options)].map((n) => `${n.component}\0${n.title || ""}\0${JSON.stringify(n.parameters || [])}`).join("");
}
function Eo(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const o of e) {
    const a = xo(o), s = ge(a.meta);
    if (s.type !== Mt || s.private === !0 || a.enabled === !1) continue;
    const r = W(a.profile, 80) || W(a.key, 80) || W(a.id, 160), l = W(a.title, 100);
    if (!r || !l) continue;
    const i = Po(a), d = /* @__PURE__ */ new Set(), b = Rt(nt(a.packages, d)), g = i === "offer", m = W(a.within, 80);
    t.push({
      id: r,
      title: l,
      description: W(a.description, 280),
      icon: W(a.icon, 100) || "tabler:packages",
      order: Number.isFinite(Number(a.order)) ? Number(a.order) : 500,
      placement: i,
      ...m ? { within: m } : {},
      group: W(a.group, 80) || l,
      needsAccount: a.needs_account === !0,
      selected: g && a.selected === !0,
      publicOnly: a.public_only === !0,
      packages: b,
      addons: g ? nt(a.addons, d) : [],
      chooseOne: g ? Oo(a.choose_one, d) : []
    });
  }
  t.sort((o, a) => pe(o.id, a.id) || o.order - a.order || pe(o.title, a.title) || pe(o.description, a.description) || pe(o.placement, a.placement) || Number(a.selected) - Number(o.selected) || pe(gt(o), gt(a)));
  const n = /* @__PURE__ */ new Map();
  for (const o of t) {
    const a = o.id.toLowerCase();
    n.has(a) || n.set(a, o);
  }
  return Array.from(n.values()).sort((o, a) => o.order - a.order || pe(o.title, a.title) || pe(o.id, a.id));
}
function mt(e) {
  return [...e.packages, ...e.addons, ...e.chooseOne.flatMap((t) => t.options)];
}
const vt = 100;
function No({ hub: e, prompt: t, browseQuery: n }) {
  const o = O(!0), a = O(""), s = O(""), r = O(!1), l = O(""), i = O(!1), d = O([]), b = O([]), g = O(/* @__PURE__ */ new Set()), m = O([]), h = O([]), y = O([]), B = O(0);
  let Z = Promise.resolve();
  const ae = C(() => ft(t.value, /* @__PURE__ */ new Set())), re = C(() => ft(n.value, /* @__PURE__ */ new Set())), le = C(() => lo(d.value)), E = C(() => {
    const v = /* @__PURE__ */ new Map();
    for (const $ of d.value)
      if ($.placement !== "administrator")
        for (const S of mt($)) {
          const T = S.component.toLowerCase();
          v.set(T, v.get(T) || !1 || $.publicOnly);
        }
    return v;
  }), R = C(() => Co(b.value, g.value).filter((v) => wo(v) && !le.value.has(H(v)))), V = C(() => new Set(R.value.map(H))), q = C(() => new Set(b.value.filter((v) => v.visibility === "public" && !he(v) && St(v) && (!v.status || v.status === "published") && !!v.latest_version).map(H))), A = C(() => b.value.filter((v) => {
    const $ = H(v);
    return le.value.has($) ? !1 : E.value.has($) ? !E.value.get($) || q.value.has($) : V.value.has($);
  })), I = C(() => new Set(A.value.map(H))), _ = C(() => Qe(R.value, [], y.value)), F = C(() => Qe(R.value, ae.value, y.value)), P = C(() => Qe(R.value, re.value, y.value)), D = C(() => P.value.reduce((v, $) => v + $.modules.length, 0)), Y = C(() => yo(
    m.value,
    h.value,
    b.value
  )), me = C(() => ({ known: i.value, keys: g.value }));
  function ce(v, $) {
    const S = v?.response?.data;
    return typeof S?.error == "string" && S.error ? S.error : v instanceof Error && v.message ? v.message : $;
  }
  function H(v) {
    return te(v).toLowerCase();
  }
  function ie(v) {
    const $ = v.toLowerCase();
    return A.value.find((S) => H(S) === $) || null;
  }
  function de(v) {
    const $ = v.toLowerCase();
    for (const S of d.value) {
      const T = mt(S).find((j) => j.component.toLowerCase() === $);
      if (T?.title) return T.title;
    }
    return "";
  }
  function fe(v) {
    const $ = de(v);
    if ($) return $;
    const S = ie(v);
    return S ? se(S) : v.split("/").pop() || v;
  }
  function Se(v) {
    const $ = v.toLowerCase();
    return i.value && g.value.has($) ? "available" : r.value ? I.value.has($) ? "available" : "unavailable" : "checking";
  }
  function ve(v) {
    const $ = new Map(b.value.map((S) => [H(S), S]));
    for (const S of v) {
      const T = H(S);
      T && !$.has(T) && $.set(T, S);
    }
    b.value = Array.from($.values());
  }
  async function ye() {
    const v = await e.listDependencies({ includeEntries: !1, includeMigrations: !1 });
    m.value = v.dependencies || [], h.value = v.modules || [], g.value = $o(
      v.dependencies || [],
      v.modules || []
    ), i.value = !0;
  }
  async function Ae() {
    const v = [];
    for (let $ = 0; ; $ += vt) {
      const { data: S } = await Xe.get("/api/v1/keeper/registry/entries", {
        params: { kind: "registry.entry", "meta.type": Mt, limit: vt, offset: $ }
      });
      for (const T of Array.isArray(S?.entries) ? S.entries : []) {
        const j = T && typeof T == "object" ? T.id : void 0;
        typeof j == "string" && j && v.push(j);
      }
      if (S?.has_more !== !0) return v;
    }
  }
  async function Fe() {
    try {
      const v = await Ae(), $ = [], S = await Promise.all(v.map(async (T) => {
        try {
          const { data: j } = await Xe.get("/api/v1/keeper/registry/entry", { params: { id: T } });
          if (j?.entry) return j.entry;
        } catch {
        }
        return $.push(T), null;
      }));
      d.value = Eo(S.filter(Boolean)), $.length ? a.value = `Some setup offers could not be read: ${$.sort().join(", ")}.` : a.value = d.value.length ? "" : "No setup offers are declared. You can still browse the catalog.";
    } catch (v) {
      d.value = [], a.value = ce(v, "Setup offers could not be loaded. You can still browse the catalog.");
    }
  }
  async function Ke(v) {
    y.value = v.authenticated && v.expired !== !0 ? v.orgs || [] : [];
    const $ = await Promise.all(y.value.map((S) => String(S.name || "").trim()).filter(Boolean).map((S) => e.fetchAllByKeyword(S).catch(() => [])));
    for (const S of $) ve(S);
  }
  async function Te() {
    const v = new Set(b.value.map(H)), $ = [];
    for (const [T, j] of E.value)
      (j ? !q.value.has(T) : !v.has(T)) && $.push([T, j]);
    const S = await Promise.all($.map(([T, j]) => {
      const qe = T.split("/").pop() || T;
      return e.browseModules({ query: qe, pageSize: 100, ...j ? { visibility: "public" } : {} }).then((De) => (De.items || []).filter((je) => H(je) === T)).catch(() => []);
    }));
    for (const T of S) ve(T);
  }
  async function ne(v, $) {
    ve(await v), await Ke(await $), await Te();
  }
  async function Ve() {
    o.value = !0, r.value = !1, l.value = "", b.value = [];
    const v = e.fetchAllByKeyword(["kickside", "kickside-plugin"]), $ = e.authStatus().catch(() => ({ success: !0, authenticated: !1 })), S = ye().catch((j) => {
      l.value = ce(j, "Installed modules could not be read.");
    }), T = Fe().finally(() => {
      o.value = !1;
    });
    Z = Promise.all([T, S]).then(() => ne(v, $)).catch((j) => {
      l.value = ce(j, "The Hub catalog could not be read.");
    }).finally(() => {
      r.value = !0;
    }), await T;
  }
  function Be() {
    return Z;
  }
  return {
    profilesLoading: o,
    profileError: a,
    error: s,
    catalogReady: r,
    catalogError: l,
    installedKnown: i,
    profiles: d,
    candidates: b,
    installed: g,
    installedState: me,
    installedDependencies: m,
    installedModules: h,
    organizations: y,
    installedCount: B,
    tokens: ae,
    browseTokens: re,
    available: R,
    selectableCandidates: A,
    catalogGroups: _,
    matchingGroups: F,
    browseGroups: P,
    browseResultCount: D,
    workspaceComponents: Y,
    apiMessage: ce,
    candidateKey: H,
    candidateById: ie,
    queuedLabel: fe,
    availability: Se,
    mergeCandidates: ve,
    loadInstalled: ye,
    load: Ve,
    whenCatalogReady: Be
  };
}
function Mo({ hub: e, emit: t, prompt: n, tokens: o, catalogGroups: a, matchingGroups: s, workspaceComponents: r, mergeCandidates: l, addQueued: i, apiMessage: d, error: b }) {
  const g = O(!1), m = O(null);
  let h = null;
  async function y() {
    if (g.value) return;
    const E = o.value.slice(0, 6);
    if (E.length) {
      g.value = !0, b.value = "";
      try {
        const R = await Promise.all(E.map((A) => e.browseModules({ query: A, pageSize: 100 }).then((I) => I.items || []).catch(() => [])));
        for (const A of R) l(A);
        const V = a.value.flatMap((A) => A.modules), q = await ae(V);
        if (q.status !== "success") {
          m.value = {
            tone: "warning",
            message: q.message || "AI recommendations are unavailable. You can match the live catalog or browse packages."
          };
          return;
        }
        if (!q.ids.length) {
          m.value = { tone: "info", message: "AI did not find a suitable package in the live catalog." };
          return;
        }
        i(q.ids), m.value = {
          tone: "success",
          message: `${q.ids.length} package${q.ids.length === 1 ? "" : "s"} added to your selection. Review the list, then install when ready.`
        };
      } catch (R) {
        m.value = { tone: "warning", message: d(R, "AI recommendations are unavailable.") };
      } finally {
        g.value = !1;
      }
    }
  }
  function B() {
    return n.value.trim();
  }
  function Z(E, R) {
    if (Array.isArray(E)) return { status: "success", ids: pt(E, R) };
    if (!E || typeof E != "object") return { status: "error", ids: [], message: "The recommendation service returned an invalid response." };
    const V = E;
    if (V.success === !0) return { status: "success", ids: pt(V.component_ids, R) };
    const q = typeof V.error == "string" && V.error.trim() ? V.error.trim() : "AI recommendations are unavailable.";
    return { status: V.code === "MODEL_UNAVAILABLE" ? "unavailable" : "error", ids: [], message: q };
  }
  async function ae(E) {
    const R = vo(E), V = R.map((A) => A.component);
    if (!V.length) return { status: "error", ids: [], message: "No installable catalog packages are available." };
    h && h.abort();
    const q = new AbortController();
    return h = q, new Promise((A) => {
      let I = !1, _ = !1;
      const F = (D) => {
        I || (I = !0, clearTimeout(P), h === q && (h = null), A(Z(D, V)));
      }, P = setTimeout(() => {
        q.abort(), F({ success: !1, code: "TIMEOUT", error: "AI recommendations timed out." });
      }, 8e3);
      t("instrumentRecommendations", {
        need: B(),
        candidate_ids: [...V],
        candidates: R,
        workspace_context: { configured_components: r.value },
        signal: q.signal,
        accept: () => {
          I || (_ = !0);
        },
        respond: F
      }), _ || F({ success: !1, code: "MODEL_UNAVAILABLE", error: "No configured AI model is available for this onboarding session." });
    });
  }
  function re() {
    const E = So(s.value, o.value);
    if (!E.length) {
      m.value = { tone: "info", message: "No catalog packages matched. Try another description or browse packages." };
      return;
    }
    i(E), m.value = {
      tone: "info",
      message: `${E.length} package${E.length === 1 ? "" : "s"} matched from catalog metadata and added to your selection.`
    };
  }
  function le() {
    h?.abort(), h = null;
  }
  return { searching: g, recommendationNotice: m, recommend: y, matchCatalog: re, abort: le };
}
const _o = 8e3;
function Ro(e) {
  const t = O({});
  let n = null;
  function o(r, l) {
    const i = l && typeof l == "object" && !Array.isArray(l) ? l : {};
    t.value = Object.fromEntries(r.map((d) => {
      const b = Object.hasOwn(i, d) ? i[d] : null;
      return [d, typeof b == "boolean" ? b : null];
    }));
  }
  function a(r) {
    const l = Array.from(new Set(r.filter(Boolean)));
    if (!l.length) return;
    n?.abort();
    const i = new AbortController();
    n = i;
    let d = !1, b = !1;
    const g = (h) => {
      d || i.signal.aborted || n !== i || (d = !0, clearTimeout(m), o(l, h));
    }, m = setTimeout(() => {
      g({}), i.abort();
    }, _o);
    i.signal.addEventListener("abort", () => clearTimeout(m), { once: !0 }), e("instrumentModelCapabilities", {
      capabilities: [...l],
      signal: i.signal,
      accept: () => {
        d || (b = !0);
      },
      respond: g
    }), b || g({});
  }
  function s() {
    n?.abort(), n = null;
  }
  return { capabilities: t, request: a, abort: s };
}
function zo(e, t) {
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
        await Ct(e, s.value);
      } catch (i) {
        a.value = `${t(i, "Required setup did not finish.")} Run the setup again, or continue and finish it later in Settings, Modules.`;
      }
      await r(), o.value = !1;
    }
  }
  return { pending: n, finishing: o, setupError: a, runnable: s, refreshSetups: r, finishSetups: l };
}
var Fo = `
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
`, Ko = {
  root: {
    position: "relative"
  }
}, Vo = {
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
}, qo = Re.extend({
  name: "toggleswitch",
  style: Fo,
  classes: Vo,
  inlineStyles: Ko
}), Do = {
  name: "BaseToggleSwitch",
  extends: hn,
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
  style: qo,
  provide: function() {
    return {
      $pcToggleSwitch: this,
      $parentInstance: this
    };
  }
}, zt = {
  name: "ToggleSwitch",
  extends: Do,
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
      return at({
        checked: this.checked,
        disabled: this.disabled,
        invalid: this.$invalid
      });
    }
  }
}, jo = ["data-p-checked", "data-p-disabled", "data-p"], Wo = ["id", "checked", "tabindex", "disabled", "readonly", "aria-checked", "aria-labelledby", "aria-label", "aria-invalid"], Uo = ["data-p"], Ho = ["data-p"];
function Go(e, t, n, o, a, s) {
  return u(), p("div", U({
    class: e.cx("root"),
    style: e.sx("root")
  }, s.getPTOptions("root"), {
    "data-p-checked": s.checked,
    "data-p-disabled": e.disabled,
    "data-p": s.dataP
  }), [c("input", U({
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
  }, s.getPTOptions("input")), null, 16, Wo), c("div", U({
    class: e.cx("slider")
  }, s.getPTOptions("slider"), {
    "data-p": s.dataP
  }), [c("div", U({
    class: e.cx("handle")
  }, s.getPTOptions("handle"), {
    "data-p": s.dataP
  }), [Le(e.$slots, "handle", {
    checked: s.checked
  })], 16, Ho)], 16, Uo)], 16, jo);
}
zt.render = Go;
const Qo = ["aria-pressed", "aria-controls", "disabled"], Yo = { class: "obm-offer-icon" }, Xo = { class: "obm-offer-copy" }, Zo = { class: "obm-offer-title" }, Jo = { class: "obm-offer-promise" }, ea = {
  key: 0,
  class: "obm-offer-hint"
}, ta = { class: "obm-offer-state" }, na = ["id"], oa = ["aria-label"], aa = { class: "obm-addon-copy" }, sa = { class: "obm-addon-title" }, ia = {
  key: 0,
  class: "obm-addon-desc"
}, ra = ["for"], la = { class: "obm-addon-title" }, ca = {
  key: 0,
  class: "obm-addon-desc"
}, da = ["id"], ua = { class: "obm-choice-title" }, ba = {
  key: 0,
  class: "obm-choice-desc"
}, fa = { class: "obm-choice-options" }, pa = ["name", "value", "checked", "disabled", "onChange"], ha = { key: 0 }, ga = { class: "obm-choice-option is-later" }, ma = ["name", "checked", "disabled", "onChange"], va = /* @__PURE__ */ Ce({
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
    const n = e, o = t, a = C(() => so(n.profile, n.selection, n.installed)), s = C(() => n.selection.offers.includes(n.profile.id)), r = C(() => n.profile.addons.length > 0 || n.profile.chooseOne.length > 0), l = C(() => ({ selected: "Selected", installed: "Installed", add: "Add" })[a.value]), i = C(() => ({
      selected: "tabler:circle-check-filled",
      installed: "tabler:circle-check",
      add: "tabler:circle-plus"
    })[a.value]), d = C(() => [
      ...n.profile.addons.map((m) => m.title || m.component),
      ...n.profile.chooseOne.map((m) => m.title)
    ].join(" · ")), b = C(() => `obm-offer-${n.profile.id}`);
    function g(m) {
      const h = Ot(m, n.capabilities);
      return h.available ? "" : h.reason === "checking" ? `Checking for a ${h.capability} model` : h.reason === "unchecked" ? `Could not check for a ${h.capability} model` : `Needs a ${h.capability} model`;
    }
    return (m, h) => (u(), p("li", {
      class: oe(["obm-offer", [`is-${a.value}`, { "is-open": s.value }]])
    }, [
      c("button", {
        type: "button",
        class: "obm-offer-head",
        "aria-pressed": s.value,
        "aria-controls": r.value && s.value ? b.value : void 0,
        disabled: e.disabled,
        onClick: h[0] || (h[0] = (y) => o("toggle"))
      }, [
        c("span", Yo, [
          L(f(M), {
            icon: e.profile.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ]),
        c("span", Xo, [
          c("span", Zo, k(e.profile.title), 1),
          c("span", Jo, k(e.profile.description), 1),
          r.value && !s.value ? (u(), p("span", ea, "Optional: " + k(d.value), 1)) : x("", !0)
        ]),
        c("span", ta, [
          L(f(M), {
            icon: i.value,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + k(l.value), 1)
        ])
      ], 8, Qo),
      r.value && s.value ? (u(), p("div", {
        key: 0,
        id: b.value,
        class: "obm-offer-body"
      }, [
        e.profile.addons.length ? (u(), p("ul", {
          key: 0,
          class: "obm-addons",
          "aria-label": `${e.profile.title} add-ons`
        }, [
          (u(!0), p(G, null, ee(e.profile.addons, (y) => (u(), p("li", {
            key: y.component,
            class: "obm-addon"
          }, [
            f(ze)(e.installed, y.component) ? (u(), p(G, { key: 0 }, [
              c("span", aa, [
                c("span", sa, k(y.title || y.component), 1),
                y.description ? (u(), p("span", ia, k(y.description), 1)) : x("", !0)
              ]),
              h[1] || (h[1] = c("span", { class: "obm-tag is-installed kx-tag-sm" }, "Installed", -1))
            ], 64)) : (u(), p(G, { key: 1 }, [
              c("label", {
                class: "obm-addon-copy",
                for: `${b.value}-${y.component}`
              }, [
                c("span", la, k(y.title || y.component), 1),
                y.description ? (u(), p("span", ca, k(y.description), 1)) : x("", !0),
                g(y) ? (u(), p("span", {
                  key: 1,
                  id: `${b.value}-${y.component}-gate`,
                  class: "obm-tag is-gated kx-tag-sm"
                }, [
                  L(f(M), {
                    icon: "tabler:eye-off",
                    "aria-hidden": "true"
                  }),
                  J(" " + k(g(y)), 1)
                ], 8, da)) : x("", !0)
              ], 8, ra),
              L(f(zt), {
                "input-id": `${b.value}-${y.component}`,
                "model-value": f(Pt)(e.selection, e.profile.id, y.component) && !g(y),
                disabled: e.disabled || !!g(y),
                "aria-describedby": g(y) ? `${b.value}-${y.component}-gate` : void 0,
                "onUpdate:modelValue": (B) => o("addon", y.component)
              }, null, 8, ["input-id", "model-value", "disabled", "aria-describedby", "onUpdate:modelValue"])
            ], 64))
          ]))), 128))
        ], 8, oa)) : x("", !0),
        (u(!0), p(G, null, ee(e.profile.chooseOne, (y) => (u(), p("fieldset", {
          key: y.id,
          class: "obm-choice"
        }, [
          c("legend", null, [
            c("span", ua, k(y.title), 1),
            y.description ? (u(), p("span", ba, k(y.description), 1)) : x("", !0)
          ]),
          c("div", fa, [
            (u(!0), p(G, null, ee(y.options, (B) => (u(), p("label", {
              key: B.component,
              class: "obm-choice-option"
            }, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: B.component.toLowerCase(),
                checked: f(et)(e.selection, e.profile.id, y.id) === B.component.toLowerCase(),
                disabled: e.disabled,
                onChange: (Z) => o("choose", y.id, B.component)
              }, null, 40, pa),
              c("span", null, [
                J(k(B.title || B.component) + " ", 1),
                B.description ? (u(), p("small", ha, k(B.description), 1)) : x("", !0)
              ])
            ]))), 128)),
            c("label", ga, [
              c("input", {
                type: "radio",
                name: `${b.value}-${y.id}`,
                value: "",
                checked: !f(et)(e.selection, e.profile.id, y.id),
                disabled: e.disabled,
                onChange: (B) => o("choose", y.id, null)
              }, null, 40, ma),
              h[2] || (h[2] = c("span", null, "Choose later", -1))
            ])
          ])
        ]))), 128))
      ], 8, na)) : x("", !0)
    ], 2));
  }
}), ya = { class: "obm-connections" }, wa = { class: "obm-panel-intro" }, ka = ["aria-labelledby"], $a = ["id"], Ca = { class: "obm-apps" }, Sa = { class: "obm-app-copy" }, Aa = { class: "obm-app-title" }, Ta = {
  key: 0,
  class: "obm-app-desc"
}, xa = {
  key: 0,
  class: "obm-tag is-installed kx-tag-sm"
}, La = {
  key: 0,
  class: "obm-tag is-account kx-tag-sm"
}, Ba = ["aria-pressed", "aria-label", "disabled", "onClick"], Ia = /* @__PURE__ */ Ce({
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
        const i = r.find((d) => d.title === l.group);
        i ? (i.apps.push(...l.packages), i.needsAccount ||= l.needsAccount) : r.push({ title: l.group, icon: l.icon, needsAccount: l.needsAccount, apps: [...l.packages] });
      }
      return r;
    });
    function s(r) {
      return n.selection.connections.includes(r.toLowerCase());
    }
    return (r, l) => (u(), p("div", ya, [
      c("p", wa, [
        L(f(M), {
          icon: "tabler:plug",
          "aria-hidden": "true"
        }),
        l[0] || (l[0] = c("span", null, "Each app needs its own account. You connect it after you are in, from System → Modules. Pick any you want installed now.", -1))
      ]),
      (u(!0), p(G, null, ee(a.value, (i, d) => (u(), p("section", {
        key: i.title,
        class: "obm-connection-group",
        "aria-labelledby": `obm-group-${d}`
      }, [
        c("h3", {
          id: `obm-group-${d}`
        }, [
          L(f(M), {
            icon: i.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          J(" " + k(i.title), 1)
        ], 8, $a),
        c("ul", Ca, [
          (u(!0), p(G, null, ee(i.apps, (b) => (u(), p("li", {
            key: b.component,
            class: "obm-app"
          }, [
            c("span", Sa, [
              c("span", Aa, k(b.title || b.component), 1),
              b.description ? (u(), p("span", Ta, k(b.description), 1)) : x("", !0)
            ]),
            f(ze)(e.installed, b.component) ? (u(), p("span", xa, "Installed")) : (u(), p(G, { key: 1 }, [
              i.needsAccount ? (u(), p("span", La, "Needs an account")) : x("", !0),
              c("button", {
                type: "button",
                class: oe(["obm-app-add kx-btn sm", s(b.component) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": s(b.component),
                "aria-label": `${s(b.component) ? "Remove" : "Add"} ${b.title || b.component}`,
                disabled: e.disabled,
                onClick: (g) => o("toggle", b.component)
              }, [
                L(f(M), {
                  icon: s(b.component) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + k(s(b.component) ? "Added" : "Add"), 1)
              ], 10, Ba)
            ], 64))
          ]))), 128))
        ])
      ], 8, ka))), 128))
    ]));
  }
}), Oa = { class: "obm-browse" }, Pa = ["aria-busy"], Ea = { class: "obm-search" }, Na = ["disabled"], Ma = ["disabled"], _a = { class: "obm-browse-search" }, Ra = { class: "obm-browse-count" }, za = {
  key: 0,
  class: "obm-empty"
}, Fa = {
  key: 1,
  class: "obm-groups"
}, Ka = { class: "obm-group-head" }, Va = { class: "obm-package-list" }, qa = { class: "obm-package-icon" }, Da = { class: "obm-package-body" }, ja = { class: "obm-package-title" }, Wa = {
  key: 0,
  class: "obm-private"
}, Ua = ["aria-pressed", "aria-label", "disabled", "title", "onClick"], Ha = {
  key: 2,
  class: "obm-empty"
}, Ga = { key: 0 }, Qa = /* @__PURE__ */ Ce({
  __name: "OnboardBrowse",
  props: /* @__PURE__ */ ut({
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
  emits: /* @__PURE__ */ ut(["recommend", "matchCatalog", "toggle"], ["update:prompt", "update:query"]),
  setup(e, { emit: t }) {
    const n = ct(e, "prompt"), o = ct(e, "query"), a = t;
    return (s, r) => (u(), p("div", Oa, [
      c("div", {
        class: "obm-prompt",
        "aria-busy": e.searching
      }, [
        r[6] || (r[6] = c("label", { for: "obm-need" }, "Recommend packages", -1)),
        c("div", Ea, [
          L(f(M), {
            icon: "tabler:sparkles",
            "aria-hidden": "true"
          }),
          ue(c("input", {
            id: "obm-need",
            "onUpdate:modelValue": r[0] || (r[0] = (l) => n.value = l),
            placeholder: "Describe what this workspace should do",
            onKeydown: r[1] || (r[1] = Jt(en((l) => a("recommend"), ["prevent"]), ["enter"]))
          }, null, 544), [
            [dt, n.value]
          ]),
          c("button", {
            type: "button",
            class: "kx-btn kx-btn-primary sm",
            disabled: e.searching || !e.canRecommend || e.disabled,
            onClick: r[2] || (r[2] = (l) => a("recommend"))
          }, [
            L(f(M), {
              icon: e.searching ? "tabler:loader-2" : "tabler:sparkles",
              class: oe({ spin: e.searching }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + k(e.searching ? "Finding packages…" : "Recommend"), 1)
          ], 8, Na)
        ]),
        r[7] || (r[7] = c("span", null, "AI picks only from installable packages and adds them to your setup.", -1)),
        e.notice ? (u(), p("div", {
          key: 0,
          class: oe(["obm-recommendation-result", `is-${e.notice.tone}`]),
          role: "status"
        }, [
          c("span", null, k(e.notice.message), 1),
          e.notice.tone === "warning" ? (u(), p("button", {
            key: 0,
            type: "button",
            disabled: e.disabled,
            onClick: r[3] || (r[3] = (l) => a("matchCatalog"))
          }, "Match catalog instead", 8, Ma)) : x("", !0)
        ], 2)) : x("", !0)
      ], 8, Pa),
      c("div", _a, [
        L(f(M), {
          icon: "tabler:search",
          "aria-hidden": "true"
        }),
        ue(c("input", {
          "onUpdate:modelValue": r[4] || (r[4] = (l) => o.value = l),
          type: "search",
          placeholder: "Search packages",
          "aria-label": "Search available packages"
        }, null, 512), [
          [dt, o.value]
        ]),
        c("span", Ra, k(e.ready ? `${e.resultCount} available` : "Loading"), 1),
        o.value ? (u(), p("button", {
          key: 0,
          type: "button",
          "aria-label": "Clear package search",
          onClick: r[5] || (r[5] = (l) => o.value = "")
        }, [
          L(f(M), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ])) : x("", !0)
      ]),
      e.ready ? e.groups.length ? (u(), p("div", Fa, [
        (u(!0), p(G, null, ee(e.groups, (l) => (u(), p("section", {
          key: l.id,
          class: "obm-group"
        }, [
          c("div", Ka, [
            L(f(M), {
              icon: l.private ? "tabler:lock" : l.id === "official" ? "tabler:rosette-discount-check" : "tabler:packages",
              "aria-hidden": "true"
            }, null, 8, ["icon"]),
            c("h3", null, k(l.title), 1),
            c("span", null, k(l.modules.length), 1)
          ]),
          c("ul", Va, [
            (u(!0), p(G, null, ee(l.modules, (i) => (u(), p("li", {
              key: f(te)(i),
              class: "obm-package-row",
              style: wt({ "--module-accent": f(gn)(i) })
            }, [
              c("div", qa, [
                L(f(M), {
                  icon: f(mn)(i),
                  "aria-hidden": "true"
                }, null, 8, ["icon"])
              ]),
              c("div", Da, [
                c("div", ja, [
                  c("strong", null, k(f(se)(i)), 1),
                  f(he)(i) ? (u(), p("span", Wa, "private")) : x("", !0)
                ]),
                c("code", null, k(f(te)(i)), 1),
                c("p", null, k(i.description || "No description provided."), 1)
              ]),
              c("button", {
                type: "button",
                class: oe(["kx-btn sm", e.isPicked(i) ? "kx-btn-soft" : "kx-btn-ghost"]),
                "aria-pressed": e.isPicked(i),
                "aria-label": `${e.isPicked(i) ? "Remove" : "Add"} ${f(se)(i)}`,
                disabled: e.disabled || e.pickedElsewhere(i),
                title: e.pickedElsewhere(i) ? "Chosen on another tab. Change it there." : void 0,
                onClick: (d) => a("toggle", i)
              }, [
                L(f(M), {
                  icon: e.isPicked(i) ? "tabler:check" : "tabler:plus",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                J(" " + k(e.pickedElsewhere(i) ? "Selected" : e.isPicked(i) ? "Added" : "Add"), 1)
              ], 10, Ua)
            ], 4))), 128))
          ])
        ]))), 128))
      ])) : (u(), p("div", Ha, [
        L(f(M), {
          icon: "tabler:package-off",
          "aria-hidden": "true"
        }),
        c("strong", null, k(o.value ? "No packages match this search" : "Everything available is already installed"), 1),
        o.value ? (u(), p("span", Ga, "Try another name or clear the search.")) : x("", !0)
      ])) : (u(), p("div", za, [
        L(f(M), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-hidden": "true"
        }),
        r[8] || (r[8] = c("span", null, "Loading the Hub catalog", -1))
      ]))
    ]));
  }
}), Ya = { class: "obm-review-head" }, Xa = {
  class: "obm-review-summary",
  "aria-live": "polite"
}, Za = ["aria-expanded", "aria-label"], Ja = ["aria-valuenow"], es = {
  id: "obm-review-details",
  class: "obm-review-details"
}, ts = {
  key: 0,
  class: "obm-review-block",
  "aria-label": "Already included"
}, ns = { class: "obm-review-included" }, os = {
  key: 1,
  class: "obm-review-block",
  "aria-label": "Install progress"
}, as = { class: "obm-review-list" }, ss = { class: "obm-review-name" }, is = {
  key: 0,
  class: "obm-review-error"
}, rs = {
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
}, bs = { class: "obm-review-list" }, fs = { class: "obm-review-name" }, ps = {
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
}, Cs = /* @__PURE__ */ Ce({
  __name: "OnboardReview",
  props: {
    included: {},
    rows: {},
    checking: { type: Boolean },
    notice: {},
    running: { type: Boolean },
    ledger: {},
    completed: {},
    total: {},
    action: {},
    setups: {},
    setupError: {},
    finishingSetups: { type: Boolean },
    canFinishSetups: { type: Boolean }
  },
  emits: ["action", "finishSetups"],
  setup(e, { emit: t }) {
    const n = e, o = t, a = O(!1), s = C(() => n.rows.filter((g) => g.availability !== "unavailable")), r = C(() => n.rows.filter((g) => g.availability === "unavailable")), l = C(() => n.total ? Math.round(n.completed / n.total * 100) : 0), i = C(() => n.running || n.total ? `${n.completed} of ${n.total} installed` : s.value.length ? `${s.value.length} package${s.value.length === 1 ? "" : "s"} will install` : "Nothing new to install"), d = {
      pending: "tabler:clock",
      installing: "tabler:loader-2",
      installed: "tabler:circle-check-filled",
      failed: "tabler:alert-circle"
    }, b = {
      pending: "Waiting",
      installing: "Installing",
      installed: "Installed",
      failed: "Failed"
    };
    return (g, m) => (u(), p("aside", {
      class: oe(["obm-review", { "is-expanded": a.value }]),
      "aria-labelledby": "obm-review-title"
    }, [
      c("div", Ya, [
        m[3] || (m[3] = c("h2", { id: "obm-review-title" }, "Your setup", -1)),
        c("span", Xa, k(i.value), 1),
        c("button", {
          type: "button",
          class: "obm-review-toggle kx-iconbtn sm",
          "aria-expanded": a.value,
          "aria-controls": "obm-review-details",
          "aria-label": a.value ? "Hide setup details" : "Show setup details",
          onClick: m[0] || (m[0] = (h) => a.value = !a.value)
        }, [
          L(f(M), {
            icon: a.value ? "tabler:chevron-down" : "tabler:chevron-up",
            "aria-hidden": "true"
          }, null, 8, ["icon"])
        ], 8, Za)
      ]),
      e.running || e.total ? (u(), p("div", {
        key: 0,
        class: "obm-review-progress",
        role: "progressbar",
        "aria-label": "Package installation progress",
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-valuenow": l.value
      }, [
        c("span", {
          style: wt({ width: `${l.value}%` })
        }, null, 4)
      ], 8, Ja)) : x("", !0),
      c("div", es, [
        e.included.length ? (u(), p("section", ts, [
          m[4] || (m[4] = c("h3", null, "Already included", -1)),
          c("p", ns, k(e.included.join(", ")), 1)
        ])) : x("", !0),
        e.ledger.length ? (u(), p("section", os, [
          c("h3", null, k(e.running ? "Installing" : "Install results"), 1),
          c("ul", as, [
            (u(!0), p(G, null, ee(e.ledger, (h) => (u(), p("li", {
              key: h.component,
              class: oe(`is-${h.status}`)
            }, [
              L(f(M), {
                icon: d[h.status],
                class: oe({ spin: h.status === "installing" }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ss, [
                J(k(h.label) + " ", 1),
                h.message ? (u(), p("small", is, k(h.message), 1)) : x("", !0)
              ]),
              c("em", null, k(b[h.status]), 1)
            ], 2))), 128))
          ])
        ])) : (u(), p("section", rs, [
          m[5] || (m[5] = c("h3", null, "Will install", -1)),
          s.value.length ? (u(), p("ul", ls, [
            (u(!0), p(G, null, ee(s.value, (h) => (u(), p("li", {
              key: h.component
            }, [
              L(f(M), {
                icon: "tabler:package",
                "aria-hidden": "true"
              }),
              c("span", cs, k(h.label), 1)
            ]))), 128))
          ])) : (u(), p("p", ds, "Pick an offer, an app or a package."))
        ])),
        r.value.length ? (u(), p("section", us, [
          m[6] || (m[6] = c("h3", null, "Not found in the Hub catalog", -1)),
          c("ul", bs, [
            (u(!0), p(G, null, ee(r.value, (h) => (u(), p("li", {
              key: h.component
            }, [
              L(f(M), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              c("span", fs, [
                J(k(h.label), 1),
                c("small", null, k(h.component) + " will not install", 1)
              ])
            ]))), 128))
          ])
        ])) : x("", !0),
        e.setups.length || e.setupError ? (u(), p("section", ps, [
          m[7] || (m[7] = c("h3", null, "Required setup", -1)),
          e.setupError ? (u(), p("p", hs, k(e.setupError), 1)) : x("", !0),
          e.setups.length ? (u(), p("ul", gs, [
            (u(!0), p(G, null, ee(e.setups, (h) => (u(), p("li", {
              key: h.requirement
            }, [
              L(f(M), {
                icon: e.finishingSetups ? "tabler:loader-2" : "tabler:settings",
                class: oe({ spin: e.finishingSetups }),
                "aria-hidden": "true"
              }, null, 8, ["icon", "class"]),
              c("span", ms, [
                J(k(h.title), 1),
                c("small", null, k(h.error || h.descriptor || h.requirement), 1)
              ])
            ]))), 128))
          ])) : x("", !0),
          e.canFinishSetups ? (u(), p("button", {
            key: 2,
            type: "button",
            class: "kx-btn kx-btn-secondary obm-review-setup",
            disabled: e.finishingSetups || e.running,
            onClick: m[1] || (m[1] = (h) => o("finishSetups"))
          }, [
            L(f(M), {
              icon: e.finishingSetups ? "tabler:loader-2" : "tabler:player-play",
              class: oe({ spin: e.finishingSetups }),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"]),
            J(" " + k(e.finishingSetups ? "Running setup" : "Finish setup"), 1)
          ], 8, vs)) : x("", !0)
        ])) : x("", !0),
        e.checking ? (u(), p("p", ys, [
          L(f(M), {
            icon: "tabler:loader-2",
            class: "spin",
            "aria-hidden": "true"
          }),
          m[8] || (m[8] = J(" Checking the Hub catalog ", -1))
        ])) : x("", !0),
        e.notice ? (u(), p("p", ws, k(e.notice), 1)) : x("", !0)
      ]),
      c("button", {
        type: "button",
        class: "obm-review-action kx-btn kx-btn-primary",
        disabled: e.action.disabled,
        onClick: m[2] || (m[2] = (h) => o("action"))
      }, [
        L(f(M), {
          icon: e.action.icon,
          class: oe({ spin: e.running }),
          "aria-hidden": "true"
        }, null, 8, ["icon", "class"]),
        J(" " + k(e.action.label), 1)
      ], 8, ks),
      s.value.length && !e.total ? (u(), p("p", $s, "Nothing installs until you confirm.")) : x("", !0)
    ], 2));
  }
}), Ss = { class: "obm" }, As = {
  key: 0,
  class: "obm-error",
  role: "alert"
}, Ts = {
  key: 1,
  class: "obm-note"
}, xs = { class: "obm-layout" }, Ls = { class: "obm-main" }, Bs = {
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
}, Ps = {
  id: "obm-panel-connections",
  role: "tabpanel",
  "aria-label": "Connect apps",
  class: "obm-panel"
}, Es = {
  id: "obm-panel-browse",
  role: "tabpanel",
  "aria-label": "Browse everything",
  class: "obm-panel"
}, Ns = { class: "obm-foot" }, Ms = ["disabled"], Vs = /* @__PURE__ */ Ce({
  __name: "OnboardRecommendations",
  setup(e) {
    const t = Xn(), n = vn(Xe), o = O(""), a = O(""), s = O("offers"), r = O(It()), l = No({ hub: n, prompt: o, browseQuery: a }), {
      profilesLoading: i,
      profileError: d,
      error: b,
      catalogReady: g,
      catalogError: m,
      profiles: h,
      installed: y,
      installedState: B,
      installedCount: Z,
      tokens: ae,
      selectableCandidates: re,
      catalogGroups: le,
      matchingGroups: E,
      browseGroups: R,
      browseResultCount: V,
      workspaceComponents: q,
      apiMessage: A,
      candidateKey: I,
      candidateById: _,
      queuedLabel: F,
      availability: P,
      mergeCandidates: D,
      loadInstalled: Y,
      load: me,
      whenCatalogReady: ce
    } = l, H = Ro(t), ie = H.capabilities, de = C(() => h.value.filter((w) => w.placement === "offer")), fe = C(() => h.value.filter((w) => w.placement === "connection")), Se = C(() => h.value.filter((w) => w.placement === "included")), ve = C(() => fe.value.reduce((w, N) => w + N.packages.length, 0)), ye = C(() => io(h.value, r.value, B.value, ie.value)), Ae = C(() => ye.value.map((w) => ({
      component: w.component,
      label: w.title || F(w.component),
      availability: P(w.component)
    }))), Fe = C(() => new Map(ye.value.map((w) => [w.component.toLowerCase(), w.parameters]))), Ke = co({
      hub: n,
      installed: y,
      installedCount: Z,
      error: b,
      selectableCandidates: () => re.value,
      candidateKey: I,
      candidateById: _,
      queuedLabel: F,
      profileParameters: (w) => Fe.value.get(w.toLowerCase()),
      loadInstalled: Y,
      apiMessage: A
    }), { queue: Te, advancing: ne, queueCompleted: Ve, queueTotal: Be, queueLedger: v, resetRunProgress: $, startQueue: S } = Ke, T = zo(n, A), { pending: j, finishing: qe, setupError: De, runnable: je, finishSetups: Ft } = T, it = Mo({
      hub: n,
      emit: t,
      prompt: o,
      tokens: ae,
      catalogGroups: le,
      matchingGroups: E,
      workspaceComponents: q,
      mergeCandidates: D,
      addQueued: (w) => we(ao(r.value, w.map(Wt))),
      apiMessage: A,
      error: b
    }), { searching: Kt, recommendationNotice: Vt, recommend: qt, matchCatalog: Dt } = it, rt = C(() => v.value.some((w) => w.status === "failed")), We = C(() => Te.value.length > 0), jt = C(() => {
      if (ne.value) return { label: "Installing…", icon: "tabler:loader-2", disabled: !0 };
      if (We.value && rt.value) return { label: "Retry failed", icon: "tabler:refresh", disabled: !1 };
      if (We.value) {
        const w = Te.value.length;
        return { label: `Install ${w} package${w === 1 ? "" : "s"}`, icon: "tabler:download", disabled: !1 };
      }
      return { label: "Continue", icon: "tabler:arrow-right", disabled: i.value };
    });
    function Wt(w) {
      const N = _(w);
      return N ? te(N).trim() : w;
    }
    function Ie() {
      ne.value || (Te.value = Ae.value.filter((w) => w.availability !== "unavailable").map((w) => w.component));
    }
    function we(w) {
      ne.value || (r.value = w, $(), Ie());
    }
    tn(Ae, () => {
      !ne.value && !Be.value && Ie();
    });
    async function Ut() {
      ne.value || (await ce(), rt.value || Ie(), await S(), await T.refreshSetups());
    }
    function Ht() {
      const w = ro(h.value, r.value);
      t("done", {
        status: Z.value === 0 && w.length === 0 ? "skipped" : "completed",
        installed_count: Z.value,
        ...w.length === 1 ? { profile: w[0] } : {},
        ...w.length ? { profiles: w } : {}
      });
    }
    function Gt() {
      We.value ? Ut() : Ht();
    }
    function lt(w) {
      const N = I(w);
      return ye.value.find((z) => z.component.toLowerCase() === N)?.source ?? null;
    }
    function Qt(w) {
      return lt(w) !== null;
    }
    function Yt(w) {
      const N = lt(w);
      return N !== null && N !== "extra";
    }
    async function Xt() {
      await me(), r.value = Zn(h.value), Ie(), H.request(de.value.flatMap((w) => w.addons.flatMap((N) => N.needsModel ? [N.needsModel] : [])));
    }
    return nn(() => {
      Xt(), T.refreshSetups();
    }), on(() => {
      it.abort(), H.abort();
    }), (w, N) => (u(), p("div", Ss, [
      f(b) ? (u(), p("div", As, [
        L(f(M), {
          icon: "tabler:alert-triangle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(b)), 1)
      ])) : x("", !0),
      f(d) ? (u(), p("div", Ts, [
        L(f(M), {
          icon: "tabler:info-circle",
          "aria-hidden": "true"
        }),
        c("span", null, k(f(d)), 1)
      ])) : x("", !0),
      c("div", xs, [
        c("div", Ls, [
          L(Yn, {
            value: s.value,
            label: "Ways to choose modules",
            items: [
              { value: "offers", label: "What you want to do", count: de.value.length, controls: "obm-panel-offers" },
              { value: "connections", label: "Connect apps", count: ve.value, controls: "obm-panel-connections" },
              { value: "browse", label: "Browse everything", controls: "obm-panel-browse" }
            ],
            "onUpdate:value": N[0] || (N[0] = (z) => s.value = z)
          }, null, 8, ["value", "items"]),
          ue(c("div", Bs, [
            f(i) ? (u(), p("ul", Is, [
              (u(), p(G, null, ee(4, (z) => c("li", {
                key: z,
                class: "obm-offer is-skeleton km-skel"
              })), 64))
            ])) : (u(), p("ul", Os, [
              (u(!0), p(G, null, ee(de.value, (z) => (u(), $e(va, {
                key: z.id,
                profile: z,
                selection: r.value,
                installed: f(B),
                capabilities: f(ie),
                disabled: f(ne),
                onToggle: (Oe) => we(f(Jn)(r.value, z.id)),
                onAddon: (Oe) => we(f(eo)(r.value, z.id, Oe)),
                onChoose: (Oe, Zt) => we(f(to)(r.value, z.id, Oe, Zt))
              }, null, 8, ["profile", "selection", "installed", "capabilities", "disabled", "onToggle", "onAddon", "onChoose"]))), 128))
            ]))
          ], 512), [
            [Ue, s.value === "offers"]
          ]),
          ue(c("div", Ps, [
            L(Ia, {
              profiles: fe.value,
              selection: r.value,
              installed: f(B),
              disabled: f(ne),
              onToggle: N[1] || (N[1] = (z) => we(f(no)(r.value, z)))
            }, null, 8, ["profiles", "selection", "installed", "disabled"])
          ], 512), [
            [Ue, s.value === "connections"]
          ]),
          ue(c("div", Es, [
            L(Qa, {
              prompt: o.value,
              "onUpdate:prompt": N[2] || (N[2] = (z) => o.value = z),
              query: a.value,
              "onUpdate:query": N[3] || (N[3] = (z) => a.value = z),
              groups: f(R),
              "result-count": f(V),
              ready: f(g),
              searching: f(Kt),
              "can-recommend": f(ae).length > 0,
              notice: f(Vt),
              disabled: f(ne),
              "is-picked": Qt,
              "picked-elsewhere": Yt,
              onRecommend: f(qt),
              onMatchCatalog: f(Dt),
              onToggle: N[4] || (N[4] = (z) => we(f(oo)(r.value, f(te)(z))))
            }, null, 8, ["prompt", "query", "groups", "result-count", "ready", "searching", "can-recommend", "notice", "disabled", "onRecommend", "onMatchCatalog"])
          ], 512), [
            [Ue, s.value === "browse"]
          ]),
          c("div", Ns, [
            c("button", {
              type: "button",
              class: "obm-back",
              disabled: f(ne),
              onClick: N[5] || (N[5] = (z) => f(t)("back", void 0))
            }, "‹ Back", 8, Ms)
          ])
        ]),
        L(Cs, {
          included: Se.value.map((z) => z.title),
          rows: Ae.value,
          checking: !f(g),
          notice: f(m),
          running: f(ne),
          ledger: f(v),
          completed: f(Ve),
          total: f(Be),
          action: jt.value,
          setups: f(j),
          "setup-error": f(De),
          "finishing-setups": f(qe),
          "can-finish-setups": f(je).length > 0,
          onAction: Gt,
          onFinishSetups: f(Ft)
        }, null, 8, ["included", "rows", "checking", "notice", "running", "ledger", "completed", "total", "action", "setups", "setup-error", "finishing-setups", "can-finish-setups", "onFinishSetups"])
      ])
    ]));
  }
});
export {
  Vs as default
};
//# sourceMappingURL=OnboardRecommendations-BK-poD1l.js.map
