import { B as dt, R as Yt, s as ut, f as ot, k as ye, b as We, Q as Bt, z as At, a as Rt, c as jt, T as He, C as Ge, K as Tt, v as qe, V as de, d as ke, e as Wt, u as Ze, P as Je } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as B, resolveDirective as Xt, withDirectives as at, openBlock as a, createBlock as C, resolveDynamicComponent as pt, withCtx as P, renderSlot as U, normalizeClass as q, createElementBlock as i, createElementVNode as s, createCommentVNode as h, defineComponent as M, unref as f, createVNode as $, Fragment as j, renderList as G, createTextVNode as _, toDisplayString as g, resolveComponent as ue, computed as T, createSlots as Qe, getCurrentInstance as Ye, ref as A, onMounted as Xe, watch as It, onBeforeUnmount as tn, nextTick as $e, useId as we, withModifiers as st, shallowRef as ce, onUnmounted as en, vShow as be } from "vue";
import { Icon as E } from "@iconify/vue";
import { loadByTagName as nn, api as et, host as xe } from "@wippy-fe/proxy";
var on = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, an = dt.extend({
  name: "tab",
  classes: on
}), rn = {
  name: "BaseTab",
  extends: ut,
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
}, Ce = {
  name: "Tab",
  extends: rn,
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
      return o ? Bt(o, "data-p-disabled") || Bt(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : At(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? e : e.previousElementSibling;
      return o ? Bt(o, "data-p-disabled") || Bt(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : At(o, '[data-pc-name="tab"]') : null;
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
      We(n), this.scrollInView(n);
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
      return ye((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.d_value, this.value);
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
      return ot({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Yt
  }
};
function sn(t, e, n, o, u, r) {
  var p = Xt("ripple");
  return t.asChild ? U(t.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: q(t.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : at((a(), C(pt(t.as), B({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: P(function() {
      return [U(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[p]]);
}
Ce.render = sn;
var Se = {
  name: "ChevronLeftIcon",
  extends: Rt
};
function ln(t) {
  return bn(t) || cn(t) || un(t) || dn();
}
function dn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function un(t, e) {
  if (t) {
    if (typeof t == "string") return Ht(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ht(t, e) : void 0;
  }
}
function cn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function bn(t) {
  if (Array.isArray(t)) return Ht(t);
}
function Ht(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function pn(t, e, n, o, u, r) {
  return a(), i("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), ln(e[0] || (e[0] = [s("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Se.render = pn;
var _e = {
  name: "ChevronRightIcon",
  extends: Rt
};
function vn(t) {
  return mn(t) || gn(t) || hn(t) || fn();
}
function fn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hn(t, e) {
  if (t) {
    if (typeof t == "string") return Gt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gt(t, e) : void 0;
  }
}
function gn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function mn(t) {
  if (Array.isArray(t)) return Gt(t);
}
function Gt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function yn(t, e, n, o, u, r) {
  return a(), i("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), vn(e[0] || (e[0] = [s("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_e.render = yn;
var kn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, $n = dt.extend({
  name: "tablist",
  classes: kn
}), wn = {
  name: "BaseTabList",
  extends: ut,
  props: {},
  style: $n,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Be = {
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
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = jt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, p = u - r, m = Math.max(p, 0);
      e.scrollLeft = de(e) ? -1 * m : m;
    },
    onNextButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = jt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, p = u + r, m = e.scrollWidth - o, x = Math.min(p, m);
      e.scrollLeft = de(e) ? -1 * x : x;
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
        this.$pcTabs.isVertical() ? (o.style.height = Ge(r) + "px", o.style.top = Tt(r).top - Tt(u).top + "px") : (o.style.width = qe(r) + "px", o.style.left = Tt(r).left - Tt(u).left + "px");
      }
    },
    updateButtonState: function() {
      var e = this.$refs, n = e.list, o = e.content, u = o.scrollTop, r = o.scrollWidth, p = o.scrollHeight, m = o.offsetWidth, x = o.offsetHeight, S = Math.abs(o.scrollLeft), b = [jt(o), He(o)], l = b[0], I = b[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetHeight >= x && parseInt(u) !== p - I) : (this.isPrevButtonEnabled = S !== 0, this.isNextButtonEnabled = n.offsetWidth >= m && parseInt(S) !== r - l);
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
      return ot({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Se,
    ChevronRightIcon: _e
  },
  directives: {
    ripple: Yt
  }
}, xn = ["data-p"], Cn = ["aria-label", "tabindex"], Sn = ["data-p"], _n = ["aria-orientation"], Bn = ["aria-label", "tabindex"];
function Tn(t, e, n, o, u, r) {
  var p = Xt("ripple");
  return a(), i("div", B({
    ref: "list",
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [r.showNavigators && u.isPrevButtonEnabled ? at((a(), i("button", B({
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
  }), [(a(), C(pt(r.templates.previcon || "ChevronLeftIcon"), B({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, Cn)), [[p]]) : h("", !0), s("div", B({
    ref: "content",
    class: t.cx("content"),
    onScroll: e[1] || (e[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, t.ptm("content")), [s("div", B({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [U(t.$slots, "default"), s("span", B({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, _n)], 16, Sn), r.showNavigators && u.isNextButtonEnabled ? at((a(), i("button", B({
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
  }), [(a(), C(pt(r.templates.nexticon || "ChevronRightIcon"), B({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, Bn)), [[p]]) : h("", !0)], 16, xn);
}
Be.render = Tn;
var Pn = `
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
  root: function(e) {
    var n = e.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, In = dt.extend({
  name: "tabs",
  style: Pn,
  classes: An
}), Ln = {
  name: "BaseTabs",
  extends: ut,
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
}, Te = {
  name: "Tabs",
  extends: Ln,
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
function zn(t, e, n, o, u, r) {
  return a(), i("div", B({
    class: t.cx("root")
  }, t.ptmi("root")), [U(t.$slots, "default")], 16);
}
Te.render = zn;
const Nn = {
  key: 0,
  class: "kx-system-tab-count"
}, Fn = /* @__PURE__ */ M({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(t) {
    return (e, n) => (a(), C(f(Te), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": n[0] || (n[0] = (o) => e.$emit("update:value", String(o)))
    }, {
      default: P(() => [
        $(f(Be), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: P(() => [
            (a(!0), i(j, null, G(t.items, (o) => (a(), C(f(Ce), B({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: P(() => [
                _(g(o.label), 1),
                o.count !== void 0 ? (a(), i("b", Nn, g(o.count), 1)) : h("", !0)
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
});
var Pe = {
  name: "SpinnerIcon",
  extends: Rt
};
function Rn(t) {
  return jn(t) || En(t) || Vn(t) || On();
}
function On() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Vn(t, e) {
  if (t) {
    if (typeof t == "string") return qt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qt(t, e) : void 0;
  }
}
function En(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function jn(t) {
  if (Array.isArray(t)) return qt(t);
}
function qt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Dn(t, e, n, o, u, r) {
  return a(), i("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Rn(e[0] || (e[0] = [s("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Pe.render = Dn;
var Kn = `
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
`, Un = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Wt(n.value) && String(n.value).length === 1,
      "p-badge-dot": ke(n.value) && !o.$slots.default,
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
}, Mn = dt.extend({
  name: "badge",
  style: Kn,
  classes: Un
}), Wn = {
  name: "BaseBadge",
  extends: ut,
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
  style: Mn,
  provide: function() {
    return {
      $pcBadge: this,
      $parentInstance: this
    };
  }
};
function wt(t) {
  "@babel/helpers - typeof";
  return wt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, wt(t);
}
function pe(t, e, n) {
  return (e = Hn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Hn(t) {
  var e = Gn(t, "string");
  return wt(e) == "symbol" ? e : e + "";
}
function Gn(t, e) {
  if (wt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (wt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ae = {
  name: "Badge",
  extends: Wn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ot(pe(pe({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, qn = ["data-p"];
function Zn(t, e, n, o, u, r) {
  return a(), i("span", B({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [U(t.$slots, "default", {}, function() {
    return [_(g(t.value), 1)];
  })], 16, qn);
}
Ae.render = Zn;
var Jn = `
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
function xt(t) {
  "@babel/helpers - typeof";
  return xt = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, xt(t);
}
function tt(t, e, n) {
  return (e = Qn(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Qn(t) {
  var e = Yn(t, "string");
  return xt(e) == "symbol" ? e : e + "";
}
function Yn(t, e) {
  if (xt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Xn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-button p-component", tt(tt(tt(tt(tt(tt(tt(tt(tt({
      "p-button-icon-only": n.hasIcon && !o.label && !o.badge,
      "p-button-vertical": (o.iconPos === "top" || o.iconPos === "bottom") && o.label,
      "p-button-loading": o.loading,
      "p-button-link": o.link || o.variant === "link"
    }, "p-button-".concat(o.severity), o.severity), "p-button-raised", o.raised), "p-button-rounded", o.rounded), "p-button-text", o.text || o.variant === "text"), "p-button-outlined", o.outlined || o.variant === "outlined"), "p-button-sm", o.size === "small"), "p-button-lg", o.size === "large"), "p-button-plain", o.plain), "p-button-fluid", n.hasFluid)];
  },
  loadingIcon: "p-button-loading-icon",
  icon: function(e) {
    var n = e.props;
    return ["p-button-icon", tt({}, "p-button-icon-".concat(n.iconPos), n.label)];
  },
  label: "p-button-label"
}, to = dt.extend({
  name: "button",
  style: Jn,
  classes: Xn
}), eo = {
  name: "BaseButton",
  extends: ut,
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
  style: to,
  provide: function() {
    return {
      $pcButton: this,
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
function J(t, e, n) {
  return (e = no(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function no(t) {
  var e = oo(t, "string");
  return Ct(e) == "symbol" ? e : e + "";
}
function oo(t, e) {
  if (Ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Ot = {
  name: "Button",
  extends: eo,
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
      return B(this.asAttrs, this.a11yAttrs, this.getPTOptions("root"));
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
      return ke(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return ot(J(J(J(J(J(J(J(J(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return ot(J(J({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return ot(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: Pe,
    Badge: Ae
  },
  directives: {
    ripple: Yt
  }
}, ao = ["data-p"], ro = ["data-p"];
function io(t, e, n, o, u, r) {
  var p = ue("SpinnerIcon"), m = ue("Badge"), x = Xt("ripple");
  return t.asChild ? U(t.$slots, "default", {
    key: 1,
    class: q(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : at((a(), C(pt(t.as), B({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: P(function() {
      return [U(t.$slots, "default", {}, function() {
        return [t.loading ? U(t.$slots, "loadingicon", B({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", B({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), C(p, B({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : U(t.$slots, "icon", B({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", B({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, ao)) : h("", !0)];
        }), t.label ? (a(), i("span", B({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), g(t.label), 17, ro)) : h("", !0), t.badge ? (a(), C(m, {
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
  }, 16, ["class", "data-p"])), [[x]]);
}
Ot.render = io;
const Y = /* @__PURE__ */ M({
  __name: "KxButton",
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
    const n = t, o = e, u = T(
      () => n.variant === "danger" ? "danger" : n.variant === "primary" ? void 0 : "secondary"
    );
    return (r, p) => (a(), C(f(Ot), {
      type: t.type,
      severity: u.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: p[0] || (p[0] = (m) => o("click"))
    }, {
      default: P(() => [
        t.icon && !t.loading ? (a(), C(f(E), {
          key: 0,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        U(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), so = ["role"], lo = { class: "kx-empty-title" }, uo = {
  key: 0,
  class: "kx-empty-sub"
}, Ie = /* @__PURE__ */ M({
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
        $(f(E), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      s("div", lo, g(t.title), 1),
      t.hint || e.$slots.hint ? (a(), i("p", uo, [
        U(e.$slots, "hint", {}, () => [
          _(g(t.hint), 1)
        ])
      ])) : h("", !0),
      t.cta ? (a(), C(f(Ot), {
        key: 1,
        label: t.cta,
        onClick: n[0] || (n[0] = (o) => e.$emit("cta"))
      }, Qe({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: P(({ class: o }) => [
            $(f(E), {
              icon: t.ctaIcon,
              class: q(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : h("", !0)
    ], 8, so));
  }
}), yt = "data-kx-cut-title";
function co(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function Dt(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && co(t))
    t.hasAttribute(yt) || t.setAttribute(yt, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(yt)) {
    const o = t.getAttribute(yt) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(yt);
  }
}
const te = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Dt(t, n.text)), n.observer.observe(t)), Dt(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), Dt(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
}, bo = ["aria-current"], po = { class: "kx-cut" }, ve = /* @__PURE__ */ M({
  __name: "KxRailItem",
  props: {
    label: {},
    icon: {},
    active: { type: Boolean }
  },
  emits: ["select"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, u) => (a(), i("button", {
      type: "button",
      class: q(["kx-rail-item", { on: t.active }]),
      "aria-current": t.active ? "page" : void 0,
      onClick: u[0] || (u[0] = (r) => n("select"))
    }, [
      t.icon ? (a(), C(f(E), {
        key: 0,
        icon: t.icon,
        "aria-hidden": "true"
      }, null, 8, ["icon"])) : h("", !0),
      at((a(), i("span", po, [
        _(g(t.label), 1)
      ])), [
        [f(te)]
      ])
    ], 10, bo));
  }
}), vo = { class: "kx-formfield" }, fo = { class: "kx-formfield-label" }, ho = {
  key: 0,
  class: "kx-formfield-help"
}, Lt = /* @__PURE__ */ M({
  __name: "KxFormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (e, n) => (a(), i("label", vo, [
      s("span", fo, g(t.label), 1),
      U(e.$slots, "default"),
      t.help ? (a(), i("small", ho, g(t.help), 1)) : h("", !0)
    ]));
  }
}), zt = /* @__PURE__ */ M({
  __name: "KxIconButton",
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
  setup(t, { emit: e }) {
    const n = t, o = e, u = Ye(), r = T(
      () => Object.prototype.hasOwnProperty.call(u?.vnode.props ?? {}, "active")
    ), p = T(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), m = T(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (x, S) => (a(), C(f(Ot), {
      severity: p.value,
      text: t.variant !== "bordered" && !t.active,
      outlined: t.variant === "bordered",
      size: m.value,
      loading: t.spin,
      disabled: t.disabled || t.spin,
      pt: {
        root: {
          "aria-label": t.label,
          "aria-pressed": r.value ? String(t.active) : void 0,
          title: t.label
        }
      },
      onClick: S[0] || (S[0] = (b) => o("click"))
    }, {
      icon: P(() => [
        $(f(E), {
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), go = { class: "kx-notice-text" }, Nt = /* @__PURE__ */ M({
  __name: "KxNotice",
  props: {
    severity: { default: "info" }
  },
  emits: ["dismiss"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = T(() => n.severity === "danger" ? "error" : n.severity), r = T(
      () => n.severity === "danger" ? "tabler:alert-triangle" : n.severity === "success" ? "tabler:circle-check" : "tabler:info-circle"
    );
    return (p, m) => (a(), i("div", {
      class: q(["kx-notice", u.value]),
      role: "status"
    }, [
      $(f(E), {
        icon: r.value,
        "aria-hidden": "true"
      }, null, 8, ["icon"]),
      s("span", go, [
        U(p.$slots, "default")
      ]),
      s("button", {
        type: "button",
        class: "kx-iconbtn sm",
        "aria-label": "Dismiss",
        onClick: m[0] || (m[0] = (x) => o("dismiss"))
      }, [
        $(f(E), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])
    ], 2));
  }
});
var mo = `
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
`, yo = {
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
}, ko = dt.extend({
  name: "tag",
  style: mo,
  classes: yo
}), $o = {
  name: "BaseTag",
  extends: ut,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: ko,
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
function wo(t, e, n) {
  return (e = xo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function xo(t) {
  var e = Co(t, "string");
  return St(e) == "symbol" ? e : e + "";
}
function Co(t, e) {
  if (St(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (St(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Le = {
  name: "Tag",
  extends: $o,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ot(wo({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, So = ["data-p"];
function _o(t, e, n, o, u, r) {
  return a(), i("span", B({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (a(), C(pt(t.$slots.icon), B({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", B({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : h("", !0), t.value != null || t.$slots.default ? U(t.$slots, "default", {
    key: 2
  }, function() {
    return [s("span", B({
      class: t.cx("label")
    }, t.ptm("label")), g(t.value), 17)];
  }) : h("", !0)], 16, So);
}
Le.render = _o;
const Bo = {
  key: 0,
  class: "kx-pill-dot",
  "aria-hidden": "true"
}, Ft = /* @__PURE__ */ M({
  __name: "KxPill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(t) {
    return (e, n) => at((a(), C(f(Le), {
      severity: t.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: P(() => [
        t.dot ? (a(), i("span", Bo)) : t.icon ? (a(), C(f(E), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        U(e.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [f(te)]
    ]);
  }
}), To = { class: "kx-railhead" }, Po = { class: "kx-railhead-title" }, Ao = { key: 0 }, Io = { class: "kx-railhead-acts" }, Lo = /* @__PURE__ */ M({
  __name: "KxRailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", To, [
      s("span", Po, [
        _(g(t.title), 1),
        t.count !== void 0 ? (a(), i("b", Ao, g(t.count), 1)) : h("", !0)
      ]),
      s("div", Io, [
        U(e.$slots, "actions")
      ])
    ]));
  }
}), zo = { class: "kx-search" }, No = ["aria-label", "value", "placeholder"], fe = /* @__PURE__ */ M({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, u) => (a(), i("div", zo, [
      $(f(E), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      s("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": t.placeholder || "Search",
        value: t.modelValue,
        placeholder: t.placeholder || "Search",
        onInput: u[0] || (u[0] = (r) => n("update:modelValue", r.target.value))
      }, null, 40, No),
      t.modelValue ? (a(), i("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: u[1] || (u[1] = (r) => n("update:modelValue", ""))
      }, [
        $(f(E), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : h("", !0)
    ]));
  }
}), Fo = { class: "kx-shell" }, Ro = { class: "kx-rail" }, Oo = /* @__PURE__ */ M({
  __name: "KxShell",
  props: {
    pane: { type: Boolean }
  },
  setup(t) {
    return (e, n) => (a(), i("div", Fo, [
      s("aside", Ro, [
        U(e.$slots, "rail")
      ]),
      s("main", {
        class: q(["kx-main", { "kx-system-pane": t.pane }])
      }, [
        U(e.$slots, "default")
      ], 2)
    ]));
  }
}), Vo = {
  class: "kx-loading kx-loading-centered",
  role: "status"
}, Eo = { class: "kx-loading-inner" }, jo = { key: 0 }, Zt = /* @__PURE__ */ M({
  __name: "KxSpinner",
  props: {
    label: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", Vo, [
      s("div", Eo, [
        $(f(E), {
          icon: "tabler:loader-2",
          class: "spin",
          "aria-label": t.label || "Loading"
        }, null, 8, ["aria-label"]),
        t.label ? (a(), i("span", jo, g(t.label), 1)) : h("", !0)
      ])
    ]));
  }
}), Do = ["type", "value", "placeholder", "readonly", "disabled", "autocomplete", "min", "max", "step"], he = /* @__PURE__ */ M({
  __name: "KxTextInput",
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
    function o(u) {
      n("update:modelValue", u.target.value);
    }
    return (u, r) => (a(), i("input", {
      class: q(["kx-textinput", t.mono && "mono"]),
      type: t.type,
      value: t.modelValue,
      placeholder: t.placeholder,
      readonly: t.readonly,
      disabled: t.disabled,
      autocomplete: t.autocomplete,
      min: t.min,
      max: t.max,
      step: t.step,
      onInput: o
    }, null, 42, Do));
  }
});
var ze = {
  name: "TimesCircleIcon",
  extends: Rt
};
function Ko(t) {
  return Ho(t) || Wo(t) || Mo(t) || Uo();
}
function Uo() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Mo(t, e) {
  if (t) {
    if (typeof t == "string") return Jt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jt(t, e) : void 0;
  }
}
function Wo(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Ho(t) {
  if (Array.isArray(t)) return Jt(t);
}
function Jt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function Go(t, e, n, o, u, r) {
  return a(), i("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Ko(e[0] || (e[0] = [s("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ze.render = Go;
var qo = `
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
`, Zo = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, Jo = dt.extend({
  name: "chip",
  style: qo,
  classes: Zo
}), Qo = {
  name: "BaseChip",
  extends: ut,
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
  style: Jo,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Ne = {
  name: "Chip",
  extends: Qo,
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
      return ot({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: ze
  }
}, Yo = ["aria-label", "data-p"], Xo = ["src"];
function ta(t, e, n, o, u, r) {
  return u.visible ? (a(), i("div", B({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [U(t.$slots, "default", {}, function() {
    return [t.image ? (a(), i("img", B({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, Xo)) : t.$slots.icon ? (a(), C(pt(t.$slots.icon), B({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", B({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : h("", !0), t.label !== null ? (a(), i("div", B({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), g(t.label), 17)) : h("", !0)];
  }), t.removable ? U(t.$slots, "removeicon", {
    key: 0,
    removeCallback: r.close,
    keydownCallback: r.onKeydown
  }, function() {
    return [(a(), C(pt(t.removeIcon ? "span" : "TimesCircleIcon"), B({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: r.close,
      onKeydown: r.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : h("", !0)], 16, Yo)) : h("", !0);
}
Ne.render = ta;
var ea = {
  name: "BaseEditableHolder",
  extends: ut,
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
      return n.find(Wt);
    }
  },
  computed: {
    $filled: function() {
      return Wt(this.d_value);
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
}, na = {
  name: "BaseInput",
  extends: ea,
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
}, oa = `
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
`, aa = {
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
}, ra = dt.extend({
  name: "radiobutton",
  style: oa,
  classes: aa
}), ia = {
  name: "BaseRadioButton",
  extends: na,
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
  style: ra,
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
function sa(t, e, n) {
  return (e = la(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function la(t) {
  var e = da(t, "string");
  return _t(e) == "symbol" ? e : e + "";
}
function da(t, e) {
  if (_t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (_t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Qt = {
  name: "RadioButton",
  extends: ia,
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
      return e != null && (this.binary ? !!e : ye(e, this.value));
    },
    dataP: function() {
      return ot(sa({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, ua = ["data-p-checked", "data-p-disabled", "data-p"], ca = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], ba = ["data-p"], pa = ["data-p"];
function va(t, e, n, o, u, r) {
  return a(), i("div", B({
    class: t.cx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [s("input", B({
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
  }, r.getPTOptions("input")), null, 16, ca), s("div", B({
    class: t.cx("box")
  }, r.getPTOptions("box"), {
    "data-p": r.dataP
  }), [s("div", B({
    class: t.cx("icon")
  }, r.getPTOptions("icon"), {
    "data-p": r.dataP
  }), null, 16, pa)], 16, ba)], 16, ua);
}
Qt.render = va;
const fa = { class: "kx-wcmount" }, ha = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Kt = /* @__PURE__ */ M({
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
    const n = t, o = e, u = A(null), r = A(!1);
    let p = null, m = 0;
    const x = /* @__PURE__ */ new Set();
    function S(w) {
      w.composedPath()[0] === p && (w.stopPropagation(), o("change", w.detail));
    }
    function b(w) {
      return w.composedPath()[0] !== p ? !1 : (w.stopPropagation(), !0);
    }
    function l(w) {
      b(w) && o("select", w.detail);
    }
    function I(w) {
      b(w) && o("created", w.detail);
    }
    function L(w) {
      b(w) && o("close", w.detail);
    }
    function F(w) {
      b(w) && o("error", w.detail);
    }
    function O(w) {
      if (typeof w == "string") return w;
      try {
        return JSON.stringify(w ?? {});
      } catch {
        return null;
      }
    }
    function W() {
      if (!p) return;
      const w = O(n.config);
      if (w !== null && p.setAttribute("config", w), n.schema !== void 0 && n.schema !== null) {
        const N = O(n.schema);
        N !== null && p.setAttribute("schema", N);
      }
      if (n.meta !== void 0 && n.meta !== null) {
        const N = O(n.meta);
        N !== null && p.setAttribute("meta", N);
      }
      n.provider && p.setAttribute("provider", n.provider), n.label && p.setAttribute("label", n.label);
      const H = n.attrs || {};
      for (const N of [...x])
        (!(N in H) || H[N] == null) && (p.removeAttribute(N), x.delete(N));
      for (const [N, z] of Object.entries(H)) {
        if (z == null) continue;
        const D = typeof z == "object" ? O(z) : String(z);
        D !== null && (p.setAttribute(N, D), x.add(N));
      }
    }
    function V(w = p) {
      w && (w.removeEventListener("config-changed", S), w.removeEventListener("change", S), w.removeEventListener("select", l), w.removeEventListener("created", I), w.removeEventListener("close", L), w.removeEventListener("error", F), w === p && (p = null), x.clear());
    }
    async function rt(w) {
      if (!customElements.get(w))
        try {
          await nn(w, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function nt() {
      const w = ++m, H = u.value, N = n.tag;
      if (r.value = !1, !!H && (V(), H.innerHTML = "", !!N))
        try {
          if (await rt(N), w !== m || u.value !== H || n.tag !== N) return;
          const z = document.createElement(N);
          z.classList.add("kx-wcmount-surface"), p = z, W(), z.addEventListener("config-changed", S), z.addEventListener("change", S), z.addEventListener("select", l), z.addEventListener("created", I), z.addEventListener("close", L), z.addEventListener("error", F), z.style.display = "block", H.appendChild(z), r.value = !customElements.get(N);
        } catch {
          w === m && (r.value = !0);
        }
    }
    async function X() {
      r.value = !1, await $e(), await nt();
    }
    return Xe(nt), It(() => n.tag, nt), It(() => [n.config, n.schema, n.meta, n.provider, n.label, n.attrs], W, { deep: !0 }), tn(() => {
      m += 1, V();
    }), (w, H) => (a(), i("div", fa, [
      r.value ? (a(), i("div", ha, [
        H[0] || (H[0] = s("span", null, "This setup panel couldn’t load.", -1)),
        s("button", {
          type: "button",
          onClick: X
        }, "Try again")
      ])) : (a(), i("div", {
        key: 1,
        ref_key: "host",
        ref: u
      }, null, 512))
    ]));
  }
});
function lt(t, e) {
  const n = t?.response?.data ?? t?.data;
  return typeof n?.error == "string" && n.error ? n.error : typeof n?.message == "string" && n.message ? n.message : t instanceof Error ? t.message : e;
}
function ga() {
  const t = A([]), e = A([]), n = A(!0), o = A(!1), u = A("");
  let r = 0;
  async function p() {
    const b = ++r;
    n.value = !0, u.value = "";
    try {
      const [l, I] = await Promise.all([
        et.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        et.get("/api/v1/security/policies?assignable=true")
      ]);
      if (b !== r) return;
      t.value = l.data?.scopes ?? [], e.value = I.data?.policies ?? [];
    } catch (l) {
      b === r && (u.value = lt(l, "failed to load security"));
    } finally {
      b === r && (n.value = !1);
    }
  }
  async function m(b) {
    const I = (await et.get(`/api/v1/security/scopes?id=${encodeURIComponent(b)}`)).data?.scopes?.[0];
    if (!I) throw new Error("Role no longer available");
    return I;
  }
  async function x(b) {
    o.value = !0, u.value = "";
    try {
      return await et.post("/api/v1/security/scopes", b), await p(), !0;
    } catch (l) {
      return u.value = lt(l, "failed to save scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  async function S(b) {
    o.value = !0, u.value = "";
    try {
      return await et.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(b)}`), await p(), !0;
    } catch (l) {
      return u.value = lt(l, "failed to delete scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: e, loading: n, saving: o, error: u, load: p, loadComposition: m, saveScope: x, deleteScope: S };
}
function ma() {
  const t = A([]), e = A(!1), n = A(!1), o = A(""), u = A(""), r = A(null);
  let p = 0;
  async function m() {
    const b = ++p;
    e.value = !0, o.value = "";
    try {
      const { data: l } = await et.get("/api/v1/security/delegations");
      if (l?.success !== !0 || !Array.isArray(l.delegations))
        throw new Error(l?.error || "Delegation inventory is unconfirmed");
      b === p && (t.value = l.delegations);
    } catch (l) {
      b === p && (o.value = lt(l, "Could not load run-as permissions"));
    } finally {
      b === p && (e.value = !1);
    }
  }
  async function x() {
    if (!r.value || n.value) return;
    const b = r.value;
    n.value = !0, o.value = "", u.value = "";
    try {
      const { data: l } = b.method === "save" ? await et.post("/api/v1/security/delegations", b.request) : await et.delete("/api/v1/security/delegations", { data: b.request });
      if (l?.success !== !0) throw new Error(l?.error || "Run-as request is unconfirmed");
      r.value = null, u.value = b.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await m();
    } catch (l) {
      o.value = lt(l, "Could not confirm run-as request");
      const I = l?.response?.status;
      I && I >= 400 && I < 500 && (r.value = null);
    } finally {
      n.value = !1;
    }
  }
  async function S(b, l) {
    r.value || n.value || (r.value = { method: b, request: {
      ...l,
      principal: { ...l.principal },
      ...l.groups ? { groups: [...l.groups].sort() } : {}
    } }, await x());
  }
  return { delegations: t, loading: e, saving: n, error: o, confirmation: u, pending: r, load: m, mutate: S, submit: x };
}
const ya = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, ka = { class: "kx-system-tools" }, $a = { class: "ks-runas-head kx-system-toolbar" }, wa = { class: "ks-runas-count" }, xa = { class: "ks-runas-acts" }, Ca = { class: "kx-system-body ks-runas-body" }, Sa = {
  key: 0,
  role: "alert"
}, _a = { class: "ks-runas-form-head" }, Ba = ["disabled", "inert"], Ta = { class: "ks-runas-steps" }, Pa = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, Aa = { class: "ks-runas-component-options" }, Ia = ["for"], La = ["for"], za = { class: "ks-runas-form-foot" }, Na = {
  key: 3,
  class: "ks-runas-pending"
}, Fa = {
  key: 6,
  class: "ks-runas-list"
}, Ra = { class: "ks-runas-grant-body" }, Oa = { class: "ks-runas-grant-line" }, Va = {
  key: 0,
  class: "ks-runas-who"
}, Ea = { class: "ks-runas-verb" }, ja = { class: "ks-runas-who" }, Da = { class: "ks-runas-grant-meta" }, Ka = { key: 0 }, Ua = { key: 1 }, Ma = { key: 2 }, Wa = /* @__PURE__ */ M({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: e }) {
    const n = t, o = ma(), { delegations: u, loading: r, saving: p, error: m, confirmation: x, pending: S } = o, b = A(!1), l = A(!1), I = A(""), L = A(""), F = A(!0), O = we(), W = A([]), V = T(() => p.value || !!S.value), rt = T(() => !!I.value && W.value.length > 0 && (F.value || !!L.value)), nt = T(() => {
      const R = {};
      for (const y of n.scopes) R[y.id] = y.label || "Group unavailable";
      return R;
    }), X = A({});
    It(u, async (R) => {
      const y = [...new Set(R.map((k) => k.principal.id))].filter((k) => !X.value[k]);
      if (y.length)
        try {
          const { data: k } = await et.post("/api/v1/principals/resolve", { refs: y.map((Z) => ({ type: "user", id: Z })) }), Q = { ...X.value };
          for (const Z of Array.isArray(k?.principals) ? k.principals : [])
            Z && typeof Z.id == "string" && typeof Z.label == "string" && (Q[Z.id] = Z.label);
          X.value = Q;
        } catch (k) {
          m.value = k && typeof k == "object" && "message" in k ? String(k.message) : "Could not resolve account names";
        }
    });
    const w = T(() => u.value.filter((R) => R.active)), H = T(() => u.value.filter((R) => !R.active)), N = T(() => l.value ? [...w.value, ...H.value] : w.value);
    function z(R, y) {
      if (!R || typeof R != "object") return;
      const k = R;
      V.value || k.type !== y || typeof k.id != "string" || (y === "user" ? I.value = k.id : k.id && !W.value.some((Q) => Q.id === k.id) && W.value.push({ id: k.id, label: typeof k.label == "string" ? k.label : k.id }));
    }
    function D(R) {
      const y = R && typeof R == "object" ? R.thread_id : void 0;
      !V.value && typeof y == "string" && (L.value = y);
    }
    function it(R) {
      m.value = R && typeof R == "object" && "message" in R ? String(R.message) : "Could not load the picker";
    }
    function ht() {
      I.value = "", L.value = "", F.value = !0, W.value = [], b.value = !0;
    }
    async function ct() {
      rt.value && (await o.mutate("save", {
        principal: { kind: "user", id: I.value },
        root: F.value ? "*" : L.value,
        groups: W.value.map((R) => R.id)
      }), !m.value && !S.value && (b.value = !1));
    }
    async function vt(R) {
      await xe.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${R.groups.map((k) => nt.value[k] || "Group unavailable").join(", ")} can no longer choose ${X.value[R.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: R.principal, root: R.root });
    }
    return e({ load: o.load }), (R, y) => (a(), i("section", ya, [
      s("div", ka, [
        s("header", $a, [
          s("span", wa, g(w.value.length) + " active " + g(w.value.length === 1 ? "permission" : "permissions"), 1),
          s("div", xa, [
            $(zt, {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: f(r) || V.value,
              spin: f(r),
              onClick: f(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            b.value ? h("", !0) : (a(), C(Y, {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: V.value,
              onClick: ht
            }, {
              default: P(() => [...y[9] || (y[9] = [
                _("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        y[10] || (y[10] = s("p", { class: "ks-runas-lede" }, [
          _(" Agents, automations and workflows run with the access of the account set in their "),
          s("b", null, "Run as"),
          _(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      s("div", Ca, [
        f(m) ? (a(), i("div", Sa, [
          $(Nt, {
            severity: "danger",
            onDismiss: y[0] || (y[0] = (k) => m.value = "")
          }, {
            default: P(() => [
              _(g(f(m)), 1)
            ]),
            _: 1
          })
        ])) : h("", !0),
        f(x) ? (a(), C(Nt, {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: y[1] || (y[1] = (k) => x.value = "")
        }, {
          default: P(() => [
            _(g(f(x)), 1)
          ]),
          _: 1
        })) : h("", !0),
        b.value ? (a(), i("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: st(ct, ["prevent"])
        }, [
          s("div", _a, [
            y[11] || (y[11] = s("span", null, "New run-as permission", -1)),
            $(zt, {
              icon: "tabler:x",
              label: "Cancel",
              disabled: V.value,
              onClick: y[2] || (y[2] = (k) => b.value = !1)
            }, null, 8, ["disabled"])
          ]),
          s("fieldset", {
            disabled: V.value,
            inert: V.value
          }, [
            s("ol", Ta, [
              s("li", null, [
                $(Lt, {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: P(() => [
                    $(Kt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: I.value },
                      onChange: y[3] || (y[3] = (k) => z(k, "user")),
                      onError: it
                    }, null, 8, ["config"])
                  ]),
                  _: 1
                })
              ]),
              s("li", null, [
                $(Lt, {
                  label: "Who may choose it",
                  help: "Members of these groups see this account in the Run as setting. Nobody's group membership changes."
                }, {
                  default: P(() => [
                    $(Kt, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: y[4] || (y[4] = (k) => z(k, "group")),
                      onError: it
                    })
                  ]),
                  _: 1
                }),
                W.value.length ? (a(), i("div", Pa, [
                  (a(!0), i(j, null, G(W.value, (k) => (a(), C(f(Ne), {
                    key: k.id,
                    label: k.label,
                    removable: !V.value,
                    pt: { removeIcon: { "aria-label": `Remove group ${k.label}` } },
                    onRemove: (Q) => W.value = W.value.filter((Z) => Z.id !== k.id)
                  }, null, 8, ["label", "removable", "pt", "onRemove"]))), 128))
                ])) : h("", !0)
              ]),
              s("li", null, [
                s("fieldset", null, [
                  y[14] || (y[14] = s("legend", { class: "kx-formfield-label" }, "On which components", -1)),
                  s("div", Aa, [
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${f(O)}-any`
                    }, [
                      $(f(Qt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": y[5] || (y[5] = (k) => F.value = k),
                        "input-id": `${f(O)}-any`,
                        name: f(O),
                        value: !0,
                        disabled: V.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      y[12] || (y[12] = _(" Any component ", -1))
                    ], 8, Ia),
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${f(O)}-one`
                    }, [
                      $(f(Qt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": y[6] || (y[6] = (k) => F.value = k),
                        "input-id": `${f(O)}-one`,
                        name: f(O),
                        value: !1,
                        disabled: V.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      y[13] || (y[13] = _(" One component ", -1))
                    ], 8, La)
                  ]),
                  y[15] || (y[15] = s("small", { class: "kx-formfield-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                F.value ? h("", !0) : (a(), C(Kt, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: L.value ? { thread_id: L.value } : {},
                  onChange: D,
                  onError: it
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Ba),
          s("div", za, [
            $(Y, {
              variant: "ghost",
              small: "",
              disabled: V.value,
              onClick: y[7] || (y[7] = (k) => b.value = !1)
            }, {
              default: P(() => [...y[16] || (y[16] = [
                _("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            $(Y, {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !rt.value || V.value,
              loading: f(p),
              onClick: ct
            }, {
              default: P(() => [...y[17] || (y[17] = [
                _("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : h("", !0),
        f(S) && !f(p) ? (a(), i("div", Na, [
          y[19] || (y[19] = s("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          $(Y, {
            small: "",
            onClick: f(o).submit
          }, {
            default: P(() => [...y[18] || (y[18] = [
              _("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : h("", !0),
        H.value.length ? (a(), C(Y, {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": l.value,
          onClick: y[8] || (y[8] = (k) => l.value = !l.value)
        }, {
          default: P(() => [
            _(g(l.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : h("", !0),
        f(r) && !f(u).length ? (a(), C(Zt, {
          key: 5,
          label: "Loading run-as permissions…"
        })) : N.value.length ? (a(), i("div", Fa, [
          (a(!0), i(j, null, G(N.value, (k) => (a(), i("article", {
            key: k.policy_id,
            class: q(["kx-card ks-runas-grant", { revoked: !k.active }])
          }, [
            $(f(E), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            s("div", Ra, [
              s("div", Oa, [
                k.active ? (a(), i("span", Va, g(k.groups.map((Q) => nt.value[Q] || "Group unavailable").join(", ")), 1)) : h("", !0),
                s("span", Ea, g(k.active ? "can run as" : "Permission to run as"), 1),
                s("span", ja, g(X.value[k.principal.id] || "Account unavailable"), 1)
              ]),
              s("div", Da, [
                k.root === "*" ? (a(), i("span", Ka, "on any component they manage")) : k.root_label ? (a(), i("span", Ua, [
                  y[20] || (y[20] = _("on ", -1)),
                  s("b", null, g(k.root_label), 1)
                ])) : (a(), i("span", Ma, "on an unavailable component"))
              ])
            ]),
            k.active ? (a(), C(Y, {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: V.value,
              "aria-label": `Revoke run-as permission for ${X.value[k.principal.id] || "Account unavailable"}`,
              onClick: (Q) => vt(k)
            }, {
              default: P(() => [...y[22] || (y[22] = [
                _("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (a(), C(Ft, {
              key: 0,
              severity: "secondary"
            }, {
              default: P(() => [...y[21] || (y[21] = [
                _("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !f(m) && !b.value ? (a(), C(Ie, {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: P(() => [...y[23] || (y[23] = [
            _("Without an active permission, the Run as setting offers only ", -1),
            s("b", null, "Me", -1),
            _(".", -1)
          ])]),
          _: 1
        })) : h("", !0)
      ])
    ]));
  }
}), Ha = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, ge = ["root_admin", "module_access", "module_management", "tool_access"];
function Ga(t) {
  return t.effect === "deny" ? "Blocks" : t.grants?.administrative && t.intent !== "root_admin" ? "Administration" : t.intent && Ha[t.intent] || "Allows";
}
function Ut(t) {
  const e = ge.indexOf(t.intent ?? "");
  return e === -1 ? ge.length : e;
}
function $t(t) {
  return t.title?.trim() && t.title !== t.id ? t.title : t.available === !1 ? "Unavailable permission" : t.module || "Permission";
}
function qa(t) {
  const e = t.grants?.counts;
  return e ? [
    { key: "view", label: "View", count: e.view, icon: "tabler:eye" },
    { key: "change", label: "Change", count: e.change, icon: "tabler:pencil" },
    { key: "blocks", label: "Blocks", count: e.restricted + e.other_restricted, icon: "tabler:ban" }
  ].filter((o) => o.count > 0) : [];
}
function Za(t) {
  const e = t.grants;
  return e ? e.counts.endpoints || e.counts.restricted || e.counts.other_restricted ? "" : e.counts.other ? "Behind-the-scenes access only" : e.incomplete ? "Details incomplete" : "Grants nothing" : t.intent === "root_admin" ? "Full administrative access" : "";
}
function Mt(t) {
  return t.title?.trim() || t.comment?.trim() || void 0;
}
const Ja = {
  access: "Resource access",
  contract: "Contracts",
  env: "Environment variables",
  funcs: "Functions",
  process: "Processes",
  registry: "Registry entries"
};
function Qa(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const o of t.grants?.other ?? []) {
    const u = `${o.effect}:${o.kind}`;
    let r = e.get(u);
    if (!r) {
      const m = Ja[o.kind] ?? o.kind.charAt(0).toUpperCase() + o.kind.slice(1);
      r = { kind: o.kind, label: m, effect: o.effect, verbs: [], resources: 0, actions: [] }, e.set(u, r), n.set(u, /* @__PURE__ */ new Set());
    }
    const p = n.get(u);
    for (const m of o.resources) p.add(m.id);
    r.verbs.push(o.action.slice(o.action.indexOf(".") + 1)), r.actions.push(o), r.resources = p.size;
  }
  return [...e.values()].sort((o, u) => +(o.effect === "deny") - +(u.effect === "deny") || o.label.localeCompare(u.label));
}
function Ya(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t)
    n.surface && n.intent === "module_access" && !e.has(n.surface) && e.set(n.surface, n.module || $t(n));
  return e;
}
function Xa(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t) {
    const p = r.surface ?? "", m = n.get(p);
    m ? m.push(r) : n.set(p, [r]);
  }
  const o = [];
  for (const [r, p] of n)
    p.sort((m, x) => Ut(m) - Ut(x) || $t(m).localeCompare($t(x)) || m.id.localeCompare(x.id)), o.push({ surface: r, title: p[0]?.module || e.get(r) || $t(p[0]), policies: p });
  const u = (r) => Ut(r.policies[0]) === 0 ? 0 : 1;
  return o.sort((r, p) => u(r) - u(p) || r.title.localeCompare(p.title) || r.surface.localeCompare(p.surface));
}
const tr = { class: "ks-grants" }, er = {
  key: 0,
  class: "ks-grants-note"
}, nr = {
  key: 1,
  class: "ks-grants-columns"
}, or = { class: "ks-grants-head" }, ar = { class: "ks-grants-count" }, rr = { class: "ks-grants-list" }, ir = ["title"], sr = ["data-method"], lr = { class: "ks-grant-text" }, dr = {
  key: 0,
  class: "ks-grant-label"
}, ur = {
  key: 1,
  class: "ks-grant-path"
}, cr = {
  key: 2,
  class: "ks-grant-id"
}, br = {
  key: 0,
  class: "ks-grant-cond",
  title: "Applies only when the permission's conditions match"
}, pr = {
  key: 2,
  class: "ks-grants-services"
}, vr = { class: "ks-grants-list" }, fr = { class: "ks-service-label" }, hr = { class: "ks-service-verbs" }, gr = { class: "ks-service-count" }, mr = {
  key: 0,
  class: "ks-service-ids"
}, yr = { class: "ks-grants-foot" }, kr = ["aria-pressed"], $r = {
  key: 3,
  class: "ks-grants-ids"
}, wr = /* @__PURE__ */ M({
  __name: "PolicyGrants",
  props: {
    policy: {}
  },
  setup(t) {
    const e = t, n = A(!1), o = T(() => e.policy.grants), u = T(() => [
      { key: "view", label: "Can view", endpoints: o.value?.view ?? [] },
      { key: "change", label: "Can change", endpoints: o.value?.change ?? [] },
      { key: "blocks", label: "Blocked", endpoints: o.value?.restricted ?? [] }
    ].filter((x) => x.endpoints.length)), r = T(() => Qa(e.policy));
    function p(x) {
      return x.split(/(\{[^}]+\})/).filter(Boolean).map((S) => ({ text: S, param: S.startsWith("{") }));
    }
    function m(x) {
      return `${x.method} ${x.path}`;
    }
    return (x, S) => (a(), i("div", tr, [
      o.value?.incomplete ? (a(), i("p", er, "Some of what this permission includes is no longer installed.")) : h("", !0),
      u.value.length ? (a(), i("div", nr, [
        (a(!0), i(j, null, G(u.value, (b) => (a(), i("section", {
          key: b.key,
          class: q(["ks-grants-col", b.key])
        }, [
          s("h4", or, [
            _(g(b.label) + " ", 1),
            s("span", ar, g(b.endpoints.length), 1)
          ]),
          s("ul", rr, [
            (a(!0), i(j, null, G(b.endpoints, (l) => (a(), i("li", {
              key: l.id,
              class: "ks-grant",
              title: m(l)
            }, [
              s("span", {
                class: "ks-grant-method",
                "data-method": l.method
              }, g(l.method), 9, sr),
              s("span", lr, [
                f(Mt)(l) ? (a(), i("span", dr, g(f(Mt)(l)), 1)) : h("", !0),
                !f(Mt)(l) || n.value ? (a(), i("span", ur, [
                  (a(!0), i(j, null, G(p(l.path), (I, L) => (a(), i("span", {
                    key: L,
                    class: q({ "ks-grant-param": I.param })
                  }, g(I.text), 3))), 128))
                ])) : h("", !0),
                n.value ? (a(), i("span", cr, g(l.id), 1)) : h("", !0)
              ]),
              l.conditional ? (a(), i("span", br, "Conditional")) : h("", !0)
            ], 8, ir))), 128))
          ])
        ], 2))), 128))
      ])) : h("", !0),
      r.value.length ? (a(), i("section", pr, [
        S[1] || (S[1] = s("h4", { class: "ks-grants-head" }, "Behind the scenes", -1)),
        s("ul", vr, [
          (a(!0), i(j, null, G(r.value, (b) => (a(), i("li", {
            key: `${b.effect}:${b.kind}`,
            class: q(["ks-service", { blocked: b.effect === "deny" }])
          }, [
            s("span", fr, g(b.effect === "deny" ? `Blocks ${b.label.toLowerCase()}` : b.label), 1),
            s("span", hr, g(b.verbs.filter((l) => l !== b.kind).join(", ")), 1),
            s("span", gr, g(b.resources) + " " + g(b.resources === 1 ? "resource" : "resources"), 1),
            n.value ? (a(), i("ul", mr, [
              (a(!0), i(j, null, G(b.actions, (l) => (a(), i("li", {
                key: l.action
              }, [
                s("code", null, g(l.action), 1),
                (a(!0), i(j, null, G(l.resources, (I) => (a(), i("span", {
                  key: I.id,
                  class: "ks-grant-id"
                }, [
                  _(g(I.id), 1),
                  I.conditional ? (a(), i(j, { key: 0 }, [
                    _(" (conditional)")
                  ], 64)) : h("", !0)
                ]))), 128))
              ]))), 128))
            ])) : h("", !0)
          ], 2))), 128))
        ])
      ])) : h("", !0),
      s("footer", yr, [
        s("button", {
          type: "button",
          class: "ks-grants-tech",
          "aria-pressed": n.value,
          onClick: S[0] || (S[0] = (b) => n.value = !n.value)
        }, g(n.value ? "Hide technical ids" : "Show technical ids"), 9, kr)
      ]),
      n.value ? (a(), i("dl", $r, [
        S[3] || (S[3] = s("dt", null, "Permission", -1)),
        s("dd", null, [
          s("code", null, g(t.policy.id), 1)
        ]),
        o.value?.included?.length ? (a(), i(j, { key: 0 }, [
          S[2] || (S[2] = s("dt", null, "Includes", -1)),
          (a(!0), i(j, null, G(o.value.included, (b) => (a(), i("dd", { key: b }, [
            s("code", null, g(b), 1)
          ]))), 128))
        ], 64)) : h("", !0)
      ])) : h("", !0)
    ]));
  }
}), xr = ["draggable"], Cr = { class: "ks-pcard-row" }, Sr = { class: "ks-pcard-body" }, _r = { class: "ks-pcard-head" }, Br = ["title"], Tr = {
  key: 1,
  class: "ks-pcard-module"
}, Pr = {
  key: 0,
  class: "ks-pcard-comment"
}, Ar = {
  key: 1,
  class: "ks-pcard-comment"
}, Ir = { class: "ks-pcard-facts" }, Lr = {
  key: 0,
  class: "ks-pcard-note"
}, zr = ["aria-expanded", "aria-controls", "aria-label"], Nr = ["id"], Fr = ["aria-label"], Rr = ["aria-label"], Fe = /* @__PURE__ */ M({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {},
    moduleShown: { type: Boolean }
  },
  emits: ["add", "remove"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = we(), r = A(!1), p = T(() => $t(n.policy)), m = T(() => n.policy.available !== !1), x = T(() => qa(n.policy)), S = T(() => Za(n.policy)), b = T(() => Ga(n.policy)), l = T(() => n.policy.effect === "deny" ? "danger" : n.policy.intent === "root_admin" || n.policy.intent === "module_management" || n.policy.grants?.administrative ? "warn" : n.policy.intent === "tool_access" ? "info" : "success");
    function I(L) {
      n.mode === "locked" || !L.dataTransfer || (L.dataTransfer.setData("text/plain", n.policy.id), L.dataTransfer.effectAllowed = n.mode === "palette" ? "copy" : "move");
    }
    return (L, F) => (a(), i("div", {
      class: q(["kx-card ks-pcard", [t.mode, { open: r.value }]]),
      draggable: t.mode !== "locked",
      onDragstart: I,
      onDblclick: F[5] || (F[5] = (O) => t.mode === "palette" && o("add"))
    }, [
      s("div", Cr, [
        t.mode === "locked" ? (a(), C(f(E), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (a(), C(f(E), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        s("div", Sr, [
          s("div", _r, [
            m.value ? (a(), C(Ft, {
              key: 0,
              severity: l.value
            }, {
              default: P(() => [
                _(g(b.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            at((a(), i("span", {
              class: "ks-pcard-title kx-cut",
              title: p.value
            }, [
              _(g(p.value), 1)
            ], 8, Br)), [
              [f(te)]
            ]),
            !t.moduleShown && t.policy.module && t.policy.module !== p.value ? (a(), i("span", Tr, g(t.policy.module), 1)) : h("", !0)
          ]),
          m.value ? t.policy.comment?.trim() ? (a(), i("div", Ar, g(t.policy.comment), 1)) : h("", !0) : (a(), i("div", Pr, "No longer available")),
          s("div", Ir, [
            m.value ? (a(), i(j, { key: 0 }, [
              (a(!0), i(j, null, G(x.value, (O) => (a(), i("span", {
                key: O.key,
                class: q(["ks-count kx-tag-sm", O.key])
              }, [
                $(f(E), {
                  icon: O.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                _(g(O.label) + " ", 1),
                s("strong", null, g(O.count), 1)
              ], 2))), 128)),
              S.value ? (a(), i("span", Lr, g(S.value), 1)) : h("", !0)
            ], 64)) : h("", !0),
            s("button", {
              type: "button",
              class: "ks-pcard-more",
              "aria-expanded": r.value,
              "aria-controls": f(u),
              "aria-label": `${r.value ? "Hide" : "Show"} details for ${p.value}`,
              onClick: F[0] || (F[0] = st((O) => r.value = !r.value, ["stop"])),
              onDblclick: F[1] || (F[1] = st(() => {
              }, ["stop"]))
            }, [
              F[6] || (F[6] = _(" Details", -1)),
              $(f(E), {
                icon: "tabler:chevron-down",
                class: "ks-pcard-chevron",
                "aria-hidden": "true"
              })
            ], 40, zr)
          ]),
          r.value ? (a(), i("div", {
            key: 2,
            id: f(u),
            class: "ks-pcard-panel",
            onDblclick: F[2] || (F[2] = st(() => {
            }, ["stop"]))
          }, [
            $(wr, { policy: t.policy }, null, 8, ["policy"])
          ], 40, Nr)) : h("", !0)
        ]),
        t.mode === "palette" ? (a(), i("button", {
          key: 2,
          class: "kx-iconbtn sm ks-pcard-act add",
          "aria-label": `Add permission ${p.value}`,
          onClick: F[3] || (F[3] = st((O) => o("add"), ["stop"]))
        }, [
          $(f(E), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, Fr)) : t.mode === "selected" ? (a(), i("button", {
          key: 3,
          class: "kx-iconbtn sm danger ks-pcard-act remove",
          "aria-label": `Remove permission ${p.value}`,
          onClick: F[4] || (F[4] = st((O) => o("remove"), ["stop"]))
        }, [
          $(f(E), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, Rr)) : h("", !0)
      ])
    ], 42, xr));
  }
}), Or = ["aria-label"], Vr = { class: "ks-pgroup-head" }, Er = { class: "ks-pgroup-title" }, jr = {
  key: 0,
  class: "ks-pane-sub"
}, Pt = /* @__PURE__ */ M({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = T(() => Xa(n.policies, n.titles));
    return (r, p) => (a(!0), i(j, null, G(u.value, (m) => (a(), i("section", {
      key: m.surface,
      class: "ks-pgroup",
      "aria-label": m.title
    }, [
      s("header", Vr, [
        s("span", Er, g(m.title), 1),
        m.policies.length > 1 ? (a(), i("span", jr, g(m.policies.length), 1)) : h("", !0)
      ]),
      (a(!0), i(j, null, G(m.policies, (x) => (a(), C(Fe, {
        key: x.id,
        policy: x,
        mode: t.mode,
        "module-shown": "",
        onAdd: (S) => o("add", x.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, Or))), 128));
  }
}), Dr = ["aria-busy"], Kr = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, Ur = {
  key: 1,
  class: "ks-holders-list"
}, Mr = ["title"], Wr = {
  key: 2,
  class: "ks-holders-empty"
}, Hr = {
  key: 3,
  class: "ks-holders-empty"
}, kt = 50, me = /* @__PURE__ */ M({
  __name: "RoleHolders",
  props: {
    roleId: {},
    revision: {}
  },
  setup(t) {
    const e = t, n = A([]), o = A(0), u = A(!1), r = A(!1), p = A("");
    let m = 0;
    async function x(S) {
      const b = ++m, l = new URLSearchParams({
        group_id: e.roleId,
        limit: String(kt + 1),
        offset: String(S)
      });
      p.value = "", r.value = !0;
      try {
        const { data: I } = await et.get(`/api/v1/users?${l}`);
        if (b !== m) return;
        const L = Array.isArray(I?.users) ? I.users : [];
        n.value = L.slice(0, kt), o.value = S, u.value = L.length > kt;
      } catch (I) {
        b === m && (p.value = lt(I, "Failed to load role holders"));
      } finally {
        b === m && (r.value = !1);
      }
    }
    return It(() => [e.roleId, e.revision], () => {
      n.value = [], o.value = 0, u.value = !1, x(0);
    }, { immediate: !0 }), (S, b) => (a(), i("section", {
      class: "ks-holders",
      "aria-label": "Assigned to",
      "aria-busy": r.value
    }, [
      $(f(E), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      b[4] || (b[4] = s("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      p.value ? (a(), i("span", Kr, "Assignments are unavailable: " + g(p.value), 1)) : h("", !0),
      n.value.length ? (a(), i("ul", Ur, [
        (a(!0), i(j, null, G(n.value, (l) => (a(), i("li", {
          key: l.user_id,
          class: "ks-holder",
          title: l.email || l.full_name || void 0
        }, [
          l.bot_account ? (a(), C(f(E), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : h("", !0),
          _(" " + g(l.full_name || l.email), 1)
        ], 8, Mr))), 128))
      ])) : r.value ? (a(), i("span", Wr, "Loading assignments…")) : p.value ? h("", !0) : (a(), i("span", Hr, g(o.value ? "No assignments on this page." : "No one yet. Assign roles in System → Users."), 1)),
      o.value ? (a(), C(Y, {
        key: 4,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: b[0] || (b[0] = (l) => x(o.value - kt))
      }, {
        default: P(() => [...b[2] || (b[2] = [
          _("Previous", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0),
      u.value ? (a(), C(Y, {
        key: 5,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: b[1] || (b[1] = (l) => x(o.value + kt))
      }, {
        default: P(() => [...b[3] || (b[3] = [
          _("Next", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0)
    ], 8, Dr));
  }
}), Gr = { class: "ks" }, qr = { class: "ks-rail-search" }, Zr = { class: "ks-rail-list kx-rail-nav" }, Jr = {
  key: 0,
  class: "ks-rail-group"
}, Qr = {
  key: 0,
  class: "ks-builder"
}, Yr = { class: "ks-builder-head" }, Xr = { class: "ks-builder-title" }, ti = { class: "ks-builder-acts" }, ei = {
  key: 0,
  class: "ks-overlay-warn"
}, ni = {
  key: 1,
  class: "ks-view-note"
}, oi = { class: "ks-fields" }, ai = {
  key: 0,
  class: "ks-pane locked-pane"
}, ri = { class: "ks-pane-head" }, ii = { class: "ks-pane-sub" }, si = { class: "ks-pane-body" }, li = {
  key: 0,
  class: "ks-pane-empty"
}, di = { class: "ks-pane" }, ui = { class: "ks-pane-search" }, ci = { class: "ks-pane-body" }, bi = {
  key: 0,
  class: "ks-pane-empty"
}, pi = { class: "ks-pane-head" }, vi = { class: "ks-pane-sub" }, fi = { class: "ks-pane-body" }, hi = ["onDrop"], gi = {
  key: 0,
  class: "ks-drop-hint"
}, mi = {
  key: 1,
  class: "ks-view"
}, yi = { class: "ks-builder-head" }, ki = { class: "ks-builder-title" }, $i = { class: "ks-builder-acts" }, wi = {
  key: 0,
  class: "ks-view-note"
}, xi = { class: "ks-view-list" }, Ci = { class: "ks-pane-body" }, Si = {
  key: 0,
  class: "ks-pane-empty"
}, _i = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, Bi = {
  key: 2,
  class: "ks-technical-list"
}, Ti = { key: 0 }, Pi = {
  key: 3,
  class: "ks-view-note"
}, Ai = {
  key: 2,
  class: "ks-ext-block"
}, Ii = { class: "ks-ext-head" }, Li = { class: "ks-pane-body ks-view-list" }, zi = {
  key: 2,
  class: "kx-system-body"
}, Ni = /* @__PURE__ */ M({
  __name: "Security",
  setup(t) {
    const e = ga(), { scopes: n, assignablePolicies: o, loading: u, saving: r, error: p } = e, m = A(0), x = A(""), S = A(""), b = A(null), l = A(null), I = A(null), L = ce(null), F = A(!1), O = ce(/* @__PURE__ */ new Set());
    let W = 0;
    const V = A("scopes"), rt = A(null), nt = A(!1);
    async function X(c) {
      V.value = String(c), c === "delegations" && (nt.value = !0, await $e(), await rt.value?.load());
    }
    async function w() {
      Z(), await e.load(), m.value++;
    }
    Ze(async () => {
      await w(), V.value === "delegations" && await rt.value?.load();
    });
    const H = T(() => {
      const c = x.value.trim().toLowerCase(), d = (v) => !c || v.label.toLowerCase().includes(c) || v.id.toLowerCase().includes(c);
      return {
        custom: n.value.filter((v) => v.source === "custom" && d(v)),
        builtin: n.value.filter((v) => v.source !== "custom" && d(v))
      };
    }), N = T(() => n.value.find((c) => c.id === b.value) || null), z = T(() => N.value && N.value.source !== "custom" ? N.value : null), D = T(() => !!l.value?.target), it = T(() => (z.value?.policies ?? []).map(y)), ht = T(() => D.value ? it.value : []), ct = T(() => new Map(o.value.map((c) => [c.id, c]))), vt = T(() => Ya(o.value)), R = T(() => (z.value?.overlay_policies ?? []).map(y));
    function y(c) {
      return c.available === !1 ? c : ct.value.get(c.id) ?? c;
    }
    const k = T(() => {
      const c = N.value, d = D.value ? c?.overlay_policies : c?.policies;
      return new Map((d ?? []).map((v) => [v.id, v]));
    }), Q = T(() => (l.value?.policyIds ?? []).map((c) => {
      const d = k.value.get(c);
      return d ? y(d) : ct.value.get(c) ?? { id: c, available: !1 };
    }));
    function Z() {
      W++, F.value = !1, L.value = null, I.value && (I.value.open = !1);
    }
    async function Re(c) {
      const d = c.currentTarget, v = z.value;
      if (!d.open || !v || L.value && !L.value.error) return;
      const K = { scope: null, loading: !0, error: "" };
      L.value = K;
      try {
        const bt = await e.loadComposition(v.id);
        if (L.value !== K) return;
        L.value = { scope: bt, loading: !1, error: "" };
      } catch (bt) {
        if (L.value !== K) return;
        L.value = { scope: null, loading: !1, error: lt(bt, "Failed to load technical policies") };
      }
    }
    const ee = T(() => {
      const c = L.value?.scope;
      if (!c) return [];
      const d = new Set(it.value.map((v) => v.id));
      return (c.base_policies ?? c.policies).filter((v) => !d.has(v.id));
    });
    function ne(c) {
      return [...new Set([...c.policies, ...c.overlay_policies ?? []].filter((d) => d.available !== !1 && ct.value.has(d.id)).map((d) => d.id))];
    }
    const oe = T(() => N.value && ne(N.value).length > 0), ae = T(() => {
      if (!l.value) return [];
      const c = /* @__PURE__ */ new Set([...l.value.policyIds, ...D.value ? O.value : []]), d = S.value.trim().toLowerCase();
      return o.value.filter((v) => !c.has(v.id) && (!d || (v.title || "").toLowerCase().includes(d) || v.id.toLowerCase().includes(d) || (v.comment || "").toLowerCase().includes(d) || (v.module || "").toLowerCase().includes(d)));
    });
    function re(c) {
      Z(), S.value = "", b.value = c.id, l.value = c.source === "custom" ? { slug: c.slug || "", label: c.label, description: c.description, policyIds: c.policies.map((d) => d.id), enabled: c.enabled, isNew: !1, target: "" } : null;
    }
    function Vt() {
      Z(), S.value = "", b.value = null, l.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (c) => c.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function ie(c) {
      const d = ne(c);
      d.length && (Vt(), Object.assign(l.value, {
        label: c.label ? `Copy of ${c.label}` : "",
        description: c.description,
        policyIds: d
      }));
    }
    function se(c) {
      return c.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function Oe(c) {
      const d = W;
      F.value = !0;
      try {
        const v = L.value?.scope ?? await e.loadComposition(c.id);
        if (d !== W) return;
        Z(), S.value = "", O.value = new Set((v.base_policies ?? v.policies).map((K) => K.id)), l.value = {
          slug: c.overlay_slug || se(c.id),
          label: c.label || ft(c.id),
          description: c.description,
          policyIds: (c.overlay_policies ?? []).map((K) => K.id),
          enabled: !0,
          isNew: !c.overlay_slug,
          target: c.id
        };
      } catch (v) {
        d === W && (p.value = lt(v, "Failed to open the role extension"));
      } finally {
        d === W && (F.value = !1);
      }
    }
    function Et(c, d) {
      !l.value || l.value.policyIds.includes(c) || D.value && O.value.has(c) || ct.value.has(c) && l.value.policyIds.splice(d ?? l.value.policyIds.length, 0, c);
    }
    function Ve(c) {
      l.value && (l.value.policyIds = l.value.policyIds.filter((d) => d !== c));
    }
    function Ee(c) {
      const d = c.dataTransfer?.getData("text/plain");
      d && Et(d);
    }
    function je(c, d) {
      c.stopPropagation();
      const v = c.dataTransfer?.getData("text/plain");
      if (!v || !l.value || v === d) return;
      const K = l.value.policyIds, bt = K.indexOf(v);
      if (bt === -1) {
        Et(v, K.indexOf(d));
        return;
      }
      K.splice(bt, 1), K.splice(K.indexOf(d), 0, v);
    }
    const De = T(() => l.value ? !l.value.isNew || l.value.target ? l.value.slug : `${se(l.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${l.value.slug}` : ""), le = T(() => !!l.value && l.value.label.trim() !== "" && (!l.value.isNew || l.value.policyIds.length > 0)), gt = A("");
    let mt = null;
    en(() => {
      mt && clearTimeout(mt);
    });
    function Ke(c) {
      gt.value = c, mt && clearTimeout(mt), mt = setTimeout(() => {
        gt.value = "";
      }, 3e3);
    }
    async function Ue() {
      if (!l.value || !le.value) return;
      const c = l.value, d = De.value, v = l.value.target, K = l.value.label.trim() || d;
      await e.saveScope({
        slug: d,
        target: v,
        label: l.value.label.trim(),
        description: l.value.description.trim(),
        policies: [...l.value.policyIds],
        enabled: l.value.enabled
      }) && (c.slug = d, c.isNew = !1, l.value === c && (b.value = v || `kickside.security.scopes:${d}`), Ke(`Saved “${K}”. The role will be available when assigning users.`));
    }
    async function Me() {
      if (!l.value || l.value.isNew) return;
      const c = D.value;
      if (!await xe.confirm({
        header: c ? "Remove extension?" : "Delete role?",
        message: c ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: c ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await e.deleteScope(l.value.slug) && (l.value = null, b.value = null);
    }
    function ft(c) {
      return c.includes(":") ? c.split(":").slice(-1)[0] : c;
    }
    return (c, d) => (a(), i("div", Gr, [
      $(Fn, {
        value: V.value,
        label: "Security administration",
        items: [
          { value: "scopes", label: "Roles" },
          { value: "delegations", label: "Run as" }
        ],
        "onUpdate:value": X
      }, null, 8, ["value"]),
      nt.value ? at((a(), C(Wa, {
        key: 0,
        ref_key: "delegationPanel",
        ref: rt,
        scopes: f(n)
      }, null, 8, ["scopes"])), [
        [be, V.value === "delegations"]
      ]) : h("", !0),
      f(p) ? (a(), C(Nt, {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: d[0] || (d[0] = (v) => p.value = "")
      }, {
        default: P(() => [
          _(g(f(p)), 1)
        ]),
        _: 1
      })) : gt.value ? (a(), C(Nt, {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: d[1] || (d[1] = (v) => gt.value = "")
      }, {
        default: P(() => [
          _(g(gt.value), 1)
        ]),
        _: 1
      })) : h("", !0),
      V.value === "scopes" && f(u) && !f(n).length ? (a(), C(Zt, {
        key: 3,
        label: "Loading security…"
      })) : at((a(), C(Oo, {
        key: 4,
        pane: ""
      }, {
        rail: P(() => [
          $(Lo, {
            title: "Roles",
            count: f(n).length
          }, {
            actions: P(() => [
              $(zt, {
                icon: "tabler:plus",
                label: "New role",
                disabled: f(r),
                onClick: Vt
              }, null, 8, ["disabled"]),
              $(zt, {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: f(u),
                spin: f(u),
                onClick: w
              }, null, 8, ["disabled", "spin"])
            ]),
            _: 1
          }, 8, ["count"]),
          s("div", qr, [
            $(fe, {
              modelValue: x.value,
              "onUpdate:modelValue": d[2] || (d[2] = (v) => x.value = v),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          s("div", Zr, [
            H.value.custom.length ? (a(), i("div", Jr, "Custom")) : h("", !0),
            (a(!0), i(j, null, G(H.value.custom, (v) => (a(), C(ve, {
              key: v.id,
              label: v.label || ft(v.id),
              active: v.id === b.value,
              onSelect: (K) => re(v)
            }, null, 8, ["label", "active", "onSelect"]))), 128)),
            d[11] || (d[11] = s("div", { class: "ks-rail-group" }, "Default", -1)),
            (a(!0), i(j, null, G(H.value.builtin, (v) => (a(), C(ve, {
              key: v.id,
              label: v.label || ft(v.id),
              active: v.id === b.value,
              onSelect: (K) => re(v)
            }, null, 8, ["label", "active", "onSelect"]))), 128))
          ])
        ]),
        default: P(() => [
          l.value ? (a(), i("div", Qr, [
            s("div", Yr, [
              s("div", Xr, [
                $(f(E), {
                  icon: D.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                s("span", null, g(D.value ? `Extend ${l.value.label || ft(l.value.target)}` : l.value.isNew ? "New role" : l.value.label || l.value.slug), 1),
                D.value ? (a(), C(Ft, {
                  key: 0,
                  severity: "warn"
                }, {
                  default: P(() => [...d[12] || (d[12] = [
                    _("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : h("", !0)
              ]),
              s("div", ti, [
                !l.value.isNew && !D.value && N.value ? (a(), C(Y, {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: f(r) || !oe.value,
                  onClick: d[3] || (d[3] = (v) => ie(N.value))
                }, {
                  default: P(() => [...d[13] || (d[13] = [
                    _("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : h("", !0),
                l.value.isNew ? h("", !0) : (a(), C(Y, {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: f(r),
                  onClick: Me
                }, {
                  default: P(() => [
                    _(g(D.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                $(Y, {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: f(r),
                  disabled: !le.value,
                  onClick: Ue
                }, {
                  default: P(() => [
                    _(g(D.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            D.value ? (a(), i("div", ei, [
              $(f(E), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              s("span", null, [
                d[14] || (d[14] = _("Adding permissions grants them to ", -1)),
                s("b", null, "everyone assigned " + g(N.value?.label || ft(l.value.target)), 1),
                d[15] || (d[15] = _(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (a(), i("p", ni, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            s("div", oi, [
              $(Lt, { label: "Name" }, {
                default: P(() => [
                  $(he, {
                    modelValue: l.value.label,
                    "onUpdate:modelValue": d[4] || (d[4] = (v) => l.value.label = v),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              $(Lt, { label: "Description" }, {
                default: P(() => [
                  $(he, {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": d[5] || (d[5] = (v) => l.value.description = v),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            b.value && V.value === "scopes" ? (a(), C(me, {
              key: 2,
              "role-id": b.value,
              revision: m.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("div", {
              class: q(["ks-panes", { three: D.value }])
            }, [
              D.value ? (a(), i("section", ai, [
                s("header", ri, [
                  d[16] || (d[16] = s("span", null, "Original permissions", -1)),
                  s("span", ii, g(ht.value.length) + " · locked", 1)
                ]),
                s("div", si, [
                  $(Pt, {
                    policies: ht.value,
                    titles: vt.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  ht.value.length ? h("", !0) : (a(), i("div", li, "No original permissions available to assign."))
                ])
              ])) : h("", !0),
              s("section", di, [
                d[17] || (d[17] = s("header", { class: "ks-pane-head" }, [
                  s("span", null, "Available permissions"),
                  s("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                s("div", ui, [
                  $(fe, {
                    modelValue: S.value,
                    "onUpdate:modelValue": d[6] || (d[6] = (v) => S.value = v),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                s("div", ci, [
                  $(Pt, {
                    policies: ae.value,
                    titles: vt.value,
                    mode: "palette",
                    onAdd: Et
                  }, null, 8, ["policies", "titles"]),
                  ae.value.length ? h("", !0) : (a(), i("div", bi, "No matching permissions."))
                ])
              ]),
              s("section", {
                class: "ks-pane drop",
                onDragover: d[8] || (d[8] = st(() => {
                }, ["prevent"])),
                onDrop: Ee
              }, [
                s("header", pi, [
                  s("span", null, g(D.value ? "Added by you" : "In this role"), 1),
                  s("span", vi, g(Q.value.length) + " " + g(Q.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                s("div", fi, [
                  (a(!0), i(j, null, G(Q.value, (v) => (a(), i("div", {
                    key: v.id,
                    onDragover: d[7] || (d[7] = st(() => {
                    }, ["prevent"])),
                    onDrop: (K) => je(K, v.id)
                  }, [
                    $(Fe, {
                      policy: v,
                      mode: "selected",
                      onRemove: (K) => Ve(v.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, hi))), 128)),
                  Q.value.length ? h("", !0) : (a(), i("div", gi, [
                    $(f(E), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    d[18] || (d[18] = s("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : z.value ? (a(), i("div", mi, [
            s("div", yi, [
              s("div", ki, [
                $(f(E), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                s("span", null, g(z.value.label || ft(z.value.id)), 1)
              ]),
              s("div", $i, [
                $(Y, {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: F.value,
                  disabled: L.value?.loading,
                  onClick: d[9] || (d[9] = (v) => Oe(z.value))
                }, {
                  default: P(() => [
                    _(g(z.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                $(Y, {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !oe.value,
                  onClick: d[10] || (d[10] = (v) => ie(z.value))
                }, {
                  default: P(() => [...d[19] || (d[19] = [
                    _("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            z.value.description ? (a(), i("p", wi, g(z.value.description), 1)) : h("", !0),
            d[23] || (d[23] = s("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            V.value === "scopes" ? (a(), C(me, {
              key: 1,
              "role-id": z.value.id,
              revision: m.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("section", xi, [
              d[20] || (d[20] = s("header", { class: "ks-pane-head" }, "Permissions", -1)),
              s("div", Ci, [
                $(Pt, {
                  policies: it.value,
                  titles: vt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                it.value.length ? h("", !0) : (a(), i("div", Si, "No permissions in the original role."))
              ])
            ]),
            (a(), i("details", {
              key: z.value.id,
              ref_key: "technicalDetails",
              ref: I,
              class: "ks-technical",
              onToggle: Re
            }, [
              d[21] || (d[21] = s("summary", null, "Technical policies", -1)),
              L.value?.loading ? (a(), C(Zt, {
                key: 0,
                label: "Loading technical policies…"
              })) : L.value?.error ? (a(), i("p", _i, g(L.value.error) + ". Reopen to try again.", 1)) : ee.value.length ? (a(), i("ul", Bi, [
                (a(!0), i(j, null, G(ee.value, (v) => (a(), i("li", {
                  key: v.id
                }, [
                  s("strong", null, g(v.title && v.title !== v.id ? v.title : v.effect === "deny" ? "Access restriction" : "Supporting policy"), 1),
                  v.comment ? (a(), i("span", Ti, " · " + g(v.comment), 1)) : h("", !0),
                  s("small", null, [
                    s("code", null, g(v.id), 1)
                  ])
                ]))), 128))
              ])) : L.value ? (a(), i("p", Pi, "No additional technical policies.")) : h("", !0)
            ], 32)),
            z.value.overlay_policies && z.value.overlay_policies.length ? (a(), i("div", Ai, [
              s("div", Ii, [
                $(f(E), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                d[22] || (d[22] = s("span", null, "Additional permissions", -1)),
                $(Ft, { severity: "warn" }, {
                  default: P(() => [
                    _(g(z.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              s("div", Li, [
                $(Pt, {
                  policies: R.value,
                  titles: vt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : h("", !0)
          ])) : (a(), i("div", zi, [
            $(Ie, {
              icon: "tabler:shield-lock",
              title: "Roles",
              hint: "Choose a role to view its permissions, or create one with the permissions your team needs. Assign roles in System → Users.",
              cta: "New role",
              "cta-icon": "tabler:plus",
              onCta: Vt
            })
          ]))
        ]),
        _: 1
      }, 512)), [
        [be, V.value === "scopes"]
      ])
    ]));
  }
}), Ei = {
  rootComponent: Ni,
  plugins: [Je]
};
export {
  Ei as mountConfig
};
//# sourceMappingURL=lazy-mount-BfMp1KL6.js.map
