import { B as re, R as Oe, s as le, f as ke, k as lt, b as dt, Q as te, z as se, a as Ee, c as ve, T as ct, C as ut, K as ae, v as bt, V as Be, u as vt, P as pt } from "./wc-runtime-DbNRIFJ8.js";
import { mergeProps as E, resolveDirective as De, withDirectives as z, openBlock as i, createBlock as C, resolveDynamicComponent as ie, withCtx as S, renderSlot as M, normalizeClass as j, createElementBlock as c, createElementVNode as l, createCommentVNode as w, defineComponent as D, unref as n, createVNode as y, Fragment as H, renderList as Z, createTextVNode as T, toDisplayString as k, getCurrentInstance as ft, computed as $, createSlots as mt, ref as N, watch as ye, onBeforeUnmount as ht, Transition as kt, withModifiers as yt, nextTick as Se, reactive as gt, toRef as $t } from "vue";
import { host as Pe } from "@wippy-fe/proxy";
import { Icon as V } from "@iconify/vue";
import { s as Ve, _ as ge, a as $e, e as wt, b as xt, i as Ct, c as Tt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-B11468vc.js";
import { v as U, s as Bt, p as St, h as Pt, a as _t, m as we, c as At, o as It, b as Lt, d as Ot, f as ne, _ as oe, i as _e, e as Ae, u as Et, g as Ie, j as Dt, k as Vt, l as Nt, n as zt } from "./useModelsApi-jM0j-5FQ.js";
var Mt = {
  root: function(t) {
    var a = t.instance, o = t.props;
    return ["p-tab", {
      "p-tab-active": a.active,
      "p-disabled": o.disabled
    }];
  }
}, Kt = re.extend({
  name: "tab",
  classes: Mt
}), Rt = {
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
  style: Kt,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ne = {
  name: "Tab",
  extends: Rt,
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
      return o ? te(o, "data-p-disabled") || te(o, "data-pc-section") === "activebar" ? this.findNextTab(o) : se(o, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, o = a ? t : t.previousElementSibling;
      return o ? te(o, "data-p-disabled") || te(o, "data-pc-section") === "activebar" ? this.findPrevTab(o) : se(o, '[data-pc-name="tab"]') : null;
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
      return lt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
function jt(e, t, a, o, r, s) {
  var p = De("ripple");
  return e.asChild ? M(e.$slots, "default", {
    key: 1,
    dataP: s.dataP,
    class: j(e.cx("root")),
    active: s.active,
    a11yAttrs: s.a11yAttrs,
    onClick: s.onClick
  }) : z((i(), C(ie(e.as), E({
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
Ne.render = jt;
var ze = {
  name: "ChevronLeftIcon",
  extends: Ee
};
function Ft(e) {
  return qt(e) || Wt(e) || Ht(e) || Ut();
}
function Ut() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ht(e, t) {
  if (e) {
    if (typeof e == "string") return fe(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? fe(e, t) : void 0;
  }
}
function Wt(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function qt(e) {
  if (Array.isArray(e)) return fe(e);
}
function fe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, o = Array(t); a < t; a++) o[a] = e[a];
  return o;
}
function Jt(e, t, a, o, r, s) {
  return i(), c("svg", E({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Ft(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
ze.render = Jt;
var Me = {
  name: "ChevronRightIcon",
  extends: Ee
};
function Zt(e) {
  return Yt(e) || Xt(e) || Qt(e) || Gt();
}
function Gt() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Qt(e, t) {
  if (e) {
    if (typeof e == "string") return me(e, t);
    var a = {}.toString.call(e).slice(8, -1);
    return a === "Object" && e.constructor && (a = e.constructor.name), a === "Map" || a === "Set" ? Array.from(e) : a === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a) ? me(e, t) : void 0;
  }
}
function Xt(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Yt(e) {
  if (Array.isArray(e)) return me(e);
}
function me(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var a = 0, o = Array(t); a < t; a++) o[a] = e[a];
  return o;
}
function ea(e, t, a, o, r, s) {
  return i(), c("svg", E({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Zt(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Me.render = ea;
var ta = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, aa = re.extend({
  name: "tablist",
  classes: ta
}), na = {
  name: "BaseTabList",
  extends: le,
  props: {},
  style: aa,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ke = {
  name: "TabList",
  extends: na,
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
      var t = this.$refs.content, a = this.getVisibleButtonWidths(), o = ve(t) - a, r = Math.abs(t.scrollLeft), s = o * 0.8, p = r - s, v = Math.max(p, 0);
      t.scrollLeft = Be(t) ? -1 * v : v;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, a = this.getVisibleButtonWidths(), o = ve(t) - a, r = Math.abs(t.scrollLeft), s = o * 0.8, p = r + s, v = t.scrollWidth - o, m = Math.min(p, v);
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
      var a = this.$refs.content, o = se(a, '[data-pc-name="tab"][data-p-active="true"]');
      o && (this.inkBarObserver = new ResizeObserver(function() {
        return t.updateInkBar();
      }), this.inkBarObserver.observe(o));
    },
    unbindInkBarObserver: function() {
      var t;
      (t = this.inkBarObserver) === null || t === void 0 || t.disconnect(), this.inkBarObserver = void 0;
    },
    updateInkBar: function() {
      var t = this.$refs, a = t.content, o = t.inkbar, r = t.tabs;
      if (o) {
        var s = se(a, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (o.style.height = ut(s) + "px", o.style.top = ae(s).top - ae(r).top + "px") : (o.style.width = bt(s) + "px", o.style.left = ae(s).left - ae(r).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, a = t.list, o = t.content, r = o.scrollTop, s = o.scrollWidth, p = o.scrollHeight, v = o.offsetWidth, m = o.offsetHeight, L = Math.abs(o.scrollLeft), _ = [ve(o), ct(o)], f = _[0], b = _[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = r !== 0, this.isNextButtonEnabled = a.offsetHeight >= m && parseInt(r) !== p - b) : (this.isPrevButtonEnabled = L !== 0, this.isNextButtonEnabled = a.offsetWidth >= v && parseInt(L) !== s - f);
    },
    getVisibleButtonWidths: function() {
      var t = this.$refs, a = t.prevButton, o = t.nextButton, r = 0;
      return this.showNavigators && (r = (a?.offsetWidth || 0) + (o?.offsetWidth || 0)), r;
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
}, oa = ["data-p"], sa = ["aria-label", "tabindex"], ia = ["data-p"], ra = ["aria-orientation"], la = ["aria-label", "tabindex"];
function da(e, t, a, o, r, s) {
  var p = De("ripple");
  return i(), c("div", E({
    ref: "list",
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [s.showNavigators && r.isPrevButtonEnabled ? z((i(), c("button", E({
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
  }), [(i(), C(ie(s.templates.previcon || "ChevronLeftIcon"), E({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, sa)), [[p]]) : w("", !0), l("div", E({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return s.onScroll && s.onScroll.apply(s, arguments);
    }),
    "data-p": s.dataP
  }, e.ptm("content")), [l("div", E({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": s.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [M(e.$slots, "default"), l("span", E({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, ra)], 16, ia), s.showNavigators && r.isNextButtonEnabled ? z((i(), c("button", E({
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
  }), [(i(), C(ie(s.templates.nexticon || "ChevronRightIcon"), E({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, la)), [[p]]) : w("", !0)], 16, oa);
}
Ke.render = da;
var ca = `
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
`, ua = {
  root: function(t) {
    var a = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": a.scrollable
    }];
  }
}, ba = re.extend({
  name: "tabs",
  style: ca,
  classes: ua
}), va = {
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
  style: ba,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, Re = {
  name: "Tabs",
  extends: va,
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
function pa(e, t, a, o, r, s) {
  return i(), c("div", E({
    class: e.cx("root")
  }, e.ptmi("root")), [M(e.$slots, "default")], 16);
}
Re.render = pa;
const fa = {
  key: 0,
  class: "kx-system-tab-count"
}, ma = /* @__PURE__ */ D({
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
        y(n(Ke), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), c(H, null, Z(e.items, (o) => (i(), C(n(Ne), E({
              key: o.value,
              value: o.value
            }, { ref_for: !0 }, o.controls ? { "aria-controls": o.controls } : {}), {
              default: S(() => [
                T(k(o.label), 1),
                o.count !== void 0 ? (i(), c("b", fa, k(o.count), 1)) : w("", !0)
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
}), ha = { class: "kx-shell" }, ka = { class: "kx-rail" }, ya = /* @__PURE__ */ D({
  __name: "KxShell",
  props: {
    pane: { type: Boolean }
  },
  setup(e) {
    return (t, a) => (i(), c("div", ha, [
      l("aside", ka, [
        M(t.$slots, "rail")
      ]),
      l("main", {
        class: j(["kx-main", { "kx-system-pane": e.pane }])
      }, [
        M(t.$slots, "default")
      ], 2)
    ]));
  }
}), ga = { class: "kx-railhead" }, $a = { class: "kx-railhead-title" }, wa = { key: 0 }, xa = { class: "kx-railhead-acts" }, Ca = /* @__PURE__ */ D({
  __name: "KxRailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, a) => (i(), c("div", ga, [
      l("span", $a, [
        T(k(e.title), 1),
        e.count !== void 0 ? (i(), c("b", wa, k(e.count), 1)) : w("", !0)
      ]),
      l("div", xa, [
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
    const a = e, o = t, r = ft(), s = $(
      () => Object.prototype.hasOwnProperty.call(r?.vnode.props ?? {}, "active")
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
      onClick: L[0] || (L[0] = (_) => o("click"))
    }, {
      icon: S(() => [
        y(n(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Ta = { class: "kx-search" }, Ba = ["aria-label", "value", "placeholder"], Sa = /* @__PURE__ */ D({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const a = t;
    return (o, r) => (i(), c("div", Ta, [
      y(n(V), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: r[0] || (r[0] = (s) => a("update:modelValue", s.target.value))
      }, null, 40, Ba),
      e.modelValue ? (i(), c("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: r[1] || (r[1] = (s) => a("update:modelValue", ""))
      }, [
        y(n(V), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : w("", !0)
    ]));
  }
});
var Pa = `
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
`, _a = {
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
}, Aa = re.extend({
  name: "tag",
  style: Pa,
  classes: _a
}), Ia = {
  name: "BaseTag",
  extends: le,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Aa,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ee(e) {
  "@babel/helpers - typeof";
  return ee = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ee(e);
}
function La(e, t, a) {
  return (t = Oa(t)) in e ? Object.defineProperty(e, t, { value: a, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = a, e;
}
function Oa(e) {
  var t = Ea(e, "string");
  return ee(t) == "symbol" ? t : t + "";
}
function Ea(e, t) {
  if (ee(e) != "object" || !e) return e;
  var a = e[Symbol.toPrimitive];
  if (a !== void 0) {
    var o = a.call(e, t);
    if (ee(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var je = {
  name: "Tag",
  extends: Ia,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return ke(La({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Da = ["data-p"];
function Va(e, t, a, o, r, s) {
  return i(), c("span", E({
    class: e.cx("root"),
    "data-p": s.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(ie(e.$slots.icon), E({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", E({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : w("", !0), e.value != null || e.$slots.default ? M(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", E({
      class: e.cx("label")
    }, e.ptm("label")), k(e.value), 17)];
  }) : w("", !0)], 16, Da);
}
je.render = Va;
const Na = {
  key: 0,
  class: "kx-pill-dot",
  "aria-hidden": "true"
}, J = /* @__PURE__ */ D({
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
        e.dot ? (i(), c("span", Na)) : e.icon ? (i(), C(n(V), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        M(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [n(U)]
    ]);
  }
}), za = ["role"], Ma = { class: "kx-empty-title" }, Ka = {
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
    return (t, a) => (i(), c("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      l("div", {
        class: j(["kx-empty-ico", e.tone])
      }, [
        y(n(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", Ma, k(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", Ka, [
        M(t.$slots, "hint", {}, () => [
          T(k(e.hint), 1)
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
            y(n(V), {
              icon: e.ctaIcon,
              class: j(o),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : w("", !0)
    ], 8, za));
  }
}), Ra = /* @__PURE__ */ D({
  __name: "KxOverlay",
  props: {
    open: { type: Boolean },
    kind: {},
    dismissible: { type: Boolean, default: !0 }
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const a = e, o = t, r = N(null);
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
    function _() {
      return r.value ? Array.from(r.value.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')) : [];
    }
    function f(u) {
      if (u.key === "Escape" && a.dismissible) {
        u.preventDefault(), o("close");
        return;
      }
      if (u.key !== "Tab") return;
      const x = _();
      if (!x.length) {
        u.preventDefault();
        return;
      }
      const B = r.value ? v(r.value) : null, O = x.indexOf(B || x[0]);
      u.preventDefault(), x[(O + (u.shiftKey ? -1 : 1) + x.length) % x.length].focus();
    }
    async function b(u) {
      if (u) {
        if (await Se(), !r.value) return;
        s = v(r.value), m(r.value), (r.value.querySelector("[data-overlay-initial]") || _()[0])?.focus();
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
        e.open ? (i(), c("div", {
          key: 0,
          ref_key: "overlay",
          ref: r,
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
}), ja = ["aria-label"], Fa = { class: "kx-drawer-h" }, Ua = { class: "kx-drawer-title" }, Ha = { class: "kx-drawer-b" }, Wa = {
  key: 0,
  class: "kx-drawer-f"
}, qa = /* @__PURE__ */ D({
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
    return (o, r) => (i(), C(Ra, {
      open: e.open,
      kind: "drawer",
      onClose: r[2] || (r[2] = (s) => a("close"))
    }, {
      default: S(() => [
        l("aside", {
          class: j(["kx-drawer", { wide: e.wide }]),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": e.title
        }, [
          l("div", Fa, [
            l("span", Ua, [
              e.back ? (i(), c("button", {
                key: 0,
                type: "button",
                class: "kx-iconbtn",
                "aria-label": "Back",
                title: "Back",
                onClick: r[0] || (r[0] = (s) => a("back"))
              }, [
                y(n(V), {
                  icon: "tabler:chevron-left",
                  "aria-hidden": "true"
                })
              ])) : w("", !0),
              e.icon ? (i(), C(n(V), {
                key: 1,
                icon: e.icon,
                "aria-hidden": "true"
              }, null, 8, ["icon"])) : w("", !0),
              T(k(e.title), 1)
            ]),
            l("button", {
              type: "button",
              class: "kx-iconbtn",
              "data-overlay-initial": "",
              "aria-label": "Close",
              title: "Close",
              onClick: r[1] || (r[1] = (s) => a("close"))
            }, [
              y(n(V), {
                icon: "tabler:x",
                "aria-hidden": "true"
              })
            ])
          ]),
          l("div", Ha, [
            M(o.$slots, "default")
          ]),
          o.$slots.footer ? (i(), c("div", Wa, [
            M(o.$slots, "footer")
          ])) : w("", !0)
        ], 10, ja)
      ]),
      _: 3
    }, 8, ["open"]));
  }
});
function Ja(e) {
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
function Za(e) {
  const t = Ja(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Ga = ["title"], Qa = { class: "km-prow-text" }, Xa = { class: "km-prow-name" }, Ya = ["title", "aria-label"], en = { class: "km-prow-sub kx-cut" }, tn = { class: "km-prow-acts" }, an = /* @__PURE__ */ D({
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
    const a = e, o = t, r = $(() => {
      const p = Bt(a.profile.status);
      return a.profile.message ? `${p}: ${a.profile.message}` : p;
    }), s = $(() => {
      if (!a.discoverable) return "Automatic model discovery is not available for this provider";
      const p = Za(a.profile.last_discovered_at);
      return p ? `Discover models (last ${p})` : "Discover models";
    });
    return (p, v) => (i(), c("div", {
      class: j(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: n(St)(e.profile),
        onClick: v[0] || (v[0] = (m) => o("select"))
      }, [
        y(n(ge), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Qa, [
          l("span", Xa, [
            z((i(), c("span", null, [
              T(k(e.profile.name), 1)
            ])), [
              [n(U)]
            ]),
            n(Pt)(e.profile) ? (i(), C(n(V), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : w("", !0),
            l("span", {
              class: j(["km-prow-dot", n(_t)(e.profile.status)]),
              role: "img",
              title: r.value,
              "aria-label": r.value
            }, null, 10, Ya)
          ]),
          z((i(), c("span", en, [
            T(k(e.adapterTitle), 1)
          ])), [
            [n(U)]
          ])
        ]),
        e.profile.enabled ? w("", !0) : (i(), C(n(J), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...v[4] || (v[4] = [
            T("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Ga),
      l("div", tn, [
        y(n(R), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: v[1] || (v[1] = (m) => o("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        y(n(R), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: v[2] || (v[2] = (m) => o("edit"))
        }, null, 8, ["disabled"]),
        y(n(R), {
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
}), nn = { class: "km-plist" }, on = {
  key: 0,
  class: "km-plist-empty"
}, sn = /* @__PURE__ */ D({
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
    const a = e, o = t, r = we(() => a.adapters, () => a.profiles);
    return (s, p) => (i(), c("div", nn, [
      l("button", {
        class: j(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: p[0] || (p[0] = (v) => o("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? w("", !0) : (i(), c("div", on, [
        p[3] || (p[3] = l("p", null, "No providers connected.", -1)),
        y(n($e), {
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
      (i(!0), c(H, null, Z(e.profiles, (v) => (i(), C(an, {
        key: v.id,
        profile: v,
        "provider-icon": n(r).providerIcon(v.provider_id, v.id),
        "adapter-title": n(r).adapterTitle(v.provider_id),
        selected: e.selectedId === v.id,
        discoverable: n(r).isDiscoverable(v),
        discovering: e.discovering === v.id,
        busy: e.busy,
        onSelect: (m) => o("select", v.id),
        onEdit: (m) => o("edit", v),
        onDiscover: (m) => o("discover", v),
        onDelete: (m) => o("delete", v)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), rn = { class: "km-mrow-id" }, ln = { class: "km-mrow-title" }, dn = { class: "km-mrow-title-text kx-cut" }, cn = { class: "km-mrow-sub kx-cut" }, un = { class: "km-mrow-prov" }, bn = { class: "km-mrow-mono" }, vn = { class: "km-mrow-tags" }, pn = { class: "km-mrow-limits" }, fn = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, mn = { class: "km-mrow-acts" }, hn = { class: "km-mrow-probe-head" }, kn = { class: "km-mrow-probe-msg" }, yn = {
  key: 0,
  class: "km-probe-time"
}, gn = {
  key: 0,
  class: "km-mrow-probe-body"
}, $n = {
  key: 0,
  class: "km-probe-tokens"
}, wn = {
  key: 1,
  class: "km-probe-out"
}, xn = {
  key: 2,
  class: "km-probe-out"
}, Le = 3, Cn = /* @__PURE__ */ D({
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
    const a = e, o = t, r = $(() => a.model.capabilities ?? []), s = $(() => {
      const I = [];
      for (const g of a.model.class ?? []) I.push({ key: `k-${g}`, label: g, severity: "", icon: "tabler:category-2" });
      m.value && I.push({ key: "reasoning", label: "reasoning", severity: "info", icon: "tabler:bulb" });
      for (const g of r.value) I.push({ key: `c-${g}`, label: g, severity: "secondary", icon: At(g) || void 0 });
      return I;
    }), p = $(() => s.value.slice(0, Le)), v = $(() => s.value.slice(Le)), m = $(() => r.value.includes("reasoning") || r.value.includes("extended_thinking") || It(a.model, "reasoning_model_request") === "true"), L = $(() => a.model.enabled !== !1 && (r.value.includes("generate") || r.value.includes("tool_use"))), _ = $(() => a.probeState?.model === a.model.name ? a.probeState : null), f = $(() => _.value?.status || "idle"), b = $(() => f.value === "ok" || f.value === "fail"), u = $(() => f.value === "ok" ? "tabler:circle-check" : f.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), x = $(() => {
      if (f.value === "ok") return "success";
      if (f.value === "fail") return "danger";
    }), B = $(() => a.probing ? `Checking ${a.model.title || a.model.name}` : f.value === "ok" ? "Model check succeeded. View details" : f.value === "fail" ? "Model check failed. View details" : "Run model check"), O = $(() => {
      const I = _.value?.data?.tokens;
      if (!I) return [];
      const g = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], A = /* @__PURE__ */ new Set(), W = [], G = (Q) => {
        const q = I[Q];
        typeof q == "number" && q > 0 && !A.has(Q) && (A.add(Q), W.push({ label: Q.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: q }));
      };
      return g.forEach(G), Object.keys(I).forEach(G), W;
    });
    function K() {
      b.value ? o("toggle-probe-details") : o("probe");
    }
    return (I, g) => (i(), c("div", {
      class: j(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      y(n(ge), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", rn, [
        l("div", ln, [
          z((i(), c("span", dn, [
            T(k(e.model.title || e.model.name), 1)
          ])), [
            [n(U)]
          ]),
          y(n(J), {
            severity: n(Lt)(e.model.source)
          }, {
            default: S(() => [
              T(k(n(Ot)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(n(J), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...g[4] || (g[4] = [
              T("disabled", -1)
            ])]),
            _: 1
          })) : w("", !0)
        ]),
        z((i(), c("div", cn, [
          l("span", un, k(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(H, { key: 0 }, [
            T(" · " + k(e.profileTitle), 1)
          ], 64)) : w("", !0),
          l("span", bn, " · " + k(e.model.name), 1)
        ])), [
          [n(U)]
        ])
      ]),
      l("div", vn, [
        (i(!0), c(H, null, Z(p.value, (A) => (i(), C(n(J), {
          key: A.key,
          severity: A.severity,
          icon: A.icon
        }, {
          default: S(() => [
            T(k(A.label), 1)
          ]),
          _: 2
        }, 1032, ["severity", "icon"]))), 128)),
        v.value.length ? (i(), C(n(J), {
          key: 0,
          severity: "secondary",
          title: v.value.map((A) => A.label).join(", ")
        }, {
          default: S(() => [
            T("+" + k(v.value.length), 1)
          ]),
          _: 1
        }, 8, ["title"])) : w("", !0)
      ]),
      l("div", pn, [
        l("span", null, [
          l("b", null, k(n(ne)(e.model.max_tokens)), 1),
          g[5] || (g[5] = T(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, k(n(ne)(e.model.output_tokens)), 1),
          g[6] || (g[6] = T(" out", -1))
        ])
      ]),
      l("div", fn, [
        l("span", null, [
          l("b", null, k(n(ne)(e.model.max_tokens)), 1),
          g[7] || (g[7] = T(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, k(n(ne)(e.model.output_tokens)), 1),
          g[8] || (g[8] = T(" out", -1))
        ])
      ]),
      l("div", mn, [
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
        y(n(R), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: g[0] || (g[0] = (A) => o("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        y(n(R), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: g[1] || (g[1] = (A) => o("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(n(R), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: g[2] || (g[2] = (A) => o("delete"))
        })) : w("", !0)
      ]),
      e.probeDetailsOpen && b.value ? (i(), c("div", {
        key: 0,
        class: j(["km-mrow-probe", f.value])
      }, [
        l("div", hn, [
          y(n(V), {
            icon: f.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", kn, k(f.value === "ok" ? "Model works" : "Model check failed"), 1),
          _.value?.data && _.value.data.elapsed_ms != null ? (i(), c("span", yn, k(_.value.data.elapsed_ms) + " ms", 1)) : w("", !0),
          y(n($e), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: g[3] || (g[3] = (A) => o("probe"))
          }, {
            default: S(() => [...g[9] || (g[9] = [
              T(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        _.value?.data ? (i(), c("div", gn, [
          O.value.length ? (i(), c("div", $n, [
            g[10] || (g[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(H, null, Z(O.value, (A) => (i(), c("span", {
              key: A.label,
              class: "km-probe-tok"
            }, [
              l("b", null, k(A.value), 1),
              T(" " + k(A.label), 1)
            ]))), 128))
          ])) : w("", !0),
          _.value.data.output ? (i(), c("div", wn, [
            g[11] || (g[11] = l("span", null, "Output", -1)),
            l("pre", null, k(_.value.data.output), 1)
          ])) : w("", !0),
          _.value.data.error ? (i(), c("div", xn, [
            g[12] || (g[12] = l("span", null, "Error", -1)),
            l("pre", null, k(_.value.data.error), 1)
          ])) : w("", !0)
        ])) : w("", !0)
      ], 2)) : w("", !0)
    ], 2));
  }
}), pe = 120;
function Tn(e) {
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
  }), r = $(() => {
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
  function _() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = pe;
  }
  return {
    state: t,
    capabilityOptions: a,
    classOptions: o,
    providerOptions: r,
    filtered: s,
    visible: p,
    hasMore: v,
    activeCount: m,
    more: L,
    reset: _
  };
}
const Bn = { class: "km-pool kx-system-pane" }, Sn = { class: "km-pool-head kx-system-tools" }, Pn = { class: "km-pool-head-top" }, _n = { class: "km-pool-title" }, An = { class: "km-pool-counts" }, In = { class: "km-pool-filters" }, Ln = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, On = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, En = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, Dn = {
  key: 0,
  class: "km-pool-more"
}, Vn = /* @__PURE__ */ D({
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
    const a = e, o = t, r = we(() => a.adapters, () => a.profiles), s = Tn($t(a, "models")), p = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], v = $(() => [
      { label: "All providers", value: "all" },
      ...s.providerOptions.value.map((f) => ({ label: r.adapterTitle(f), value: f }))
    ]), m = $(() => [
      { label: "All capabilities", value: "all" },
      ...s.capabilityOptions.value.map((f) => ({ label: f, value: f }))
    ]), L = $(() => [
      { label: "All classes", value: "all" },
      ...s.classOptions.value.map((f) => ({ label: f, value: f }))
    ]), _ = $(() => {
      let f = 0, b = 0, u = 0;
      for (const x of a.models)
        x.source === "registry" ? f++ : x.source === "discovered" ? b++ : u++;
      return { registry: f, discovered: b, overlay: u };
    });
    return ye(() => a.selectedProfileId, (f) => {
      s.state.profile = f || "all";
    }, { immediate: !0 }), (f, b) => (i(), c("div", Bn, [
      l("header", Sn, [
        l("div", Pn, [
          l("div", _n, [
            b[7] || (b[7] = l("span", null, "Model pool", -1)),
            l("span", An, [
              y(n(J), { severity: "info" }, {
                default: S(() => [
                  T(k(_.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              y(n(J), { severity: "success" }, {
                default: S(() => [
                  T(k(_.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              y(n(J), { severity: "warn" }, {
                default: S(() => [
                  T(k(_.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          y(n(Sa), {
            modelValue: n(s).state.search,
            "onUpdate:modelValue": b[0] || (b[0] = (u) => n(s).state.search = u),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", In, [
          y(n(oe), {
            modelValue: n(s).state.source,
            "onUpdate:modelValue": b[1] || (b[1] = (u) => n(s).state.source = u),
            options: p,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          y(n(oe), {
            modelValue: n(s).state.provider,
            "onUpdate:modelValue": b[2] || (b[2] = (u) => n(s).state.provider = u),
            options: v.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          y(n(oe), {
            modelValue: n(s).state.capability,
            "onUpdate:modelValue": b[3] || (b[3] = (u) => n(s).state.capability = u),
            options: m.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          y(n(oe), {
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
      e.models.length ? n(s).filtered.value.length ? (i(), c("div", En, [
        b[8] || (b[8] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), c(H, null, Z(n(s).visible.value, (u) => (i(), C(Cn, {
          key: u.name,
          model: u,
          "provider-icon": n(r).providerIcon(u.provider_id, u.provider_profile_id),
          "provider-title": n(r).adapterTitle(u.provider_id),
          "profile-title": n(r).profileTitle(u.provider_profile_id),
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
        n(s).hasMore.value ? (i(), c("div", Dn, [
          y(n($e), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: b[6] || (b[6] = (u) => n(s).more())
          }, {
            default: S(() => [
              T(" Show more (" + k(n(s).filtered.value.length - n(s).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : w("", !0)
      ])) : (i(), c("div", On, [
        y(n(he), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", Ln, [
        y(n(he), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), Nn = { class: "km-classes kx-system-pane" }, zn = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, Mn = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, Kn = { class: "km-class-head" }, Rn = { class: "km-class-head-text" }, jn = { class: "km-class-title" }, Fn = {
  key: 0,
  class: "km-class-desc"
}, Un = { class: "km-class-meta" }, Hn = { class: "km-class-count" }, Wn = {
  key: 0,
  class: "km-class-members"
}, qn = {
  key: 1,
  class: "km-class-rank"
}, Jn = { class: "km-class-member-name kx-cut" }, Zn = { class: "km-class-member-pri" }, Gn = {
  key: 1,
  class: "km-class-empty"
}, Qn = /* @__PURE__ */ D({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, a) => (i(), c("div", Nn, [
      e.classes.length ? (i(), c("div", Mn, [
        (i(!0), c(H, null, Z(e.classes, (o) => (i(), c("article", {
          key: o.name,
          class: "km-class"
        }, [
          l("div", Kn, [
            y(n(ge), {
              icon: o.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", Rn, [
              l("div", jn, k(o.title || o.name), 1),
              o.description ? (i(), c("div", Fn, k(o.description), 1)) : w("", !0)
            ]),
            l("div", Un, [
              l("span", Hn, k(o.models.length) + " model" + k(o.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          o.models.length ? (i(), c("div", Wn, [
            (i(!0), c(H, null, Z(o.models, (r, s) => (i(), c("div", {
              key: r.name,
              class: j(["km-class-member", { top: s === 0 }])
            }, [
              s === 0 ? (i(), C(n(J), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...a[0] || (a[0] = [
                  T("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", qn, k(s + 1), 1)),
              z((i(), c("span", Jn, [
                T(k(r.title || r.name), 1)
              ])), [
                [n(U)]
              ]),
              l("span", Zn, "priority " + k(r.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Gn, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", zn, [
        y(n(he), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Xn = { class: "km-picker" }, Yn = {
  key: 0,
  class: "km-picker-sec"
}, eo = { class: "km-picker-list" }, to = ["onClick"], ao = { class: "km-picker-ico" }, no = { class: "km-picker-body" }, oo = { class: "km-picker-name kx-cut" }, so = { class: "km-picker-desc kx-cut" }, io = {
  key: 1,
  class: "km-picker-sec"
}, ro = { class: "km-picker-list" }, lo = ["onClick"], co = { class: "km-picker-ico" }, uo = { class: "km-picker-body" }, bo = { class: "km-picker-name kx-cut" }, vo = { class: "km-picker-desc kx-cut" }, po = /* @__PURE__ */ D({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const a = e, o = t, r = $(() => a.presets.filter((p) => !_e(p))), s = $(() => a.presets.filter(_e));
    return (p, v) => (i(), c("div", Xn, [
      r.value.length ? (i(), c("section", Yn, [
        v[0] || (v[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", eo, [
          (i(!0), c(H, null, Z(r.value, (m) => (i(), c("button", {
            key: m.id,
            class: "km-picker-item",
            onClick: (L) => o("pick", m)
          }, [
            l("span", ao, [
              y(n(V), {
                icon: n(Ae)(m),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", no, [
              z((i(), c("span", oo, [
                T(k(m.title), 1)
              ])), [
                [n(U)]
              ]),
              z((i(), c("span", so, [
                T(k(m.description), 1)
              ])), [
                [n(U)]
              ])
            ]),
            y(n(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, to))), 128))
        ])
      ])) : w("", !0),
      s.value.length ? (i(), c("section", io, [
        v[1] || (v[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", ro, [
          (i(!0), c(H, null, Z(s.value, (m) => (i(), c("button", {
            key: m.id,
            class: "km-picker-item",
            onClick: (L) => o("pick", m)
          }, [
            l("span", co, [
              y(n(V), {
                icon: n(Ae)(m),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", uo, [
              z((i(), c("span", bo, [
                T(k(m.title), 1)
              ])), [
                [n(U)]
              ]),
              z((i(), c("span", vo, [
                T(k(m.config?.base_url || m.description), 1)
              ])), [
                [n(U)]
              ])
            ]),
            y(n(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, lo))), 128))
        ])
      ])) : w("", !0)
    ]));
  }
}), fo = { class: "km" }, mo = { class: "kx-rail-body" }, ho = /* @__PURE__ */ D({
  __name: "models",
  setup(e) {
    const t = Et(), { adapters: a, presets: o, profiles: r, models: s, classes: p, loading: v, saving: m, discovering: L, probing: _, error: f } = t, b = N("models"), u = we(() => a.value, () => r.value), x = N("all"), B = N("none"), O = N("create"), K = N(null), I = N(null), g = N(null), A = N({ status: "idle" }), W = N({ status: "idle" }), G = N(""), Q = N(null), q = N("");
    function Fe(d) {
      const h = /* @__PURE__ */ new Set();
      for (const P of s.value) for (const F of d(P) ?? []) h.add(F);
      return Array.from(h).sort();
    }
    const Ue = $(() => Fe((d) => d.capabilities)), He = $(() => {
      const d = /* @__PURE__ */ new Set();
      for (const h of p.value) h.name && d.add(h.name);
      for (const h of s.value) for (const P of h.class ?? []) d.add(P);
      return Array.from(d).sort();
    }), de = $(() => u.adapterFor(I.value?.provider_id || K.value?.provider_id)), ce = $(() => wt(K.value, de.value)), We = $(() => xt(ce.value)), qe = $(() => Ct(ce.value)), Je = $(() => B.value !== "none"), ue = $(() => B.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : B.value === "provider" ? O.value === "edit" ? { title: I.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: K.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : B.value === "model" ? { title: g.value?.title || g.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function X() {
      m.value || (B.value = "none", K.value = null, I.value = null, g.value = null, A.value = { status: "idle" });
    }
    function be() {
      O.value = "create", K.value = null, I.value = null, B.value = "pick";
    }
    function Ze(d) {
      K.value = d, B.value = "provider";
    }
    function Ge() {
      K.value = null, B.value = "pick";
    }
    function Qe(d) {
      O.value = "edit", K.value = null, I.value = d, A.value = { status: "idle" }, B.value = "provider";
    }
    async function xe(d) {
      const h = I.value;
      if (!h) return;
      const P = d instanceof Event ? d.detail : d;
      A.value = { status: "testing" };
      const F = await t.testProfile(h.id, !1, P && typeof P == "object" ? P : void 0), Y = F.ok ? F.message : zt(F.message, F.errorType, h.provider_id).message;
      A.value = { status: F.ok ? "ok" : "fail", message: Y };
    }
    function Xe(d) {
      g.value = d, B.value = "model";
    }
    async function Ce(d) {
      const h = d?.detail ?? d;
      await t.saveProfile(O.value, I.value?.id || "", h) && X();
    }
    async function Ye(d) {
      await t.saveCard(d) && X();
    }
    function et(d) {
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
    async function tt(d) {
      await t.saveCard(et(d));
    }
    async function at(d) {
      G.value = "", W.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const h = await t.testModel(d.name);
      W.value = {
        status: h.ok ? "ok" : "fail",
        model: d.name,
        message: h.message,
        data: h.data
      };
    }
    function nt(d) {
      W.value.model === d.name && (W.value.status !== "ok" && W.value.status !== "fail" || (G.value = G.value === d.name ? "" : d.name));
    }
    async function ot() {
      const d = await t.exportSetup();
      if (!d) return;
      const h = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), P = document.createElement("a");
      P.href = h, P.download = "models-export.json", P.click(), URL.revokeObjectURL(h);
    }
    function Te(d, h) {
      return `${d}: ${h.created.length} created, ${h.updated.length} updated, ${h.unchanged.length} unchanged`;
    }
    async function st(d) {
      const h = d.target, P = h.files?.[0];
      if (h.value = "", !P) return;
      q.value = "";
      let F;
      try {
        F = JSON.parse(await P.text());
      } catch {
        f.value = `${P.name} is not valid JSON`;
        return;
      }
      const Y = await t.importSetup(F);
      Y && (q.value = `${Te("Providers", Y.profiles)}. ${Te("Models", Y.cards)}.`);
    }
    async function it(d) {
      await Pe.confirm({
        header: "Delete provider",
        message: `Remove “${d.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(d.id);
    }
    async function rt(d) {
      if (d.source === "registry") return;
      const h = d.title || d.name;
      await Pe.confirm({
        header: "Delete model",
        message: `Remove “${h}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    return ye(b, (d) => {
      d === "classes" && t.loadClasses();
    }), vt(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, h) => (i(), c("div", fo, [
      y(ma, {
        value: b.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: n(s).length },
          { value: "classes", label: "Classes", count: n(p).length }
        ],
        "onUpdate:value": h[0] || (h[0] = (P) => b.value = P)
      }, null, 8, ["value", "items"]),
      n(f) ? (i(), C(n(Ie), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: h[1] || (h[1] = (P) => f.value = "")
      }, {
        default: S(() => [
          T(k(n(f)), 1)
        ]),
        _: 1
      })) : w("", !0),
      q.value ? (i(), C(n(Ie), {
        key: 1,
        class: "km-top-notice",
        onDismiss: h[2] || (h[2] = (P) => q.value = "")
      }, {
        default: S(() => [
          T(k(q.value), 1)
        ]),
        _: 1
      })) : w("", !0),
      n(v) && !n(s).length && !n(r).length ? (i(), C(n(Dt), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(n(ya), { key: 3 }, {
        rail: S(() => [
          y(n(Ca), {
            title: "Providers",
            count: n(r).length
          }, {
            actions: S(() => [
              y(n(R), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: n(m),
                onClick: be
              }, null, 8, ["disabled"]),
              y(n(R), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: n(v),
                spin: n(v),
                onClick: n(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              y(n(R), {
                icon: "tabler:download",
                label: "Export models",
                disabled: n(m),
                onClick: ot
              }, null, 8, ["disabled"]),
              y(n(R), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: n(m),
                onClick: h[3] || (h[3] = (P) => Q.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: Q,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: st
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", mo, [
            y(sn, {
              profiles: n(r),
              adapters: n(a),
              "selected-id": x.value,
              discovering: n(L),
              busy: n(m),
              onSelect: h[4] || (h[4] = (P) => x.value = P),
              onAdd: be,
              onEdit: Qe,
              onDiscover: h[5] || (h[5] = (P) => n(t).discover(P.id)),
              onDelete: it
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          b.value === "models" ? (i(), C(Vn, {
            key: 0,
            "selected-profile-id": x.value,
            models: n(s),
            profiles: n(r),
            adapters: n(a),
            "probing-model": n(_),
            "probe-state": W.value,
            "probe-details-model": G.value,
            busy: n(m),
            onEdit: Xe,
            onDelete: rt,
            onProbe: at,
            onToggleProbeDetails: nt,
            onToggleEnabled: tt,
            onAdd: be
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Qn, {
            key: 1,
            classes: n(p)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      y(n(qa), {
        open: Je.value,
        title: ue.value.title,
        icon: ue.value.icon,
        back: ue.value.back,
        onClose: X,
        onBack: Ge
      }, {
        default: S(() => [
          B.value === "pick" ? (i(), C(po, {
            key: 0,
            presets: n(o),
            onPick: Ze
          }, null, 8, ["presets"])) : B.value === "provider" && qe.value ? (i(), C(Tt, {
            key: 1,
            "spec-key": We.value,
            mode: O.value,
            adapter: de.value || void 0,
            preset: K.value || void 0,
            profile: I.value,
            saving: n(m),
            "test-state": A.value,
            onSave: Ce,
            onCancel: X,
            onTest: xe
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : B.value === "provider" ? (i(), C(Vt, {
            key: 2,
            tag: ce.value,
            mode: O.value,
            adapter: de.value || void 0,
            preset: K.value || void 0,
            profile: I.value,
            saving: n(m),
            "test-state": A.value,
            onSave: Ce,
            onCancel: X,
            onTest: xe
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : B.value === "model" ? (i(), C(Nt, {
            key: 3,
            model: g.value,
            profiles: n(r),
            saving: n(m),
            "capability-options": Ue.value,
            "class-options": He.value,
            onSave: Ye,
            onCancel: X
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : w("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), Co = {
  rootComponent: ho,
  plugins: [pt]
};
export {
  Co as mountConfig
};
//# sourceMappingURL=lazy-mount-BP72wzSy.js.map
