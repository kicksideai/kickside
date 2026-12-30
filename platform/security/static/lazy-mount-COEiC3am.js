import { B as ot, R as Xt, s as rt, f as nt, k as ke, b as qe, Q as Pt, z as It, a as Rt, c as Dt, T as Ze, C as Je, K as Tt, v as Qe, V as ue, d as $e, e as Ht, u as Ye, P as Xe } from "./wc-runtime-DZjbiMMb.js";
import { mergeProps as _, resolveDirective as te, withDirectives as dt, openBlock as a, createBlock as C, resolveDynamicComponent as pt, withCtx as P, renderSlot as U, normalizeClass as q, createElementBlock as i, createElementVNode as s, createCommentVNode as h, defineComponent as M, unref as d, createVNode as $, Fragment as j, renderList as G, createTextVNode as B, toDisplayString as g, resolveComponent as ce, getCurrentInstance as tn, computed as I, createSlots as en, ref as T, onMounted as nn, watch as zt, onBeforeUnmount as on, nextTick as we, useId as xe, withModifiers as lt, shallowRef as be, onUnmounted as an, vShow as pe } from "vue";
import { Icon as E } from "@iconify/vue";
import { loadByTagName as rn, api as et, host as Ce } from "@wippy-fe/proxy";
var sn = {
  root: function(e) {
    var n = e.instance, o = e.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": o.disabled
    }];
  }
}, ln = ot.extend({
  name: "tab",
  classes: sn
}), dn = {
  name: "BaseTab",
  extends: rt,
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
  style: ln,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Se = {
  name: "Tab",
  extends: dn,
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
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : It(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(e) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = n ? e : e.previousElementSibling;
      return o ? Pt(o, "data-p-disabled") || Pt(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : It(o, '[data-pc-name="tab"]') : null;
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
      qe(n), this.scrollInView(n);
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
      return ke((e = this.$pcTabs) === null || e === void 0 ? void 0 : e.d_value, this.value);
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
      return _(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return nt({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Xt
  }
};
function un(t, e, n, o, u, r) {
  var v = te("ripple");
  return t.asChild ? U(t.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: q(t.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : dt((a(), C(pt(t.as), _({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: P(function() {
      return [U(t.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[v]]);
}
Se.render = un;
var _e = {
  name: "ChevronLeftIcon",
  extends: Rt
};
function cn(t) {
  return fn(t) || vn(t) || pn(t) || bn();
}
function bn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pn(t, e) {
  if (t) {
    if (typeof t == "string") return Gt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Gt(t, e) : void 0;
  }
}
function vn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function fn(t) {
  if (Array.isArray(t)) return Gt(t);
}
function Gt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function hn(t, e, n, o, u, r) {
  return a(), i("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), cn(e[0] || (e[0] = [s("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
_e.render = hn;
var Be = {
  name: "ChevronRightIcon",
  extends: Rt
};
function gn(t) {
  return $n(t) || kn(t) || yn(t) || mn();
}
function mn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yn(t, e) {
  if (t) {
    if (typeof t == "string") return qt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? qt(t, e) : void 0;
  }
}
function kn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function $n(t) {
  if (Array.isArray(t)) return qt(t);
}
function qt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function wn(t, e, n, o, u, r) {
  return a(), i("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), gn(e[0] || (e[0] = [s("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Be.render = wn;
var xn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Cn = ot.extend({
  name: "tablist",
  classes: xn
}), Sn = {
  name: "BaseTabList",
  extends: rt,
  props: {},
  style: Cn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Pe = {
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
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = Dt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, v = u - r, y = Math.max(v, 0);
      e.scrollLeft = ue(e) ? -1 * y : y;
    },
    onNextButtonClick: function() {
      var e = this.$refs.content, n = this.getVisibleButtonWidths(), o = Dt(e) - n, u = Math.abs(e.scrollLeft), r = o * 0.8, v = u + r, y = e.scrollWidth - o, x = Math.min(v, y);
      e.scrollLeft = ue(e) ? -1 * x : x;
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
      var n = this.$refs.content, o = It(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var r = It(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = Je(r) + "px", o.style.top = Tt(r).top - Tt(u).top + "px") : (o.style.width = Qe(r) + "px", o.style.left = Tt(r).left - Tt(u).left + "px");
      }
    },
    updateButtonState: function() {
      var e = this.$refs, n = e.list, o = e.content, u = o.scrollTop, r = o.scrollWidth, v = o.scrollHeight, y = o.offsetWidth, x = o.offsetHeight, S = Math.abs(o.scrollLeft), p = [Dt(o), Ze(o)], l = p[0], A = p[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = u !== 0, this.isNextButtonEnabled = n.offsetHeight >= x && parseInt(u) !== v - A) : (this.isPrevButtonEnabled = S !== 0, this.isNextButtonEnabled = n.offsetWidth >= y && parseInt(S) !== r - l);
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
      return nt({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: _e,
    ChevronRightIcon: Be
  },
  directives: {
    ripple: Xt
  }
}, _n = ["data-p"], Bn = ["aria-label", "tabindex"], Pn = ["data-p"], Tn = ["aria-orientation"], An = ["aria-label", "tabindex"];
function In(t, e, n, o, u, r) {
  var v = te("ripple");
  return a(), i("div", _({
    ref: "list",
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [r.showNavigators && u.isPrevButtonEnabled ? dt((a(), i("button", _({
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
  }), [(a(), C(pt(r.templates.previcon || "ChevronLeftIcon"), _({
    "aria-hidden": "true"
  }, t.ptm("prevIcon")), null, 16))], 16, Bn)), [[v]]) : h("", !0), s("div", _({
    ref: "content",
    class: t.cx("content"),
    onScroll: e[1] || (e[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, t.ptm("content")), [s("div", _({
    ref: "tabs",
    class: t.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, t.ptm("tabList")), [U(t.$slots, "default"), s("span", _({
    ref: "inkbar",
    class: t.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, t.ptm("activeBar")), null, 16)], 16, Tn)], 16, Pn), r.showNavigators && u.isNextButtonEnabled ? dt((a(), i("button", _({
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
  }), [(a(), C(pt(r.templates.nexticon || "ChevronRightIcon"), _({
    "aria-hidden": "true"
  }, t.ptm("nextIcon")), null, 16))], 16, An)), [[v]]) : h("", !0)], 16, _n);
}
Pe.render = In;
var zn = `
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
  root: function(e) {
    var n = e.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Nn = ot.extend({
  name: "tabs",
  style: zn,
  classes: Ln
}), Fn = {
  name: "BaseTabs",
  extends: rt,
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
  style: Nn,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Te = {
  name: "Tabs",
  extends: Fn,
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
function On(t, e, n, o, u, r) {
  return a(), i("div", _({
    class: t.cx("root")
  }, t.ptmi("root")), [U(t.$slots, "default")], 16);
}
Te.render = On;
const Rn = {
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
    return (e, n) => (a(), C(d(Te), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: t.value,
      "onUpdate:value": n[0] || (n[0] = (o) => e.$emit("update:value", String(o)))
    }, {
      default: P(() => [
        $(d(Pe), {
          pt: { tabList: { "aria-label": t.label } }
        }, {
          default: P(() => [
            (a(!0), i(j, null, G(t.items, (o) => (a(), C(d(Se), _({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: P(() => [
                B(g(o.label), 1),
                o.count !== void 0 ? (a(), i("b", Rn, g(o.count), 1)) : h("", !0)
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
}), yt = "data-kx-cut-title";
function En(t) {
  return t.scrollWidth > t.clientWidth + 1 ? !0 : t.scrollHeight > t.clientHeight + 1;
}
function Kt(t, e) {
  const n = (e ?? t.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && En(t))
    t.hasAttribute(yt) || t.setAttribute(yt, t.getAttribute("title") ?? ""), t.setAttribute("title", n);
  else if (t.hasAttribute(yt)) {
    const o = t.getAttribute(yt) ?? "";
    o ? t.setAttribute("title", o) : t.removeAttribute("title"), t.removeAttribute(yt);
  }
}
const ve = {
  mounted(t, e) {
    const n = { observer: null, text: e.value };
    t.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Kt(t, n.text)), n.observer.observe(t)), Kt(t, n.text);
  },
  updated(t, e) {
    const n = t.__kxCut;
    n && (n.text = e.value), Kt(t, e.value);
  },
  unmounted(t) {
    t.__kxCut?.observer?.disconnect(), delete t.__kxCut;
  }
}, jn = { class: "kx-shell" }, Dn = { class: "kx-rail" }, Kn = { class: "kx-main kx-system-pane" }, Un = /* @__PURE__ */ M({
  __name: "Shell",
  setup(t) {
    return (e, n) => (a(), i("div", jn, [
      s("aside", Dn, [
        U(e.$slots, "rail")
      ]),
      s("main", Kn, [
        U(e.$slots, "default")
      ])
    ]));
  }
}), Mn = { class: "kx-railhead" }, Wn = { class: "kx-railhead-title" }, Hn = { key: 0 }, Gn = { class: "kx-railhead-acts" }, qn = /* @__PURE__ */ M({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", Mn, [
      s("span", Wn, [
        B(g(t.title), 1),
        t.count !== void 0 ? (a(), i("b", Hn, g(t.count), 1)) : h("", !0)
      ]),
      s("div", Gn, [
        U(e.$slots, "actions")
      ])
    ]));
  }
});
var ee = {
  name: "SpinnerIcon",
  extends: Rt
};
function Zn(t) {
  return Xn(t) || Yn(t) || Qn(t) || Jn();
}
function Jn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qn(t, e) {
  if (t) {
    if (typeof t == "string") return Zt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Zt(t, e) : void 0;
  }
}
function Yn(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function Xn(t) {
  if (Array.isArray(t)) return Zt(t);
}
function Zt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function to(t, e, n, o, u, r) {
  return a(), i("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), Zn(e[0] || (e[0] = [s("path", {
    d: "M6.99701 14C5.85441 13.999 4.72939 13.7186 3.72012 13.1832C2.71084 12.6478 1.84795 11.8737 1.20673 10.9284C0.565504 9.98305 0.165424 8.89526 0.041387 7.75989C-0.0826496 6.62453 0.073125 5.47607 0.495122 4.4147C0.917119 3.35333 1.59252 2.4113 2.46241 1.67077C3.33229 0.930247 4.37024 0.413729 5.4857 0.166275C6.60117 -0.0811796 7.76026 -0.0520535 8.86188 0.251112C9.9635 0.554278 10.9742 1.12227 11.8057 1.90555C11.915 2.01493 11.9764 2.16319 11.9764 2.31778C11.9764 2.47236 11.915 2.62062 11.8057 2.73C11.7521 2.78503 11.688 2.82877 11.6171 2.85864C11.5463 2.8885 11.4702 2.90389 11.3933 2.90389C11.3165 2.90389 11.2404 2.8885 11.1695 2.85864C11.0987 2.82877 11.0346 2.78503 10.9809 2.73C9.9998 1.81273 8.73246 1.26138 7.39226 1.16876C6.05206 1.07615 4.72086 1.44794 3.62279 2.22152C2.52471 2.99511 1.72683 4.12325 1.36345 5.41602C1.00008 6.70879 1.09342 8.08723 1.62775 9.31926C2.16209 10.5513 3.10478 11.5617 4.29713 12.1803C5.48947 12.7989 6.85865 12.988 8.17414 12.7157C9.48963 12.4435 10.6711 11.7264 11.5196 10.6854C12.3681 9.64432 12.8319 8.34282 12.8328 7C12.8328 6.84529 12.8943 6.69692 13.0038 6.58752C13.1132 6.47812 13.2616 6.41667 13.4164 6.41667C13.5712 6.41667 13.7196 6.47812 13.8291 6.58752C13.9385 6.69692 14 6.84529 14 7C14 8.85651 13.2622 10.637 11.9489 11.9497C10.6356 13.2625 8.85432 14 6.99701 14Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ee.render = to;
var eo = `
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
`, no = {
  root: function(e) {
    var n = e.props, o = e.instance;
    return ["p-badge p-component", {
      "p-badge-circle": Ht(n.value) && String(n.value).length === 1,
      "p-badge-dot": $e(n.value) && !o.$slots.default,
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
}, oo = ot.extend({
  name: "badge",
  style: eo,
  classes: no
}), ao = {
  name: "BaseBadge",
  extends: rt,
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
  style: oo,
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
function fe(t, e, n) {
  return (e = ro(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ro(t) {
  var e = io(t, "string");
  return wt(e) == "symbol" ? e : e + "";
}
function io(t, e) {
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
  extends: ao,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return nt(fe(fe({
        circle: this.value != null && String(this.value).length === 1,
        empty: this.value == null && !this.$slots.default
      }, this.severity, this.severity), this.size, this.size));
    }
  }
}, so = ["data-p"];
function lo(t, e, n, o, u, r) {
  return a(), i("span", _({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [U(t.$slots, "default", {}, function() {
    return [B(g(t.value), 1)];
  })], 16, so);
}
Ae.render = lo;
var uo = `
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
  return (e = co(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function co(t) {
  var e = bo(t, "string");
  return xt(e) == "symbol" ? e : e + "";
}
function bo(t, e) {
  if (xt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (xt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var po = {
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
}, vo = ot.extend({
  name: "button",
  style: uo,
  classes: po
}), fo = {
  name: "BaseButton",
  extends: rt,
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
  style: vo,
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
  return (e = ho(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function ho(t) {
  var e = go(t, "string");
  return Ct(e) == "symbol" ? e : e + "";
}
function go(t, e) {
  if (Ct(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Ct(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Vt = {
  name: "Button",
  extends: fo,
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
      return $e(this.fluid) ? !!this.$pcFluid : this.fluid;
    },
    dataP: function() {
      return nt(J(J(J(J(J(J(J(J(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge), "loading", this.loading), "fluid", this.hasFluid), "rounded", this.rounded), "raised", this.raised), "outlined", this.outlined || this.variant === "outlined"), "text", this.text || this.variant === "text"), "link", this.link || this.variant === "link"), "vertical", (this.iconPos === "top" || this.iconPos === "bottom") && this.label));
    },
    dataIconP: function() {
      return nt(J(J({}, this.iconPos, this.iconPos), this.size, this.size));
    },
    dataLabelP: function() {
      return nt(J(J({}, this.size, this.size), "icon-only", this.hasIcon && !this.label && !this.badge));
    }
  },
  components: {
    SpinnerIcon: ee,
    Badge: Ae
  },
  directives: {
    ripple: Xt
  }
}, mo = ["data-p"], yo = ["data-p"];
function ko(t, e, n, o, u, r) {
  var v = ce("SpinnerIcon"), y = ce("Badge"), x = te("ripple");
  return t.asChild ? U(t.$slots, "default", {
    key: 1,
    class: q(t.cx("root")),
    a11yAttrs: r.a11yAttrs
  }) : dt((a(), C(pt(t.as), _({
    key: 0,
    class: t.cx("root"),
    "data-p": r.dataP
  }, r.attrs), {
    default: P(function() {
      return [U(t.$slots, "default", {}, function() {
        return [t.loading ? U(t.$slots, "loadingicon", _({
          key: 0,
          class: [t.cx("loadingIcon"), t.cx("icon")]
        }, t.ptm("loadingIcon")), function() {
          return [t.loadingIcon ? (a(), i("span", _({
            key: 0,
            class: [t.cx("loadingIcon"), t.cx("icon"), t.loadingIcon]
          }, t.ptm("loadingIcon")), null, 16)) : (a(), C(v, _({
            key: 1,
            class: [t.cx("loadingIcon"), t.cx("icon")],
            spin: ""
          }, t.ptm("loadingIcon")), null, 16, ["class"]))];
        }) : U(t.$slots, "icon", _({
          key: 1,
          class: [t.cx("icon")]
        }, t.ptm("icon")), function() {
          return [t.icon ? (a(), i("span", _({
            key: 0,
            class: [t.cx("icon"), t.icon, t.iconClass],
            "data-p": r.dataIconP
          }, t.ptm("icon")), null, 16, mo)) : h("", !0)];
        }), t.label ? (a(), i("span", _({
          key: 2,
          class: t.cx("label")
        }, t.ptm("label"), {
          "data-p": r.dataLabelP
        }), g(t.label), 17, yo)) : h("", !0), t.badge ? (a(), C(y, {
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
Vt.render = ko;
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
    const n = t, o = e, u = tn(), r = I(
      () => Object.prototype.hasOwnProperty.call(u?.vnode.props ?? {}, "active")
    ), v = I(
      () => n.variant === "danger" ? "danger" : n.variant === "bordered" ? "secondary" : void 0
    ), y = I(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (x, S) => (a(), C(d(Vt), {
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
      onClick: S[0] || (S[0] = (p) => o("click"))
    }, {
      icon: P(() => [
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
    const n = t, o = e, u = I(
      () => n.variant === "danger" ? "danger" : n.variant === "primary" ? void 0 : "secondary"
    );
    return (r, v) => (a(), C(d(Vt), {
      type: t.type,
      severity: u.value,
      outlined: t.variant === "ghost",
      loading: t.loading,
      disabled: t.disabled || t.loading,
      size: t.small ? "small" : void 0,
      onClick: v[0] || (v[0] = (y) => o("click"))
    }, {
      default: P(() => [
        t.loading ? (a(), C(d(ee), {
          key: 0,
          class: "p-button-loading-icon p-button-icon",
          spin: ""
        })) : h("", !0),
        t.icon && !t.loading ? (a(), C(d(E), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        U(r.$slots, "default")
      ]),
      _: 3
    }, 8, ["type", "severity", "outlined", "loading", "disabled", "size"]));
  }
}), $o = { class: "kx-search" }, wo = ["aria-label", "value", "placeholder"], he = /* @__PURE__ */ M({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(t, { emit: e }) {
    const n = e;
    return (o, u) => (a(), i("div", $o, [
      $(d(E), {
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
      }, null, 40, wo),
      t.modelValue ? (a(), i("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: u[1] || (u[1] = (r) => n("update:modelValue", ""))
      }, [
        $(d(E), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : h("", !0)
    ]));
  }
}), xo = { class: "km-field" }, Co = { class: "km-field-label" }, So = {
  key: 0,
  class: "km-field-help"
}, Nt = /* @__PURE__ */ M({
  __name: "FormField",
  props: {
    label: {},
    help: {}
  },
  setup(t) {
    return (e, n) => (a(), i("label", xo, [
      s("span", Co, g(t.label), 1),
      U(e.$slots, "default"),
      t.help ? (a(), i("small", So, g(t.help), 1)) : h("", !0)
    ]));
  }
});
var _o = {
  name: "BaseEditableHolder",
  extends: rt,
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
      return n.find(Ht);
    }
  },
  computed: {
    $filled: function() {
      return Ht(this.d_value);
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
  extends: _o,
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
}, Bo = `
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
`, Po = {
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
}, To = ot.extend({
  name: "inputtext",
  style: Bo,
  classes: Po
}), Ao = {
  name: "BaseInputText",
  extends: Ie,
  style: To,
  provide: function() {
    return {
      $pcInputText: this,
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
function Io(t, e, n) {
  return (e = zo(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function zo(t) {
  var e = Lo(t, "string");
  return St(e) == "symbol" ? e : e + "";
}
function Lo(t, e) {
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
  name: "InputText",
  extends: Ao,
  inheritAttrs: !1,
  methods: {
    onInput: function(e) {
      this.writeValue(e.target.value, e);
    }
  },
  computed: {
    attrs: function() {
      return _(this.ptmi("root", {
        context: {
          filled: this.$filled,
          disabled: this.disabled
        }
      }), this.formField);
    },
    dataP: function() {
      return nt(Io({
        invalid: this.$invalid,
        fluid: this.$fluid,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, No = ["value", "name", "disabled", "aria-invalid", "data-p"];
function Fo(t, e, n, o, u, r) {
  return a(), i("input", _({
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
  }, r.attrs), null, 16, No);
}
ze.render = Fo;
const ge = /* @__PURE__ */ M({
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
    return (o, u) => (a(), C(d(ze), {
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
var Oo = `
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
`, Ro = {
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
}, Vo = ot.extend({
  name: "tag",
  style: Oo,
  classes: Ro
}), Eo = {
  name: "BaseTag",
  extends: rt,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Vo,
  provide: function() {
    return {
      $pcTag: this,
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
function jo(t, e, n) {
  return (e = Do(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function Do(t) {
  var e = Ko(t, "string");
  return _t(e) == "symbol" ? e : e + "";
}
function Ko(t, e) {
  if (_t(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (_t(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Le = {
  name: "Tag",
  extends: Eo,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return nt(jo({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Uo = ["data-p"];
function Mo(t, e, n, o, u, r) {
  return a(), i("span", _({
    class: t.cx("root"),
    "data-p": r.dataP
  }, t.ptmi("root")), [t.$slots.icon ? (a(), C(pt(t.$slots.icon), _({
    key: 0,
    class: t.cx("icon")
  }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", _({
    key: 1,
    class: [t.cx("icon"), t.icon]
  }, t.ptm("icon")), null, 16)) : h("", !0), t.value != null || t.$slots.default ? U(t.$slots, "default", {
    key: 2
  }, function() {
    return [s("span", _({
      class: t.cx("label")
    }, t.ptm("label")), g(t.value), 17)];
  }) : h("", !0)], 16, Uo);
}
Le.render = Mo;
const Wo = {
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
    return (e, n) => (a(), C(d(Le), {
      severity: t.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: P(() => [
        t.dot ? (a(), i("span", Wo)) : t.icon ? (a(), C(d(E), {
          key: 1,
          icon: t.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : h("", !0),
        U(e.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), Ho = { class: "km-notice-text" }, Ot = /* @__PURE__ */ M({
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
      s("span", Ho, [
        U(u.$slots, "default")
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
var Go = `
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
`, qo = {
  root: "p-progressspinner",
  spin: "p-progressspinner-spin",
  circle: "p-progressspinner-circle"
}, Zo = ot.extend({
  name: "progressspinner",
  style: Go,
  classes: qo
}), Jo = {
  name: "BaseProgressSpinner",
  extends: rt,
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
  style: Zo,
  provide: function() {
    return {
      $pcProgressSpinner: this,
      $parentInstance: this
    };
  }
}, Ne = {
  name: "ProgressSpinner",
  extends: Jo,
  inheritAttrs: !1,
  computed: {
    svgStyle: function() {
      return {
        "animation-duration": this.animationDuration
      };
    }
  }
}, Qo = ["fill", "stroke-width"];
function Yo(t, e, n, o, u, r) {
  return a(), i("div", _({
    class: t.cx("root"),
    role: "progressbar"
  }, t.ptmi("root")), [(a(), i("svg", _({
    class: t.cx("spin"),
    viewBox: "25 25 50 50",
    style: r.svgStyle
  }, t.ptm("spin")), [s("circle", _({
    class: t.cx("circle"),
    cx: "50",
    cy: "50",
    r: "20",
    fill: t.fill,
    "stroke-width": t.strokeWidth,
    strokeMiterlimit: "10"
  }, t.ptm("circle")), null, 16, Qo)], 16))], 16);
}
Ne.render = Yo;
const Xo = { class: "km-loading" }, ta = { key: 0 }, Jt = /* @__PURE__ */ M({
  __name: "Spinner",
  props: {
    label: {}
  },
  setup(t) {
    return (e, n) => (a(), i("div", Xo, [
      $(d(Ne), {
        style: { width: "22px", height: "22px", margin: "0" },
        "aria-label": t.label || "Loading"
      }, null, 8, ["aria-label"]),
      t.label ? (a(), i("span", ta, g(t.label), 1)) : h("", !0)
    ]));
  }
}), ea = ["role"], na = { class: "kx-empty-title" }, oa = {
  key: 0,
  class: "kx-empty-sub"
}, Fe = /* @__PURE__ */ M({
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
      s("div", na, g(t.title), 1),
      t.hint || e.$slots.hint ? (a(), i("p", oa, [
        U(e.$slots, "hint", {}, () => [
          B(g(t.hint), 1)
        ])
      ])) : h("", !0),
      t.cta ? (a(), C(d(Vt), {
        key: 1,
        label: t.cta,
        onClick: n[0] || (n[0] = (o) => e.$emit("cta"))
      }, en({ _: 2 }, [
        t.ctaIcon ? {
          name: "icon",
          fn: P(({ class: o }) => [
            $(d(E), {
              icon: t.ctaIcon,
              class: q(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : h("", !0)
    ], 8, ea));
  }
});
var Oe = {
  name: "TimesCircleIcon",
  extends: Rt
};
function aa(t) {
  return la(t) || sa(t) || ia(t) || ra();
}
function ra() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ia(t, e) {
  if (t) {
    if (typeof t == "string") return Qt(t, e);
    var n = {}.toString.call(t).slice(8, -1);
    return n === "Object" && t.constructor && (n = t.constructor.name), n === "Map" || n === "Set" ? Array.from(t) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Qt(t, e) : void 0;
  }
}
function sa(t) {
  if (typeof Symbol < "u" && t[Symbol.iterator] != null || t["@@iterator"] != null) return Array.from(t);
}
function la(t) {
  if (Array.isArray(t)) return Qt(t);
}
function Qt(t, e) {
  (e == null || e > t.length) && (e = t.length);
  for (var n = 0, o = Array(e); n < e; n++) o[n] = t[n];
  return o;
}
function da(t, e, n, o, u, r) {
  return a(), i("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, t.pti()), aa(e[0] || (e[0] = [s("path", {
    "fill-rule": "evenodd",
    "clip-rule": "evenodd",
    d: "M7 14C5.61553 14 4.26215 13.5895 3.11101 12.8203C1.95987 12.0511 1.06266 10.9579 0.532846 9.67879C0.00303296 8.3997 -0.13559 6.99224 0.134506 5.63437C0.404603 4.2765 1.07129 3.02922 2.05026 2.05026C3.02922 1.07129 4.2765 0.404603 5.63437 0.134506C6.99224 -0.13559 8.3997 0.00303296 9.67879 0.532846C10.9579 1.06266 12.0511 1.95987 12.8203 3.11101C13.5895 4.26215 14 5.61553 14 7C14 8.85652 13.2625 10.637 11.9497 11.9497C10.637 13.2625 8.85652 14 7 14ZM7 1.16667C5.84628 1.16667 4.71846 1.50879 3.75918 2.14976C2.79989 2.79074 2.05222 3.70178 1.61071 4.76768C1.16919 5.83358 1.05367 7.00647 1.27876 8.13803C1.50384 9.26958 2.05941 10.309 2.87521 11.1248C3.69102 11.9406 4.73042 12.4962 5.86198 12.7212C6.99353 12.9463 8.16642 12.8308 9.23232 12.3893C10.2982 11.9478 11.2093 11.2001 11.8502 10.2408C12.4912 9.28154 12.8333 8.15373 12.8333 7C12.8333 5.45291 12.2188 3.96918 11.1248 2.87521C10.0308 1.78125 8.5471 1.16667 7 1.16667ZM4.66662 9.91668C4.58998 9.91704 4.51404 9.90209 4.44325 9.87271C4.37246 9.84333 4.30826 9.8001 4.2544 9.74557C4.14516 9.6362 4.0838 9.48793 4.0838 9.33335C4.0838 9.17876 4.14516 9.0305 4.2544 8.92113L6.17553 7L4.25443 5.07891C4.15139 4.96832 4.09529 4.82207 4.09796 4.67094C4.10063 4.51982 4.16185 4.37563 4.26872 4.26876C4.3756 4.16188 4.51979 4.10066 4.67091 4.09799C4.82204 4.09532 4.96829 4.15142 5.07887 4.25446L6.99997 6.17556L8.92106 4.25446C9.03164 4.15142 9.1779 4.09532 9.32903 4.09799C9.48015 4.10066 9.62434 4.16188 9.73121 4.26876C9.83809 4.37563 9.89931 4.51982 9.90198 4.67094C9.90464 4.82207 9.84855 4.96832 9.74551 5.07891L7.82441 7L9.74554 8.92113C9.85478 9.0305 9.91614 9.17876 9.91614 9.33335C9.91614 9.48793 9.85478 9.6362 9.74554 9.74557C9.69168 9.8001 9.62748 9.84333 9.55669 9.87271C9.4859 9.90209 9.40996 9.91704 9.33332 9.91668C9.25668 9.91704 9.18073 9.90209 9.10995 9.87271C9.03916 9.84333 8.97495 9.8001 8.9211 9.74557L6.99997 7.82444L5.07884 9.74557C5.02499 9.8001 4.96078 9.84333 4.88999 9.87271C4.81921 9.90209 4.74326 9.91704 4.66662 9.91668Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Oe.render = da;
var ua = `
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
`, ca = {
  root: "p-chip p-component",
  image: "p-chip-image",
  icon: "p-chip-icon",
  label: "p-chip-label",
  removeIcon: "p-chip-remove-icon"
}, ba = ot.extend({
  name: "chip",
  style: ua,
  classes: ca
}), pa = {
  name: "BaseChip",
  extends: rt,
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
  style: ba,
  provide: function() {
    return {
      $pcChip: this,
      $parentInstance: this
    };
  }
}, Re = {
  name: "Chip",
  extends: pa,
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
      return nt({
        removable: this.removable
      });
    }
  },
  components: {
    TimesCircleIcon: Oe
  }
}, va = ["aria-label", "data-p"], fa = ["src"];
function ha(t, e, n, o, u, r) {
  return u.visible ? (a(), i("div", _({
    key: 0,
    class: t.cx("root"),
    "aria-label": t.label
  }, t.ptmi("root"), {
    "data-p": r.dataP
  }), [U(t.$slots, "default", {}, function() {
    return [t.image ? (a(), i("img", _({
      key: 0,
      src: t.image
    }, t.ptm("image"), {
      class: t.cx("image")
    }), null, 16, fa)) : t.$slots.icon ? (a(), C(pt(t.$slots.icon), _({
      key: 1,
      class: t.cx("icon")
    }, t.ptm("icon")), null, 16, ["class"])) : t.icon ? (a(), i("span", _({
      key: 2,
      class: [t.cx("icon"), t.icon]
    }, t.ptm("icon")), null, 16)) : h("", !0), t.label !== null ? (a(), i("div", _({
      key: 3,
      class: t.cx("label")
    }, t.ptm("label")), g(t.label), 17)) : h("", !0)];
  }), t.removable ? U(t.$slots, "removeicon", {
    key: 0,
    removeCallback: r.close,
    keydownCallback: r.onKeydown
  }, function() {
    return [(a(), C(pt(t.removeIcon ? "span" : "TimesCircleIcon"), _({
      class: [t.cx("removeIcon"), t.removeIcon],
      onClick: r.close,
      onKeydown: r.onKeydown
    }, t.ptm("removeIcon")), null, 16, ["class", "onClick", "onKeydown"]))];
  }) : h("", !0)], 16, va)) : h("", !0);
}
Re.render = ha;
var ga = `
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
`, ma = {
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
}, ya = ot.extend({
  name: "radiobutton",
  style: ga,
  classes: ma
}), ka = {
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
  style: ya,
  provide: function() {
    return {
      $pcRadioButton: this,
      $parentInstance: this
    };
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
function $a(t, e, n) {
  return (e = wa(e)) in t ? Object.defineProperty(t, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : t[e] = n, t;
}
function wa(t) {
  var e = xa(t, "string");
  return Bt(e) == "symbol" ? e : e + "";
}
function xa(t, e) {
  if (Bt(t) != "object" || !t) return t;
  var n = t[Symbol.toPrimitive];
  if (n !== void 0) {
    var o = n.call(t, e);
    if (Bt(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(t);
}
var Yt = {
  name: "RadioButton",
  extends: ka,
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
      return e != null && (this.binary ? !!e : ke(e, this.value));
    },
    dataP: function() {
      return nt($a({
        invalid: this.$invalid,
        checked: this.checked,
        disabled: this.disabled,
        filled: this.$variant === "filled"
      }, this.size, this.size));
    }
  }
}, Ca = ["data-p-checked", "data-p-disabled", "data-p"], Sa = ["id", "value", "name", "checked", "tabindex", "disabled", "readonly", "aria-labelledby", "aria-label", "aria-invalid"], _a = ["data-p"], Ba = ["data-p"];
function Pa(t, e, n, o, u, r) {
  return a(), i("div", _({
    class: t.cx("root")
  }, r.getPTOptions("root"), {
    "data-p-checked": r.checked,
    "data-p-disabled": t.disabled,
    "data-p": r.dataP
  }), [s("input", _({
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
  }, r.getPTOptions("input")), null, 16, Sa), s("div", _({
    class: t.cx("box")
  }, r.getPTOptions("box"), {
    "data-p": r.dataP
  }), [s("div", _({
    class: t.cx("icon")
  }, r.getPTOptions("icon"), {
    "data-p": r.dataP
  }), null, 16, Ba)], 16, _a)], 16, Ca);
}
Yt.render = Pa;
const Ta = { class: "kx-wcmount" }, Aa = {
  key: 0,
  class: "kx-wcmount-fail",
  role: "alert"
}, Ut = /* @__PURE__ */ M({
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
    const n = t, o = e, u = T(null), r = T(!1);
    let v = null, y = 0;
    const x = /* @__PURE__ */ new Set();
    function S(w) {
      w.composedPath()[0] === v && (w.stopPropagation(), o("change", w.detail));
    }
    function p(w) {
      return w.composedPath()[0] !== v ? !1 : (w.stopPropagation(), !0);
    }
    function l(w) {
      p(w) && o("select", w.detail);
    }
    function A(w) {
      p(w) && o("created", w.detail);
    }
    function z(w) {
      p(w) && o("close", w.detail);
    }
    function F(w) {
      p(w) && o("error", w.detail);
    }
    function R(w) {
      if (typeof w == "string") return w;
      try {
        return JSON.stringify(w ?? {});
      } catch {
        return null;
      }
    }
    function W() {
      if (!v) return;
      const w = R(n.config);
      if (w !== null && v.setAttribute("config", w), n.schema !== void 0 && n.schema !== null) {
        const N = R(n.schema);
        N !== null && v.setAttribute("schema", N);
      }
      if (n.meta !== void 0 && n.meta !== null) {
        const N = R(n.meta);
        N !== null && v.setAttribute("meta", N);
      }
      n.provider && v.setAttribute("provider", n.provider), n.label && v.setAttribute("label", n.label);
      const H = n.attrs || {};
      for (const N of [...x])
        (!(N in H) || H[N] == null) && (v.removeAttribute(N), x.delete(N));
      for (const [N, L] of Object.entries(H)) {
        if (L == null) continue;
        const D = typeof L == "object" ? R(L) : String(L);
        D !== null && (v.setAttribute(N, D), x.add(N));
      }
    }
    function V(w = v) {
      w && (w.removeEventListener("config-changed", S), w.removeEventListener("change", S), w.removeEventListener("select", l), w.removeEventListener("created", A), w.removeEventListener("close", z), w.removeEventListener("error", F), w === v && (v = null), x.clear());
    }
    async function it(w) {
      if (!customElements.get(w))
        try {
          await rn(w, { timeoutMs: 8e3 });
        } catch {
        }
    }
    async function at() {
      const w = ++y, H = u.value, N = n.tag;
      if (r.value = !1, !!H && (V(), H.innerHTML = "", !!N))
        try {
          if (await it(N), w !== y || u.value !== H || n.tag !== N) return;
          const L = document.createElement(N);
          L.classList.add("kx-wcmount-surface"), v = L, W(), L.addEventListener("config-changed", S), L.addEventListener("change", S), L.addEventListener("select", l), L.addEventListener("created", A), L.addEventListener("close", z), L.addEventListener("error", F), L.style.display = "block", H.appendChild(L), r.value = !customElements.get(N);
        } catch {
          w === y && (r.value = !0);
        }
    }
    async function X() {
      r.value = !1, await we(), await at();
    }
    return nn(at), zt(() => n.tag, at), zt(() => [n.config, n.schema, n.meta, n.provider, n.label, n.attrs], W, { deep: !0 }), on(() => {
      y += 1, V();
    }), (w, H) => (a(), i("div", Ta, [
      r.value ? (a(), i("div", Aa, [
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
function ut(t, e) {
  const n = t?.response?.data ?? t?.data;
  return typeof n?.error == "string" && n.error ? n.error : typeof n?.message == "string" && n.message ? n.message : t instanceof Error ? t.message : e;
}
function Ia() {
  const t = T([]), e = T([]), n = T(!0), o = T(!1), u = T("");
  let r = 0;
  async function v() {
    const p = ++r;
    n.value = !0, u.value = "";
    try {
      const [l, A] = await Promise.all([
        et.get("/api/v1/security/scopes?view=permissions&include_unavailable=true"),
        et.get("/api/v1/security/policies?assignable=true")
      ]);
      if (p !== r) return;
      t.value = l.data?.scopes ?? [], e.value = A.data?.policies ?? [];
    } catch (l) {
      p === r && (u.value = ut(l, "failed to load security"));
    } finally {
      p === r && (n.value = !1);
    }
  }
  async function y(p) {
    const A = (await et.get(`/api/v1/security/scopes?id=${encodeURIComponent(p)}`)).data?.scopes?.[0];
    if (!A) throw new Error("Role no longer available");
    return A;
  }
  async function x(p) {
    o.value = !0, u.value = "";
    try {
      return await et.post("/api/v1/security/scopes", p), await v(), !0;
    } catch (l) {
      return u.value = ut(l, "failed to save scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  async function S(p) {
    o.value = !0, u.value = "";
    try {
      return await et.delete(`/api/v1/security/scopes?slug=${encodeURIComponent(p)}`), await v(), !0;
    } catch (l) {
      return u.value = ut(l, "failed to delete scope"), !1;
    } finally {
      o.value = !1;
    }
  }
  return { scopes: t, assignablePolicies: e, loading: n, saving: o, error: u, load: v, loadComposition: y, saveScope: x, deleteScope: S };
}
function za() {
  const t = T([]), e = T(!1), n = T(!1), o = T(""), u = T(""), r = T(null);
  let v = 0;
  async function y() {
    const p = ++v;
    e.value = !0, o.value = "";
    try {
      const { data: l } = await et.get("/api/v1/security/delegations");
      if (l?.success !== !0 || !Array.isArray(l.delegations))
        throw new Error(l?.error || "Delegation inventory is unconfirmed");
      p === v && (t.value = l.delegations);
    } catch (l) {
      p === v && (o.value = ut(l, "Could not load run-as permissions"));
    } finally {
      p === v && (e.value = !1);
    }
  }
  async function x() {
    if (!r.value || n.value) return;
    const p = r.value;
    n.value = !0, o.value = "", u.value = "";
    try {
      const { data: l } = p.method === "save" ? await et.post("/api/v1/security/delegations", p.request) : await et.delete("/api/v1/security/delegations", { data: p.request });
      if (l?.success !== !0) throw new Error(l?.error || "Run-as request is unconfirmed");
      r.value = null, u.value = p.method === "save" ? "Run-as permission saved" : "Run-as permission revoked", await y();
    } catch (l) {
      o.value = ut(l, "Could not confirm run-as request");
      const A = l?.response?.status;
      A && A >= 400 && A < 500 && (r.value = null);
    } finally {
      n.value = !1;
    }
  }
  async function S(p, l) {
    r.value || n.value || (r.value = { method: p, request: {
      ...l,
      principal: { ...l.principal },
      ...l.groups ? { groups: [...l.groups].sort() } : {}
    } }, await x());
  }
  return { delegations: t, loading: e, saving: n, error: o, confirmation: u, pending: r, load: y, mutate: S, submit: x };
}
const La = {
  class: "ks-runas kx-system-pane",
  "aria-label": "Run-as permissions"
}, Na = { class: "kx-system-tools" }, Fa = { class: "ks-runas-head kx-system-toolbar" }, Oa = { class: "ks-runas-count" }, Ra = { class: "ks-runas-acts" }, Va = { class: "kx-system-body ks-runas-body" }, Ea = {
  key: 0,
  role: "alert"
}, ja = { class: "ks-runas-form-head" }, Da = ["disabled", "inert"], Ka = { class: "ks-runas-steps" }, Ua = {
  key: 0,
  class: "ks-runas-chips",
  "aria-label": "Selected groups"
}, Ma = { class: "ks-runas-component-options" }, Wa = ["for"], Ha = ["for"], Ga = { class: "ks-runas-form-foot" }, qa = {
  key: 3,
  class: "ks-runas-pending"
}, Za = {
  key: 6,
  class: "ks-runas-list"
}, Ja = { class: "ks-runas-grant-body" }, Qa = { class: "ks-runas-grant-line" }, Ya = {
  key: 0,
  class: "ks-runas-who"
}, Xa = { class: "ks-runas-verb" }, tr = { class: "ks-runas-who" }, er = { class: "ks-runas-grant-meta" }, nr = { key: 0 }, or = { key: 1 }, ar = { key: 2 }, rr = /* @__PURE__ */ M({
  __name: "Delegations",
  props: {
    scopes: {}
  },
  setup(t, { expose: e }) {
    const n = t, o = za(), { delegations: u, loading: r, saving: v, error: y, confirmation: x, pending: S } = o, p = T(!1), l = T(!1), A = T(""), z = T(""), F = T(!0), R = xe(), W = T([]), V = I(() => v.value || !!S.value), it = I(() => !!A.value && W.value.length > 0 && (F.value || !!z.value)), at = I(() => {
      const O = {};
      for (const m of n.scopes) O[m.id] = m.label || "Group unavailable";
      return O;
    }), X = T({});
    zt(u, async (O) => {
      const m = [...new Set(O.map((k) => k.principal.id))].filter((k) => !X.value[k]);
      if (m.length)
        try {
          const { data: k } = await et.post("/api/v1/principals/resolve", { refs: m.map((Z) => ({ type: "user", id: Z })) }), Q = { ...X.value };
          for (const Z of Array.isArray(k?.principals) ? k.principals : [])
            Z && typeof Z.id == "string" && typeof Z.label == "string" && (Q[Z.id] = Z.label);
          X.value = Q;
        } catch (k) {
          y.value = k && typeof k == "object" && "message" in k ? String(k.message) : "Could not resolve account names";
        }
    });
    const w = I(() => u.value.filter((O) => O.active)), H = I(() => u.value.filter((O) => !O.active)), N = I(() => l.value ? [...w.value, ...H.value] : w.value);
    function L(O, m) {
      if (!O || typeof O != "object") return;
      const k = O;
      V.value || k.type !== m || typeof k.id != "string" || (m === "user" ? A.value = k.id : k.id && !W.value.some((Q) => Q.id === k.id) && W.value.push({ id: k.id, label: typeof k.label == "string" ? k.label : k.id }));
    }
    function D(O) {
      const m = O && typeof O == "object" ? O.thread_id : void 0;
      !V.value && typeof m == "string" && (z.value = m);
    }
    function st(O) {
      y.value = O && typeof O == "object" && "message" in O ? String(O.message) : "Could not load the picker";
    }
    function ht() {
      A.value = "", z.value = "", F.value = !0, W.value = [], p.value = !0;
    }
    async function ct() {
      it.value && (await o.mutate("save", {
        principal: { kind: "user", id: A.value },
        root: F.value ? "*" : z.value,
        groups: W.value.map((O) => O.id)
      }), !y.value && !S.value && (p.value = !1));
    }
    async function vt(O) {
      await Ce.confirm({
        header: "Revoke run-as permission?",
        message: `Members of ${O.groups.map((k) => at.value[k] || "Group unavailable").join(", ")} can no longer choose ${X.value[O.principal.id] || "Account unavailable"} in the Run as setting.`,
        icon: "tabler:user-off",
        acceptLabel: "Revoke",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await o.mutate("revoke", { principal: O.principal, root: O.root });
    }
    return e({ load: o.load }), (O, m) => (a(), i("section", La, [
      s("div", Na, [
        s("header", Fa, [
          s("span", Oa, g(w.value.length) + " active " + g(w.value.length === 1 ? "permission" : "permissions"), 1),
          s("div", Ra, [
            $(d(Lt), {
              icon: "tabler:refresh",
              label: "Refresh",
              disabled: d(r) || V.value,
              spin: d(r),
              onClick: d(o).load
            }, null, 8, ["disabled", "spin", "onClick"]),
            p.value ? h("", !0) : (a(), C(d(Y), {
              key: 0,
              variant: "primary",
              icon: "tabler:plus",
              disabled: V.value,
              onClick: ht
            }, {
              default: P(() => [...m[9] || (m[9] = [
                B("New permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]))
          ])
        ]),
        m[10] || (m[10] = s("p", { class: "ks-runas-lede" }, [
          B(" Agents, automations and workflows run with the access of the account set in their "),
          s("b", null, "Run as"),
          B(" setting. A permission lets members of a group choose a specific account there, typically a bot account, so the component works with that account's access instead of their own. ")
        ], -1))
      ]),
      s("div", Va, [
        d(y) ? (a(), i("div", Ea, [
          $(d(Ot), {
            severity: "danger",
            onDismiss: m[0] || (m[0] = (k) => y.value = "")
          }, {
            default: P(() => [
              B(g(d(y)), 1)
            ]),
            _: 1
          })
        ])) : h("", !0),
        d(x) ? (a(), C(d(Ot), {
          key: 1,
          "data-test": "delegation-confirmation",
          severity: "success",
          onDismiss: m[1] || (m[1] = (k) => x.value = "")
        }, {
          default: P(() => [
            B(g(d(x)), 1)
          ]),
          _: 1
        })) : h("", !0),
        p.value ? (a(), i("form", {
          key: 2,
          class: "ks-runas-form",
          onSubmit: lt(ct, ["prevent"])
        }, [
          s("div", ja, [
            m[11] || (m[11] = s("span", null, "New run-as permission", -1)),
            $(d(Lt), {
              icon: "tabler:x",
              label: "Cancel",
              disabled: V.value,
              onClick: m[2] || (m[2] = (k) => p.value = !1)
            }, null, 8, ["disabled"])
          ]),
          s("fieldset", {
            disabled: V.value,
            inert: V.value
          }, [
            s("ol", Ka, [
              s("li", null, [
                $(d(Nt), {
                  label: "Account to run as",
                  help: "The account whose access the component uses. Its group memberships decide what the component can do."
                }, {
                  default: P(() => [
                    $(Ut, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "user", placeholder: "Choose an account…" },
                      config: { principal_id: A.value },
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
                  default: P(() => [
                    $(Ut, {
                      tag: "wc-principal-picker",
                      attrs: { kinds: "group", placeholder: "Add a group…" },
                      config: {},
                      onChange: m[4] || (m[4] = (k) => L(k, "group")),
                      onError: st
                    })
                  ]),
                  _: 1
                }),
                W.value.length ? (a(), i("div", Ua, [
                  (a(!0), i(j, null, G(W.value, (k) => (a(), C(d(Re), {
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
                  m[14] || (m[14] = s("legend", { class: "km-field-label" }, "On which components", -1)),
                  s("div", Ma, [
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${d(R)}-any`
                    }, [
                      $(d(Yt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": m[5] || (m[5] = (k) => F.value = k),
                        "input-id": `${d(R)}-any`,
                        name: d(R),
                        value: !0,
                        disabled: V.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      m[12] || (m[12] = B(" Any component ", -1))
                    ], 8, Wa),
                    s("label", {
                      class: "ks-runas-component-option",
                      for: `${d(R)}-one`
                    }, [
                      $(d(Yt), {
                        modelValue: F.value,
                        "onUpdate:modelValue": m[6] || (m[6] = (k) => F.value = k),
                        "input-id": `${d(R)}-one`,
                        name: d(R),
                        value: !1,
                        disabled: V.value
                      }, null, 8, ["modelValue", "input-id", "name", "disabled"]),
                      m[13] || (m[13] = B(" One component ", -1))
                    ], 8, Ha)
                  ]),
                  m[15] || (m[15] = s("small", { class: "km-field-help" }, "The person choosing the account must also be able to manage the component.", -1))
                ]),
                F.value ? h("", !0) : (a(), C(Ut, {
                  key: 0,
                  class: "ks-runas-component",
                  tag: "wc-component-picker",
                  attrs: { source: "/api/v1/security/delegations/roots", title: "Component", placeholder: "Choose a component you manage…" },
                  config: z.value ? { thread_id: z.value } : {},
                  onChange: D,
                  onError: st
                }, null, 8, ["config"]))
              ])
            ])
          ], 8, Da),
          s("div", Ga, [
            $(d(Y), {
              variant: "ghost",
              small: "",
              disabled: V.value,
              onClick: m[7] || (m[7] = (k) => p.value = !1)
            }, {
              default: P(() => [...m[16] || (m[16] = [
                B("Cancel", -1)
              ])]),
              _: 1
            }, 8, ["disabled"]),
            $(d(Y), {
              variant: "primary",
              small: "",
              icon: "tabler:device-floppy",
              disabled: !it.value || V.value,
              loading: d(v),
              onClick: ct
            }, {
              default: P(() => [...m[17] || (m[17] = [
                B("Save permission", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ], 32)) : h("", !0),
        d(S) && !d(v) ? (a(), i("div", qa, [
          m[19] || (m[19] = s("span", null, "We could not confirm whether the permission changed. Select Retry to check before making another change.", -1)),
          $(d(Y), {
            small: "",
            onClick: d(o).submit
          }, {
            default: P(() => [...m[18] || (m[18] = [
              B("Retry", -1)
            ])]),
            _: 1
          }, 8, ["onClick"])
        ])) : h("", !0),
        H.value.length ? (a(), C(d(Y), {
          key: 4,
          class: "ks-runas-history",
          variant: "ghost",
          small: "",
          "aria-expanded": l.value,
          onClick: m[8] || (m[8] = (k) => l.value = !l.value)
        }, {
          default: P(() => [
            B(g(l.value ? "Hide revoked permissions" : "Show revoked permissions"), 1)
          ]),
          _: 1
        }, 8, ["aria-expanded"])) : h("", !0),
        d(r) && !d(u).length ? (a(), C(d(Jt), {
          key: 5,
          label: "Loading run-as permissions…"
        })) : N.value.length ? (a(), i("div", Za, [
          (a(!0), i(j, null, G(N.value, (k) => (a(), i("article", {
            key: k.policy_id,
            class: q(["kx-card ks-runas-grant", { revoked: !k.active }])
          }, [
            $(d(E), {
              class: "ks-runas-grant-icon",
              icon: "tabler:user-shield",
              "aria-hidden": "true"
            }),
            s("div", Ja, [
              s("div", Qa, [
                k.active ? (a(), i("span", Ya, g(k.groups.map((Q) => at.value[Q] || "Group unavailable").join(", ")), 1)) : h("", !0),
                s("span", Xa, g(k.active ? "can run as" : "Permission to run as"), 1),
                s("span", tr, g(X.value[k.principal.id] || "Account unavailable"), 1)
              ]),
              s("div", er, [
                k.root === "*" ? (a(), i("span", nr, "on any component they manage")) : k.root_label ? (a(), i("span", or, [
                  m[20] || (m[20] = B("on ", -1)),
                  s("b", null, g(k.root_label), 1)
                ])) : (a(), i("span", ar, "on an unavailable component"))
              ])
            ]),
            k.active ? (a(), C(d(Y), {
              key: 1,
              variant: "ghost",
              small: "",
              icon: "tabler:user-off",
              disabled: V.value,
              "aria-label": `Revoke run-as permission for ${X.value[k.principal.id] || "Account unavailable"}`,
              onClick: (Q) => vt(k)
            }, {
              default: P(() => [...m[22] || (m[22] = [
                B("Revoke", -1)
              ])]),
              _: 1
            }, 8, ["disabled", "aria-label", "onClick"])) : (a(), C(d(Ft), {
              key: 0,
              severity: "secondary"
            }, {
              default: P(() => [...m[21] || (m[21] = [
                B("revoked", -1)
              ])]),
              _: 1
            }))
          ], 2))), 128))
        ])) : !d(y) && !p.value ? (a(), C(d(Fe), {
          key: 7,
          icon: "tabler:user-shield",
          title: "No active run-as permissions"
        }, {
          hint: P(() => [...m[23] || (m[23] = [
            B("Without an active permission, the Run as setting offers only ", -1),
            s("b", null, "Me", -1),
            B(".", -1)
          ])]),
          _: 1
        })) : h("", !0)
      ])
    ]));
  }
}), ir = {
  root_admin: "Full access",
  module_access: "Member access",
  module_management: "Administration",
  tool_access: "Agent tools"
}, me = ["root_admin", "module_access", "module_management", "tool_access"];
function sr(t) {
  return t.effect === "deny" ? "Blocks" : t.grants?.administrative && t.intent !== "root_admin" ? "Administration" : t.intent && ir[t.intent] || "Allows";
}
function Mt(t) {
  const e = me.indexOf(t.intent ?? "");
  return e === -1 ? me.length : e;
}
function $t(t) {
  return t.title?.trim() && t.title !== t.id ? t.title : t.available === !1 ? t.id : t.module || "Permission";
}
function lr(t) {
  const e = t.grants?.counts;
  return e ? [
    { key: "view", label: "View", count: e.view, icon: "tabler:eye" },
    { key: "change", label: "Change", count: e.change, icon: "tabler:pencil" },
    { key: "blocks", label: "Blocks", count: e.restricted + e.other_restricted, icon: "tabler:ban" }
  ].filter((o) => o.count > 0) : [];
}
function dr(t) {
  const e = t.grants;
  return e ? e.counts.endpoints || e.counts.restricted || e.counts.other_restricted ? "" : e.counts.other ? "Behind-the-scenes access only" : e.incomplete ? "Details incomplete" : "Grants nothing" : t.intent === "root_admin" ? "Full administrative access" : "";
}
function Wt(t) {
  return t.title?.trim() || t.comment?.trim() || void 0;
}
const ur = {
  access: "Resource access",
  contract: "Contracts",
  env: "Environment variables",
  funcs: "Functions",
  process: "Processes",
  registry: "Registry entries"
};
function cr(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const o of t.grants?.other ?? []) {
    const u = `${o.effect}:${o.kind}`;
    let r = e.get(u);
    if (!r) {
      const y = ur[o.kind] ?? o.kind.charAt(0).toUpperCase() + o.kind.slice(1);
      r = { kind: o.kind, label: y, effect: o.effect, verbs: [], resources: 0, actions: [] }, e.set(u, r), n.set(u, /* @__PURE__ */ new Set());
    }
    const v = n.get(u);
    for (const y of o.resources) v.add(y.id);
    r.verbs.push(o.action.slice(o.action.indexOf(".") + 1)), r.actions.push(o), r.resources = v.size;
  }
  return [...e.values()].sort((o, u) => +(o.effect === "deny") - +(u.effect === "deny") || o.label.localeCompare(u.label));
}
function br(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t)
    n.surface && n.intent === "module_access" && !e.has(n.surface) && e.set(n.surface, n.module || $t(n));
  return e;
}
function pr(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const r of t) {
    const v = r.surface ?? "", y = n.get(v);
    y ? y.push(r) : n.set(v, [r]);
  }
  const o = [];
  for (const [r, v] of n)
    v.sort((y, x) => Mt(y) - Mt(x) || $t(y).localeCompare($t(x)) || y.id.localeCompare(x.id)), o.push({ surface: r, title: v[0]?.module || e.get(r) || $t(v[0]), policies: v });
  const u = (r) => Mt(r.policies[0]) === 0 ? 0 : 1;
  return o.sort((r, v) => u(r) - u(v) || r.title.localeCompare(v.title) || r.surface.localeCompare(v.surface));
}
const vr = { class: "ks-grants" }, fr = {
  key: 0,
  class: "ks-grants-note"
}, hr = {
  key: 1,
  class: "ks-grants-columns"
}, gr = { class: "ks-grants-head" }, mr = { class: "ks-grants-count" }, yr = { class: "ks-grants-list" }, kr = ["title"], $r = ["data-method"], wr = { class: "ks-grant-text" }, xr = {
  key: 0,
  class: "ks-grant-label"
}, Cr = {
  key: 1,
  class: "ks-grant-path"
}, Sr = {
  key: 2,
  class: "ks-grant-id"
}, _r = {
  key: 0,
  class: "ks-grant-cond",
  title: "Applies only when the permission's conditions match"
}, Br = {
  key: 2,
  class: "ks-grants-services"
}, Pr = { class: "ks-grants-list" }, Tr = { class: "ks-service-label" }, Ar = { class: "ks-service-verbs" }, Ir = { class: "ks-service-count" }, zr = {
  key: 0,
  class: "ks-service-ids"
}, Lr = { class: "ks-grants-foot" }, Nr = ["aria-pressed"], Fr = {
  key: 3,
  class: "ks-grants-ids"
}, Or = /* @__PURE__ */ M({
  __name: "PolicyGrants",
  props: {
    policy: {}
  },
  setup(t) {
    const e = t, n = T(!1), o = I(() => e.policy.grants), u = I(() => [
      { key: "view", label: "Can view", endpoints: o.value?.view ?? [] },
      { key: "change", label: "Can change", endpoints: o.value?.change ?? [] },
      { key: "blocks", label: "Blocked", endpoints: o.value?.restricted ?? [] }
    ].filter((x) => x.endpoints.length)), r = I(() => cr(e.policy));
    function v(x) {
      return x.split(/(\{[^}]+\})/).filter(Boolean).map((S) => ({ text: S, param: S.startsWith("{") }));
    }
    function y(x) {
      return `${x.method} ${x.path}`;
    }
    return (x, S) => (a(), i("div", vr, [
      o.value?.incomplete ? (a(), i("p", fr, "Some of what this permission includes is no longer installed.")) : h("", !0),
      u.value.length ? (a(), i("div", hr, [
        (a(!0), i(j, null, G(u.value, (p) => (a(), i("section", {
          key: p.key,
          class: q(["ks-grants-col", p.key])
        }, [
          s("h4", gr, [
            B(g(p.label) + " ", 1),
            s("span", mr, g(p.endpoints.length), 1)
          ]),
          s("ul", yr, [
            (a(!0), i(j, null, G(p.endpoints, (l) => (a(), i("li", {
              key: l.id,
              class: "ks-grant",
              title: y(l)
            }, [
              s("span", {
                class: "ks-grant-method",
                "data-method": l.method
              }, g(l.method), 9, $r),
              s("span", wr, [
                d(Wt)(l) ? (a(), i("span", xr, g(d(Wt)(l)), 1)) : h("", !0),
                !d(Wt)(l) || n.value ? (a(), i("span", Cr, [
                  (a(!0), i(j, null, G(v(l.path), (A, z) => (a(), i("span", {
                    key: z,
                    class: q({ "ks-grant-param": A.param })
                  }, g(A.text), 3))), 128))
                ])) : h("", !0),
                n.value ? (a(), i("span", Sr, g(l.id), 1)) : h("", !0)
              ]),
              l.conditional ? (a(), i("span", _r, "Conditional")) : h("", !0)
            ], 8, kr))), 128))
          ])
        ], 2))), 128))
      ])) : h("", !0),
      r.value.length ? (a(), i("section", Br, [
        S[1] || (S[1] = s("h4", { class: "ks-grants-head" }, "Behind the scenes", -1)),
        s("ul", Pr, [
          (a(!0), i(j, null, G(r.value, (p) => (a(), i("li", {
            key: `${p.effect}:${p.kind}`,
            class: q(["ks-service", { blocked: p.effect === "deny" }])
          }, [
            s("span", Tr, g(p.effect === "deny" ? `Blocks ${p.label.toLowerCase()}` : p.label), 1),
            s("span", Ar, g(p.verbs.filter((l) => l !== p.kind).join(", ")), 1),
            s("span", Ir, g(p.resources) + " " + g(p.resources === 1 ? "resource" : "resources"), 1),
            n.value ? (a(), i("ul", zr, [
              (a(!0), i(j, null, G(p.actions, (l) => (a(), i("li", {
                key: l.action
              }, [
                s("code", null, g(l.action), 1),
                (a(!0), i(j, null, G(l.resources, (A) => (a(), i("span", {
                  key: A.id,
                  class: "ks-grant-id"
                }, [
                  B(g(A.id), 1),
                  A.conditional ? (a(), i(j, { key: 0 }, [
                    B(" (conditional)")
                  ], 64)) : h("", !0)
                ]))), 128))
              ]))), 128))
            ])) : h("", !0)
          ], 2))), 128))
        ])
      ])) : h("", !0),
      s("footer", Lr, [
        s("button", {
          type: "button",
          class: "ks-grants-tech",
          "aria-pressed": n.value,
          onClick: S[0] || (S[0] = (p) => n.value = !n.value)
        }, g(n.value ? "Hide technical ids" : "Show technical ids"), 9, Nr)
      ]),
      n.value ? (a(), i("dl", Fr, [
        S[3] || (S[3] = s("dt", null, "Permission", -1)),
        s("dd", null, [
          s("code", null, g(t.policy.id), 1)
        ]),
        o.value?.included?.length ? (a(), i(j, { key: 0 }, [
          S[2] || (S[2] = s("dt", null, "Includes", -1)),
          (a(!0), i(j, null, G(o.value.included, (p) => (a(), i("dd", { key: p }, [
            s("code", null, g(p), 1)
          ]))), 128))
        ], 64)) : h("", !0)
      ])) : h("", !0)
    ]));
  }
}), Rr = ["draggable"], Vr = { class: "ks-pcard-row" }, Er = { class: "ks-pcard-body" }, jr = { class: "ks-pcard-head" }, Dr = ["title"], Kr = {
  key: 1,
  class: "ks-pcard-module"
}, Ur = {
  key: 0,
  class: "ks-pcard-comment"
}, Mr = {
  key: 1,
  class: "ks-pcard-comment"
}, Wr = { class: "ks-pcard-facts" }, Hr = {
  key: 0,
  class: "ks-pcard-note"
}, Gr = ["aria-expanded", "aria-controls", "aria-label"], qr = ["id"], Zr = ["aria-label"], Jr = ["aria-label"], Ve = /* @__PURE__ */ M({
  __name: "PolicyCard",
  props: {
    policy: {},
    mode: {},
    moduleShown: { type: Boolean }
  },
  emits: ["add", "remove"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = xe(), r = T(!1), v = I(() => $t(n.policy)), y = I(() => n.policy.available !== !1), x = I(() => lr(n.policy)), S = I(() => dr(n.policy)), p = I(() => sr(n.policy)), l = I(() => n.policy.effect === "deny" ? "danger" : n.policy.intent === "root_admin" || n.policy.intent === "module_management" || n.policy.grants?.administrative ? "warn" : n.policy.intent === "tool_access" ? "info" : "success");
    function A(z) {
      n.mode === "locked" || !z.dataTransfer || (z.dataTransfer.setData("text/plain", n.policy.id), z.dataTransfer.effectAllowed = n.mode === "palette" ? "copy" : "move");
    }
    return (z, F) => (a(), i("div", {
      class: q(["kx-card ks-pcard", [t.mode, { open: r.value }]]),
      draggable: t.mode !== "locked",
      onDragstart: A,
      onDblclick: F[5] || (F[5] = (R) => t.mode === "palette" && o("add"))
    }, [
      s("div", Vr, [
        t.mode === "locked" ? (a(), C(d(E), {
          key: 0,
          icon: "tabler:lock",
          class: "ks-pcard-grip locked",
          "aria-hidden": "true"
        })) : (a(), C(d(E), {
          key: 1,
          icon: "tabler:grip-vertical",
          class: "ks-pcard-grip",
          "aria-hidden": "true"
        })),
        s("div", Er, [
          s("div", jr, [
            y.value ? (a(), C(Ft, {
              key: 0,
              severity: l.value
            }, {
              default: P(() => [
                B(g(p.value), 1)
              ]),
              _: 1
            }, 8, ["severity"])) : h("", !0),
            s("span", {
              class: "ks-pcard-title",
              title: v.value
            }, g(v.value), 9, Dr),
            !t.moduleShown && t.policy.module && t.policy.module !== v.value ? (a(), i("span", Kr, g(t.policy.module), 1)) : h("", !0)
          ]),
          y.value ? t.policy.comment?.trim() ? (a(), i("div", Mr, g(t.policy.comment), 1)) : h("", !0) : (a(), i("div", Ur, "No longer available")),
          s("div", Wr, [
            y.value ? (a(), i(j, { key: 0 }, [
              (a(!0), i(j, null, G(x.value, (R) => (a(), i("span", {
                key: R.key,
                class: q(["ks-count kx-tag-sm", R.key])
              }, [
                $(d(E), {
                  icon: R.icon,
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                B(g(R.label) + " ", 1),
                s("strong", null, g(R.count), 1)
              ], 2))), 128)),
              S.value ? (a(), i("span", Hr, g(S.value), 1)) : h("", !0)
            ], 64)) : h("", !0),
            s("button", {
              type: "button",
              class: "ks-pcard-more",
              "aria-expanded": r.value,
              "aria-controls": d(u),
              "aria-label": `${r.value ? "Hide" : "Show"} details for ${v.value}`,
              onClick: F[0] || (F[0] = lt((R) => r.value = !r.value, ["stop"])),
              onDblclick: F[1] || (F[1] = lt(() => {
              }, ["stop"]))
            }, [
              F[6] || (F[6] = B(" Details", -1)),
              $(d(E), {
                icon: "tabler:chevron-down",
                class: "ks-pcard-chevron",
                "aria-hidden": "true"
              })
            ], 40, Gr)
          ]),
          r.value ? (a(), i("div", {
            key: 2,
            id: d(u),
            class: "ks-pcard-panel",
            onDblclick: F[2] || (F[2] = lt(() => {
            }, ["stop"]))
          }, [
            $(Or, { policy: t.policy }, null, 8, ["policy"])
          ], 40, qr)) : h("", !0)
        ]),
        t.mode === "palette" ? (a(), i("button", {
          key: 2,
          class: "ks-pcard-act add",
          "aria-label": `Add permission ${v.value}`,
          onClick: F[3] || (F[3] = lt((R) => o("add"), ["stop"]))
        }, [
          $(d(E), {
            icon: "tabler:plus",
            "aria-hidden": "true"
          })
        ], 8, Zr)) : t.mode === "selected" ? (a(), i("button", {
          key: 3,
          class: "ks-pcard-act remove",
          "aria-label": `Remove permission ${v.value}`,
          onClick: F[4] || (F[4] = lt((R) => o("remove"), ["stop"]))
        }, [
          $(d(E), {
            icon: "tabler:x",
            "aria-hidden": "true"
          })
        ], 8, Jr)) : h("", !0)
      ])
    ], 42, Rr));
  }
}), Qr = ["aria-label"], Yr = { class: "ks-pgroup-head" }, Xr = { class: "ks-pgroup-title" }, ti = {
  key: 0,
  class: "ks-pane-sub"
}, At = /* @__PURE__ */ M({
  __name: "PolicyGroups",
  props: {
    policies: {},
    titles: {},
    mode: {}
  },
  emits: ["add"],
  setup(t, { emit: e }) {
    const n = t, o = e, u = I(() => pr(n.policies, n.titles));
    return (r, v) => (a(!0), i(j, null, G(u.value, (y) => (a(), i("section", {
      key: y.surface,
      class: "ks-pgroup",
      "aria-label": y.title
    }, [
      s("header", Yr, [
        s("span", Xr, g(y.title), 1),
        y.policies.length > 1 ? (a(), i("span", ti, g(y.policies.length), 1)) : h("", !0)
      ]),
      (a(!0), i(j, null, G(y.policies, (x) => (a(), C(Ve, {
        key: x.id,
        policy: x,
        mode: t.mode,
        "module-shown": "",
        onAdd: (S) => o("add", x.id)
      }, null, 8, ["policy", "mode", "onAdd"]))), 128))
    ], 8, Qr))), 128));
  }
}), ei = ["aria-busy"], ni = {
  key: 0,
  class: "ks-holders-empty",
  role: "alert"
}, oi = {
  key: 1,
  class: "ks-holders-list"
}, ai = ["title"], ri = {
  key: 2,
  class: "ks-holders-empty"
}, ii = {
  key: 3,
  class: "ks-holders-empty"
}, kt = 50, ye = /* @__PURE__ */ M({
  __name: "RoleHolders",
  props: {
    roleId: {},
    revision: {}
  },
  setup(t) {
    const e = t, n = T([]), o = T(0), u = T(!1), r = T(!1), v = T("");
    let y = 0;
    async function x(S) {
      const p = ++y, l = new URLSearchParams({
        group_id: e.roleId,
        limit: String(kt + 1),
        offset: String(S)
      });
      v.value = "", r.value = !0;
      try {
        const { data: A } = await et.get(`/api/v1/users?${l}`);
        if (p !== y) return;
        const z = Array.isArray(A?.users) ? A.users : [];
        n.value = z.slice(0, kt), o.value = S, u.value = z.length > kt;
      } catch (A) {
        p === y && (v.value = ut(A, "Failed to load role holders"));
      } finally {
        p === y && (r.value = !1);
      }
    }
    return zt(() => [e.roleId, e.revision], () => {
      n.value = [], o.value = 0, u.value = !1, x(0);
    }, { immediate: !0 }), (S, p) => (a(), i("section", {
      class: "ks-holders",
      "aria-label": "Assigned to",
      "aria-busy": r.value
    }, [
      $(d(E), {
        icon: "tabler:users",
        class: "ks-holders-icon",
        "aria-hidden": "true"
      }),
      p[4] || (p[4] = s("span", { class: "ks-holders-label" }, "Assigned to", -1)),
      v.value ? (a(), i("span", ni, "Assignments are unavailable: " + g(v.value), 1)) : h("", !0),
      n.value.length ? (a(), i("ul", oi, [
        (a(!0), i(j, null, G(n.value, (l) => (a(), i("li", {
          key: l.user_id,
          class: "ks-holder",
          title: l.email || l.full_name || void 0
        }, [
          l.bot_account ? (a(), C(d(E), {
            key: 0,
            icon: "tabler:robot",
            "aria-label": "Bot"
          })) : h("", !0),
          B(" " + g(l.full_name || l.email), 1)
        ], 8, ai))), 128))
      ])) : r.value ? (a(), i("span", ri, "Loading assignments…")) : v.value ? h("", !0) : (a(), i("span", ii, g(o.value ? "No assignments on this page." : "No one yet. Assign roles in System → Users."), 1)),
      o.value ? (a(), C(d(Y), {
        key: 4,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: p[0] || (p[0] = (l) => x(o.value - kt))
      }, {
        default: P(() => [...p[2] || (p[2] = [
          B("Previous", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0),
      u.value ? (a(), C(d(Y), {
        key: 5,
        small: "",
        variant: "soft",
        disabled: r.value,
        onClick: p[1] || (p[1] = (l) => x(o.value + kt))
      }, {
        default: P(() => [...p[3] || (p[3] = [
          B("Next", -1)
        ])]),
        _: 1
      }, 8, ["disabled"])) : h("", !0)
    ], 8, ei));
  }
}), si = { class: "ks" }, li = { class: "kx-system-row" }, di = { class: "ks-rail-search" }, ui = { class: "ks-rail-list" }, ci = {
  key: 0,
  class: "ks-rail-group"
}, bi = ["onClick"], pi = { class: "ks-scope-name" }, vi = ["onClick"], fi = { class: "ks-scope-name" }, hi = {
  key: 0,
  class: "ks-builder"
}, gi = { class: "ks-builder-head" }, mi = { class: "ks-builder-title" }, yi = { class: "ks-builder-acts" }, ki = {
  key: 0,
  class: "ks-overlay-warn"
}, $i = {
  key: 1,
  class: "ks-view-note"
}, wi = { class: "ks-fields" }, xi = {
  key: 0,
  class: "ks-pane locked-pane"
}, Ci = { class: "ks-pane-head" }, Si = { class: "ks-pane-sub" }, _i = { class: "ks-pane-body" }, Bi = {
  key: 0,
  class: "ks-pane-empty"
}, Pi = { class: "ks-pane" }, Ti = { class: "ks-pane-search" }, Ai = { class: "ks-pane-body" }, Ii = {
  key: 0,
  class: "ks-pane-empty"
}, zi = { class: "ks-pane-head" }, Li = { class: "ks-pane-sub" }, Ni = { class: "ks-pane-body" }, Fi = ["onDrop"], Oi = {
  key: 0,
  class: "ks-drop-hint"
}, Ri = {
  key: 1,
  class: "ks-view"
}, Vi = { class: "ks-builder-head" }, Ei = { class: "ks-builder-title" }, ji = { class: "ks-builder-acts" }, Di = {
  key: 0,
  class: "ks-view-note"
}, Ki = { class: "ks-view-list" }, Ui = { class: "ks-pane-body" }, Mi = {
  key: 0,
  class: "ks-pane-empty"
}, Wi = {
  key: 1,
  class: "ks-view-note",
  role: "alert"
}, Hi = {
  key: 2,
  class: "ks-technical-list"
}, Gi = { key: 0 }, qi = {
  key: 3,
  class: "ks-view-note"
}, Zi = {
  key: 2,
  class: "ks-ext-block"
}, Ji = { class: "ks-ext-head" }, Qi = { class: "ks-pane-body ks-view-list" }, Yi = {
  key: 2,
  class: "kx-system-body"
}, Xi = /* @__PURE__ */ M({
  __name: "Security",
  setup(t) {
    const e = Ia(), { scopes: n, assignablePolicies: o, loading: u, saving: r, error: v } = e, y = T(0), x = T(""), S = T(""), p = T(null), l = T(null), A = T(null), z = be(null), F = T(!1), R = be(/* @__PURE__ */ new Set());
    let W = 0;
    const V = T("scopes"), it = T(null), at = T(!1);
    async function X(b) {
      V.value = String(b), b === "delegations" && (at.value = !0, await we(), await it.value?.load());
    }
    async function w() {
      Z(), await e.load(), y.value++;
    }
    Ye(async () => {
      await w(), V.value === "delegations" && await it.value?.load();
    });
    const H = I(() => {
      const b = x.value.trim().toLowerCase(), c = (f) => !b || f.label.toLowerCase().includes(b) || f.id.toLowerCase().includes(b);
      return {
        custom: n.value.filter((f) => f.source === "custom" && c(f)),
        builtin: n.value.filter((f) => f.source !== "custom" && c(f))
      };
    }), N = I(() => n.value.find((b) => b.id === p.value) || null), L = I(() => N.value && N.value.source !== "custom" ? N.value : null), D = I(() => !!l.value?.target), st = I(() => (L.value?.policies ?? []).map(m)), ht = I(() => D.value ? st.value : []), ct = I(() => new Map(o.value.map((b) => [b.id, b]))), vt = I(() => br(o.value)), O = I(() => (L.value?.overlay_policies ?? []).map(m));
    function m(b) {
      return b.available === !1 ? b : ct.value.get(b.id) ?? b;
    }
    const k = I(() => {
      const b = N.value, c = D.value ? b?.overlay_policies : b?.policies;
      return new Map((c ?? []).map((f) => [f.id, f]));
    }), Q = I(() => (l.value?.policyIds ?? []).map((b) => {
      const c = k.value.get(b);
      return c ? m(c) : ct.value.get(b) ?? { id: b, available: !1 };
    }));
    function Z() {
      W++, F.value = !1, z.value = null, A.value && (A.value.open = !1);
    }
    async function Ee(b) {
      const c = b.currentTarget, f = L.value;
      if (!c.open || !f || z.value && !z.value.error) return;
      const K = { scope: null, loading: !0, error: "" };
      z.value = K;
      try {
        const bt = await e.loadComposition(f.id);
        if (z.value !== K) return;
        z.value = { scope: bt, loading: !1, error: "" };
      } catch (bt) {
        if (z.value !== K) return;
        z.value = { scope: null, loading: !1, error: ut(bt, "Failed to load technical policies") };
      }
    }
    const ne = I(() => {
      const b = z.value?.scope;
      if (!b) return [];
      const c = new Set(st.value.map((f) => f.id));
      return (b.base_policies ?? b.policies).filter((f) => !c.has(f.id));
    });
    function oe(b) {
      return [...new Set([...b.policies, ...b.overlay_policies ?? []].filter((c) => c.available !== !1 && ct.value.has(c.id)).map((c) => c.id))];
    }
    const ae = I(() => N.value && oe(N.value).length > 0), re = I(() => {
      if (!l.value) return [];
      const b = /* @__PURE__ */ new Set([...l.value.policyIds, ...D.value ? R.value : []]), c = S.value.trim().toLowerCase();
      return o.value.filter((f) => !b.has(f.id) && (!c || (f.title || "").toLowerCase().includes(c) || f.id.toLowerCase().includes(c) || (f.comment || "").toLowerCase().includes(c) || (f.module || "").toLowerCase().includes(c)));
    });
    function ie(b) {
      Z(), S.value = "", p.value = b.id, l.value = b.source === "custom" ? { slug: b.slug || "", label: b.label, description: b.description, policyIds: b.policies.map((c) => c.id), enabled: b.enabled, isNew: !1, target: "" } : null;
    }
    function Et() {
      Z(), S.value = "", p.value = null, l.value = { slug: Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join(""), label: "", description: "", policyIds: [], enabled: !0, isNew: !0, target: "" };
    }
    function se(b) {
      const c = oe(b);
      c.length && (Et(), Object.assign(l.value, {
        label: b.label ? `Copy of ${b.label}` : "",
        description: b.description,
        policyIds: c
      }));
    }
    function le(b) {
      return b.replace(/[^a-z0-9]+/gi, "_").replace(/^_+|_+$/g, "");
    }
    async function je(b) {
      const c = W;
      F.value = !0;
      try {
        const f = z.value?.scope ?? await e.loadComposition(b.id);
        if (c !== W) return;
        Z(), S.value = "", R.value = new Set((f.base_policies ?? f.policies).map((K) => K.id)), l.value = {
          slug: b.overlay_slug || le(b.id),
          label: b.label || ft(b.id),
          description: b.description,
          policyIds: (b.overlay_policies ?? []).map((K) => K.id),
          enabled: !0,
          isNew: !b.overlay_slug,
          target: b.id
        };
      } catch (f) {
        c === W && (v.value = ut(f, "Failed to open the role extension"));
      } finally {
        c === W && (F.value = !1);
      }
    }
    function jt(b, c) {
      !l.value || l.value.policyIds.includes(b) || D.value && R.value.has(b) || ct.value.has(b) && l.value.policyIds.splice(c ?? l.value.policyIds.length, 0, b);
    }
    function De(b) {
      l.value && (l.value.policyIds = l.value.policyIds.filter((c) => c !== b));
    }
    function Ke(b) {
      const c = b.dataTransfer?.getData("text/plain");
      c && jt(c);
    }
    function Ue(b, c) {
      b.stopPropagation();
      const f = b.dataTransfer?.getData("text/plain");
      if (!f || !l.value || f === c) return;
      const K = l.value.policyIds, bt = K.indexOf(f);
      if (bt === -1) {
        jt(f, K.indexOf(c));
        return;
      }
      K.splice(bt, 1), K.splice(K.indexOf(c), 0, f);
    }
    const Me = I(() => l.value ? !l.value.isNew || l.value.target ? l.value.slug : `${le(l.value.label.normalize("NFKD").replace(/\p{M}/gu, "")).toLowerCase() || "role"}_${l.value.slug}` : ""), de = I(() => !!l.value && l.value.label.trim() !== "" && (!l.value.isNew || l.value.policyIds.length > 0)), gt = T("");
    let mt = null;
    an(() => {
      mt && clearTimeout(mt);
    });
    function We(b) {
      gt.value = b, mt && clearTimeout(mt), mt = setTimeout(() => {
        gt.value = "";
      }, 3e3);
    }
    async function He() {
      if (!l.value || !de.value) return;
      const b = l.value, c = Me.value, f = l.value.target, K = l.value.label.trim() || c;
      await e.saveScope({
        slug: c,
        target: f,
        label: l.value.label.trim(),
        description: l.value.description.trim(),
        policies: [...l.value.policyIds],
        enabled: l.value.enabled
      }) && (b.slug = c, b.isNew = !1, l.value === b && (p.value = f || `kickside.security.scopes:${c}`), We(`Saved “${K}”. The role will be available when assigning users.`));
    }
    async function Ge() {
      if (!l.value || l.value.isNew) return;
      const b = D.value;
      if (!await Ce.confirm({
        header: b ? "Remove extension?" : "Delete role?",
        message: b ? "This removes the added permissions. Users keep the role’s original permissions." : "This removes the custom role and its permissions.",
        icon: "tabler:trash",
        acceptLabel: b ? "Remove extension" : "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      })) return;
      await e.deleteScope(l.value.slug) && (l.value = null, p.value = null);
    }
    function ft(b) {
      return b.includes(":") ? b.split(":").slice(-1)[0] : b;
    }
    return (b, c) => (a(), i("div", si, [
      s("div", li, [
        $(Vn, {
          value: V.value,
          label: "Security administration",
          items: [
            { value: "scopes", label: "Roles" },
            { value: "delegations", label: "Run as" }
          ],
          "onUpdate:value": X
        }, null, 8, ["value"])
      ]),
      at.value ? dt((a(), C(rr, {
        key: 0,
        ref_key: "delegationPanel",
        ref: it,
        scopes: d(n)
      }, null, 8, ["scopes"])), [
        [pe, V.value === "delegations"]
      ]) : h("", !0),
      d(v) ? (a(), C(d(Ot), {
        key: 1,
        severity: "danger",
        class: "ks-top-notice",
        onDismiss: c[0] || (c[0] = (f) => v.value = "")
      }, {
        default: P(() => [
          B(g(d(v)), 1)
        ]),
        _: 1
      })) : gt.value ? (a(), C(d(Ot), {
        key: 2,
        severity: "success",
        class: "ks-top-notice",
        onDismiss: c[1] || (c[1] = (f) => gt.value = "")
      }, {
        default: P(() => [
          B(g(gt.value), 1)
        ]),
        _: 1
      })) : h("", !0),
      V.value === "scopes" && d(u) && !d(n).length ? (a(), C(d(Jt), {
        key: 3,
        label: "Loading security…"
      })) : dt((a(), C(d(Un), { key: 4 }, {
        rail: P(() => [
          $(d(qn), {
            title: "Roles",
            count: d(n).length
          }, {
            actions: P(() => [
              $(d(Lt), {
                icon: "tabler:plus",
                label: "New role",
                disabled: d(r),
                onClick: Et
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
          s("div", di, [
            $(d(he), {
              modelValue: x.value,
              "onUpdate:modelValue": c[2] || (c[2] = (f) => x.value = f),
              placeholder: "Find a role…"
            }, null, 8, ["modelValue"])
          ]),
          s("div", ui, [
            H.value.custom.length ? (a(), i("div", ci, "Custom")) : h("", !0),
            (a(!0), i(j, null, G(H.value.custom, (f) => (a(), i("button", {
              key: f.id,
              class: q(["ks-scope-row", { active: f.id === p.value }]),
              onClick: (K) => ie(f)
            }, [
              dt((a(), i("span", pi, [
                B(g(f.label || ft(f.id)), 1)
              ])), [
                [d(ve)]
              ])
            ], 10, bi))), 128)),
            c[11] || (c[11] = s("div", { class: "ks-rail-group" }, "Default", -1)),
            (a(!0), i(j, null, G(H.value.builtin, (f) => (a(), i("button", {
              key: f.id,
              class: q(["ks-scope-row", { active: f.id === p.value }]),
              onClick: (K) => ie(f)
            }, [
              dt((a(), i("span", fi, [
                B(g(f.label || ft(f.id)), 1)
              ])), [
                [d(ve)]
              ])
            ], 10, vi))), 128))
          ])
        ]),
        default: P(() => [
          l.value ? (a(), i("div", hi, [
            s("div", gi, [
              s("div", mi, [
                $(d(E), {
                  icon: D.value ? "tabler:stack-2" : "tabler:shield-lock",
                  "aria-hidden": "true"
                }, null, 8, ["icon"]),
                s("span", null, g(D.value ? `Extend ${l.value.label || ft(l.value.target)}` : l.value.isNew ? "New role" : l.value.label || l.value.slug), 1),
                D.value ? (a(), C(d(Ft), {
                  key: 0,
                  severity: "warn"
                }, {
                  default: P(() => [...c[12] || (c[12] = [
                    B("Additional permissions", -1)
                  ])]),
                  _: 1
                })) : h("", !0)
              ]),
              s("div", yi, [
                !l.value.isNew && !D.value && N.value ? (a(), C(d(Y), {
                  key: 0,
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: d(r) || !ae.value,
                  onClick: c[3] || (c[3] = (f) => se(N.value))
                }, {
                  default: P(() => [...c[13] || (c[13] = [
                    B("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])) : h("", !0),
                l.value.isNew ? h("", !0) : (a(), C(d(Y), {
                  key: 1,
                  variant: "danger",
                  small: "",
                  icon: "tabler:trash",
                  disabled: d(r),
                  onClick: Ge
                }, {
                  default: P(() => [
                    B(g(D.value ? "Remove extension" : "Delete"), 1)
                  ]),
                  _: 1
                }, 8, ["disabled"])),
                $(d(Y), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:device-floppy",
                  loading: d(r),
                  disabled: !de.value,
                  onClick: He
                }, {
                  default: P(() => [
                    B(g(D.value ? "Save extension" : "Save role"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])
            ]),
            D.value ? (a(), i("div", ki, [
              $(d(E), {
                icon: "tabler:alert-triangle",
                "aria-hidden": "true"
              }),
              s("span", null, [
                c[14] || (c[14] = B("Adding permissions grants them to ", -1)),
                s("b", null, "everyone assigned " + g(N.value?.label || ft(l.value.target)), 1),
                c[15] || (c[15] = B(". You can remove permissions added by this extension. To restrict access, create a new role with only the permissions needed.", -1))
              ])
            ])) : (a(), i("p", $i, "Choose the permissions this role grants, then assign it in System → Users. To restrict a Member, assign this role instead of Member; other assigned roles may still grant access.")),
            s("div", wi, [
              $(d(Nt), { label: "Name" }, {
                default: P(() => [
                  $(d(ge), {
                    modelValue: l.value.label,
                    "onUpdate:modelValue": c[4] || (c[4] = (f) => l.value.label = f),
                    placeholder: "Reviewer"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }),
              $(d(Nt), { label: "Description" }, {
                default: P(() => [
                  $(d(ge), {
                    modelValue: l.value.description,
                    "onUpdate:modelValue": c[5] || (c[5] = (f) => l.value.description = f),
                    placeholder: "Read-only reviewer role"
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            p.value && V.value === "scopes" ? (a(), C(ye, {
              key: 2,
              "role-id": p.value,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("div", {
              class: q(["ks-panes", { three: D.value }])
            }, [
              D.value ? (a(), i("section", xi, [
                s("header", Ci, [
                  c[16] || (c[16] = s("span", null, "Original permissions", -1)),
                  s("span", Si, g(ht.value.length) + " · locked", 1)
                ]),
                s("div", _i, [
                  $(At, {
                    policies: ht.value,
                    titles: vt.value,
                    mode: "locked"
                  }, null, 8, ["policies", "titles"]),
                  ht.value.length ? h("", !0) : (a(), i("div", Bi, "No original permissions available to assign."))
                ])
              ])) : h("", !0),
              s("section", Pi, [
                c[17] || (c[17] = s("header", { class: "ks-pane-head" }, [
                  s("span", null, "Available permissions"),
                  s("span", { class: "ks-pane-sub" }, "Click + to add")
                ], -1)),
                s("div", Ti, [
                  $(d(he), {
                    modelValue: S.value,
                    "onUpdate:modelValue": c[6] || (c[6] = (f) => S.value = f),
                    placeholder: "Search permissions…"
                  }, null, 8, ["modelValue"])
                ]),
                s("div", Ai, [
                  $(At, {
                    policies: re.value,
                    titles: vt.value,
                    mode: "palette",
                    onAdd: jt
                  }, null, 8, ["policies", "titles"]),
                  re.value.length ? h("", !0) : (a(), i("div", Ii, "No matching permissions."))
                ])
              ]),
              s("section", {
                class: "ks-pane drop",
                onDragover: c[8] || (c[8] = lt(() => {
                }, ["prevent"])),
                onDrop: Ke
              }, [
                s("header", zi, [
                  s("span", null, g(D.value ? "Added by you" : "In this role"), 1),
                  s("span", Li, g(Q.value.length) + " " + g(Q.value.length === 1 ? "permission" : "permissions"), 1)
                ]),
                s("div", Ni, [
                  (a(!0), i(j, null, G(Q.value, (f) => (a(), i("div", {
                    key: f.id,
                    onDragover: c[7] || (c[7] = lt(() => {
                    }, ["prevent"])),
                    onDrop: (K) => Ue(K, f.id)
                  }, [
                    $(Ve, {
                      policy: f,
                      mode: "selected",
                      onRemove: (K) => De(f.id)
                    }, null, 8, ["policy", "onRemove"])
                  ], 40, Fi))), 128)),
                  Q.value.length ? h("", !0) : (a(), i("div", Oi, [
                    $(d(E), {
                      icon: "tabler:drag-drop",
                      "aria-hidden": "true"
                    }),
                    c[18] || (c[18] = s("span", null, "Use + on an available permission, or drag it here.", -1))
                  ]))
                ])
              ], 32)
            ], 2)
          ])) : L.value ? (a(), i("div", Ri, [
            s("div", Vi, [
              s("div", Ei, [
                $(d(E), {
                  icon: "tabler:shield",
                  "aria-hidden": "true"
                }),
                s("span", null, g(L.value.label || ft(L.value.id)), 1)
              ]),
              s("div", ji, [
                $(d(Y), {
                  variant: "primary",
                  small: "",
                  icon: "tabler:stack-2",
                  loading: F.value,
                  disabled: z.value?.loading,
                  onClick: c[9] || (c[9] = (f) => je(L.value))
                }, {
                  default: P(() => [
                    B(g(L.value.overlay_slug ? "Edit extension" : "Add permissions"), 1)
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"]),
                $(d(Y), {
                  variant: "soft",
                  small: "",
                  icon: "tabler:copy",
                  disabled: !ae.value,
                  onClick: c[10] || (c[10] = (f) => se(L.value))
                }, {
                  default: P(() => [...c[19] || (c[19] = [
                    B("Copy permissions", -1)
                  ])]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]),
            L.value.description ? (a(), i("p", Di, g(L.value.description), 1)) : h("", !0),
            c[23] || (c[23] = s("p", { class: "ks-view-note" }, " Adding permissions affects everyone with this role. Copy permissions starts a custom role with the permissions available to assign. ", -1)),
            V.value === "scopes" ? (a(), C(ye, {
              key: 1,
              "role-id": L.value.id,
              revision: y.value
            }, null, 8, ["role-id", "revision"])) : h("", !0),
            s("section", Ki, [
              c[20] || (c[20] = s("header", { class: "ks-pane-head" }, "Permissions", -1)),
              s("div", Ui, [
                $(At, {
                  policies: st.value,
                  titles: vt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"]),
                st.value.length ? h("", !0) : (a(), i("div", Mi, "No permissions in the original role."))
              ])
            ]),
            (a(), i("details", {
              key: L.value.id,
              ref_key: "technicalDetails",
              ref: A,
              class: "ks-technical",
              onToggle: Ee
            }, [
              c[21] || (c[21] = s("summary", null, "Technical policies", -1)),
              z.value?.loading ? (a(), C(d(Jt), {
                key: 0,
                label: "Loading technical policies…"
              })) : z.value?.error ? (a(), i("p", Wi, g(z.value.error) + ". Reopen to try again.", 1)) : ne.value.length ? (a(), i("ul", Hi, [
                (a(!0), i(j, null, G(ne.value, (f) => (a(), i("li", {
                  key: f.id
                }, [
                  s("strong", null, g(f.title && f.title !== f.id ? f.title : f.effect === "deny" ? "Access restriction" : "Supporting policy"), 1),
                  f.comment ? (a(), i("span", Gi, " · " + g(f.comment), 1)) : h("", !0),
                  s("small", null, [
                    s("code", null, g(f.id), 1)
                  ])
                ]))), 128))
              ])) : z.value ? (a(), i("p", qi, "No additional technical policies.")) : h("", !0)
            ], 32)),
            L.value.overlay_policies && L.value.overlay_policies.length ? (a(), i("div", Zi, [
              s("div", Ji, [
                $(d(E), {
                  icon: "tabler:stack-2",
                  "aria-hidden": "true"
                }),
                c[22] || (c[22] = s("span", null, "Additional permissions", -1)),
                $(d(Ft), { severity: "warn" }, {
                  default: P(() => [
                    B(g(L.value.overlay_policies.length), 1)
                  ]),
                  _: 1
                })
              ]),
              s("div", Qi, [
                $(At, {
                  policies: O.value,
                  titles: vt.value,
                  mode: "locked"
                }, null, 8, ["policies", "titles"])
              ])
            ])) : h("", !0)
          ])) : (a(), i("div", Yi, [
            $(d(Fe), {
              icon: "tabler:shield-lock",
              title: "Roles",
              hint: "Choose a role to view its permissions, or create one with the permissions your team needs. Assign roles in System → Users.",
              cta: "New role",
              "cta-icon": "tabler:plus",
              onCta: Et
            })
          ]))
        ]),
        _: 1
      }, 512)), [
        [pe, V.value === "scopes"]
      ])
    ]));
  }
}), as = {
  rootComponent: Xi,
  plugins: [Xe]
};
export {
  as as mountConfig
};
//# sourceMappingURL=lazy-mount-COEiC3am.js.map
