import { B as ie, R as Oe, s as le, f as ke, k as rt, b as dt, Q as ee, z as oe, a as Ee, c as ve, T as ct, C as ut, K as te, v as bt, V as Be, u as vt, P as pt } from "./wc-runtime-DbNRIFJ8.js";
import { mergeProps as E, resolveDirective as De, withDirectives as z, openBlock as i, createBlock as C, resolveDynamicComponent as se, withCtx as S, renderSlot as M, normalizeClass as j, createElementBlock as d, createElementVNode as r, createCommentVNode as w, defineComponent as D, unref as n, createVNode as k, Fragment as U, renderList as J, createTextVNode as T, toDisplayString as h, getCurrentInstance as ft, computed as $, createSlots as mt, ref as N, watch as ye, onBeforeUnmount as ht, Transition as kt, withModifiers as yt, nextTick as Se, reactive as gt, toRef as $t } from "vue";
import { host as Pe } from "@wippy-fe/proxy";
import { Icon as V } from "@iconify/vue";
import { s as Ve, _ as ge, a as $e, e as wt, b as xt, i as Ct, c as Tt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-J3rY7-8S.js";
import { v as F, s as Bt, p as St, h as Pt, a as _t, m as we, c as At, o as It, b as Lt, d as Ot, f as ae, _ as ne, i as _e, e as Ae, u as Et, g as Ie, j as Dt, k as Vt, l as Nt } from "./useModelsApi-DtnaFQ5j.js";
var zt = {
  root: function(t) {
    var a = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": a.active,
      "p-disabled": o.disabled
    }];
  }
}, Mt = ie.extend({
  name: "tab",
  classes: zt
}), Kt = {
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
  style: Mt,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ne = {
  name: "Tab",
  extends: Kt,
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
      var a = this.findNextTab(t.currentTarget);
      a ? this.changeFocusedTab(t, a) : this.onHomeKey(t), t.preventDefault();
    },
    onArrowLeftKey: function(t) {
      var a = this.findPrevTab(t.currentTarget);
      a ? this.changeFocusedTab(t, a) : this.onEndKey(t), t.preventDefault();
    },
    onHomeKey: function(t) {
      var a = this.findFirstTab();
      this.changeFocusedTab(t, a), t.preventDefault();
    },
    onEndKey: function(t) {
      var a = this.findLastTab();
      this.changeFocusedTab(t, a), t.preventDefault();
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
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = a ? t : t.nextElementSibling;
      return o ? ee(o, "data-p-disabled") || ee(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : oe(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = a ? t : t.previousElementSibling;
      return o ? ee(o, "data-p-disabled") || ee(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : oe(o, '[data-pc-name="tab"]') : null;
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
    changeFocusedTab: function(t, a) {
      dt(a), this.scrollInView(a);
    },
    scrollInView: function(t) {
      var a;
      t == null || (a = t.scrollIntoView) === null || a === void 0 || a.call(t, {
        block: "nearest"
      });
    }
  },
  computed: {
    active: function() {
      var t;
      return rt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return E(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return ke({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Oe
  }
};
function Rt(e, t, a, o, l, s) {
  var p = De("ripple");
  return e.asChild ? M(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: j(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : z((i(), C(se(e.as), E({
    key: 0,
    class: e.cx("root"),
    "data-p": s.dataP,
    onClick: s.onClick
  }, s.attrs), {
    default: S(function() {
      return [M(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[p]]);
}
Ne.render = Rt;
var ze = {
  name: "ChevronLeftIcon",
  extends: Ee
};
function jt(e) {
  return Wt(e) || Ht(e) || Ut(e) || Ft();
}
function Ft() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ut(e, t) {
  if (e) {
    if (typeof e == "string") return fe(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? fe(e, t) : void 0;
  }
}
function Ht(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Wt(e) {
  if (Array.isArray(e)) return fe(e);
}
function fe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, o = Array(t); a < t; a++) o[a] = e[a];
  return o;
}
function qt(e, t, a, o, l, s) {
  return i(), d("svg", E({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), jt(t[0] || (t[0] = [r("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ze.render = qt;
var Me = {
  name: "ChevronRightIcon",
  extends: Ee
};
function Jt(e) {
  return Xt(e) || Qt(e) || Gt(e) || Zt();
}
function Zt() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gt(e, t) {
  if (e) {
    if (typeof e == "string") return me(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? me(e, t) : void 0;
  }
}
function Qt(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Xt(e) {
  if (Array.isArray(e)) return me(e);
}
function me(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, o = Array(t); a < t; a++) o[a] = e[a];
  return o;
}
function Yt(e, t, a, o, l, s) {
  return i(), d("svg", E({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Jt(t[0] || (t[0] = [r("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Me.render = Yt;
var ea = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, ta = ie.extend({
  name: "tablist",
  classes: ea
}), aa = {
  name: "BaseTabList",
  extends: le,
  props: {},
  style: ta,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ke = {
  name: "TabList",
  extends: aa,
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
      var t = this.$refs.content, a = this.getVisibleButtonWidths(), o = ve(t) - a, l = Math.abs(t.scrollLeft), s = o * 0.8, p = l - s, v = Math.max(p, 0);
      t.scrollLeft = Be(t) ? -1 * v : v;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, a = this.getVisibleButtonWidths(), o = ve(t) - a, l = Math.abs(t.scrollLeft), s = o * 0.8, p = l + s, v = t.scrollWidth - o, m = Math.min(p, v);
      t.scrollLeft = Be(t) ? -1 * m : m;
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
      var a = this.$refs.content, o = oe(a, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, a = t.content, o = t.inkbar, l = t.tabs;
      if (o) {
        var s = oe(a, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = ut(s) + "px", o.style.top = te(s).top - te(l).top + "px") : (o.style.width = bt(s) + "px", o.style.left = te(s).left - te(l).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, a = t.list, o = t.content, l = o.scrollTop, s = o.scrollWidth, p = o.scrollHeight, v = o.offsetWidth, m = o.offsetHeight, L = Math.abs(o.scrollLeft), P = [ve(o), ct(o)], f = P[0], b = P[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = l !== 0, this.isNextButtonEnabled = a.offsetHeight >= m && parseInt(l) !== p - b) : (this.isPrevButtonEnabled = L !== 0, this.isNextButtonEnabled = a.offsetWidth >= v && parseInt(L) !== s - f);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, a = t.prevButton, o = t.nextButton, l = 0;
      return this.showNavigators && (l = (a?.offsetWidth || 0) + (o?.offsetWidth || 0)), l;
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
      return ke({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: ze,
    ChevronRightIcon: Me
  },
  directives: {
    ripple: Oe
  }
}, na = ["data-p"], oa = ["aria-label", "tabindex"], sa = ["data-p"], ia = ["aria-orientation"], la = ["aria-label", "tabindex"];
function ra(e, t, a, o, l, s) {
  var p = De("ripple");
  return i(), d("div", E({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && l.isPrevButtonEnabled ? z((i(), d("button", E({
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
  }), [(i(), C(se(s.templates.previcon || "ChevronLeftIcon"), E({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, oa)), [[p]]) : w("", !0), r("div", E({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [r("div", E({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [M(e.$slots, "default"), r("span", E({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, ia)], 16, sa), s.showNavigators && l.isNextButtonEnabled ? z((i(), d("button", E({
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
  }), [(i(), C(se(s.templates.nexticon || "ChevronRightIcon"), E({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, la)), [[p]]) : w("", !0)], 16, na);
}
Ke.render = ra;
var da = `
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
`, ca = {
  root: function(t) {
    var a = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": a.scrollable
    }];
  }
}, ua = ie.extend({
  name: "tabs",
  style: da,
  classes: ca
}), ba = {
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
  style: ua,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Re = {
  name: "Tabs",
  extends: ba,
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
function va(e, t, a, o, l, s) {
  return i(), d("div", E({
    class: e.cx("root")
  }, e.ptmi("root")), [M(e.$slots, "default")], 16);
}
Re.render = va;
const pa = {
  key: 0,
  class: "kx-system-tab-count"
}, fa = /* @__PURE__ */ D({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, a) => (i(), C(n(Re), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": a[0] || (a[0] = (o) => t.$emit("update:value", String(o)))
    }, {
      default: S(() => [
        k(n(Ke), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), d(U, null, J(e.items, (o) => (i(), C(n(Ne), E({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: S(() => [
                T(h(o.label), 1),
                o.count !== void 0 ? (i(), d("b", pa, h(o.count), 1)) : w("", !0)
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
}), ma = { class: "kx-shell" }, ha = { class: "kx-rail" }, ka = /* @__PURE__ */ D({
  __name: "KxShell",
  props: {
    pane: { type: Boolean }
  },
  setup(e) {
    return (t, a) => (i(), d("div", ma, [
      r("aside", ha, [
        M(t.$slots, "rail")
      ]),
      r("main", {
        class: j(["kx-main", { "kx-system-pane": e.pane }])
      }, [
        M(t.$slots, "default")
      ], 2)
    ]));
  }
}), ya = { class: "kx-railhead" }, ga = { class: "kx-railhead-title" }, $a = { key: 0 }, wa = { class: "kx-railhead-acts" }, xa = /* @__PURE__ */ D({
  __name: "KxRailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, a) => (i(), d("div", ya, [
      r("span", ga, [
        T(h(e.title), 1),
        e.count !== void 0 ? (i(), d("b", $a, h(e.count), 1)) : w("", !0)
      ]),
      r("div", wa, [
        M(t.$slots, "actions")
      ])
    ]));
  }
}), R = /* @__PURE__ */ D({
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
  setup(e, { emit: t }) {
    const a = e, o = t, l = ft(), s = $(
      () => Object.prototype.hasOwnProperty.call(l?.vnode.props ?? {}, "active")
    ), p = $(() => {
      if (a.severity) return a.severity;
      if (a.variant === "danger") return "danger";
      if (a.variant === "bordered") return "secondary";
    }), v = $(
      () => a.size === "sm" ? "small" : a.size === "lg" ? "large" : void 0
    );
    return (m, L) => (i(), C(n(Ve), {
      severity: p.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: v.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": s.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: L[0] || (L[0] = (P) => o("click"))
    }, {
      icon: S(() => [
        k(n(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Ca = { class: "kx-search" }, Ta = ["aria-label", "value", "placeholder"], Ba = /* @__PURE__ */ D({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const a = t;
    return (o, l) => (i(), d("div", Ca, [
      k(n(V), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      r("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: l[0] || (l[0] = (s) => a("update:modelValue", s.target.value))
      }, null, 40, Ta),
      e.modelValue ? (i(), d("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: l[1] || (l[1] = (s) => a("update:modelValue", ""))
      }, [
        k(n(V), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : w("", !0)
    ]));
  }
});
var Sa = `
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
`, Pa = {
  root: function(t) {
    var a = t.props;
    return ["p-tag p-component", {
      "p-tag-info": a.severity === "info",
      "p-tag-success": a.severity === "success",
      "p-tag-warn": a.severity === "warn",
      "p-tag-danger": a.severity === "danger",
      "p-tag-secondary": a.severity === "secondary",
      "p-tag-contrast": a.severity === "contrast",
      "p-tag-rounded": a.rounded
    }];
  },
  icon: "p-tag-icon",
  label: "p-tag-label"
}, _a = ie.extend({
  name: "tag",
  style: Sa,
  classes: Pa
}), Aa = {
  name: "BaseTag",
  extends: le,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: _a,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function X(e) {
  "@babel/helpers - typeof";
  return X = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, X(e);
}
function Ia(e, t, a) {
  return (t = La(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function La(e) {
  var t = Oa(e, "string");
  return X(t) == "symbol" ? t : t + "";
}
function Oa(e, t) {
  if (X(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var o = a.call(e, t);
    if (X(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var je = {
  name: "Tag",
  extends: Aa,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ke(Ia({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Ea = ["data-p"];
function Da(e, t, a, o, l, s) {
  return i(), d("span", E({
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(se(e.$slots.icon), E({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), d("span", E({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : w("", !0), e.value != null || e.$slots.default ? M(e.$slots, "default", {
    key: 2
  }, function() {
    return [r("span", E({
      class: e.cx("label")
    }, e.ptm("label")), h(e.value), 17)];
  }) : w("", !0)], 16, Ea);
}
je.render = Da;
const Va = {
  key: 0,
  class: "kx-pill-dot",
  "aria-hidden": "true"
}, q = /* @__PURE__ */ D({
  __name: "KxPill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, a) => z((i(), C(n(je), {
      severity: e.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: S(() => [
        e.dot ? (i(), d("span", Va)) : e.icon ? (i(), C(n(V), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        M(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [n(F)]
    ]);
  }
}), Na = ["role"], za = { class: "kx-empty-title" }, Ma = {
  key: 0,
  class: "kx-empty-sub"
}, he = /* @__PURE__ */ D({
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
    return (t, a) => (i(), d("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      r("div", {
        class: j(["kx-empty-ico", e.tone])
      }, [
        k(n(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      r("div", za, h(e.title), 1),
      e.hint || t.$slots.hint ? (i(), d("p", Ma, [
        M(t.$slots, "hint", {}, () => [
          T(h(e.hint), 1)
        ])
      ])) : w("", !0),
      e.cta ? (i(), C(n(Ve), {
        key: 1,
        label: e.cta,
        onClick: a[0] || (a[0] = (o) => t.$emit("cta"))
      }, mt({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: S(({ class: o }) => [
            k(n(V), {
              icon: e.ctaIcon,
              class: j(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : w("", !0)
    ], 8, Na));
  }
}), Ka = /* @__PURE__ */ D({
  __name: "KxOverlay",
  props: {
    open: { type: Boolean },
    kind: {},
    dismissible: { type: Boolean, default: !0 }
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const a = e, o = t, l = N(null);
    let s = null;
    const p = /* @__PURE__ */ new Map();
    function v(u) {
      const x = u.getRootNode(), B = x instanceof ShadowRoot ? x.activeElement : document.activeElement;
      return B instanceof HTMLElement ? B : null;
    }
    function m(u) {
      let x = u;
      for (; x; ) {
        const B = x.parentNode;
        if (!(B instanceof HTMLElement || B instanceof ShadowRoot)) break;
        for (const O of Array.from(B.children))
          O instanceof HTMLElement && O !== x && !p.has(O) && (p.set(O, O.inert), O.inert = !0);
        x = B instanceof ShadowRoot ? B.host : B;
      }
    }
    function L() {
      for (const [u, x] of p) u.inert = x;
      p.clear();
    }
    function P() {
      return l.value ? Array.from(l.value.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')) : [];
    }
    function f(u) {
      if (u.key === "Escape" && a.dismissible) {
        u.preventDefault(), o("close");
        return;
      }
      if (u.key !== "Tab") return;
      const x = P();
      if (!x.length) {
        u.preventDefault();
        return;
      }
      const B = l.value ? v(l.value) : null, O = x.indexOf(B || x[0]);
      u.preventDefault(), x[(O + (u.shiftKey ? -1 : 1) + x.length) % x.length].focus();
    }
    async function b(u) {
      if (u) {
        if (await Se(), !l.value) return;
        s = v(l.value), m(l.value), (l.value.querySelector("[data-overlay-initial]") || P()[0])?.focus();
        return;
      }
      L();
      const x = s;
      s = null, await Se(), x?.focus();
    }
    return ye(() => a.open, (u) => {
      b(u);
    }, { immediate: !0 }), ht(() => {
      L(), s?.focus(), s = null;
    }), (u, x) => (i(), C(kt, {
      name: e.kind === "drawer" ? "kx-drawer" : "kx-modal"
    }, {
      default: S(() => [
        e.open ? (i(), d("div", {
          key: 0,
          ref_key: "overlay",
          ref: l,
          class: j(e.kind === "drawer" ? "kx-drawer-mask" : "kx-modal-mask"),
          onKeydown: f,
          onClick: x[0] || (x[0] = yt((B) => e.dismissible && o("close"), ["self"]))
        }, [
          M(u.$slots, "default")
        ], 34)) : w("", !0)
      ]),
      _: 3
    }, 8, ["name"]));
  }
}), Ra = ["aria-label"], ja = { class: "kx-drawer-h" }, Fa = { class: "kx-drawer-title" }, Ua = { class: "kx-drawer-b" }, Ha = {
  key: 0,
  class: "kx-drawer-f"
}, Wa = /* @__PURE__ */ D({
  __name: "KxDrawer",
  props: {
    open: { type: Boolean },
    title: {},
    icon: {},
    wide: { type: Boolean },
    back: { type: Boolean }
  },
  emits: ["close", "back"],
  setup(e, { emit: t }) {
    const a = t;
    return (o, l) => (i(), C(Ka, {
      open: e.open,
      kind: "drawer",
      onClose: l[2] || (l[2] = (s) => a("close"))
    }, {
      default: S(() => [
        r("aside", {
          class: j(["kx-drawer", { wide: e.wide }]),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": e.title
        }, [
          r("div", ja, [
            r("span", Fa, [
              e.back ? (i(), d("button", {
                key: 0,
                type: "button",
                class: "kx-iconbtn",
                "aria-label": "Back",
                title: "Back",
                onClick: l[0] || (l[0] = (s) => a("back"))
              }, [
                k(n(V), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ])) : w("", !0),
              e.icon ? (i(), C(n(V), {
                key: 1,
                icon: e.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : w("", !0),
              T(h(e.title), 1)
            ]),
            r("button", {
              type: "button",
              class: "kx-iconbtn",
              "data-overlay-initial": "",
              "aria-label": "Close",
              title: "Close",
              onClick: l[1] || (l[1] = (s) => a("close"))
            }, [
              k(n(V), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])
          ]),
          r("div", Ua, [
            M(o.$slots, "default")
          ]),
          o.$slots.footer ? (i(), d("div", Ha, [
            M(o.$slots, "footer")
          ])) : w("", !0)
        ], 10, Ra)
      ]),
      _: 3
    }, 8, ["open"]));
  }
});
function qa(e) {
  if (!e) return null;
  let t;
  if (typeof e == "number")
    t = e;
  else {
    const a = e.trim();
    if (/^\d+$/.test(a))
      t = Number(a);
    else {
      const o = Date.parse(a);
      return Number.isNaN(o) ? null : o;
    }
  }
  return Number.isFinite(t) ? t < 1e12 ? t * 1e3 : t : null;
}
function Ja(e) {
  const t = qa(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Za = ["title"], Ga = { class: "km-prow-text" }, Qa = { class: "km-prow-name" }, Xa = ["title", "aria-label"], Ya = { class: "km-prow-sub kx-cut" }, en = { class: "km-prow-acts" }, tn = /* @__PURE__ */ D({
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
    const a = e, o = t, l = $(() => {
      const p = Bt(a.profile.status);
      return a.profile.message ? `${p}: ${a.profile.message}` : p;
    }), s = $(() => {
      if (!a.discoverable) return "Automatic model discovery is not available for this provider";
      const p = Ja(a.profile.last_discovered_at);
      return p ? `Discover models (last ${p})` : "Discover models";
    });
    return (p, v) => (i(), d("div", {
      class: j(["km-prow", { on: e.selected }])
    }, [
      r("button", {
        class: "km-prow-main",
        title: n(St)(e.profile),
        onClick: v[0] || (v[0] = (m) => o("select"))
      }, [
        k(n(ge), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        r("span", Ga, [
          r("span", Qa, [
            z((i(), d("span", null, [
              T(h(e.profile.name), 1)
            ])), [
              [n(F)]
            ]),
            n(Pt)(e.profile) ? (i(), C(n(V), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : w("", !0),
            r("span", {
              class: j(["km-prow-dot", n(_t)(e.profile.status)]),
              role: "img",
              title: l.value,
              "aria-label": l.value
            }, null, 10, Xa)
          ]),
          z((i(), d("span", Ya, [
            T(h(e.adapterTitle), 1)
          ])), [
            [n(F)]
          ])
        ]),
        e.profile.enabled ? w("", !0) : (i(), C(n(q), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...v[4] || (v[4] = [
            T("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Za),
      r("div", en, [
        k(n(R), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: v[1] || (v[1] = (m) => o("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        k(n(R), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: v[2] || (v[2] = (m) => o("edit"))
        }, null, 8, ["disabled"]),
        k(n(R), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: v[3] || (v[3] = (m) => o("delete"))
        }, null, 8, ["disabled"])
      ])
    ], 2));
  }
}), an = { class: "km-plist" }, nn = {
  key: 0,
  class: "km-plist-empty"
}, on = /* @__PURE__ */ D({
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
    const a = e, o = t, l = we(() => a.adapters, () => a.profiles);
    return (s, p) => (i(), d("div", an, [
      r("button", {
        class: j(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: p[0] || (p[0] = (v) => o("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? w("", !0) : (i(), d("div", nn, [
        p[3] || (p[3] = r("p", null, "No providers connected.", -1)),
        k(n($e), {
          small: "",
          icon: "tabler:plus",
          onClick: p[1] || (p[1] = (v) => o("add"))
        }, {
          default: S(() => [...p[2] || (p[2] = [
            T("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), d(U, null, J(e.profiles, (v) => (i(), C(tn, {
        key: v.id,
        profile: v,
        "provider-icon": n(l).providerIcon(v.provider_id, v.id),
        "adapter-title": n(l).adapterTitle(v.provider_id),
        selected: e.selectedId === v.id,
        discoverable: n(l).isDiscoverable(v),
        discovering: e.discovering === v.id,
        busy: e.busy,
        onSelect: (m) => o("select", v.id),
        onEdit: (m) => o("edit", v),
        onDiscover: (m) => o("discover", v),
        onDelete: (m) => o("delete", v)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), sn = { class: "km-mrow-id" }, ln = { class: "km-mrow-title" }, rn = { class: "km-mrow-title-text kx-cut" }, dn = { class: "km-mrow-sub kx-cut" }, cn = { class: "km-mrow-prov" }, un = { class: "km-mrow-mono" }, bn = { class: "km-mrow-tags" }, vn = { class: "km-mrow-limits" }, pn = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, fn = { class: "km-mrow-acts" }, mn = { class: "km-mrow-probe-head" }, hn = { class: "km-mrow-probe-msg" }, kn = {
  key: 0,
  class: "km-probe-time"
}, yn = {
  key: 0,
  class: "km-mrow-probe-body"
}, gn = {
  key: 0,
  class: "km-probe-tokens"
}, $n = {
  key: 1,
  class: "km-probe-out"
}, wn = {
  key: 2,
  class: "km-probe-out"
}, Le = 3, xn = /* @__PURE__ */ D({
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
    const a = e, o = t, l = $(() => a.model.capabilities ?? []), s = $(() => {
      const I = [];
      for (const y of a.model.class ?? []) I.push({ key: `k-${y}`, label: y, severity: "", icon: "tabler:category-2" });
      m.value && I.push({ key: "reasoning", label: "reasoning", severity: "info", icon: "tabler:bulb" });
      for (const y of l.value) I.push({ key: `c-${y}`, label: y, severity: "secondary", icon: At(y) || void 0 });
      return I;
    }), p = $(() => s.value.slice(0, Le)), v = $(() => s.value.slice(Le)), m = $(() => l.value.includes("reasoning") || l.value.includes("extended_thinking") || It(a.model, "reasoning_model_request") === "true"), L = $(() => a.model.enabled !== !1 && (l.value.includes("generate") || l.value.includes("tool_use"))), P = $(() => a.probeState?.model === a.model.name ? a.probeState : null), f = $(() => P.value?.status || "idle"), b = $(() => f.value === "ok" || f.value === "fail"), u = $(() => f.value === "ok" ? "tabler:circle-check" : f.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), x = $(() => {
      if (f.value === "ok") return "success";
      if (f.value === "fail") return "danger";
    }), B = $(() => a.probing ? `Checking ${a.model.title || a.model.name}` : f.value === "ok" ? "Model check succeeded. View details" : f.value === "fail" ? "Model check failed. View details" : "Run model check"), O = $(() => {
      const I = P.value?.data?.tokens;
      if (!I) return [];
      const y = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], _ = /* @__PURE__ */ new Set(), H = [], Z = (G) => {
        const W = I[G];
        typeof W == "number" && W > 0 && !_.has(G) && (_.add(G), H.push({ label: G.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: W }));
      };
      return y.forEach(Z), Object.keys(I).forEach(Z), H;
    });
    function K() {
      b.value ? o("toggle-probe-details") : o("probe");
    }
    return (I, y) => (i(), d("div", {
      class: j(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      k(n(ge), { icon: e.providerIcon }, null, 8, ["icon"]),
      r("div", sn, [
        r("div", ln, [
          z((i(), d("span", rn, [
            T(h(e.model.title || e.model.name), 1)
          ])), [
            [n(F)]
          ]),
          k(n(q), {
            severity: n(Lt)(e.model.source)
          }, {
            default: S(() => [
              T(h(n(Ot)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(n(q), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...y[4] || (y[4] = [
              T("disabled", -1)
            ])]),
            _: 1
          })) : w("", !0)
        ]),
        z((i(), d("div", dn, [
          r("span", cn, h(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), d(U, { key: 0 }, [
            T(" · " + h(e.profileTitle), 1)
          ], 64)) : w("", !0),
          r("span", un, " · " + h(e.model.name), 1)
        ])), [
          [n(F)]
        ])
      ]),
      r("div", bn, [
        (i(!0), d(U, null, J(p.value, (_) => (i(), C(n(q), {
          key: _.key,
          severity: _.severity,
          icon: _.icon
        }, {
          default: S(() => [
            T(h(_.label), 1)
          ]),
          _: 2
        }, 1032, ["severity", "icon"]))), 128)),
        v.value.length ? (i(), C(n(q), {
          key: 0,
          severity: "secondary",
          title: v.value.map((_) => _.label).join(", ")
        }, {
          default: S(() => [
            T("+" + h(v.value.length), 1)
          ]),
          _: 1
        }, 8, ["title"])) : w("", !0)
      ]),
      r("div", vn, [
        r("span", null, [
          r("b", null, h(n(ae)(e.model.max_tokens)), 1),
          y[5] || (y[5] = T(" ctx", -1))
        ]),
        r("span", null, [
          r("b", null, h(n(ae)(e.model.output_tokens)), 1),
          y[6] || (y[6] = T(" out", -1))
        ])
      ]),
      r("div", pn, [
        r("span", null, [
          r("b", null, h(n(ae)(e.model.max_tokens)), 1),
          y[7] || (y[7] = T(" ctx", -1))
        ]),
        r("span", null, [
          r("b", null, h(n(ae)(e.model.output_tokens)), 1),
          y[8] || (y[8] = T(" out", -1))
        ])
      ]),
      r("div", fn, [
        L.value ? (i(), C(n(R), {
          key: 0,
          icon: u.value,
          label: B.value,
          size: "sm",
          variant: "bordered",
          severity: x.value,
          active: b.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !b.value && e.busy,
          onClick: K
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : w("", !0),
        k(n(R), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: y[0] || (y[0] = (_) => o("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        k(n(R), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: y[1] || (y[1] = (_) => o("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(n(R), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: y[2] || (y[2] = (_) => o("delete"))
        })) : w("", !0)
      ]),
      e.probeDetailsOpen && b.value ? (i(), d("div", {
        key: 0,
        class: j(["km-mrow-probe", f.value])
      }, [
        r("div", mn, [
          k(n(V), {
            icon: f.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          r("span", hn, h(f.value === "ok" ? "Model works" : "Model check failed"), 1),
          P.value?.data && P.value.data.elapsed_ms != null ? (i(), d("span", kn, h(P.value.data.elapsed_ms) + " ms", 1)) : w("", !0),
          k(n($e), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: y[3] || (y[3] = (_) => o("probe"))
          }, {
            default: S(() => [...y[9] || (y[9] = [
              T(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        P.value?.data ? (i(), d("div", yn, [
          O.value.length ? (i(), d("div", gn, [
            y[10] || (y[10] = r("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), d(U, null, J(O.value, (_) => (i(), d("span", {
              key: _.label,
              class: "km-probe-tok"
            }, [
              r("b", null, h(_.value), 1),
              T(" " + h(_.label), 1)
            ]))), 128))
          ])) : w("", !0),
          P.value.data.output ? (i(), d("div", $n, [
            y[11] || (y[11] = r("span", null, "Output", -1)),
            r("pre", null, h(P.value.data.output), 1)
          ])) : w("", !0),
          P.value.data.error ? (i(), d("div", wn, [
            y[12] || (y[12] = r("span", null, "Error", -1)),
            r("pre", null, h(P.value.data.error), 1)
          ])) : w("", !0)
        ])) : w("", !0)
      ], 2)) : w("", !0)
    ], 2));
  }
}), pe = 120;
function Cn(e) {
  const t = gt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: pe
  }), a = $(() => {
    const f = /* @__PURE__ */ new Set();
    for (const b of e.value) for (const u of b.capabilities ?? []) f.add(u);
    return Array.from(f).sort();
  }), o = $(() => {
    const f = /* @__PURE__ */ new Set();
    for (const b of e.value) for (const u of b.class ?? []) f.add(u);
    return Array.from(f).sort();
  }), l = $(() => {
    const f = /* @__PURE__ */ new Set();
    for (const b of e.value) b.provider_id && f.add(b.provider_id);
    return Array.from(f).sort();
  }), s = $(() => {
    const f = t.search.trim().toLowerCase();
    return e.value.filter((b) => t.source !== "all" && b.source !== t.source || t.capability !== "all" && !(b.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(b.class ?? []).includes(t.klass) || t.profile !== "all" && (b.provider_profile_id || "") !== t.profile || t.provider !== "all" && (b.provider_id || "") !== t.provider ? !1 : f ? [
      b.name,
      b.title,
      b.provider_model,
      b.provider_id,
      b.provider_profile_id,
      ...b.capabilities ?? [],
      ...b.class ?? []
    ].filter(Boolean).some((u) => String(u).toLowerCase().includes(f)) : !0);
  }), p = $(() => s.value.slice(0, t.limit)), v = $(() => p.value.length < s.value.length), m = $(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function L() {
    t.limit += pe;
  }
  function P() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = pe;
  }
  return {
    state: t,
    capabilityOptions: a,
    classOptions: o,
    providerOptions: l,
    filtered: s,
    visible: p,
    hasMore: v,
    activeCount: m,
    more: L,
    reset: P
  };
}
const Tn = { class: "km-pool kx-system-pane" }, Bn = { class: "km-pool-head kx-system-tools" }, Sn = { class: "km-pool-head-top" }, Pn = { class: "km-pool-title" }, _n = { class: "km-pool-counts" }, An = { class: "km-pool-filters" }, In = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, Ln = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, On = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, En = {
  key: 0,
  class: "km-pool-more"
}, Dn = /* @__PURE__ */ D({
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
    const a = e, o = t, l = we(() => a.adapters, () => a.profiles), s = Cn($t(a, "models")), p = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], v = $(() => [
      { label: "All providers", value: "all" },
      ...s.providerOptions.value.map((f) => ({ label: l.adapterTitle(f), value: f }))
    ]), m = $(() => [
      { label: "All capabilities", value: "all" },
      ...s.capabilityOptions.value.map((f) => ({ label: f, value: f }))
    ]), L = $(() => [
      { label: "All classes", value: "all" },
      ...s.classOptions.value.map((f) => ({ label: f, value: f }))
    ]), P = $(() => {
      let f = 0, b = 0, u = 0;
      for (const x of a.models)
        x.source === "registry" ? f++ : x.source === "discovered" ? b++ : u++;
      return { registry: f, discovered: b, overlay: u };
    });
    return ye(() => a.selectedProfileId, (f) => {
      s.state.profile = f || "all";
    }, { immediate: !0 }), (f, b) => (i(), d("div", Tn, [
      r("header", Bn, [
        r("div", Sn, [
          r("div", Pn, [
            b[8] || (b[8] = r("span", null, "Model pool", -1)),
            r("span", _n, [
              k(n(q), { severity: "info" }, {
                default: S(() => [
                  T(h(P.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              k(n(q), { severity: "success" }, {
                default: S(() => [
                  T(h(P.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              k(n(q), { severity: "warn" }, {
                default: S(() => [
                  T(h(P.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          k(n(Ba), {
            modelValue: n(s).state.search,
            "onUpdate:modelValue": b[0] || (b[0] = (u) => n(s).state.search = u),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        r("div", An, [
          k(n(ne), {
            modelValue: n(s).state.source,
            "onUpdate:modelValue": b[1] || (b[1] = (u) => n(s).state.source = u),
            options: p,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          k(n(ne), {
            modelValue: n(s).state.provider,
            "onUpdate:modelValue": b[2] || (b[2] = (u) => n(s).state.provider = u),
            options: v.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          k(n(ne), {
            modelValue: n(s).state.capability,
            "onUpdate:modelValue": b[3] || (b[3] = (u) => n(s).state.capability = u),
            options: m.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          k(n(ne), {
            modelValue: n(s).state.klass,
            "onUpdate:modelValue": b[4] || (b[4] = (u) => n(s).state.klass = u),
            options: L.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          n(s).activeCount.value ? (i(), C(n(R), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: b[5] || (b[5] = (u) => n(s).reset())
          })) : w("", !0)
        ])
      ]),
      e.models.length ? n(s).filtered.value.length ? (i(), d("div", On, [
        b[9] || (b[9] = r("div", { class: "km-pool-cols" }, [
          r("span"),
          r("span", null, "Model"),
          r("span", null, "Capabilities & classes"),
          r("span", { class: "km-pool-cols-r" }, "Limits"),
          r("span")
        ], -1)),
        (i(!0), d(U, null, J(n(s).visible.value, (u) => (i(), C(xn, {
          key: u.name,
          model: u,
          "provider-icon": n(l).providerIcon(u.provider_id, u.provider_profile_id),
          "provider-title": n(l).adapterTitle(u.provider_id),
          "profile-title": n(l).profileTitle(u.provider_profile_id),
          probing: e.probingModel === u.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === u.name,
          busy: e.busy,
          onEdit: (x) => o("edit", u),
          onDelete: (x) => o("delete", u),
          onProbe: (x) => o("probe", u),
          onToggleProbeDetails: (x) => o("toggle-probe-details", u),
          onToggleEnabled: (x) => o("toggle-enabled", u)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        n(s).hasMore.value ? (i(), d("div", En, [
          k(n($e), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: b[7] || (b[7] = (u) => n(s).more())
          }, {
            default: S(() => [
              T(" Show more (" + h(n(s).filtered.value.length - n(s).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : w("", !0)
      ])) : (i(), d("div", Ln, [
        k(n(he), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), d("div", In, [
        k(n(he), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually.",
          cta: "Add provider",
          "cta-icon": "tabler:plus",
          onCta: b[6] || (b[6] = (u) => o("add"))
        })
      ]))
    ]));
  }
}), Vn = { class: "km-classes kx-system-pane" }, Nn = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, zn = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, Mn = { class: "km-class-head" }, Kn = { class: "km-class-head-text" }, Rn = { class: "km-class-title" }, jn = {
  key: 0,
  class: "km-class-desc"
}, Fn = { class: "km-class-meta" }, Un = { class: "km-class-count" }, Hn = {
  key: 0,
  class: "km-class-members"
}, Wn = {
  key: 1,
  class: "km-class-rank"
}, qn = { class: "km-class-member-name kx-cut" }, Jn = { class: "km-class-member-pri" }, Zn = {
  key: 1,
  class: "km-class-empty"
}, Gn = /* @__PURE__ */ D({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, a) => (i(), d("div", Vn, [
      e.classes.length ? (i(), d("div", zn, [
        (i(!0), d(U, null, J(e.classes, (o) => (i(), d("article", {
          key: o.name,
          class: "km-class"
        }, [
          r("div", Mn, [
            k(n(ge), {
              icon: o.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            r("div", Kn, [
              r("div", Rn, h(o.title || o.name), 1),
              o.description ? (i(), d("div", jn, h(o.description), 1)) : w("", !0)
            ]),
            r("div", Fn, [
              r("span", Un, h(o.models.length) + " model" + h(o.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          o.models.length ? (i(), d("div", Hn, [
            (i(!0), d(U, null, J(o.models, (l, s) => (i(), d("div", {
              key: l.name,
              class: j(["km-class-member", { top: s === 0 }])
            }, [
              s === 0 ? (i(), C(n(q), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...a[0] || (a[0] = [
                  T("active", -1)
                ])]),
                _: 1
              })) : (i(), d("span", Wn, h(s + 1), 1)),
              z((i(), d("span", qn, [
                T(h(l.title || l.name), 1)
              ])), [
                [n(F)]
              ]),
              r("span", Jn, "priority " + h(l.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), d("div", Zn, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), d("div", Nn, [
        k(n(he), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Qn = { class: "km-picker" }, Xn = {
  key: 0,
  class: "km-picker-sec"
}, Yn = { class: "km-picker-list" }, eo = ["onClick"], to = { class: "km-picker-ico" }, ao = { class: "km-picker-body" }, no = { class: "km-picker-name kx-cut" }, oo = { class: "km-picker-desc kx-cut" }, so = {
  key: 1,
  class: "km-picker-sec"
}, io = { class: "km-picker-list" }, lo = ["onClick"], ro = { class: "km-picker-ico" }, co = { class: "km-picker-body" }, uo = { class: "km-picker-name kx-cut" }, bo = { class: "km-picker-desc kx-cut" }, vo = /* @__PURE__ */ D({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const a = e, o = t, l = $(() => a.presets.filter((p) => !_e(p))), s = $(() => a.presets.filter(_e));
    return (p, v) => (i(), d("div", Qn, [
      l.value.length ? (i(), d("section", Xn, [
        v[0] || (v[0] = r("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        r("div", Yn, [
          (i(!0), d(U, null, J(l.value, (m) => (i(), d("button", {
            key: m.id,
            class: "km-picker-item",
            onClick: (L) => o("pick", m)
          }, [
            r("span", to, [
              k(n(V), {
                icon: n(Ae)(m),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            r("span", ao, [
              z((i(), d("span", no, [
                T(h(m.title), 1)
              ])), [
                [n(F)]
              ]),
              z((i(), d("span", oo, [
                T(h(m.description), 1)
              ])), [
                [n(F)]
              ])
            ]),
            k(n(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, eo))), 128))
        ])
      ])) : w("", !0),
      s.value.length ? (i(), d("section", so, [
        v[1] || (v[1] = r("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        r("div", io, [
          (i(!0), d(U, null, J(s.value, (m) => (i(), d("button", {
            key: m.id,
            class: "km-picker-item",
            onClick: (L) => o("pick", m)
          }, [
            r("span", ro, [
              k(n(V), {
                icon: n(Ae)(m),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            r("span", co, [
              z((i(), d("span", uo, [
                T(h(m.title), 1)
              ])), [
                [n(F)]
              ]),
              z((i(), d("span", bo, [
                T(h(m.config?.base_url || m.description), 1)
              ])), [
                [n(F)]
              ])
            ]),
            k(n(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, lo))), 128))
        ])
      ])) : w("", !0)
    ]));
  }
}), po = { class: "km" }, fo = { class: "kx-rail-body" }, mo = /* @__PURE__ */ D({
  __name: "models",
  setup(e) {
    const t = Et(), { adapters: a, presets: o, profiles: l, models: s, classes: p, loading: v, saving: m, discovering: L, probing: P, error: f } = t, b = N("models"), u = we(() => a.value, () => l.value), x = N("all"), B = N("none"), O = N("create"), K = N(null), I = N(null), y = N(null), _ = N({ status: "idle" }), H = N({ status: "idle" }), Z = N(""), G = N(null), W = N("");
    function Fe(c) {
      const g = /* @__PURE__ */ new Set();
      for (const A of s.value) for (const Y of c(A) ?? []) g.add(Y);
      return Array.from(g).sort();
    }
    const Ue = $(() => Fe((c) => c.capabilities)), He = $(() => {
      const c = /* @__PURE__ */ new Set();
      for (const g of p.value) g.name && c.add(g.name);
      for (const g of s.value) for (const A of g.class ?? []) c.add(A);
      return Array.from(c).sort();
    }), re = $(() => u.adapterFor(I.value?.provider_id || K.value?.provider_id)), de = $(() => wt(K.value, re.value)), We = $(() => xt(de.value)), qe = $(() => Ct(de.value)), Je = $(() => B.value !== "none"), ce = $(() => B.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : B.value === "provider" ? O.value === "edit" ? { title: I.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: K.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : B.value === "model" ? { title: y.value?.title || y.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function Q() {
      m.value || (B.value = "none", K.value = null, I.value = null, y.value = null, _.value = { status: "idle" });
    }
    function ue() {
      O.value = "create", K.value = null, I.value = null, B.value = "pick";
    }
    function Ze(c) {
      K.value = c, B.value = "provider";
    }
    function Ge() {
      K.value = null, B.value = "pick";
    }
    function Qe(c) {
      O.value = "edit", K.value = null, I.value = c, _.value = { status: "idle" }, B.value = "provider";
    }
    async function xe() {
      if (!I.value) return;
      _.value = { status: "testing" };
      const c = await t.testProfile(I.value.id);
      _.value = { status: c.ok ? "ok" : "fail", message: c.message };
    }
    function Xe(c) {
      y.value = c, B.value = "model";
    }
    async function Ce(c) {
      const g = c?.detail ?? c;
      await t.saveProfile(O.value, I.value?.id || "", g) && Q();
    }
    async function Ye(c) {
      await t.saveCard(c) && Q();
    }
    function et(c) {
      return {
        name: c.name,
        title: c.title || c.name,
        description: c.description || "",
        provider_id: c.provider_id,
        provider_profile_id: c.provider_profile_id || void 0,
        provider_model: c.provider_model || c.name,
        capabilities: [...c.capabilities ?? []],
        classes: [...c.class ?? []],
        priority: Number(c.priority ?? 10),
        pricing: c.pricing ?? {},
        options: c.options ?? {},
        metadata: c.metadata ?? {},
        source: c.source === "registry" ? "overlay" : c.source || "overlay",
        enabled: c.enabled === !1
      };
    }
    async function tt(c) {
      await t.saveCard(et(c));
    }
    async function at(c) {
      Z.value = "", H.value = { status: "testing", model: c.name, message: `Probing ${c.title || c.name}` };
      const g = await t.testModel(c.name);
      H.value = {
        status: g.ok ? "ok" : "fail",
        model: c.name,
        message: g.message,
        data: g.data
      };
    }
    function nt(c) {
      H.value.model === c.name && (H.value.status !== "ok" && H.value.status !== "fail" || (Z.value = Z.value === c.name ? "" : c.name));
    }
    async function ot() {
      const c = await t.exportSetup();
      if (!c) return;
      const g = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), A = document.createElement("a");
      A.href = g, A.download = "models-export.json", A.click(), URL.revokeObjectURL(g);
    }
    function Te(c, g) {
      return `${c}: ${g.created.length} created, ${g.updated.length} updated, ${g.unchanged.length} unchanged`;
    }
    async function st(c) {
      const g = c.target, A = g.files?.[0];
      if (g.value = "", !A) return;
      W.value = "";
      let Y;
      try {
        Y = JSON.parse(await A.text());
      } catch {
        f.value = `${A.name} is not valid JSON`;
        return;
      }
      const be = await t.importSetup(Y);
      be && (W.value = `${Te("Providers", be.profiles)}. ${Te("Models", be.cards)}.`);
    }
    async function it(c) {
      await Pe.confirm({
        header: "Delete provider",
        message: `Remove “${c.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(c.id);
    }
    async function lt(c) {
      if (c.source === "registry") return;
      const g = c.title || c.name;
      await Pe.confirm({
        header: "Delete model",
        message: `Remove “${g}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(c.name);
    }
    return ye(b, (c) => {
      c === "classes" && t.loadClasses();
    }), vt(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (c, g) => (i(), d("div", po, [
      k(fa, {
        value: b.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: n(s).length },
          { value: "classes", label: "Classes", count: n(p).length }
        ],
        "onUpdate:value": g[0] || (g[0] = (A) => b.value = A)
      }, null, 8, ["value", "items"]),
      n(f) ? (i(), C(n(Ie), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: g[1] || (g[1] = (A) => f.value = "")
      }, {
        default: S(() => [
          T(h(n(f)), 1)
        ]),
        _: 1
      })) : w("", !0),
      W.value ? (i(), C(n(Ie), {
        key: 1,
        class: "km-top-notice",
        onDismiss: g[2] || (g[2] = (A) => W.value = "")
      }, {
        default: S(() => [
          T(h(W.value), 1)
        ]),
        _: 1
      })) : w("", !0),
      n(v) && !n(s).length && !n(l).length ? (i(), C(n(Dt), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(n(ka), { key: 3 }, {
        rail: S(() => [
          k(n(xa), {
            title: "Providers",
            count: n(l).length
          }, {
            actions: S(() => [
              k(n(R), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: n(m),
                onClick: ue
              }, null, 8, ["disabled"]),
              k(n(R), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: n(v),
                spin: n(v),
                onClick: n(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              k(n(R), {
                icon: "tabler:download",
                label: "Export models",
                disabled: n(m),
                onClick: ot
              }, null, 8, ["disabled"]),
              k(n(R), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: n(m),
                onClick: g[3] || (g[3] = (A) => G.value?.click())
              }, null, 8, ["disabled"]),
              r("input", {
                ref_key: "importInput",
                ref: G,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: st
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          r("div", fo, [
            k(on, {
              profiles: n(l),
              adapters: n(a),
              "selected-id": x.value,
              discovering: n(L),
              busy: n(m),
              onSelect: g[4] || (g[4] = (A) => x.value = A),
              onAdd: ue,
              onEdit: Qe,
              onDiscover: g[5] || (g[5] = (A) => n(t).discover(A.id)),
              onDelete: it
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          b.value === "models" ? (i(), C(Dn, {
            key: 0,
            "selected-profile-id": x.value,
            models: n(s),
            profiles: n(l),
            adapters: n(a),
            "probing-model": n(P),
            "probe-state": H.value,
            "probe-details-model": Z.value,
            busy: n(m),
            onEdit: Xe,
            onDelete: lt,
            onProbe: at,
            onToggleProbeDetails: nt,
            onToggleEnabled: tt,
            onAdd: ue
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Gn, {
            key: 1,
            classes: n(p)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      k(n(Wa), {
        open: Je.value,
        title: ce.value.title,
        icon: ce.value.icon,
        back: ce.value.back,
        onClose: Q,
        onBack: Ge
      }, {
        default: S(() => [
          B.value === "pick" ? (i(), C(vo, {
            key: 0,
            presets: n(o),
            onPick: Ze
          }, null, 8, ["presets"])) : B.value === "provider" && qe.value ? (i(), C(Tt, {
            key: 1,
            "spec-key": We.value,
            mode: O.value,
            adapter: re.value || void 0,
            preset: K.value || void 0,
            profile: I.value,
            saving: n(m),
            "test-state": _.value,
            onSave: Ce,
            onCancel: Q,
            onTest: xe
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : B.value === "provider" ? (i(), C(Vt, {
            key: 2,
            tag: de.value,
            mode: O.value,
            adapter: re.value || void 0,
            preset: K.value || void 0,
            profile: I.value,
            saving: n(m),
            "test-state": _.value,
            onSave: Ce,
            onCancel: Q,
            onTest: xe
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : B.value === "model" ? (i(), C(Nt, {
            key: 3,
            model: y.value,
            profiles: n(l),
            saving: n(m),
            "capability-options": Ue.value,
            "class-options": He.value,
            onSave: Ye,
            onCancel: Q
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : w("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), xo = {
  rootComponent: mo,
  plugins: [pt]
};
export {
  xo as mountConfig
};
//# sourceMappingURL=lazy-mount-CxWc9TVD.js.map
