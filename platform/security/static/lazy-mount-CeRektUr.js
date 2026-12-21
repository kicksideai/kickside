import { B as X, R as Qt, s as tt, f as at, k as me, b as Ge, Q as Pt, z as At, a as Vt, c as jt, T as qe, C as Ze, K as It, v as Je, V as de, d as ye, e as Mt, u as Qe, P as Ye } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as S, resolveDirective as Yt, withDirectives as ft, openBlock as a, createBlock as x, resolveDynamicComponent as pt, withCtx as B, renderSlot as j, normalizeClass as q, createElementBlock as i, createElementVNode as s, createCommentVNode as h, defineComponent as M, unref as d, createVNode as $, Fragment as D, renderList as G, createTextVNode as P, toDisplayString as g, resolveComponent as ue, getCurrentInstance as Xe, computed as A, createSlots as tn, ref as I, onMounted as en, watch as zt, onBeforeUnmount as nn, nextTick as ke, useId as $e, withModifiers as lt, shallowRef as ce, onUnmounted as on, vShow as pe } from "vue";
import { Icon as E } from "@iconify/vue";
import { loadByTagName as an, api as ot, host as we } from "@wippy-fe/proxy";
var rn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, sn = X.extend({
  name: "tab",
  classes: rn
}), ln = {
  name: "BaseTab",
  extends: tt,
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
}, xe = {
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
    onKeydown: function(e) {
      switch (e.code) {
        case "ArrowRight":
          this.onArrowRightKey(e);
          break;
        case "ArrowLeft":
          this.onArrowLeftKey(e);
          break;
        case "Home":
          this.onHomeKey(e);
          break;
        case "End":
          this.onEndKey(e);
          break;
        case "PageDown":
          this.onPageDownKey(e);
          break;
        case "PageUp":
          this.onPageUpKey(e);
          break;
        case "Enter":
        case "NumpadEnter":
        case "Space":
          this.onEnterKey(e);
          break;
      }
    },
    onArrowRightKey: function(e) {
      var n = this.findNextTab(e.currentTarget);
      n ? this.changeFocusedTab(e, n) : this.onHomeKey(e), e.preventDefault();
    },
    onArrowLeftKey: function(e) {
      var n = this.findPrevTab(e.currentTarget);
      n ? this.changeFocusedTab(e, n) : this.onEndKey(e), e.preventDefault();
    },
    onHomeKey: function(e) {
      var n = this.findFirstTab();
      this.changeFocusedTab(e, n), e.preventDefault();
    },
    onEndKey: function(e) {
      var n = this.findLastTab();
      this.changeFocusedTab(e, n), e.preventDefault();
    },
    onPageDownKey: function(e) {
      this.scrollInView(this.findLastTab()), e.preventDefault();
    },
    onPageUpKey: function(e) {
      this.scrollInView(this.findFirstTab()), e.preventDefault();
    },
    onEnterKey: function(e) {
      this.changeActiveValue();
    },
    findNextTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? e : e.nextElementSibling;
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : At(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? e : e.previousElementSibling;
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : At(o, '[data-pc-name="tab"]') : null;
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
    changeFocusedTab: function(e, n) {
      Ge(n), this.scrollInView(n);
    },
    scrollInView: function(e) {
      var n;
      e == null || (n = e.scrollIntoView) === null || n === void 0 || n.call(e, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var e;
      return me((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.d_value, this.value);
    },
    id: function() {
      var e;
      return "".concat((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.$id, "_tab_").concat(this.value);
    },
    ariaControls: function() {
      var e;
      return "".concat((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.$id, "_tabpanel_").concat(this.value);
    },
    attrs: function() {
      return S(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
    ripple: Qt
  }
};
function dn(t, e, n, o, u, r) {
  var v = Yt("ripple");
  return t.asChild ? j(t.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: q(t.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : ft((a(), x(pt(t.as), S({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: B(function() {
      return [j(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[v]]);
}
xe.render = dn;
var Ce = {
  name: "ChevronLeftIcon",
  extends: Vt
};
function un(t) {
  return vn(t) || bn(t) || pn(t) || cn();
}
function cn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pn(t, e) {
  if (t) {
    if (typeof t == "string") return Wt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Wt(t, e) : void 0;
  }
}
function bn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function vn(t) {
  if (Array.isArray(t)) return Wt(t);
}
function Wt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function fn(t, e, n, o, u, r) {
  return a(), i("svg", S({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), un(e[0] || (e[0] = [s("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ce.render = fn;
var Se = {
  name: "ChevronRightIcon",
  extends: Vt
};
function hn(t) {
  return kn(t) || yn(t) || mn(t) || gn();
}
function gn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function mn(t, e) {
  if (t) {
    if (typeof t == "string") return Ht(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ht(t, e) : void 0;
  }
}
function yn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function kn(t) {
  if (Array.isArray(t)) return Ht(t);
}
function Ht(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function $n(t, e, n, o, u, r) {
  return a(), i("svg", S({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), hn(e[0] || (e[0] = [s("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Se.render = $n;
var wn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, xn = X.extend({
  name: "tablist",
  classes: wn
}), Cn = {
  name: "BaseTabList",
  extends: tt,
  props: {},
  style: xn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, _e = {
  name: "TabList",
  extends: Cn,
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
    showNavigators: function(e) {
      e ? this.bindResizeObserver() : this.unbindResizeObserver();
    },
    activeValue: {
      flush: "post",
      handler: function() {
        this.updateInkBar(), this.bindInkBarObserver();
      }
    }
  },
  mounted: function() {
    var e = this;
    setTimeout(function() {
      e.updateInkBar(), e.bindInkBarObserver();
    }, 150), this.showNavigators && (this.updateButtonState(), this.bindResizeObserver());
  },
  updated: function() {
    this.showNavigators && this.updateButtonState();
  },
  beforeUnmount: function() {
    this.unbindResizeObserver(), this.unbindInkBarObserver();
  },
  methods: {
    onScroll: function(e) {
      this.showNavigators && this.updateButtonState(), e.preventDefault();
    },
    onPrevButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = jt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, v = u - r, y = Math.max(v, 0);
      e.scrollLeft = de(e) ? -1 * y : y;
    },
    onNextButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = jt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, v = u + r, y = e.scrollWidth - o, C = Math.min(v, y);
      e.scrollLeft = de(e) ? -1 * C : C;
    },
    bindResizeObserver: function() {
      var e = this;
      this.resizeObserver = new ResizeObserver(function() {
        return e.updateButtonState();
      }), this.resizeObserver.observe(this.$refs.list);
    },
    unbindResizeObserver: function() {
      var e;
      (e = this.resizeObserver) === null || e === void 0 || e.unobserve(this.$refs.list), this.resizeObserver = void 0;
    },
    bindInkBarObserver: function() {
      var e = this;
      this.unbindInkBarObserver();
      var n = this.$refs.content, o = At(n, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return e.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var e;
      (e = this.inkBarObserver) === null || e === void 0 || e.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var e = this.$refs, n = e.content, o = e.inkbar, u = e.tabs;
      if (o) {
        var r = At(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = Ze(r) + "px", o.style.top = It(r).top - It(u).top + "px") : (o.style.width = Je(r) + "px", o.style.left = It(r).left - It(u).left + "px");
      }
    },
    updateButtonState: function() {
      var e = this.$refs, n = e.list, o = e.content, u = o.scrollTop, r = o.scrollWidth, v = o.scrollHeight, y = o.offsetWidth, C = o.offsetHeight, _ = Math.abs(o.scrollLeft), b = [jt(o), qe(o)], l = b[0], T = b[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetHeight >= C && parseInt(u) !== v - T) : (this.isPrevButtonEnabled = _ !== 0, this.isNextButtonEnabled = n.offsetWidth >= y && parseInt(_) !== r - l);
    },
    getVisibleButtonWidths: function() {
      var e = this.$refs, n = e.prevButton, o = e.nextButton, u = 0;
      return this.showNavigators && (u = (n?.offsetWidth || 0) + (o?.offsetWidth || 0)), u;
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
    ChevronLeftIcon: Ce,
    ChevronRightIcon: Se
  },
  directives: {
    ripple: Qt
  }
}, Sn = ["data-p"], _n = ["aria-label", "tabindex"], Bn = ["data-p"], Pn = ["aria-orientation"], In = ["aria-label", "tabindex"];
function Tn(t, e, n, o, u, r) {
  var v = Yt("ripple");
  return a(), i("div", S({
    ref: "list",
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [r.showNavigators && u.isPrevButtonEnabled ? ft((a(), i("button", S({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: t.cx("prevButton"),
    "aria-label": r.prevButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: e[0] || (e[0] = function() {
      return r.onPrevButtonClick && r.onPrevButtonClick.apply(r, arguments);
    })
  }, t.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(a(), x(pt(r.templates.previcon || "ChevronLeftIcon"), S({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, _n)), [[v]]) : h("", !0), s("div", S({
    ref: "content",
    class: t.cx("content"),
    onScroll: e[1] || (e[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, t.ptm("content")), [s("div", S({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [j(t.$slots, "default"), s("span", S({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Pn)], 16, Bn), r.showNavigators && u.isNextButtonEnabled ? ft((a(), i("button", S({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: t.cx("nextButton"),
    "aria-label": r.nextButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: e[2] || (e[2] = function() {
      return r.onNextButtonClick && r.onNextButtonClick.apply(r, arguments);
    })
  }, t.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(a(), x(pt(r.templates.nexticon || "ChevronRightIcon"), S({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, In)), [[v]]) : h("", !0)], 16, Sn);
}
_e.render = Tn;
var An = `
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
`, zn = {
  root: function(e) {
    var n = e.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Ln = X.extend({
  name: "tabs",
  style: An,
  classes: zn
}), Nn = {
  name: "BaseTabs",
  extends: tt,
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
  style: Ln,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Be = {
  name: "Tabs",
  extends: Nn,
  inheritAttrs: !1,
  emits: ["update:value"],
  data: function() {
    return {
      d_value: this.value
    };
  },
  watch: {
    value: function(e) {
      this.d_value = e;
    }
  },
  methods: {
    updateValue: function(e) {
      this.d_value !== e && (this.d_value = e, this.$emit("update:value", e));
    },
    isVertical: function() {
      return this.orientation === "vertical";
    }
  }
};
function Fn(t, e, n, o, u, r) {
  return a(), i("div", S({
    class: t.cx("root")
  }, t.ptmi("root")), [j(t.$slots, "default")], 16);
}
Be.render = Fn;
const On = {
  key: 0,
  class: "kx-system-tab-count"
}, Vn = /* @__PURE__ */ M({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (e, n) => (a(), x(d(Be), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": n[0] || (n[0] = (o) => e.$emit("update:value", String(o)))
    }, {
      default: B(() => [
        $(d(_e), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: B(() => [
            (a(!0), i(D, null, G(t.items, (o) => (a(), x(d(xe), S({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: B(() => [
                P(g(o.label), 1),
                o.count !== void 0 ? (a(), i("b", On, g(o.count), 1)) : h("", !0)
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
}), Rn = { class: "kx-shell" }, En = { class: "kx-rail" }, jn = { class: "kx-main kx-system-pane" }, Dn = /* @__PURE__ */ M({
  __name: "Shell",
  setup(t) {
    return (e, n) => (a(), i("div", Rn, [
      s("aside", En, [
        j(e.$slots, "rail")
      ]),
      s("main", jn, [
        j(e.$slots, "default")
      ])
    ]));
  }
}), Kn = { class: "kx-railhead" }, Un = { class: "kx-railhead-title" }, Mn = { key: 0 }, Wn = { class: "kx-railhead-acts" }, Hn = /* @__PURE__ */ M({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", Kn, [
      s("span", Un, [
        P(g(t.title), 1),
        t.count !== void 0 ? (a(), i("b", Mn, g(t.count), 1)) : h("", !0)
      ]),
      s("div", Wn, [
        j(e.$slots, "actions")
      ])
    ]));
  }
});
var Xt = {
  name: "SpinnerIcon",
  extends: Vt
};
function Gn(t) {
  return Qn(t) || Jn(t) || Zn(t) || qn();
}
function qn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Zn(t, e) {
  if (t) {
    if (typeof t == "string") return Gt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gt(t, e) : void 0;
  }
}
function Jn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Qn(t) {
  if (Array.isArray(t)) return Gt(t);
}
function Gt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Yn(t, e, n, o, u, r) {
  return a(), i("svg", S({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Gn(e[0] || (e[0] = [s("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xt.render = Yn;
var Xn = `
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
`, to = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Mt(n.value) && String(n.value).length === 1,
      "p-badge-dot": ye(n.value) && !o.$slots.default,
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
}, eo = X.extend({
  name: "badge",
  style: Xn,
  classes: to
}), no = {
  name: "BaseBadge",
  extends: tt,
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
  style: eo,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function $t(t) {
  "@babel/helpers - typeof";
  return $t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, $t(t);
}
function be(t, e, n) {
  return (e = oo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function oo(t) {
  var e = ao(t, "string");
  return $t(e) == "symbol" ? e : e + "";
}
function ao(t, e) {
  if ($t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if ($t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Pe = {
  name: "Badge",
  extends: no,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return at(be(be({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, ro = ["data-p"];
function io(t, e, n, o, u, r) {
  return a(), i("span", S({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [j(t.$slots, "default", {}, function() {
    return [P(g(t.value), 1)];
  })], 16, ro);
}
Pe.render = io;
var so = `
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
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, wt(t);
}
function nt(t, e, n) {
  return (e = lo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function lo(t) {
  var e = uo(t, "string");
  return wt(e) == "symbol" ? e : e + "";
}
function uo(t, e) {
  if (wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var co = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", nt(nt(nt(nt(nt(nt(nt(nt(nt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", nt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, po = X.extend({
  name: "button",
  style: so,
  classes: co
}), bo = {
  name: "BaseButton",
  extends: tt,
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
  style: po,
  provide: function() {
    return {
      $pcButton: this,
      $parentInstance: this
    };
  }
};
function xt(t) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, xt(t);
}
function J(t, e, n) {
  return (e = vo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function vo(t) {
  var e = fo(t, "string");
  return xt(e) == "symbol" ? e : e + "";
}
function fo(t, e) {
  if (xt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Bt = {
  name: "Button",
  extends: bo,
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
      return S(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return ye(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return at(J(J(J(J(J(J(J(J(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return at(J(J({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return at(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Xt,
    Badge: Pe
  },
  directives: {
    ripple: Qt
  }
}, ho = ["data-p"], go = ["data-p"];
function mo(t, e, n, o, u, r) {
  var v = ue("SpinnerIcon"), y = ue("Badge"), C = Yt("ripple");
  return t.asChild ? j(t.$slots, "default", {
    key: 1,
    class: q(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : ft((a(), x(pt(t.as), S({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: B(function() {
      return [j(t.$slots, "default", {}, function() {
        return [t.loading ? j(t.$slots, "loadingicon", S({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", S({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), x(v, S({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : j(t.$slots, "icon", S({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", S({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, ho)) : h("", !0)];
        }), t.label ? (a(), i("span", S({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), g(t.label), 17, go)) : h("", !0), t.badge ? (a(), x(y, {
          key: 3,
          value: t.badge,
          class: q(t.badgeClass),
          severity: t.badgeSeverity,
          unstyled: t.unstyled,
          pt: t.ptm("pcBadge")
        }, null, 8, ["value", "class", "severity", "unstyled", "pt"])) : h("", !0)];
      })];
    }),
    _: 3
  }, 16, ["class", "data-p"])), [[C]]);
}
Bt.render = mo;
const Lt = /* @__PURE__ */ M({
  __name: "IconButton",
  props: {
    icon: {},
    label: {},
    active: { type: Boolean },
    disabled: { type: Boolean },
    variant: { default: "plain" },
    size: { default: "md" },
    spin: { type: Boolean }
  },
  emits: ["click"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = Xe(), r = A(
      () => Object.prototype.hasOwnProperty.call(u?.vnode.props ?? {}, "active")
    ), v = A(
      () => n.variant === "danger" ? "danger" : n.variant === "bordered" ? "secondary" : void 0
    ), y = A(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (C, _) => (a(), x(d(Bt), {
      type: "button",
      severity: v.value,
      text: t.variant !== "bordered" && !t.active,
      outlined: t.variant === "bordered",
      size: y.value,
      loading: t.spin,
      disabled: t.disabled || t.spin,
      pt: {
        root: {
          "aria-label": t.label,
          "aria-pressed": r.value ? String(t.active) : void 0,
          title: t.label
        }
      },
      onClick: _[0] || (_[0] = (b) => o("click"))
    }, {
      icon: B(() => [
        $(d(E), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Y = /* @__PURE__ */ M({
  __name: "Button",
  props: {
    icon: {},
    variant: { default: "primary" },
    type: { default: "button" },
    loading: { type: Boolean },
    disabled: { type: Boolean },
    small: { type: Boolean }
  },
  emits: ["click"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = A(
      () => n.variant === "danger" ? "danger" : n.variant === "primary" ? void 0 : "secondary"
    );
    return (r, v) => (a(), x(d(Bt), {
      type: t.type,
      severity: u.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: v[0] || (v[0] = (y) => o("click"))
    }, {
      default: B(() => [
        t.loading ? (a(), x(d(Xt), {
          key: 0,
          class: "p-button-loading-icon p-button-icon",
          spin: ""
        })) : h("", !0),
        t.icon && !t.loading ? (a(), x(d(E), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        j(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
});
var yo = {
  name: "BaseEditableHolder",
  extends: tt,
  emits: ["update:modelValue", "value-change"],
  props: {
    modelValue: {
      type: null,
      default: void 0
    },
    defaultValue: {
      type: null,
      default: void 0
    },
    name: {
      type: String,
      default: void 0
    },
    invalid: {
      type: Boolean,
      default: void 0
    },
    disabled: {
      type: Boolean,
      default: !1
    },
    formControl: {
      type: Object,
      default: void 0
    }
  },
  inject: {
    $parentInstance: {
      default: void 0
    },
    $pcForm: {
      default: void 0
    },
    $pcFormField: {
      default: void 0
    }
  },
  data: function() {
    return {
      d_value: this.defaultValue !== void 0 ? this.defaultValue : this.modelValue
    };
  },
  watch: {
    modelValue: {
      deep: !0,
      handler: function(e) {
        this.d_value = e;
      }
    },
    defaultValue: function(e) {
      this.d_value = e;
    },
    $formName: {
      immediate: !0,
      handler: function(e) {
        var n, o;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (o = n.register) === null || o === void 0 ? void 0 : o.call(n, e, this.$formControl)) || {};
      }
    },
    $formControl: {
      immediate: !0,
      handler: function(e) {
        var n, o;
        this.formField = ((n = this.$pcForm) === null || n === void 0 || (o = n.register) === null || o === void 0 ? void 0 : o.call(n, this.$formName, e)) || {};
      }
    },
    $formDefaultValue: {
      immediate: !0,
      handler: function(e) {
        this.d_value !== e && (this.d_value = e);
      }
    },
    $formValue: {
      immediate: !1,
      handler: function(e) {
        var n;
        (n = this.$pcForm) !== null && n !== void 0 && n.getFieldState(this.$formName) && e !== this.d_value && (this.d_value = e);
      }
    }
  },
  formField: {},
  methods: {
    writeValue: function(e, n) {
      var o, u;
      this.controlled && (this.d_value = e, this.$emit("update:modelValue", e)), this.$emit("value-change", e), (o = (u = this.formField).onChange) === null || o === void 0 || o.call(u, {
        originalEvent: n,
        value: e
      });
    },
    // @todo move to @primeuix/utils
    findNonEmpty: function() {
      for (var e = arguments.length, n = new Array(e), o = 0; o < e; o++)
        n[o] = arguments[o];
      return n.find(Mt);
    }
  },
  computed: {
    $filled: function() {
      return Mt(this.d_value);
    },
    $invalid: function() {
      var e, n;
      return !this.$formNovalidate && this.findNonEmpty(this.invalid, (e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.invalid, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.invalid);
    },
    $formName: function() {
      var e;
      return this.$formNovalidate ? void 0 : this.name || ((e = this.$formControl) === null || e === void 0 ? void 0 : e.name);
    },
    $formControl: function() {
      var e;
      return this.formControl || ((e = this.$pcFormField) === null || e === void 0 ? void 0 : e.formControl);
    },
    $formNovalidate: function() {
      var e;
      return (e = this.$formControl) === null || e === void 0 ? void 0 : e.novalidate;
    },
    $formDefaultValue: function() {
      var e, n;
      return this.findNonEmpty(this.d_value, (e = this.$pcFormField) === null || e === void 0 ? void 0 : e.initialValue, (n = this.$pcForm) === null || n === void 0 || (n = n.initialValues) === null || n === void 0 ? void 0 : n[this.$formName]);
    },
    $formValue: function() {
      var e, n;
      return this.findNonEmpty((e = this.$pcFormField) === null || e === void 0 || (e = e.$field) === null || e === void 0 ? void 0 : e.value, (n = this.$pcForm) === null || n === void 0 || (n = n.getFieldState(this.$formName)) === null || n === void 0 ? void 0 : n.value);
    },
    controlled: function() {
      return this.$inProps.hasOwnProperty("modelValue") || !this.$inProps.hasOwnProperty("modelValue") && !this.$inProps.hasOwnProperty("defaultValue");
    },
    // @deprecated use $filled instead
    filled: function() {
      return this.$filled;
    }
  }
}, Ie = {
  name: "BaseInput",
  extends: yo,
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
      var e;
      return (e = this.variant) !== null && e !== void 0 ? e : this.$primevue.config.inputStyle || this.$primevue.config.inputVariant;
    },
    $fluid: function() {
      var e;
      return (e = this.fluid) !== null && e !== void 0 ? e : !!this.$pcFluid;
    },
    // @deprecated use $fluid instead
    hasFluid: function() {
      return this.$fluid;
    }
  }
}, ko = `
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
`, $o = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-inputtext p-component", {
      "p-filled": n.$filled,
      "p-inputtext-sm p-inputfield-sm": o.size === "small",
      "p-inputtext-lg p-inputfield-lg": o.size === "large",
      "p-invalid": n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-inputtext-fluid": n.$fluid
    }];
  }
}, wo = X.extend({
  name: "inputtext",
  style: ko,
  classes: $o
}), xo = {
  name: "BaseInputText",
  extends: Ie,
  style: wo,
  provide: function() {
    return {
      $pcInputText: this,
      $parentInstance: this
    };
  }
};
function Ct(t) {
  "@babel/helpers - typeof";
  return Ct = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Ct(t);
}
function Co(t, e, n) {
  return (e = So(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function So(t) {
  var e = _o(t, "string");
  return Ct(e) == "symbol" ? e : e + "";
}
function _o(t, e) {
  if (Ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var te = {
  name: "InputText",
  extends: xo,
  inheritAttrs: !1,
  methods: {
    onInput: function(e) {
      this.writeValue(e.target.value, e);
    }
  },
  computed: {
    attrs: function() {
      return S(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return at(Co({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Bo = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Po(t, e, n, o, u, r) {
  return a(), i("input", S({
    type: "text",
    class: t.cx("root"),
    value: t.d_value,
    name: t.name,
    disabled: t.disabled,
    "aria-invalid": t.$invalid || void 0,
    "data-p": r.dataP,
    onInput: e[0] || (e[0] = function() {
      return r.onInput && r.onInput.apply(r, arguments);
    })
  }, r.attrs), null, 16, Bo);
}
te.render = Po;
var Io = `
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
`, To = {
  root: "p-iconfield"
}, Ao = X.extend({
  name: "iconfield",
  style: Io,
  classes: To
}), zo = {
  name: "BaseIconField",
  extends: tt,
  style: Ao,
  provide: function() {
    return {
      $pcIconField: this,
      $parentInstance: this
    };
  }
}, Te = {
  name: "IconField",
  extends: zo,
  inheritAttrs: !1
};
function Lo(t, e, n, o, u, r) {
  return a(), i("div", S({
    class: t.cx("root")
  }, t.ptmi("root")), [j(t.$slots, "default")], 16);
}
Te.render = Lo;
var No = {
  root: "p-inputicon"
}, Fo = X.extend({
  name: "inputicon",
  classes: No
}), Oo = {
  name: "BaseInputIcon",
  extends: tt,
  style: Fo,
  props: {
    class: null
  },
  provide: function() {
    return {
      $pcInputIcon: this,
      $parentInstance: this
    };
  }
}, Ae = {
  name: "InputIcon",
  extends: Oo,
  inheritAttrs: !1,
  computed: {
    containerClass: function() {
      return [this.cx("root"), this.class];
    }
  }
};
function Vo(t, e, n, o, u, r) {
  return a(), i("span", S({
    class: r.containerClass
  }, t.ptmi("root"), {
    "aria-hidden": "true"
  }), [j(t.$slots, "default")], 16);
}
Ae.render = Vo;
const ve = /* @__PURE__ */ M({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, u) => (a(), x(d(Te), { class: "km-search" }, {
      default: B(() => [
        $(d(Ae), null, {
          default: B(() => [
            $(d(E), {
              icon: "tabler:search",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        }),
        $(d(te), {
          class: "km-search-input",
          "aria-label": t.placeholder || "Search",
          "model-value": t.modelValue,
          placeholder: t.placeholder || "Search",
          "onUpdate:modelValue": u[0] || (u[0] = (r) => n("update:modelValue", r ?? ""))
        }, null, 8, ["aria-label", "model-value", "placeholder"]),
        t.modelValue ? (a(), x(d(Bt), {
          key: 0,
          text: "",
          severity: "secondary",
          class: "km-search-clear",
          "aria-label": "Clear search",
          onClick: u[1] || (u[1] = (r) => n("update:modelValue", ""))
        }, {
          icon: B(() => [
            $(d(E), {
              icon: "tabler:x",
              "aria-hidden": "true"
            })
          ]),
          _: 1
        })) : h("", !0)
      ]),
      _: 1
    }));
  }
}), Ro = { class: "km-field" }, Eo = { class: "km-field-label" }, jo = {
  key: 0,
  class: "km-field-help"
}, Nt = /* @__PURE__ */ M({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (e, n) => (a(), i("label", Ro, [
      s("span", Eo, g(t.label), 1),
      j(e.$slots, "default"),
      t.help ? (a(), i("small", jo, g(t.help), 1)) : h("", !0)
    ]));
  }
}), fe = /* @__PURE__ */ M({
  __name: "TextInput",
  props: {
    modelValue: {},
    type: { default: "text" },
    placeholder: {},
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    autocomplete: {},
    min: {},
    max: {},
    step: {},
    mono: { type: Boolean }
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, u) => (a(), x(d(te), {
      class: q(["km-input", t.mono && "mono"]),
      type: t.type,
      "model-value": String(t.modelValue),
      placeholder: t.placeholder,
      readonly: t.readonly,
      disabled: t.disabled,
      autocomplete: t.autocomplete,
      min: t.min,
      max: t.max,
      step: t.step,
      "onUpdate:modelValue": u[0] || (u[0] = (r) => n("update:modelValue", r ?? ""))
    }, null, 8, ["class", "type", "model-value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"]));
  }
});
var Do = `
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
`, Ko = {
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
}, Uo = X.extend({
  name: "tag",
  style: Do,
  classes: Ko
}), Mo = {
  name: "BaseTag",
  extends: tt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Uo,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function St(t) {
  "@babel/helpers - typeof";
  return St = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, St(t);
}
function Wo(t, e, n) {
  return (e = Ho(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ho(t) {
  var e = Go(t, "string");
  return St(e) == "symbol" ? e : e + "";
}
function Go(t, e) {
  if (St(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (St(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var ze = {
  name: "Tag",
  extends: Mo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return at(Wo({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, qo = ["data-p"];
function Zo(t, e, n, o, u, r) {
  return a(), i("span", S({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (a(), x(pt(t.$slots.icon), S({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", S({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : h("", !0), t.value != null || t.$slots.default ? j(t.$slots, "default", {
    key: 2
  }, function() {
    return [s("span", S({
      class: t.cx("label")
    }, t.ptm("label")), g(t.value), 17)];
  }) : h("", !0)], 16, qo);
}
ze.render = Zo;
const Jo = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Ft = /* @__PURE__ */ M({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(t) {
    return (e, n) => (a(), x(d(ze), {
      severity: t.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: B(() => [
        t.dot ? (a(), i("span", Jo)) : t.icon ? (a(), x(d(E), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        j(e.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), Qo = { class: "km-notice-text" }, Ot = /* @__PURE__ */ M({
  __name: "Notice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(t, { emit: e }) {
    const n = e, o = (u) => u === "danger" ? "tabler:alert-triangle" : u === "success" ? "tabler:circle-check" : "tabler:info-circle";
    return (u, r) => (a(), i("div", {
      class: q(["km-notice", `is-${t.severity}`]),
      role: "status"
    }, [
      $(d(E), {
        icon: o(t.severity),
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      s("span", Qo, [
        j(u.$slots, "default")
      ]),
      s("button", {
        class: "km-notice-x",
        "aria-label": "Dismiss",
        onClick: r[0] || (r[0] = (v) => n("dismiss"))
      }, [
        $(d(E), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
var Yo = `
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
`, Xo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, ta = X.extend({
  name: "progressspinner",
  style: Yo,
  classes: Xo
}), ea = {
  name: "BaseProgressSpinner",
  extends: tt,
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
  style: ta,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Le = {
  name: "ProgressSpinner",
  extends: ea,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, na = ["fill", "stroke-width"];
function oa(t, e, n, o, u, r) {
  return a(), i("div", S({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(a(), i("svg", S({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, t.ptm("spin")), [s("circle", S({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, na)], 16))], 16);
}
Le.render = oa;
const aa = { class: "km-loading" }, ra = { key: 0 }, qt = /* @__PURE__ */ M({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", aa, [
      $(d(Le), {
        style: { width: "22px", height: "22px", margin: "0" },
        "aria-label": t.label || "Loading"
      }, null, 8, ["aria-label"]),
      t.label ? (a(), i("span", ra, g(t.label), 1)) : h("", !0)
    ]));
  }
}), ia = ["role"], sa = { class: "kx-empty-title" }, la = {
  key: 0,
  class: "kx-empty-sub"
}, Ne = /* @__PURE__ */ M({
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
  setup(t) {
    return (e, n) => (a(), i("div", {
      class: "kx-empty",
      role: t.tone === "error" ? "alert" : void 0
    }, [
      s("div", {
        class: q(["kx-empty-ico", t.tone])
      }, [
        $(d(E), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      s("div", sa, g(t.title), 1),
      t.hint || e.$slots.hint ? (a(), i("p", la, [
        j(e.$slots, "hint", {}, () => [
          P(g(t.hint), 1)
        ])
      ])) : h("", !0),
      t.cta ? (a(), x(d(Bt), {
        key: 1,
        label: t.cta,
        onClick: n[0] || (n[0] = (o) => e.$emit("cta"))
      }, tn({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: B(({ class: o }) => [
            $(d(E), {
              icon: t.ctaIcon,
              class: q(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : h("", !0)
    ], 8, ia));
  }
});
var Fe = {
  name: "TimesCircleIcon",
  extends: Vt
};
function da(t) {
  return ba(t) || pa(t) || ca(t) || ua();
}
function ua() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ca(t, e) {
  if (t) {
    if (typeof t == "string") return Zt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(t, e) : void 0;
  }
}
function pa(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function ba(t) {
  if (Array.isArray(t)) return Zt(t);
}
function Zt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function va(t, e, n, o, u, r) {
  return a(), i("svg", S({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), da(e[0] || (e[0] = [s("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Fe.render = va;
var fa = `
    .p-chip {
        display: inline-flex;
        align-items: center;
        background: dt('chip.background');
        color: dt('chip.color');
        border-radius: dt('chip.border.radius');
        padding-block: dt('chip.padding.y');
        padding-inline: dt('chip.padding.x');
        gap: dt('chip.gap');
    }

    .p-chip-icon {
        color: dt('chip.icon.color');
        font-size: dt('chip.icon.size');
        width: dt('chip.icon.size');
        height: dt('chip.icon.size');
    }

    .p-chip-image {
        border-radius: 50%;
        width: dt('chip.image.width');
        height: dt('chip.image.height');
        margin-inline-start: calc(-1 * dt('chip.padding.y'));
    }

    .p-chip:has(.p-chip-remove-icon) {
        padding-inline-end: dt('chip.padding.y');
    }

    .p-chip:has(.p-chip-image) {
        padding-block-start: calc(dt('chip.padding.y') / 2);
        padding-block-end: calc(dt('chip.padding.y') / 2);
    }

    .p-chip-remove-icon {
        cursor: pointer;
        font-size: dt('chip.remove.icon.size');
        width: dt('chip.remove.icon.size');
        height: dt('chip.remove.icon.size');
        color: dt('chip.remove.icon.color');
        border-radius: 50%;
        transition:
            outline-color dt('chip.transition.duration'),
            box-shadow dt('chip.transition.duration');
        outline-color: transparent;
    }

    .p-chip-remove-icon:focus-visible {
        box-shadow: dt('chip.remove.icon.focus.ring.shadow');
        outline: dt('chip.remove.icon.focus.ring.width') dt('chip.remove.icon.focus.ring.style') dt('chip.remove.icon.focus.ring.color');
        outline-offset: dt('chip.remove.icon.focus.ring.offset');
    }
`, ha = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, ga = X.extend({
  name: "chip",
  style: fa,
  classes: ha
}), ma = {
  name: "BaseChip",
  extends: tt,
  props: {
    label: {
      type: [String, Number],
      default: null
    },
    icon: {
      type: String,
      default: null
    },
    image: {
      type: String,
      default: null
    },
    removable: {
      type: Boolean,
      default: !1
    },
    removeIcon: {
      type: String,
      default: void 0
    }
  },
  style: ga,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Oe = {
  name: "Chip",
  extends: ma,
  inheritAttrs: !1,
  emits: ["remove"],
  data: function() {
    return {
      visible: !0
    };
  },
  methods: {
    onKeydown: function(e) {
      (e.key === "Enter" || e.key === "Backspace") && this.close(e);
    },
    close: function(e) {
      this.visible = !1, this.$emit("remove", e);
    }
  },
  computed: {
    dataP: function() {
      return at({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: Fe
  }
}, ya = ["aria-label", "data-p"], ka = ["src"];
function $a(t, e, n, o, u, r) {
  return u.visible ? (a(), i("div", S({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [j(t.$slots, "default", {}, function() {
    return [t.image ? (a(), i("img", S({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, ka)) : t.$slots.icon ? (a(), x(pt(t.$slots.icon), S({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", S({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : h("", !0), t.label !== null ? (a(), i("div", S({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), g(t.label), 17)) : h("", !0)];
  }), t.removable ? j(t.$slots, "removeicon", {
    key: 0,
    removeCallback: r.close,
    keydownCallback: r.onKeydown
  }, function() {
    return [(a(), x(pt(t.removeIcon ? "span" : "TimesCircleIcon"), S({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: r.close,
      onKeydown: r.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : h("", !0)], 16, ya)) : h("", !0);
}
Oe.render = $a;
var wa = `
    .p-radiobutton {
        position: relative;
        display: inline-flex;
        user-select: none;
        vertical-align: bottom;
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
    }

    .p-radiobutton-input {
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
        border: 1px solid transparent;
        border-radius: 50%;
    }

    .p-radiobutton-box {
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 50%;
        border: 1px solid dt('radiobutton.border.color');
        background: dt('radiobutton.background');
        width: dt('radiobutton.width');
        height: dt('radiobutton.height');
        transition:
            background dt('radiobutton.transition.duration'),
            color dt('radiobutton.transition.duration'),
            border-color dt('radiobutton.transition.duration'),
            box-shadow dt('radiobutton.transition.duration'),
            outline-color dt('radiobutton.transition.duration');
        outline-color: transparent;
        box-shadow: dt('radiobutton.shadow');
    }

    .p-radiobutton-icon {
        transition-duration: dt('radiobutton.transition.duration');
        background: transparent;
        font-size: dt('radiobutton.icon.size');
        width: dt('radiobutton.icon.size');
        height: dt('radiobutton.icon.size');
        border-radius: 50%;
        backface-visibility: hidden;
        transform: translateZ(0) scale(0.1);
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.hover.border.color');
    }

    .p-radiobutton-checked .p-radiobutton-box {
        border-color: dt('radiobutton.checked.border.color');
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.color');
        transform: translateZ(0) scale(1, 1);
        visibility: visible;
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:hover) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.hover.border.color');
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.checked.hover.color');
    }

    .p-radiobutton:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.focus.border.color');
        box-shadow: dt('radiobutton.focus.ring.shadow');
        outline: dt('radiobutton.focus.ring.width') dt('radiobutton.focus.ring.style') dt('radiobutton.focus.ring.color');
        outline-offset: dt('radiobutton.focus.ring.offset');
    }

    .p-radiobutton-checked:not(.p-disabled):has(.p-radiobutton-input:focus-visible) .p-radiobutton-box {
        border-color: dt('radiobutton.checked.focus.border.color');
    }

    .p-radiobutton.p-invalid > .p-radiobutton-box {
        border-color: dt('radiobutton.invalid.border.color');
    }

    .p-radiobutton.p-variant-filled .p-radiobutton-box {
        background: dt('radiobutton.filled.background');
    }

    .p-radiobutton.p-variant-filled.p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.background');
    }

    .p-radiobutton.p-variant-filled:not(.p-disabled):has(.p-radiobutton-input:hover).p-radiobutton-checked .p-radiobutton-box {
        background: dt('radiobutton.checked.hover.background');
    }

    .p-radiobutton.p-disabled {
        opacity: 1;
    }

    .p-radiobutton.p-disabled .p-radiobutton-box {
        background: dt('radiobutton.disabled.background');
        border-color: dt('radiobutton.checked.disabled.border.color');
    }

    .p-radiobutton-checked.p-disabled .p-radiobutton-box .p-radiobutton-icon {
        background: dt('radiobutton.icon.disabled.color');
    }

    .p-radiobutton-sm,
    .p-radiobutton-sm .p-radiobutton-box {
        width: dt('radiobutton.sm.width');
        height: dt('radiobutton.sm.height');
    }

    .p-radiobutton-sm .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.sm.size');
        width: dt('radiobutton.icon.sm.size');
        height: dt('radiobutton.icon.sm.size');
    }

    .p-radiobutton-lg,
    .p-radiobutton-lg .p-radiobutton-box {
        width: dt('radiobutton.lg.width');
        height: dt('radiobutton.lg.height');
    }

    .p-radiobutton-lg .p-radiobutton-icon {
        font-size: dt('radiobutton.icon.lg.size');
        width: dt('radiobutton.icon.lg.size');
        height: dt('radiobutton.icon.lg.size');
    }
`, xa = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-radiobutton p-component", {
      "p-radiobutton-checked": n.checked,
      "p-disabled": o.disabled,
      "p-invalid": n.$pcRadioButtonGroup ? n.$pcRadioButtonGroup.$invalid : n.$invalid,
      "p-variant-filled": n.$variant === "filled",
      "p-radiobutton-sm p-inputfield-sm": o.size === "small",
      "p-radiobutton-lg p-inputfield-lg": o.size === "large"
    }];
  },
  box: "p-radiobutton-box",
  input: "p-radiobutton-input",
  icon: "p-radiobutton-icon"
}, Ca = X.extend({
  name: "radiobutton",
  style: wa,
  classes: xa
}), Sa = {
  name: "BaseRadioButton",
  extends: Ie,
  props: {
    value: null,
    binary: Boolean,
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
  style: Ca,
  provide: function() {
    return {
      $pcRadioButton: this,
      $parentInstance: this
    };
  }
};
function _t(t) {
  "@babel/helpers - typeof";
  return _t = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, _t(t);
}
function _a(t, e, n) {
  return (e = Ba(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Ba(t) {
  var e = Pa(t, "string");
  return _t(e) == "symbol" ? e : e + "";
}
function Pa(t, e) {
  if (_t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (_t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Jt = {
  name: "RadioButton",
  extends: Sa,
  inheritAttrs: !1,
  emits: ["change", "focus", "blur"],
  inject: {
    $pcRadioButtonGroup: {
      default: void 0
    }
  },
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
        var n = this.binary ? !this.checked : this.value;
        this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.writeValue(n, e) : this.writeValue(n, e), this.$emit("change", e);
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
    groupName: function() {
      return this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.groupName : this.$formName;
    },
    checked: function() {
      var e = this.$pcRadioButtonGroup ? this.$pcRadioButtonGroup.d_value : this.d_value;
      return e != null && (this.binary ? !!e : me(e, this.value));
    },
    dataP: function() {
      return at(_a({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ia = ["data-p-checked", "data-p-disabled", "data-p"], Ta = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], Aa = ["data-p"], za = ["data-p"];
function La(t, e, n, o, u, r) {
  return a(), i("div", S({
    class: t.cx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [s("input", S({
    id: t.inputId,
    type: "radio",
    class: [t.cx("input"), t.inputClass],
    style: t.inputStyle,
    value: t.value,
    name: r.groupName,
    checked: r.checked,
    tabindex: t.tabindex,
    disabled: t.disabled,
    readonly: t.readonly,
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
  }, r.getPTOptions("input")), null, 16, Ta), s("div", S({
    class: t.cx("box")
  }, r.getPTOptions("box"), {
    "data-p": r.dataP
  }), [s("div", S({
    class: t.cx("icon")
  }, r.getPTOptions("icon"), {
    "data-p": r.dataP
  }), null, 16, za)], 16, Aa)], 16, Ia);
}
Jt.render = La;
const Na = { class: "kx-wcmount" }, Fa = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Dt = /* @__PURE__ */ M({
  __name: "WcMount",
  props: {
    tag: {},
    config: {},
    schema: {},
    meta: {},
    provider: {},
    label: {},
    attrs: {}
  },
  emits: ["change", "select", "created", "close", "error"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = I(null), r = I(!1);
    let v = null, y = 0;
    const C = /* @__PURE__ */ new Set();
    function _(w) {
      w.composedPath()[0] === v && (w.stopPropagation(), o("change", w.detail));
    }
    function b(w) {
      return w.composedPath()[0] !== v ? !1 : (w.stopPropagation(), !0);
    }
    function l(w) {
      b(w) && o("select", w.detail);
    }
    function T(w) {
      b(w) && o("created", w.detail);
    }
    function z(w) {
      b(w) && o("close", w.detail);
    }
    function F(w) {
      b(w) && o("error", w.detail);
    }
    function V(w) {
      if (typeof w == "string") return w;
      try {
        return JSON.stringify(w ?? {});
      } catch {
        return null;
      }
    }
    function W() {
      if (!v) return;
      const w = V(n.config);
      if (w !== null && v.setAttribute("config", w), n.schema !== void 0 && n.schema !== null) {
        const N = V(n.schema);
        N !== null && v.setAttribute("schema", N);
      }
      if (n.meta !== void 0 && n.meta !== null) {
        const N = V(n.meta);
        N !== null && v.setAttribute("meta", N);
      }
      n.provider && v.setAttribute("provider", n.provider), n.label && v.setAttribute("label", n.label);
      const H = n.attrs || {};
      for (const N of [...C])
        (!(N in H) || H[N] == null) && (v.removeAttribute(N), C.delete(N));
      for (const [N, L] of Object.entries(H)) {
        if (L == null) continue;
        const K = typeof L == "object" ? V(L) : String(L);
        K !== null && (v.setAttribute(N, K), C.add(N));
      }
    }
    function R(w = v) {
      w && (w.removeEventListener("config-changed", _), w.removeEventListener("change", _), w.removeEventListener("select", l), w.removeEventListener("created", T), w.removeEventListener("close", z), w.removeEventListener("error", F), w === v && (v = null), C.clear());
    }
    async function it(w) {
      if (!customElements.get(w))
        try {
          await an(w, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function rt() {
      const w = ++y, H = u.value, N = n.tag;
      if (r.value = !1, !!H && (R(), H.innerHTML = "", !!N))
        try {
          if (await it(N), w !== y || u.value !== H || n.tag !== N) return;
          const L = document.createElement(N);
          L.classList.add("kx-wcmount-surface"), v = L, W(), L.addEventListener("config-changed", _), L.addEventListener("change", _), L.addEventListener("select", l), L.addEventListener("created", T), L.addEventListener("close", z), L.addEventListener("error", F), L.style.display = "block", H.appendChild(L), r.value = !customElements.get(N);
        } catch {
          w === y && (r.value = !0);
        }
    }
    async function et() {
      r.value = !1, await ke(), await rt();
    }
    return en(rt), zt(() => n.tag, rt), zt(() => [n.config, n.schema, n.meta, n.provider, n.label, n.attrs], W, { deep: !0 }), nn(() => {
      y += 1, R();
    }), (w, H) => (a(), i("div", Na, [
      r.value ? (a(), i("div", Fa, [
        H[0] || (H[0] = s("span", null, "This setup panel couldn’t load.", -1)),
        s("button", {
          type: "button",
          onClick: et
        }, "Try again")
      ])) : (a(), i("div", {
        key: 1,
        ref_key: "host",
        ref: u
      }, null, 512))
    ]));
  }
});
function dt(t, e) {
  const n = t?.response?.data ?? t?.data;
  return typeof n?.error == "string" && n.error ? n.error : typeof n?.message == "string" && n.message ? n.message : t instanceof Error ? t.message : e;
}
function Oa() {
  const t = I([]), e = I([]), n = I(!0), o = I(!1), u = I("");
  let r = 0;
  async function v() {
    const b = ++r;
    n.value = !0, u.value = "";
    try {
      const [l, T] = await Promise.all([
        ot.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        ot.get("/api/v1/security/policies?assignable=true")
      ]);
      if (b !== r) return;
      t.value = l.data?.scopes ?? [], e.value = T.data?.policies ?? [];
    } catch (l) {
      b === r && (u.value = dt(l, "failed to load security"));
    } finally {
      b === r && (n.value = !1);
    }
  }
  async function y(b) {
    const T = (await ot.get(`/api/v1/security/scopes?id=${encodeURIComponent(b)}`)).data?.scopes?.[0];
    if (!T) throw new Error("Role no longer available");
    return T;
  }
  async function C(b) {
    o.value = !0, u.value = "";
    try {
      return await ot.post("/api/v1/security/scopes", b), await v(), !0;
    } catch (l) {
      return u.value = dt(l, "failed to save scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  async function _(b) {
    o.value = !0, u.value = "";
    try {
      return await ot.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(b)}`), await v(), !0;
    } catch (l) {
      return u.value = dt(l, "failed to delete scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: e, loading: n, saving: o, error: u, load: v, loadComposition: y, saveScope: C, deleteScope: _ };
}
function Va() {
  const t = I([]), e = I(!1), n = I(!1), o = I(""), u = I(""), r = I(null);
  let v = 0;
  async function y() {
    const b = ++v;
    e.value = !0, o.value = "";
    try {
      const { data: l } = await ot.get("/api/v1/security/delegations");
      if (l?.success !== !0 || !Array.isArray(l.delegations))
        throw new Error(l?.error || "Delegation inventory is unconfirmed");
      b === v && (t.value = l.delegations);
    } catch (l) {
      b === v && (o.value = dt(l, "Could not load run-as permissions"));
    } finally {
      b === v && (e.value = !1);
    }
  }
  async function C() {
    if (!r.value || n.value) return;
    const b = r.value;
    n.value = !0, o.value = "", u.value = "";
    try {
      const { data: l } = b.method === "save" ? await ot.post("/api/v1/security/delegations", b.request) : await ot.delete("/api/v1/security/delegations", { data: b.request });
      if (l?.success !== !0) throw new Error(l?.error || "Run-as request is unconfirmed");
      r.value = null, u.value = b.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await y();
    } catch (l) {
      o.value = dt(l, "Could not confirm run-as request");
      const T = l?.response?.status;
      T && T >= 400 && T < 500 && (r.value = null);
    } finally {
      n.value = !1;
    }
  }
  async function _(b, l) {
    r.value || n.value || (r.value = { method: b, request: {
      ...l,
      principal: { ...l.principal },
      ...l.groups ? { groups: [...l.groups].sort() } : {}
    } }, await C());
  }
  return { delegations: t, loading: e, saving: n, error: o, confirmation: u, pending: r, load: y, mutate: _, submit: C };
}
const Ra = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, Ea = { class: "kx-system-tools" }, ja = { class: "ks-runas-head kx-system-toolbar" }, Da = { class: "ks-runas-count" }, Ka = { class: "ks-runas-acts" }, Ua = { class: "kx-system-body ks-runas-body" }, Ma = {
  key: 0,
  role: "alert"
}, Wa = { class: "ks-runas-form-head" }, Ha = ["disabled", "inert"], Ga = { class: "ks-runas-steps" }, qa = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, Za = { class: "ks-runas-component-options" }, Ja = ["for"], Qa = ["for"], Ya = { class: "ks-runas-form-foot" }, Xa = {
  key: 3,
  class: "ks-runas-pending"
}, tr = {
  key: 6,
  class: "ks-runas-list"
}, er = { class: "ks-runas-grant-body" }, nr = { class: "ks-runas-grant-line" }, or = {
  key: 0,
  class: "ks-runas-who"
}, ar = { class: "ks-runas-verb" }, rr = { class: "ks-runas-who" }, ir = { class: "ks-runas-grant-meta" }, sr = { key: 0 }, lr = { key: 1 }, dr = { key: 2 }, ur = /* @__PURE__ */ M({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: e }) {
    const n = t, o = Va(), { delegations: u, loading: r, saving: v, error: y, confirmation: C, pending: _ } = o, b = I(!1), l = I(!1), T = I(""), z = I(""), F = I(!0), V = $e(), W = I([]), R = A(() => v.value || !!_.value), it = A(() => !!T.value && W.value.length > 0 && (F.value || !!z.value)), rt = A(() => {
      const O = {};
      for (const m of n.scopes) O[m.id] = m.label || "Group unavailable";
      return O;
    }), et = I({});
    zt(u, async (O) => {
      const m = [...new Set(O.map((k) => k.principal.id))].filter((k) => !et.value[k]);
      if (m.length)
        try {
          const { data: k } = await ot.post("/api/v1/principals/resolve", { refs: m.map((Z) => ({ type: "user", id: Z })) }), Q = { ...et.value };
          for (const Z of Array.isArray(k?.principals) ? k.principals : [])
            Z && typeof Z.id == "string" && typeof Z.label == "string" && (Q[Z.id] = Z.label);
          et.value = Q;
        } catch (k) {
          y.value = k && typeof k == "object" && "message" in k ? String(k.message) : "Could not resolve account names";
        }
    });
    const w = A(() => u.value.filter((O) => O.active)), H = A(() => u.value.filter((O) => !O.active)), N = A(() => l.value ? [...w.value, ...H.value] : w.value);
    function L(O, m) {
      if (!O || typeof O != "object") return;
      const k = O;
      R.value || k.type !== m || typeof k.id != "string" || (m === "user" ? T.value = k.id : k.id && !W.value.some((Q) => Q.id === k.id) && W.value.push({ id: k.id, label: typeof k.label == "string" ? k.label : k.id }));
    }
    function K(O) {
      const m = O && typeof O == "object" ? O.thread_id : void 0;
      !R.value && typeof m == "string" && (z.value = m);
    }
    function st(O) {
      y.value = O && typeof O == "object" && "message" in O ? String(O.message) : "Could not load the picker";
    }
    function ht() {
      T.value = "", z.value = "", F.value = !0, W.value = [], b.value = !0;
    }
    async function ut() {
      it.value && (await o.mutate("save", {
        principal: { kind: "user", id: T.value },
        root: F.value ? "*" : z.value,
        groups: W.value.map((O) => O.id)
      }), !y.value && !_.value && (b.value = !1));
    }
    async function bt(O) {
      await we.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${O.groups.map((k) => rt.value[k] || "Group unavailable").join(", ")} can no longer choose ${et.value[O.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: O.principal, root: O.root });
    }
    return e({ load: o.load }), (O, m) => (a(), i("section", Ra, [
      s("div", Ea, [
        s("header", ja, [
          s("span", Da, g(w.value.length) + " active " + g(w.value.length === 1 ? "permission" : "permissions"), 1),
          s("div", Ka, [
            $(d(Lt), {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: d(r) || R.value,
              spin: d(r),
              onClick: d(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            b.value ? h("", !0) : (a(), x(d(Y), {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: R.value,
              onClick: ht
            }, {
              default: B(() => [...m[9] || (m[9] = [
                P("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        m[10] || (m[10] = s("p", { class: "ks-runas-lede" }, [
          P(" Agents, automations and workflows run with the access of the account set in their "),
          s("b", null, "Run as"),
          P(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      s("div", Ua, [
        d(y) ? (a(), i("div", Ma, [
          $(d(Ot), {
            severity: "danger",
            onDismiss: m[0] || (m[0] = (k) => y.value = "")
          }, {
            default: B(() => [
              P(g(d(y)), 1)
            ]),
            _: 1
          })
        ])) : h("", !0),
        d(C) ? (a(), x(d(Ot), {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: m[1] || (m[1] = (k) => C.value = "")
        }, {
          default: B(() => [
            P(g(d(C)), 1)
          ]),
          _: 1
        })) : h("", !0),
        b.value ? (a(), i("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: lt(ut, ["prevent"])
        }, [
          s("div", Wa, [
            m[11] || (m[11] = s("span", null, "New run-as permission", -1)),
            $(d(Lt), {
              icon: "tabler:x",
              label: "Cancel",
              disabled: R.value,
              onClick: m[2] || (m[2] = (k) => b.value = !1)
            }, null, 8, ["disabled"])
          ]),
          s("fieldset", {
            disabled: R.value,
            inert: R.value
          }, [
            s("ol", Ga, [
              s("li", null, [
                $(d(Nt), {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: B(() => [
                    $(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: T.value },
                      onChange: m[3] || (m[3] = (k) => L(k, "user")),
                      onError: st
                    }, null, 8, ["config"])
                  ]),
                  _: 1
                })
              ]),
              s("li", null, [
                $(d(Nt), {
                  label: "Who may choose it",
                  help: "Members of these groups see this account in the Run as setting. Nobody's group membership changes."
                }, {
                  default: B(() => [
                    $(Dt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: m[4] || (m[4] = (k) => L(k, "group")),
                      onError: st
                    })
                  ]),
                  _: 1
                }),
                W.value.length ? (a(), i("div", qa, [
                  (a(!0), i(D, null, G(W.value, (k) => (a(), x(d(Oe), {
                    key: k.id,
                    label: k.label,
                    removable: !R.value,
                    pt: { removeIcon: { "aria-label": `Remove group ${k.label}` } },
                    onRemove: (Q) => W.value = W.value.filter((Z) => Z.id !== k.id)
                  }, null, 8, ["label", "removable", "pt", "onRemove"]))), 128))
                ])) : h("", !0)
              ]),
              s("li", null, [
                s("fieldset", null, [
                  m[14] || (m[14] = s("legend", { class: "km-field-label" }, "On which components", -1)),
                  s("div", Za, [
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${d(V)}-any`
                    }, [
                      $(d(Jt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": m[5] || (m[5] = (k) => F.value = k),
                        "input-id": `${d(V)}-any`,
                        name: d(V),
                        value: !0,
                        disabled: R.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      m[12] || (m[12] = P(" Any component ", -1))
                    ], 8, Ja),
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${d(V)}-one`
                    }, [
                      $(d(Jt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": m[6] || (m[6] = (k) => F.value = k),
                        "input-id": `${d(V)}-one`,
                        name: d(V),
                        value: !1,
                        disabled: R.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      m[13] || (m[13] = P(" One component ", -1))
                    ], 8, Qa)
                  ]),
                  m[15] || (m[15] = s("small", { class: "km-field-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                F.value ? h("", !0) : (a(), x(Dt, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: z.value ? { thread_id: z.value } : {},
                  onChange: K,
                  onError: st
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Ha),
          s("div", Ya, [
            $(d(Y), {
              variant: "ghost",
              small: "",
              disabled: R.value,
              onClick: m[7] || (m[7] = (k) => b.value = !1)
            }, {
              default: B(() => [...m[16] || (m[16] = [
                P("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            $(d(Y), {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !it.value || R.value,
              loading: d(v),
              onClick: ut
            }, {
              default: B(() => [...m[17] || (m[17] = [
                P("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : h("", !0),
        d(_) && !d(v) ? (a(), i("div", Xa, [
          m[19] || (m[19] = s("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          $(d(Y), {
            small: "",
            onClick: d(o).submit
          }, {
            default: B(() => [...m[18] || (m[18] = [
              P("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : h("", !0),
        H.value.length ? (a(), x(d(Y), {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": l.value,
          onClick: m[8] || (m[8] = (k) => l.value = !l.value)
        }, {
          default: B(() => [
            P(g(l.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : h("", !0),
        d(r) && !d(u).length ? (a(), x(d(qt), {
          key: 5,
          label: "Loading run-as permissions…"
        })) : N.value.length ? (a(), i("div", tr, [
          (a(!0), i(D, null, G(N.value, (k) => (a(), i("article", {
            key: k.policy_id,
            class: q(["kx-card ks-runas-grant", { revoked: !k.active }])
          }, [
            $(d(E), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            s("div", er, [
              s("div", nr, [
                k.active ? (a(), i("span", or, g(k.groups.map((Q) => rt.value[Q] || "Group unavailable").join(", ")), 1)) : h("", !0),
                s("span", ar, g(k.active ? "can run as" : "Permission to run as"), 1),
                s("span", rr, g(et.value[k.principal.id] || "Account unavailable"), 1)
              ]),
              s("div", ir, [
                k.root === "*" ? (a(), i("span", sr, "on any component they manage")) : k.root_label ? (a(), i("span", lr, [
                  m[20] || (m[20] = P("on ", -1)),
                  s("b", null, g(k.root_label), 1)
                ])) : (a(), i("span", dr, "on an unavailable component"))
              ])
            ]),
            k.active ? (a(), x(d(Y), {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: R.value,
              "aria-label": `Revoke run-as permission for ${et.value[k.principal.id] || "Account unavailable"}`,
              onClick: (Q) => bt(k)
            }, {
              default: B(() => [...m[22] || (m[22] = [
                P("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (a(), x(d(Ft), {
              key: 0,
              severity: "secondary"
            }, {
              default: B(() => [...m[21] || (m[21] = [
                P("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !d(y) && !b.value ? (a(), x(d(Ne), {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: B(() => [...m[23] || (m[23] = [
            P("Without an active permission, the Run as setting offers only ", -1),
            s("b", null, "Me", -1),
            P(".", -1)
          ])]),
          _: 1
        })) : h("", !0)
      ])
    ]));
  }
}), cr = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, he = ["root_admin", "module_access", "module_management", "tool_access"];
function pr(t) {
  return t.effect === "deny" ? "Blocks" : t.grants?.administrative && t.intent !== "root_admin" ? "Administration" : t.intent && cr[t.intent] || "Allows";
}
function Kt(t) {
  const e = he.indexOf(t.intent ?? "");
  return e === -1 ? he.length : e;
}
function kt(t) {
  return t.title?.trim() && t.title !== t.id ? t.title : t.available === !1 ? t.id : t.module || "Permission";
}
function br(t) {
  const e = t.grants?.counts;
  return e ? [
    { key: "view", label: "View", count: e.view, icon: "tabler:eye" },
    { key: "change", label: "Change", count: e.change, icon: "tabler:pencil" },
    { key: "blocks", label: "Blocks", count: e.restricted + e.other_restricted, icon: "tabler:ban" }
  ].filter((o) => o.count > 0) : [];
}
function vr(t) {
  const e = t.grants;
  return e ? e.counts.endpoints || e.counts.restricted || e.counts.other_restricted ? "" : e.counts.other ? "Behind-the-scenes access only" : e.incomplete ? "Details incomplete" : "Grants nothing" : t.intent === "root_admin" ? "Full administrative access" : "";
}
function Ut(t) {
  return t.title?.trim() || t.comment?.trim() || void 0;
}
const fr = {
  access: "Resource access",
  contract: "Contracts",
  env: "Environment variables",
  funcs: "Functions",
  process: "Processes",
  registry: "Registry entries"
};
function hr(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const o of t.grants?.other ?? []) {
    const u = `${o.effect}:${o.kind}`;
    let r = e.get(u);
    if (!r) {
      const y = fr[o.kind] ?? o.kind.charAt(0).toUpperCase() + o.kind.slice(1);
      r = { kind: o.kind, label: y, effect: o.effect, verbs: [], resources: 0, actions: [] }, e.set(u, r), n.set(u, /* @__PURE__ */ new Set());
    }
    const v = n.get(u);
    for (const y of o.resources) v.add(y.id);
    r.verbs.push(o.action.slice(o.action.indexOf(".") + 1)), r.actions.push(o), r.resources = v.size;
  }
  return [...e.values()].sort((o, u) => +(o.effect === "deny") - +(u.effect === "deny") || o.label.localeCompare(u.label));
}
function gr(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t)
    n.surface && n.intent === "module_access" && !e.has(n.surface) && e.set(n.surface, n.module || kt(n));
  return e;
}
function mr(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t) {
    const v = r.surface ?? "", y = n.get(v);
    y ? y.push(r) : n.set(v, [r]);
  }
  const o = [];
  for (const [r, v] of n)
    v.sort((y, C) => Kt(y) - Kt(C) || kt(y).localeCompare(kt(C)) || y.id.localeCompare(C.id)), o.push({ surface: r, title: v[0]?.module || e.get(r) || kt(v[0]), policies: v });
  const u = (r) => Kt(r.policies[0]) === 0 ? 0 : 1;
  return o.sort((r, v) => u(r) - u(v) || r.title.localeCompare(v.title) || r.surface.localeCompare(v.surface));
}
const yr = { class: "ks-grants" }, kr = {
  key: 0,
  class: "ks-grants-note"
}, $r = {
  key: 1,
  class: "ks-grants-columns"
}, wr = { class: "ks-grants-head" }, xr = { class: "ks-grants-count" }, Cr = { class: "ks-grants-list" }, Sr = ["title"], _r = ["data-method"], Br = { class: "ks-grant-text" }, Pr = {
  key: 0,
  class: "ks-grant-label"
}, Ir = {
  key: 1,
  class: "ks-grant-path"
}, Tr = {
  key: 2,
  class: "ks-grant-id"
}, Ar = {
  key: 0,
  class: "ks-grant-cond",
  title: "Applies only when the permission's conditions match"
}, zr = {
  key: 2,
  class: "ks-grants-services"
}, Lr = { class: "ks-grants-list" }, Nr = { class: "ks-service-label" }, Fr = { class: "ks-service-verbs" }, Or = { class: "ks-service-count" }, Vr = {
  key: 0,
  class: "ks-service-ids"
}, Rr = { class: "ks-grants-foot" }, Er = ["aria-pressed"], jr = {
  key: 3,
  class: "ks-grants-ids"
}, Dr = /* @__PURE__ */ M({
  __name: "PolicyGrants",
  props: {
    policy: {}
  },
  setup(t) {
    const e = t, n = I(!1), o = A(() => e.policy.grants), u = A(() => [
      { key: "view", label: "Can view", endpoints: o.value?.view ?? [] },
      { key: "change", label: "Can change", endpoints: o.value?.change ?? [] },
      { key: "blocks", label: "Blocked", endpoints: o.value?.restricted ?? [] }
    ].filter((C) => C.endpoints.length)), r = A(() => hr(e.policy));
    function v(C) {
      return C.split(/(\{[^}]+\})/).filter(Boolean).map((_) => ({ text: _, param: _.startsWith("{") }));
    }
    function y(C) {
      return `${C.method} ${C.path}`;
    }
    return (C, _) => (a(), i("div", yr, [
      o.value?.incomplete ? (a(), i("p", kr, "Some of what this permission includes is no longer installed.")) : h("", !0),
      u.value.length ? (a(), i("div", $r, [
        (a(!0), i(D, null, G(u.value, (b) => (a(), i("section", {
          key: b.key,
          class: q(["ks-grants-col", b.key])
        }, [
          s("h4", wr, [
            P(g(b.label) + " ", 1),
            s("span", xr, g(b.endpoints.length), 1)
          ]),
          s("ul", Cr, [
            (a(!0), i(D, null, G(b.endpoints, (l) => (a(), i("li", {
              key: l.id,
              class: "ks-grant",
              title: y(l)
            }, [
              s("span", {
                class: "ks-grant-method",
                "data-method": l.method
              }, g(l.method), 9, _r),
              s("span", Br, [
                d(Ut)(l) ? (a(), i("span", Pr, g(d(Ut)(l)), 1)) : h("", !0),
                !d(Ut)(l) || n.value ? (a(), i("span", Ir, [
                  (a(!0), i(D, null, G(v(l.path), (T, z) => (a(), i("span", {
                    key: z,
                    class: q({ "ks-grant-param": T.param })
                  }, g(T.text), 3))), 128))
                ])) : h("", !0),
                n.value ? (a(), i("span", Tr, g(l.id), 1)) : h("", !0)
              ]),
              l.conditional ? (a(), i("span", Ar, "Conditional")) : h("", !0)
            ], 8, Sr))), 128))
          ])
        ], 2))), 128))
      ])) : h("", !0),
      r.value.length ? (a(), i("section", zr, [
        _[1] || (_[1] = s("h4", { class: "ks-grants-head" }, "Behind the scenes", -1)),
        s("ul", Lr, [
          (a(!0), i(D, null, G(r.value, (b) => (a(), i("li", {
            key: `${b.effect}:${b.kind}`,
            class: q(["ks-service", { blocked: b.effect === "deny" }])
          }, [
            s("span", Nr, g(b.effect === "deny" ? `Blocks ${b.label.toLowerCase()}` : b.label), 1),
            s("span", Fr, g(b.verbs.filter((l) => l !== b.kind).join(", ")), 1),
            s("span", Or, g(b.resources) + " " + g(b.resources === 1 ? "resource" : "resources"), 1),
            n.value ? (a(), i("ul", Vr, [
              (a(!0), i(D, null, G(b.actions, (l) => (a(), i("li", {
                key: l.action
              }, [
                s("code", null, g(l.action), 1),
                (a(!0), i(D, null, G(l.resources, (T) => (a(), i("span", {
                  key: T.id,
                  class: "ks-grant-id"
                }, [
                  P(g(T.id), 1),
                  T.conditional ? (a(), i(D, { key: 0 }, [
                    P(" (conditional)")
                  ], 64)) : h("", !0)
                ]))), 128))
              ]))), 128))
            ])) : h("", !0)
          ], 2))), 128))
        ])
      ])) : h("", !0),
      s("footer", Rr, [
        s("button", {
          type: "button",
          class: "ks-grants-tech",
          "aria-pressed": n.value,
          onClick: _[0] || (_[0] = (b) => n.value = !n.value)
        }, g(n.value ? "Hide technical ids" : "Show technical ids"), 9, Er)
      ]),
      n.value ? (a(), i("dl", jr, [
        _[3] || (_[3] = s("dt", null, "Permission", -1)),
        s("dd", null, [
          s("code", null, g(t.policy.id), 1)
        ]),
        o.value?.included?.length ? (a(), i(D, { key: 0 }, [
          _[2] || (_[2] = s("dt", null, "Includes", -1)),
          (a(!0), i(D, null, G(o.value.included, (b) => (a(), i("dd", { key: b }, [
            s("code", null, g(b), 1)
          ]))), 128))
        ], 64)) : h("", !0)
      ])) : h("", !0)
    ]));
  }
}), Kr = ["draggable"], Ur = { class: "ks-pcard-row" }, Mr = { class: "ks-pcard-body" }, Wr = { class: "ks-pcard-head" }, Hr = ["title"], Gr = {
  key: 1,
  class: "ks-pcard-module"
}, qr = {
  key: 0,
  class: "ks-pcard-comment"
}, Zr = {
  key: 1,
  class: "ks-pcard-comment"
}, Jr = { class: "ks-pcard-facts" }, Qr = {
  key: 0,
  class: "ks-pcard-note"
}, Yr = ["aria-expanded", "aria-controls", "aria-label"], Xr = ["id"], ti = ["aria-label"], ei = ["aria-label"], Ve = /* @__PURE__ */ M({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {},
    moduleShown: { type: Boolean }
  },
  emits: ["add", "remove"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = $e(), r = I(!1), v = A(() => kt(n.policy)), y = A(() => n.policy.available !== !1), C = A(() => br(n.policy)), _ = A(() => vr(n.policy)), b = A(() => pr(n.policy)), l = A(() => n.policy.effect === "deny" ? "danger" : n.policy.intent === "root_admin" || n.policy.intent === "module_management" || n.policy.grants?.administrative ? "warn" : n.policy.intent === "tool_access" ? "info" : "success");
    function T(z) {
      n.mode === "locked" || !z.dataTransfer || (z.dataTransfer.setData("text/plain", n.policy.id), z.dataTransfer.effectAllowed = n.mode === "palette" ? "copy" : "move");
    }
    return (z, F) => (a(), i("div", {
      class: q(["kx-card ks-pcard", [t.mode, { open: r.value }]]),
      draggable: t.mode !== "locked",
      onDragstart: T,
      onDblclick: F[5] || (F[5] = (V) => t.mode === "palette" && o("add"))
    }, [
      s("div", Ur, [
        t.mode === "locked" ? (a(), x(d(E), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (a(), x(d(E), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        s("div", Mr, [
          s("div", Wr, [
            y.value ? (a(), x(Ft, {
              key: 0,
              severity: l.value
            }, {
              default: B(() => [
                P(g(b.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            s("span", {
              class: "ks-pcard-title",
              title: v.value
            }, g(v.value), 9, Hr),
            !t.moduleShown && t.policy.module && t.policy.module !== v.value ? (a(), i("span", Gr, g(t.policy.module), 1)) : h("", !0)
          ]),
          y.value ? t.policy.comment?.trim() ? (a(), i("div", Zr, g(t.policy.comment), 1)) : h("", !0) : (a(), i("div", qr, "No longer available")),
          s("div", Jr, [
            y.value ? (a(), i(D, { key: 0 }, [
              (a(!0), i(D, null, G(C.value, (V) => (a(), i("span", {
                key: V.key,
                class: q(["ks-count kx-tag-sm", V.key])
              }, [
                $(d(E), {
                  icon: V.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                P(g(V.label) + " ", 1),
                s("strong", null, g(V.count), 1)
              ], 2))), 128)),
              _.value ? (a(), i("span", Qr, g(_.value), 1)) : h("", !0)
            ], 64)) : h("", !0),
            s("button", {
              type: "button",
              class: "ks-pcard-more",
              "aria-expanded": r.value,
              "aria-controls": d(u),
              "aria-label": `${r.value ? "Hide" : "Show"} details for ${v.value}`,
              onClick: F[0] || (F[0] = lt((V) => r.value = !r.value, ["stop"])),
              onDblclick: F[1] || (F[1] = lt(() => {
              }, ["stop"]))
            }, [
              F[6] || (F[6] = P(" Details", -1)),
              $(d(E), {
                icon: "tabler:chevron-down",
                class: "ks-pcard-chevron",
                "aria-hidden": "true"
              })
            ], 40, Yr)
          ]),
          r.value ? (a(), i("div", {
            key: 2,
            id: d(u),
            class: "ks-pcard-panel",
            onDblclick: F[2] || (F[2] = lt(() => {
            }, ["stop"]))
          }, [
            $(Dr, { policy: t.policy }, null, 8, ["policy"])
          ], 40, Xr)) : h("", !0)
        ]),
        t.mode === "palette" ? (a(), i("button", {
          key: 2,
          class: "ks-pcard-act add",
          "aria-label": `Add permission ${v.value}`,
          onClick: F[3] || (F[3] = lt((V) => o("add"), ["stop"]))
        }, [
          $(d(E), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, ti)) : t.mode === "selected" ? (a(), i("button", {
          key: 3,
          class: "ks-pcard-act remove",
          "aria-label": `Remove permission ${v.value}`,
          onClick: F[4] || (F[4] = lt((V) => o("remove"), ["stop"]))
        }, [
          $(d(E), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, ei)) : h("", !0)
      ])
    ], 42, Kr));
  }
}), ni = ["aria-label"], oi = { class: "ks-pgroup-head" }, ai = { class: "ks-pgroup-title" }, ri = {
  key: 0,
  class: "ks-pane-sub"
}, Tt = /* @__PURE__ */ M({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = A(() => mr(n.policies, n.titles));
    return (r, v) => (a(!0), i(D, null, G(u.value, (y) => (a(), i("section", {
      key: y.surface,
      class: "ks-pgroup",
      "aria-label": y.title
    }, [
      s("header", oi, [
        s("span", ai, g(y.title), 1),
        y.policies.length > 1 ? (a(), i("span", ri, g(y.policies.length), 1)) : h("", !0)
      ]),
      (a(!0), i(D, null, G(y.policies, (C) => (a(), x(Ve, {
        key: C.id,
        policy: C,
        mode: t.mode,
        "module-shown": "",
        onAdd: (_) => o("add", C.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, ni))), 128));
  }
}), ii = ["aria-busy"], si = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, li = {
  key: 1,
  class: "ks-holders-list"
}, di = ["title"], ui = {
  key: 2,
  class: "ks-holders-empty"
}, ci = {
  key: 3,
  class: "ks-holders-empty"
}, yt = 50, ge = /* @__PURE__ */ M({
  __name: "RoleHolders",
  props: {
    roleId: {},
    revision: {}
  },
  setup(t) {
    const e = t, n = I([]), o = I(0), u = I(!1), r = I(!1), v = I("");
    let y = 0;
    async function C(_) {
      const b = ++y, l = new URLSearchParams({
        group_id: e.roleId,
        limit: String(yt + 1),
        offset: String(_)
      });
      v.value = "", r.value = !0;
      try {
        const { data: T } = await ot.get(`/api/v1/users?${l}`);
        if (b !== y) return;
        const z = Array.isArray(T?.users) ? T.users : [];
        n.value = z.slice(0, yt), o.value = _, u.value = z.length > yt;
      } catch (T) {
        b === y && (v.value = dt(T, "Failed to load role holders"));
      } finally {
        b === y && (r.value = !1);
      }
    }
    return zt(() => [e.roleId, e.revision], () => {
      n.value = [], o.value = 0, u.value = !1, C(0);
    }, { immediate: !0 }), (_, b) => (a(), i("section", {
      class: "ks-holders",
      "aria-label": "Assigned to",
      "aria-busy": r.value
    }, [
      $(d(E), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      b[4] || (b[4] = s("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      v.value ? (a(), i("span", si, "Assignments are unavailable: " + g(v.value), 1)) : h("", !0),
      n.value.length ? (a(), i("ul", li, [
        (a(!0), i(D, null, G(n.value, (l) => (a(), i("li", {
          key: l.user_id,
          class: "ks-holder",
          title: l.email || l.full_name || void 0
        }, [
          l.bot_account ? (a(), x(d(E), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : h("", !0),
          P(" " + g(l.full_name || l.email), 1)
        ], 8, di))), 128))
      ])) : r.value ? (a(), i("span", ui, "Loading assignments…")) : v.value ? h("", !0) : (a(), i("span", ci, g(o.value ? "No assignments on this page." : "No one yet. Assign roles in System → Users."), 1)),
      o.value ? (a(), x(d(Y), {
        key: 4,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: b[0] || (b[0] = (l) => C(o.value - yt))
      }, {
        default: B(() => [...b[2] || (b[2] = [
          P("Previous", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0),
      u.value ? (a(), x(d(Y), {
        key: 5,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: b[1] || (b[1] = (l) => C(o.value + yt))
      }, {
        default: B(() => [...b[3] || (b[3] = [
          P("Next", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0)
    ], 8, ii));
  }
}), pi = { class: "ks" }, bi = { class: "ks-rail-search" }, vi = { class: "ks-rail-list" }, fi = {
  key: 0,
  class: "ks-rail-group"
}, hi = ["onClick"], gi = { class: "ks-scope-name" }, mi = ["onClick"], yi = { class: "ks-scope-name" }, ki = {
  key: 0,
  class: "ks-builder"
}, $i = { class: "ks-builder-head" }, wi = { class: "ks-builder-title" }, xi = { class: "ks-builder-acts" }, Ci = {
  key: 0,
  class: "ks-overlay-warn"
}, Si = {
  key: 1,
  class: "ks-view-note"
}, _i = { class: "ks-fields" }, Bi = {
  key: 0,
  class: "ks-pane locked-pane"
}, Pi = { class: "ks-pane-head" }, Ii = { class: "ks-pane-sub" }, Ti = { class: "ks-pane-body" }, Ai = {
  key: 0,
  class: "ks-pane-empty"
}, zi = { class: "ks-pane" }, Li = { class: "ks-pane-search" }, Ni = { class: "ks-pane-body" }, Fi = {
  key: 0,
  class: "ks-pane-empty"
}, Oi = { class: "ks-pane-head" }, Vi = { class: "ks-pane-sub" }, Ri = { class: "ks-pane-body" }, Ei = ["onDrop"], ji = {
  key: 0,
  class: "ks-drop-hint"
}, Di = {
  key: 1,
  class: "ks-view"
}, Ki = { class: "ks-builder-head" }, Ui = { class: "ks-builder-title" }, Mi = { class: "ks-builder-acts" }, Wi = {
  key: 0,
  class: "ks-view-note"
}, Hi = { class: "ks-view-list" }, Gi = { class: "ks-pane-body" }, qi = {
  key: 0,
  class: "ks-pane-empty"
}, Zi = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, Ji = {
  key: 2,
  class: "ks-technical-list"
}, Qi = { key: 0 }, Yi = {
  key: 3,
  class: "ks-view-note"
}, Xi = {
  key: 2,
  class: "ks-ext-block"
}, ts = { class: "ks-ext-head" }, es = { class: "ks-pane-body ks-view-list" }, ns = {
  key: 2,
  class: "kx-system-body"
}, os = /* @__PURE__ */ M({
  __name: "Security",
  setup(t) {
    const e = Oa(), { scopes: n, assignablePolicies: o, loading: u, saving: r, error: v } = e, y = I(0), C = I(""), _ = I(""), b = I(null), l = I(null), T = I(null), z = ce(null), F = I(!1), V = ce(/* @__PURE__ */ new Set());
    let W = 0;
    const R = I("scopes"), it = I(null), rt = I(!1);
    async function et(p) {
      R.value = String(p), p === "delegations" && (rt.value = !0, await ke(), await it.value?.load());
    }
    async function w() {
      Z(), await e.load(), y.value++;
    }
    Qe(async () => {
      await w(), R.value === "delegations" && await it.value?.load();
    });
    const H = A(() => {
      const p = C.value.trim().toLowerCase(), c = (f) => !p || f.label.toLowerCase().includes(p) || f.id.toLowerCase().includes(p);
      return {
        custom: n.value.filter((f) => f.source === "custom" && c(f)),
        builtin: n.value.filter((f) => f.source !== "custom" && c(f))
      };
    }), N = A(() => n.value.find((p) => p.id === b.value) || null), L = A(() => N.value && N.value.source !== "custom" ? N.value : null), K = A(() => !!l.value?.target), st = A(() => (L.value?.policies ?? []).map(m)), ht = A(() => K.value ? st.value : []), ut = A(() => new Map(o.value.map((p) => [p.id, p]))), bt = A(() => gr(o.value)), O = A(() => (L.value?.overlay_policies ?? []).map(m));
    function m(p) {
      return p.available === !1 ? p : ut.value.get(p.id) ?? p;
    }
    const k = A(() => {
      const p = N.value, c = K.value ? p?.overlay_policies : p?.policies;
      return new Map((c ?? []).map((f) => [f.id, f]));
    }), Q = A(() => (l.value?.policyIds ?? []).map((p) => {
      const c = k.value.get(p);
      return c ? m(c) : ut.value.get(p) ?? { id: p, available: !1 };
    }));
    function Z() {
      W++, F.value = !1, z.value = null, T.value && (T.value.open = !1);
    }
    async function Re(p) {
      const c = p.currentTarget, f = L.value;
      if (!c.open || !f || z.value && !z.value.error) return;
      const U = { scope: null, loading: !0, error: "" };
      z.value = U;
      try {
        const ct = await e.loadComposition(f.id);
        if (z.value !== U) return;
        z.value = { scope: ct, loading: !1, error: "" };
      } catch (ct) {
        if (z.value !== U) return;
        z.value = { scope: null, loading: !1, error: dt(ct, "Failed to load technical policies") };
      }
    }
    const ee = A(() => {
      const p = z.value?.scope;
      if (!p) return [];
      const c = new Set(st.value.map((f) => f.id));
      return (p.base_policies ?? p.policies).filter((f) => !c.has(f.id));
    });
    function ne(p) {
      return [...new Set([...p.policies, ...p.overlay_policies ?? []].filter((c) => c.available !== !1 && ut.value.has(c.id)).map((c) => c.id))];
    }
    const oe = A(() => N.value && ne(N.value).length > 0), ae = A(() => {
      if (!l.value) return [];
      const p = /* @__PURE__ */ new Set([...l.value.policyIds, ...K.value ? V.value : []]), c = _.value.trim().toLowerCase();
      return o.value.filter((f) => !p.has(f.id) && (!c || (f.title || "").toLowerCase().includes(c) || f.id.toLowerCase().includes(c) || (f.comment || "").toLowerCase().includes(c) || (f.module || "").toLowerCase().includes(c)));
    });
    function re(p) {
      Z(), _.value = "", b.value = p.id, l.value = p.source === "custom" ? { slug: p.slug || "", label: p.label, description: p.description, policyIds: p.policies.map((c) => c.id), enabled: p.enabled, isNew: !1, target: "" } : null;
    }
    function Rt() {
      Z(), _.value = "", b.value = null, l.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (p) => p.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function ie(p) {
      const c = ne(p);
      c.length && (Rt(), Object.assign(l.value, {
        label: p.label ? `Copy of ${p.label}` : "",
        description: p.description,
        policyIds: c
      }));
    }
    function se(p) {
      return p.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function Ee(p) {
      const c = W;
      F.value = !0;
      try {
        const f = z.value?.scope ?? await e.loadComposition(p.id);
        if (c !== W) return;
        Z(), _.value = "", V.value = new Set((f.base_policies ?? f.policies).map((U) => U.id)), l.value = {
          slug: p.overlay_slug || se(p.id),
          label: p.label || vt(p.id),
          description: p.description,
          policyIds: (p.overlay_policies ?? []).map((U) => U.id),
          enabled: !0,
          isNew: !p.overlay_slug,
          target: p.id
        };
      } catch (f) {
        c === W && (v.value = dt(f, "Failed to open the role extension"));
      } finally {
        c === W && (F.value = !1);
      }
    }
    function Et(p, c) {
      !l.value || l.value.policyIds.includes(p) || K.value && V.value.has(p) || ut.value.has(p) && l.value.policyIds.splice(c ?? l.value.policyIds.length, 0, p);
    }
    function je(p) {
      l.value && (l.value.policyIds = l.value.policyIds.filter((c) => c !== p));
    }
    function De(p) {
      const c = p.dataTransfer?.getData("text/plain");
      c && Et(c);
    }
    function Ke(p, c) {
      p.stopPropagation();
      const f = p.dataTransfer?.getData("text/plain");
      if (!f || !l.value || f === c) return;
      const U = l.value.policyIds, ct = U.indexOf(f);
      if (ct === -1) {
        Et(f, U.indexOf(c));
        return;
      }
      U.splice(ct, 1), U.splice(U.indexOf(c), 0, f);
    }
    const Ue = A(() => l.value ? !l.value.isNew || l.value.target ? l.value.slug : `${se(l.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${l.value.slug}` : ""), le = A(() => !!l.value && l.value.label.trim() !== "" && (!l.value.isNew || l.value.policyIds.length > 0)), gt = I("");
    let mt = null;
    on(() => {
      mt && clearTimeout(mt);
    });
    function Me(p) {
      gt.value = p, mt && clearTimeout(mt), mt = setTimeout(() => {
        gt.value = "";
      }, 3e3);
    }
    async function We() {
      if (!l.value || !le.value) return;
      const p = l.value, c = Ue.value, f = l.value.target, U = l.value.label.trim() || c;
      await e.saveScope({
        slug: c,
        target: f,
        label: l.value.label.trim(),
        description: l.value.description.trim(),
        policies: [...l.value.policyIds],
        enabled: l.value.enabled
      }) && (p.slug = c, p.isNew = !1, l.value === p && (b.value = f || `kickside.security.scopes:${c}`), Me(`Saved “${U}”. The role will be available when assigning users.`));
    }
    async function He() {
      if (!l.value || l.value.isNew) return;
      const p = K.value;
      if (!await we.confirm({
        header: p ? "Remove extension?" : "Delete role?",
        message: p ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: p ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await e.deleteScope(l.value.slug) && (l.value = null, b.value = null);
    }
    function vt(p) {
      return p.includes(":") ? p.split(":").slice(-1)[0] : p;
    }
    return (p, c) => (a(), i("div", pi, [
      $(Vn, {
        value: R.value,
        label: "Security administration",
        items: [
          { value: "scopes", label: "Roles" },
          { value: "delegations", label: "Run as" }
        ],
        "onUpdate:value": et
      }, null, 8, ["value"]),
      rt.value ? ft((a(), x(ur, {
        key: 0,
        ref_key: "delegationPanel",
        ref: it,
        scopes: d(n)
      }, null, 8, ["scopes"])), [
        [pe, R.value === "delegations"]
      ]) : h("", !0),
      d(v) ? (a(), x(d(Ot), {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: c[0] || (c[0] = (f) => v.value = "")
      }, {
        default: B(() => [
          P(g(d(v)), 1)
        ]),
        _: 1
      })) : gt.value ? (a(), x(d(Ot), {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: c[1] || (c[1] = (f) => gt.value = "")
      }, {
        default: B(() => [
          P(g(gt.value), 1)
        ]),
        _: 1
      })) : h("", !0),
      R.value === "scopes" && d(u) && !d(n).length ? (a(), x(d(qt), {
        key: 3,
        label: "Loading security…"
      })) : ft((a(), x(d(Dn), { key: 4 }, {
        rail: B(() => [
          $(d(Hn), {
            title: "Roles",
            count: d(n).length
          }, {
            actions: B(() => [
              $(d(Lt), {
                icon: "tabler:plus",
                label: "New role",
                disabled: d(r),
                onClick: Rt
              }, null, 8, ["disabled"]),
              $(d(Lt), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: d(u),
                spin: d(u),
                onClick: w
              }, null, 8, ["disabled", "spin"])
            ]),
            _: 1
          }, 8, ["count"]),
          s("div", bi, [
            $(d(ve), {
              modelValue: C.value,
              "onUpdate:modelValue": c[2] || (c[2] = (f) => C.value = f),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          s("div", vi, [
            H.value.custom.length ? (a(), i("div", fi, "Custom")) : h("", !0),
            (a(!0), i(D, null, G(H.value.custom, (f) => (a(), i("button", {
              key: f.id,
              class: q(["ks-scope-row", { active: f.id === b.value }]),
              onClick: (U) => re(f)
            }, [
              s("span", gi, g(f.label || vt(f.id)), 1)
            ], 10, hi))), 128)),
            c[11] || (c[11] = s("div", { class: "ks-rail-group" }, "Default", -1)),
            (a(!0), i(D, null, G(H.value.builtin, (f) => (a(), i("button", {
              key: f.id,
              class: q(["ks-scope-row", { active: f.id === b.value }]),
              onClick: (U) => re(f)
            }, [
              s("span", yi, g(f.label || vt(f.id)), 1)
            ], 10, mi))), 128))
          ])
        ]),
        default: B(() => [
          l.value ? (a(), i("div", ki, [
            s("div", $i, [
              s("div", wi, [
                $(d(E), {
                  icon: K.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                s("span", null, g(K.value ? `Extend ${l.value.label || vt(l.value.target)}` : l.value.isNew ? "New role" : l.value.label || l.value.slug), 1),
                K.value ? (a(), x(d(Ft), {
                  key: 0,
                  severity: "warn"
                }, {
                  default: B(() => [...c[12] || (c[12] = [
                    P("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : h("", !0)
              ]),
              s("div", xi, [
                !l.value.isNew && !K.value && N.value ? (a(), x(d(Y), {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: d(r) || !oe.value,
                  onClick: c[3] || (c[3] = (f) => ie(N.value))
                }, {
                  default: B(() => [...c[13] || (c[13] = [
                    P("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : h("", !0),
                l.value.isNew ? h("", !0) : (a(), x(d(Y), {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: d(r),
                  onClick: He
                }, {
                  default: B(() => [
                    P(g(K.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                $(d(Y), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: d(r),
                  disabled: !le.value,
                  onClick: We
                }, {
                  default: B(() => [
                    P(g(K.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            K.value ? (a(), i("div", Ci, [
              $(d(E), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              s("span", null, [
                c[14] || (c[14] = P("Adding permissions grants them to ", -1)),
                s("b", null, "everyone assigned " + g(N.value?.label || vt(l.value.target)), 1),
                c[15] || (c[15] = P(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (a(), i("p", Si, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            s("div", _i, [
              $(d(Nt), { label: "Name" }, {
                default: B(() => [
                  $(d(fe), {
                    modelValue: l.value.label,
                    "onUpdate:modelValue": c[4] || (c[4] = (f) => l.value.label = f),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              $(d(Nt), { label: "Description" }, {
                default: B(() => [
                  $(d(fe), {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": c[5] || (c[5] = (f) => l.value.description = f),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            b.value && R.value === "scopes" ? (a(), x(ge, {
              key: 2,
              "role-id": b.value,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("div", {
              class: q(["ks-panes", { three: K.value }])
            }, [
              K.value ? (a(), i("section", Bi, [
                s("header", Pi, [
                  c[16] || (c[16] = s("span", null, "Original permissions", -1)),
                  s("span", Ii, g(ht.value.length) + " · locked", 1)
                ]),
                s("div", Ti, [
                  $(Tt, {
                    policies: ht.value,
                    titles: bt.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  ht.value.length ? h("", !0) : (a(), i("div", Ai, "No original permissions available to assign."))
                ])
              ])) : h("", !0),
              s("section", zi, [
                c[17] || (c[17] = s("header", { class: "ks-pane-head" }, [
                  s("span", null, "Available permissions"),
                  s("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                s("div", Li, [
                  $(d(ve), {
                    modelValue: _.value,
                    "onUpdate:modelValue": c[6] || (c[6] = (f) => _.value = f),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                s("div", Ni, [
                  $(Tt, {
                    policies: ae.value,
                    titles: bt.value,
                    mode: "palette",
                    onAdd: Et
                  }, null, 8, ["policies", "titles"]),
                  ae.value.length ? h("", !0) : (a(), i("div", Fi, "No matching permissions."))
                ])
              ]),
              s("section", {
                class: "ks-pane drop",
                onDragover: c[8] || (c[8] = lt(() => {
                }, ["prevent"])),
                onDrop: De
              }, [
                s("header", Oi, [
                  s("span", null, g(K.value ? "Added by you" : "In this role"), 1),
                  s("span", Vi, g(Q.value.length) + " " + g(Q.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                s("div", Ri, [
                  (a(!0), i(D, null, G(Q.value, (f) => (a(), i("div", {
                    key: f.id,
                    onDragover: c[7] || (c[7] = lt(() => {
                    }, ["prevent"])),
                    onDrop: (U) => Ke(U, f.id)
                  }, [
                    $(Ve, {
                      policy: f,
                      mode: "selected",
                      onRemove: (U) => je(f.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, Ei))), 128)),
                  Q.value.length ? h("", !0) : (a(), i("div", ji, [
                    $(d(E), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    c[18] || (c[18] = s("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : L.value ? (a(), i("div", Di, [
            s("div", Ki, [
              s("div", Ui, [
                $(d(E), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                s("span", null, g(L.value.label || vt(L.value.id)), 1)
              ]),
              s("div", Mi, [
                $(d(Y), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: F.value,
                  disabled: z.value?.loading,
                  onClick: c[9] || (c[9] = (f) => Ee(L.value))
                }, {
                  default: B(() => [
                    P(g(L.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                $(d(Y), {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !oe.value,
                  onClick: c[10] || (c[10] = (f) => ie(L.value))
                }, {
                  default: B(() => [...c[19] || (c[19] = [
                    P("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            L.value.description ? (a(), i("p", Wi, g(L.value.description), 1)) : h("", !0),
            c[23] || (c[23] = s("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            R.value === "scopes" ? (a(), x(ge, {
              key: 1,
              "role-id": L.value.id,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("section", Hi, [
              c[20] || (c[20] = s("header", { class: "ks-pane-head" }, "Permissions", -1)),
              s("div", Gi, [
                $(Tt, {
                  policies: st.value,
                  titles: bt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                st.value.length ? h("", !0) : (a(), i("div", qi, "No permissions in the original role."))
              ])
            ]),
            (a(), i("details", {
              key: L.value.id,
              ref_key: "technicalDetails",
              ref: T,
              class: "ks-technical",
              onToggle: Re
            }, [
              c[21] || (c[21] = s("summary", null, "Technical policies", -1)),
              z.value?.loading ? (a(), x(d(qt), {
                key: 0,
                label: "Loading technical policies…"
              })) : z.value?.error ? (a(), i("p", Zi, g(z.value.error) + ". Reopen to try again.", 1)) : ee.value.length ? (a(), i("ul", Ji, [
                (a(!0), i(D, null, G(ee.value, (f) => (a(), i("li", {
                  key: f.id
                }, [
                  s("strong", null, g(f.title && f.title !== f.id ? f.title : f.effect === "deny" ? "Access restriction" : "Supporting policy"), 1),
                  f.comment ? (a(), i("span", Qi, " · " + g(f.comment), 1)) : h("", !0),
                  s("small", null, [
                    s("code", null, g(f.id), 1)
                  ])
                ]))), 128))
              ])) : z.value ? (a(), i("p", Yi, "No additional technical policies.")) : h("", !0)
            ], 32)),
            L.value.overlay_policies && L.value.overlay_policies.length ? (a(), i("div", Xi, [
              s("div", ts, [
                $(d(E), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                c[22] || (c[22] = s("span", null, "Additional permissions", -1)),
                $(d(Ft), { severity: "warn" }, {
                  default: B(() => [
                    P(g(L.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              s("div", es, [
                $(Tt, {
                  policies: O.value,
                  titles: bt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : h("", !0)
          ])) : (a(), i("div", ns, [
            $(d(Ne), {
              icon: "tabler:shield-lock",
              title: "Roles",
              hint: "Choose a role to view its permissions, or create one with the permissions your team needs. Assign roles in System → Users.",
              cta: "New role",
              "cta-icon": "tabler:plus",
              onCta: Rt
            })
          ]))
        ]),
        _: 1
      }, 512)), [
        [pe, R.value === "scopes"]
      ])
    ]));
  }
}), ls = {
  rootComponent: os,
  plugins: [Ye]
};
export {
  ls as mountConfig
};
//# sourceMappingURL=lazy-mount-CeRektUr.js.map
