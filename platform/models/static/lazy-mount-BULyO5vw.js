import { B as Y, R as Me, s as re, f as pe, k as gt, b as X, Q as se, z as ue, a as Ue, c as ye, T as wt, C as $t, K as le, v as Ct, V as Oe, L as xt, d as ee, e as St, U as Bt, I as Ae, g as Tt, h as _t, r as He, i as Lt, j as Pt, x as ke, m as Et, u as It, P as Ot } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as T, resolveDirective as Se, withDirectives as A, openBlock as i, createBlock as C, resolveDynamicComponent as te, withCtx as S, renderSlot as O, normalizeClass as M, createElementBlock as d, createElementVNode as l, createCommentVNode as $, defineComponent as D, unref as o, createVNode as y, Fragment as j, renderList as q, createTextVNode as x, toDisplayString as h, getCurrentInstance as At, computed as w, createSlots as We, resolveComponent as De, Transition as Dt, normalizeStyle as Ft, reactive as Vt, toRef as zt, watch as Ze, ref as K } from "vue";
import { host as Fe } from "@wippy-fe/proxy";
import { Icon as V } from "@iconify/vue";
import { s as Be, _ as Te, a as _e, e as Nt, b as Kt, i as Rt, c as jt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-CVBhYIDJ.js";
import { v as R, s as Mt, a as Ut, p as Ht, h as Wt, b as Zt, m as Le, c as qt, o as Jt, d as Gt, e as Qt, f as de, _ as ce, i as Ve, g as ze, u as Xt, j as Ne, k as Yt, l as en, n as tn } from "./useModelsApi-CcE_5Rk_.js";
var nn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, an = Y.extend({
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
}, qe = {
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
      return a ? se(a, "data-p-disabled") || se(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : ue(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? se(a, "data-p-disabled") || se(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : ue(a, '[data-pc-name="tab"]') : null;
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
      return gt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
    ripple: Me
  }
};
function rn(e, t, n, a, s, r) {
  var b = Se("ripple");
  return e.asChild ? O(e.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: M(e.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : A((i(), C(te(e.as), T({
    key: 0,
    class: e.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: S(function() {
      return [O(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[b]]);
}
qe.render = rn;
var Je = {
  name: "ChevronLeftIcon",
  extends: Ue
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
    if (typeof e == "string") return $e(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $e(e, t) : void 0;
  }
}
function cn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function un(e) {
  if (Array.isArray(e)) return $e(e);
}
function $e(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function pn(e, t, n, a, s, r) {
  return i(), d("svg", T({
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
Je.render = pn;
var Ge = {
  name: "ChevronRightIcon",
  extends: Ue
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
    if (typeof e == "string") return Ce(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ce(e, t) : void 0;
  }
}
function mn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function hn(e) {
  if (Array.isArray(e)) return Ce(e);
}
function Ce(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function yn(e, t, n, a, s, r) {
  return i(), d("svg", T({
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
Ge.render = yn;
var kn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, gn = Y.extend({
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
}, Qe = {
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ye(t) - n, s = Math.abs(t.scrollLeft), r = a * 0.8, b = s - r, u = Math.max(b, 0);
      t.scrollLeft = Oe(t) ? -1 * u : u;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ye(t) - n, s = Math.abs(t.scrollLeft), r = a * 0.8, b = s + r, u = t.scrollWidth - a, v = Math.min(b, u);
      t.scrollLeft = Oe(t) ? -1 * v : v;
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
      var n = this.$refs.content, a = ue(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var r = ue(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = $t(r) + "px", a.style.top = le(r).top - le(s).top + "px") : (a.style.width = Ct(r) + "px", a.style.left = le(r).left - le(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, r = a.scrollWidth, b = a.scrollHeight, u = a.offsetWidth, v = a.offsetHeight, _ = Math.abs(a.scrollLeft), B = [ye(a), wt(a)], f = B[0], p = B[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= v && parseInt(s) !== b - p) : (this.isPrevButtonEnabled = _ !== 0, this.isNextButtonEnabled = n.offsetWidth >= u && parseInt(_) !== r - f);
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
    ChevronLeftIcon: Je,
    ChevronRightIcon: Ge
  },
  directives: {
    ripple: Me
  }
}, $n = ["data-p"], Cn = ["aria-label", "tabindex"], xn = ["data-p"], Sn = ["aria-orientation"], Bn = ["aria-label", "tabindex"];
function Tn(e, t, n, a, s, r) {
  var b = Se("ripple");
  return i(), d("div", T({
    ref: "list",
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [r.showNavigators && s.isPrevButtonEnabled ? A((i(), d("button", T({
    key: 0,
    ref: "prevButton",
    type: "button",
    class: e.cx("prevButton"),
    "aria-label": r.prevButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: t[0] || (t[0] = function() {
      return r.onPrevButtonClick && r.onPrevButtonClick.apply(r, arguments);
    })
  }, e.ptm("prevButton"), {
    "data-pc-group-section": "navigator"
  }), [(i(), C(te(r.templates.previcon || "ChevronLeftIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Cn)), [[b]]) : $("", !0), l("div", T({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, e.ptm("content")), [l("div", T({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [O(e.$slots, "default"), l("span", T({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Sn)], 16, xn), r.showNavigators && s.isNextButtonEnabled ? A((i(), d("button", T({
    key: 1,
    ref: "nextButton",
    type: "button",
    class: e.cx("nextButton"),
    "aria-label": r.nextButtonAriaLabel,
    tabindex: r.$pcTabs.tabindex,
    onClick: t[2] || (t[2] = function() {
      return r.onNextButtonClick && r.onNextButtonClick.apply(r, arguments);
    })
  }, e.ptm("nextButton"), {
    "data-pc-group-section": "navigator"
  }), [(i(), C(te(r.templates.nexticon || "ChevronRightIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Bn)), [[b]]) : $("", !0)], 16, $n);
}
Qe.render = Tn;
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
}, Pn = Y.extend({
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
}, Xe = {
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
function In(e, t, n, a, s, r) {
  return i(), d("div", T({
    class: e.cx("root")
  }, e.ptmi("root")), [O(e.$slots, "default")], 16);
}
Xe.render = In;
const On = {
  key: 0,
  class: "kx-system-tab-count"
}, An = /* @__PURE__ */ D({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), C(o(Xe), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: S(() => [
        y(o(Qe), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), d(j, null, q(e.items, (a) => (i(), C(o(qe), T({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: S(() => [
                x(h(a.label), 1),
                a.count !== void 0 ? (i(), d("b", On, h(a.count), 1)) : $("", !0)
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
}), Dn = { class: "kx-shell" }, Fn = { class: "kx-rail" }, Vn = /* @__PURE__ */ D({
  __name: "KxShell",
  props: {
    pane: { type: Boolean }
  },
  setup(e) {
    return (t, n) => (i(), d("div", Dn, [
      l("aside", Fn, [
        O(t.$slots, "rail")
      ]),
      l("main", {
        class: M(["kx-main", { "kx-system-pane": e.pane }])
      }, [
        O(t.$slots, "default")
      ], 2)
    ]));
  }
}), zn = { class: "kx-railhead" }, Nn = { class: "kx-railhead-title" }, Kn = { key: 0 }, Rn = { class: "kx-railhead-acts" }, jn = /* @__PURE__ */ D({
  __name: "KxRailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), d("div", zn, [
      l("span", Nn, [
        x(h(e.title), 1),
        e.count !== void 0 ? (i(), d("b", Kn, h(e.count), 1)) : $("", !0)
      ]),
      l("div", Rn, [
        O(t.$slots, "actions")
      ])
    ]));
  }
}), z = /* @__PURE__ */ D({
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
    const n = e, a = t, s = At(), r = w(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), b = w(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), u = w(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (v, _) => (i(), C(o(Be), {
      severity: b.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: u.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": r.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: _[0] || (_[0] = (B) => a("click"))
    }, {
      icon: S(() => [
        y(o(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Mn = { class: "kx-search" }, Un = ["aria-label", "value", "placeholder"], Hn = /* @__PURE__ */ D({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), d("div", Mn, [
      y(o(V), {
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
        onInput: s[0] || (s[0] = (r) => n("update:modelValue", r.target.value))
      }, null, 40, Un),
      e.modelValue ? (i(), d("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (r) => n("update:modelValue", ""))
      }, [
        y(o(V), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : $("", !0)
    ]));
  }
});
var Wn = `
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
`, Zn = {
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
}, qn = Y.extend({
  name: "tag",
  style: Wn,
  classes: Zn
}), Jn = {
  name: "BaseTag",
  extends: re,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: qn,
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
function Gn(e, t, n) {
  return (t = Qn(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Qn(e) {
  var t = Xn(e, "string");
  return ne(t) == "symbol" ? t : t + "";
}
function Xn(e, t) {
  if (ne(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ne(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Ye = {
  name: "Tag",
  extends: Jn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return pe(Gn({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, Yn = ["data-p"];
function ea(e, t, n, a, s, r) {
  return i(), d("span", T({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(te(e.$slots.icon), T({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), d("span", T({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : $("", !0), e.value != null || e.$slots.default ? O(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", T({
      class: e.cx("label")
    }, e.ptm("label")), h(e.value), 17)];
  }) : $("", !0)], 16, Yn);
}
Ye.render = ea;
const ta = {
  key: 0,
  class: "kx-pill-dot",
  "aria-hidden": "true"
}, Z = /* @__PURE__ */ D({
  __name: "KxPill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => A((i(), C(o(Ye), {
      severity: e.severity || void 0,
      class: "kx-pill kx-tag-sm kx-cut"
    }, {
      default: S(() => [
        e.dot ? (i(), d("span", ta)) : e.icon ? (i(), C(o(V), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        O(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [o(R)]
    ]);
  }
}), na = { class: "kx-empty" }, aa = { class: "kx-empty-ico" }, oa = { class: "kx-empty-title" }, ra = {
  key: 0,
  class: "kx-empty-sub"
}, xe = /* @__PURE__ */ D({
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
    return (t, n) => (i(), d("div", na, [
      l("div", aa, [
        y(o(V), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      l("div", oa, h(e.title), 1),
      e.hint || t.$slots.hint ? (i(), d("p", ra, [
        O(t.$slots, "hint", {}, () => [
          x(h(e.hint), 1)
        ])
      ])) : $("", !0),
      e.cta ? (i(), C(o(Be), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, We({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: S(({ class: a }) => [
            y(o(V), {
              icon: e.ctaIcon,
              class: M(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : $("", !0)
    ]));
  }
});
var ia = Y.extend({
  name: "focustrap-directive"
}), sa = St.extend({
  style: ia
});
function ae(e) {
  "@babel/helpers - typeof";
  return ae = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ae(e);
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
function Re(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ke(Object(n), !0).forEach(function(a) {
      la(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ke(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function la(e, t, n) {
  return (t = da(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function da(e) {
  var t = ca(e, "string");
  return ae(t) == "symbol" ? t : t + "";
}
function ca(e, t) {
  if (ae(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ae(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ua = sa.extend("focustrap", {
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
      var a = this, s = n.value || {}, r = s.onFocusIn, b = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(u) {
        u.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var _ = function(f) {
              var p = Ae(f) ? Ae(f, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? f : ee(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ee(f);
              return Tt(p) ? p : f.nextSibling && _(f.nextSibling);
            };
            X(_(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(u) {
        return r && r(u);
      }, t.$_pfocustrap_focusoutlistener = function(u) {
        return b && b(u);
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
      var a = n.value || {}, s = a.autoFocusSelector, r = s === void 0 ? "" : s, b = a.firstFocusableSelector, u = b === void 0 ? "" : b, v = a.autoFocus, _ = v === void 0 ? !1 : v, B = ee(t, "[autofocus]".concat(this.getComputedSelector(r)));
      _ && !B && (B = ee(t, this.getComputedSelector(u))), X(B);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, r = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ee(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      X(r);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, r = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? xt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      X(r);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, r = s.tabIndex, b = r === void 0 ? 0 : r, u = s.firstFocusableSelector, v = u === void 0 ? "" : u, _ = s.lastFocusableSelector, B = _ === void 0 ? "" : _, f = function(E) {
        return Bt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: b,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(a)
        });
      }, p = f(this.onFirstHiddenElementFocus), m = f(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = m, p.$_pfocustrap_focusableselector = v, p.setAttribute("data-pc-section", "firstfocusableelement"), m.$_pfocustrap_firsthiddenfocusableelement = p, m.$_pfocustrap_focusableselector = B, m.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(p), t.append(m);
    }
  }
});
function pa() {
  Lt({
    variableName: He("scrollbar.width").name
  });
}
function ba() {
  _t({
    variableName: He("scrollbar.width").name
  });
}
var fa = `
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
`, va = {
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
}, ma = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], r = s.find(function(b) {
      return b === a.position;
    });
    return ["p-drawer-mask", {
      "p-overlay-mask p-overlay-mask-enter-active": a.modal,
      "p-drawer-open": n.containerVisible,
      "p-drawer-full": n.fullScreen
    }, r ? "p-drawer-".concat(r) : ""];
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
}, ha = Y.extend({
  name: "drawer",
  style: fa,
  classes: ma,
  inlineStyles: va
}), ya = {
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
  style: ha,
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
function ge(e, t, n) {
  return (t = ka(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ka(e) {
  var t = ga(e, "string");
  return oe(t) == "symbol" ? t : t + "";
}
function ga(e, t) {
  if (oe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (oe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var et = {
  name: "Drawer",
  extends: ya,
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
    this.disableDocumentSettings(), this.mask && this.autoZIndex && ke.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && ke.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && Et(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && ke.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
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
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && pa();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && ba();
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
      return pe(ge(ge(ge({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: ua
  },
  components: {
    Button: Be,
    Portal: Pt,
    TimesIcon: Mt
  }
}, wa = ["data-p"], $a = ["role", "aria-modal", "data-p"];
function Ca(e, t, n, a, s, r) {
  var b = De("Button"), u = De("Portal"), v = Se("focustrap");
  return i(), C(u, null, {
    default: S(function() {
      return [s.containerVisible ? (i(), d("div", T({
        key: 0,
        ref: r.maskRef,
        onMousedown: t[0] || (t[0] = function() {
          return r.onMaskClick && r.onMaskClick.apply(r, arguments);
        }),
        class: e.cx("mask"),
        style: e.sx("mask", !0, {
          position: e.position,
          modal: e.modal
        }),
        "data-p": r.dataP
      }, e.ptm("mask")), [y(Dt, T({
        name: "p-drawer",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: S(function() {
          return [e.visible ? A((i(), d("div", T({
            key: 0,
            ref: r.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": r.dataP
          }, e.ptmi("root")), [e.$slots.container ? O(e.$slots, "container", {
            key: 0,
            closeCallback: r.hide
          }) : (i(), d(j, {
            key: 1
          }, [l("div", T({
            ref: r.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [O(e.$slots, "header", {
            class: M(e.cx("title"))
          }, function() {
            return [e.header ? (i(), d("div", T({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), h(e.header), 17)) : $("", !0)];
          }), e.showCloseIcon ? O(e.$slots, "closebutton", {
            key: 0,
            closeCallback: r.hide
          }, function() {
            return [y(b, T({
              ref: r.closeButtonRef,
              type: "button",
              class: e.cx("pcCloseButton"),
              "aria-label": r.closeAriaLabel,
              unstyled: e.unstyled,
              onClick: r.hide
            }, e.closeButtonProps, {
              pt: e.ptm("pcCloseButton"),
              "data-pc-group-section": "iconcontainer"
            }), {
              icon: S(function(_) {
                return [O(e.$slots, "closeicon", {}, function() {
                  return [(i(), C(te(e.closeIcon ? "span" : "TimesIcon"), T({
                    class: [e.closeIcon, _.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : $("", !0)], 16), l("div", T({
            ref: r.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [O(e.$slots, "default")], 16), e.$slots.footer ? (i(), d("div", T({
            key: 0,
            ref: r.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [O(e.$slots, "footer")], 16)) : $("", !0)], 64))], 16, $a)), [[v]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, wa)) : $("", !0)];
    }),
    _: 3
  });
}
et.render = Ca;
const xa = { class: "km-drawer-title kx-cut" }, Sa = /* @__PURE__ */ D({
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
    function r(b) {
      b || a("close");
    }
    return (b, u) => (i(), C(o(et), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Ft({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": r
    }, We({
      header: S(() => [
        e.back ? (i(), C(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: u[0] || (u[0] = (v) => a("back"))
        })) : $("", !0),
        A((i(), d("span", xa, [
          e.icon ? (i(), C(o(V), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          x(h(e.title), 1)
        ])), [
          [o(R)]
        ])
      ]),
      default: S(() => [
        O(b.$slots, "default")
      ]),
      _: 2
    }, [
      b.$slots.footer ? {
        name: "footer",
        fn: S(() => [
          O(b.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
});
function Ba(e) {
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
function Ta(e) {
  const t = Ba(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const _a = ["title"], La = { class: "km-prow-text" }, Pa = { class: "km-prow-name" }, Ea = ["title", "aria-label"], Ia = { class: "km-prow-sub kx-cut" }, Oa = { class: "km-prow-acts" }, Aa = /* @__PURE__ */ D({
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
      const b = Ut(n.profile.status);
      return n.profile.message ? `${b}: ${n.profile.message}` : b;
    }), r = w(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const b = Ta(n.profile.last_discovered_at);
      return b ? `Discover models (last ${b})` : "Discover models";
    });
    return (b, u) => (i(), d("div", {
      class: M(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: o(Ht)(e.profile),
        onClick: u[0] || (u[0] = (v) => a("select"))
      }, [
        y(o(Te), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", La, [
          l("span", Pa, [
            A((i(), d("span", null, [
              x(h(e.profile.name), 1)
            ])), [
              [o(R)]
            ]),
            o(Wt)(e.profile) ? (i(), C(o(V), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : $("", !0),
            l("span", {
              class: M(["km-prow-dot", o(Zt)(e.profile.status)]),
              role: "img",
              title: s.value,
              "aria-label": s.value
            }, null, 10, Ea)
          ]),
          A((i(), d("span", Ia, [
            x(h(e.adapterTitle), 1)
          ])), [
            [o(R)]
          ])
        ]),
        e.profile.enabled ? $("", !0) : (i(), C(o(Z), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...u[4] || (u[4] = [
            x("off", -1)
          ])]),
          _: 1
        }))
      ], 8, _a),
      l("div", Oa, [
        y(o(z), {
          icon: "tabler:radar-2",
          label: r.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (v) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        y(o(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (v) => a("edit"))
        }, null, 8, ["disabled"]),
        y(o(z), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: u[3] || (u[3] = (v) => a("delete"))
        }, null, 8, ["disabled"])
      ])
    ], 2));
  }
}), Da = { class: "km-plist" }, Fa = {
  key: 0,
  class: "km-plist-empty"
}, Va = /* @__PURE__ */ D({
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
    const n = e, a = t, s = Le(() => n.adapters, () => n.profiles);
    return (r, b) => (i(), d("div", Da, [
      l("button", {
        class: M(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: b[0] || (b[0] = (u) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? $("", !0) : (i(), d("div", Fa, [
        b[3] || (b[3] = l("p", null, "No providers connected.", -1)),
        y(o(_e), {
          small: "",
          icon: "tabler:plus",
          onClick: b[1] || (b[1] = (u) => a("add"))
        }, {
          default: S(() => [...b[2] || (b[2] = [
            x("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), d(j, null, q(e.profiles, (u) => (i(), C(Aa, {
        key: u.id,
        profile: u,
        "provider-icon": o(s).providerIcon(u.provider_id, u.id),
        "adapter-title": o(s).adapterTitle(u.provider_id),
        selected: e.selectedId === u.id,
        discoverable: o(s).isDiscoverable(u),
        discovering: e.discovering === u.id,
        busy: e.busy,
        onSelect: (v) => a("select", u.id),
        onEdit: (v) => a("edit", u),
        onDiscover: (v) => a("discover", u),
        onDelete: (v) => a("delete", u)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), za = { class: "km-mrow-id" }, Na = { class: "km-mrow-title" }, Ka = { class: "km-mrow-title-text kx-cut" }, Ra = { class: "km-mrow-sub kx-cut" }, ja = { class: "km-mrow-prov" }, Ma = { class: "km-mrow-mono" }, Ua = { class: "km-mrow-tags" }, Ha = { class: "km-mrow-limits" }, Wa = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, Za = { class: "km-mrow-acts" }, qa = { class: "km-mrow-probe-head" }, Ja = { class: "km-mrow-probe-msg" }, Ga = {
  key: 0,
  class: "km-probe-time"
}, Qa = {
  key: 0,
  class: "km-mrow-probe-body"
}, Xa = {
  key: 0,
  class: "km-probe-tokens"
}, Ya = {
  key: 1,
  class: "km-probe-out"
}, eo = {
  key: 2,
  class: "km-probe-out"
}, je = 3, to = /* @__PURE__ */ D({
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
    const n = e, a = t, s = w(() => n.model.capabilities ?? []), r = w(() => {
      const I = [];
      for (const k of n.model.class ?? []) I.push({ key: `k-${k}`, label: k, severity: "", icon: "tabler:category-2" });
      v.value && I.push({ key: "reasoning", label: "reasoning", severity: "info", icon: "tabler:bulb" });
      for (const k of s.value) I.push({ key: `c-${k}`, label: k, severity: "secondary", icon: qt(k) || void 0 });
      return I;
    }), b = w(() => r.value.slice(0, je)), u = w(() => r.value.slice(je)), v = w(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Jt(n.model, "reasoning_model_request") === "true"), _ = w(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), B = w(() => n.probeState?.model === n.model.name ? n.probeState : null), f = w(() => B.value?.status || "idle"), p = w(() => f.value === "ok" || f.value === "fail"), m = w(() => f.value === "ok" ? "tabler:circle-check" : f.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), F = w(() => {
      if (f.value === "ok") return "success";
      if (f.value === "fail") return "danger";
    }), E = w(() => n.probing ? `Checking ${n.model.title || n.model.name}` : f.value === "ok" ? "Model check succeeded. View details" : f.value === "fail" ? "Model check failed. View details" : "Run model check"), U = w(() => {
      const I = B.value?.data?.tokens;
      if (!I) return [];
      const k = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], L = /* @__PURE__ */ new Set(), H = [], J = (G) => {
        const W = I[G];
        typeof W == "number" && W > 0 && !L.has(G) && (L.add(G), H.push({ label: G.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: W }));
      };
      return k.forEach(J), Object.keys(I).forEach(J), H;
    });
    function N() {
      p.value ? a("toggle-probe-details") : a("probe");
    }
    return (I, k) => (i(), d("div", {
      class: M(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      y(o(Te), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", za, [
        l("div", Na, [
          A((i(), d("span", Ka, [
            x(h(e.model.title || e.model.name), 1)
          ])), [
            [o(R)]
          ]),
          y(o(Z), {
            severity: o(Gt)(e.model.source)
          }, {
            default: S(() => [
              x(h(o(Qt)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(o(Z), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...k[4] || (k[4] = [
              x("disabled", -1)
            ])]),
            _: 1
          })) : $("", !0)
        ]),
        A((i(), d("div", Ra, [
          l("span", ja, h(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), d(j, { key: 0 }, [
            x(" · " + h(e.profileTitle), 1)
          ], 64)) : $("", !0),
          l("span", Ma, " · " + h(e.model.name), 1)
        ])), [
          [o(R)]
        ])
      ]),
      l("div", Ua, [
        (i(!0), d(j, null, q(b.value, (L) => (i(), C(o(Z), {
          key: L.key,
          severity: L.severity,
          icon: L.icon
        }, {
          default: S(() => [
            x(h(L.label), 1)
          ]),
          _: 2
        }, 1032, ["severity", "icon"]))), 128)),
        u.value.length ? (i(), C(o(Z), {
          key: 0,
          severity: "secondary",
          title: u.value.map((L) => L.label).join(", ")
        }, {
          default: S(() => [
            x("+" + h(u.value.length), 1)
          ]),
          _: 1
        }, 8, ["title"])) : $("", !0)
      ]),
      l("div", Ha, [
        l("span", null, [
          l("b", null, h(o(de)(e.model.max_tokens)), 1),
          k[5] || (k[5] = x(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(o(de)(e.model.output_tokens)), 1),
          k[6] || (k[6] = x(" out", -1))
        ])
      ]),
      l("div", Wa, [
        l("span", null, [
          l("b", null, h(o(de)(e.model.max_tokens)), 1),
          k[7] || (k[7] = x(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(o(de)(e.model.output_tokens)), 1),
          k[8] || (k[8] = x(" out", -1))
        ])
      ]),
      l("div", Za, [
        _.value ? (i(), C(o(z), {
          key: 0,
          icon: m.value,
          label: E.value,
          size: "sm",
          variant: "bordered",
          severity: F.value,
          active: p.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !p.value && e.busy,
          onClick: N
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : $("", !0),
        y(o(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: k[0] || (k[0] = (L) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        y(o(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: k[1] || (k[1] = (L) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(o(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: k[2] || (k[2] = (L) => a("delete"))
        })) : $("", !0)
      ]),
      e.probeDetailsOpen && p.value ? (i(), d("div", {
        key: 0,
        class: M(["km-mrow-probe", f.value])
      }, [
        l("div", qa, [
          y(o(V), {
            icon: f.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", Ja, h(f.value === "ok" ? "Model works" : "Model check failed"), 1),
          B.value?.data && B.value.data.elapsed_ms != null ? (i(), d("span", Ga, h(B.value.data.elapsed_ms) + " ms", 1)) : $("", !0),
          y(o(_e), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: k[3] || (k[3] = (L) => a("probe"))
          }, {
            default: S(() => [...k[9] || (k[9] = [
              x(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        B.value?.data ? (i(), d("div", Qa, [
          U.value.length ? (i(), d("div", Xa, [
            k[10] || (k[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), d(j, null, q(U.value, (L) => (i(), d("span", {
              key: L.label,
              class: "km-probe-tok"
            }, [
              l("b", null, h(L.value), 1),
              x(" " + h(L.label), 1)
            ]))), 128))
          ])) : $("", !0),
          B.value.data.output ? (i(), d("div", Ya, [
            k[11] || (k[11] = l("span", null, "Output", -1)),
            l("pre", null, h(B.value.data.output), 1)
          ])) : $("", !0),
          B.value.data.error ? (i(), d("div", eo, [
            k[12] || (k[12] = l("span", null, "Error", -1)),
            l("pre", null, h(B.value.data.error), 1)
          ])) : $("", !0)
        ])) : $("", !0)
      ], 2)) : $("", !0)
    ], 2));
  }
}), we = 120;
function no(e) {
  const t = Vt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: we
  }), n = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const m of p.capabilities ?? []) f.add(m);
    return Array.from(f).sort();
  }), a = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const m of p.class ?? []) f.add(m);
    return Array.from(f).sort();
  }), s = w(() => {
    const f = /* @__PURE__ */ new Set();
    for (const p of e.value) p.provider_id && f.add(p.provider_id);
    return Array.from(f).sort();
  }), r = w(() => {
    const f = t.search.trim().toLowerCase();
    return e.value.filter((p) => t.source !== "all" && p.source !== t.source || t.capability !== "all" && !(p.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(p.class ?? []).includes(t.klass) || t.profile !== "all" && (p.provider_profile_id || "") !== t.profile || t.provider !== "all" && (p.provider_id || "") !== t.provider ? !1 : f ? [
      p.name,
      p.title,
      p.provider_model,
      p.provider_id,
      p.provider_profile_id,
      ...p.capabilities ?? [],
      ...p.class ?? []
    ].filter(Boolean).some((m) => String(m).toLowerCase().includes(f)) : !0);
  }), b = w(() => r.value.slice(0, t.limit)), u = w(() => b.value.length < r.value.length), v = w(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function _() {
    t.limit += we;
  }
  function B() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = we;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: r,
    visible: b,
    hasMore: u,
    activeCount: v,
    more: _,
    reset: B
  };
}
const ao = { class: "km-pool kx-system-pane" }, oo = { class: "km-pool-head kx-system-tools" }, ro = { class: "km-pool-head-top" }, io = { class: "km-pool-title" }, so = { class: "km-pool-counts" }, lo = { class: "km-pool-filters" }, co = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, uo = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, po = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, bo = {
  key: 0,
  class: "km-pool-more"
}, fo = /* @__PURE__ */ D({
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
    const n = e, a = t, s = Le(() => n.adapters, () => n.profiles), r = no(zt(n, "models")), b = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], u = w(() => [
      { label: "All providers", value: "all" },
      ...r.providerOptions.value.map((f) => ({ label: s.adapterTitle(f), value: f }))
    ]), v = w(() => [
      { label: "All capabilities", value: "all" },
      ...r.capabilityOptions.value.map((f) => ({ label: f, value: f }))
    ]), _ = w(() => [
      { label: "All classes", value: "all" },
      ...r.classOptions.value.map((f) => ({ label: f, value: f }))
    ]), B = w(() => {
      let f = 0, p = 0, m = 0;
      for (const F of n.models)
        F.source === "registry" ? f++ : F.source === "discovered" ? p++ : m++;
      return { registry: f, discovered: p, overlay: m };
    });
    return Ze(() => n.selectedProfileId, (f) => {
      r.state.profile = f || "all";
    }, { immediate: !0 }), (f, p) => (i(), d("div", ao, [
      l("header", oo, [
        l("div", ro, [
          l("div", io, [
            p[8] || (p[8] = l("span", null, "Model pool", -1)),
            l("span", so, [
              y(o(Z), { severity: "info" }, {
                default: S(() => [
                  x(h(B.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              y(o(Z), { severity: "success" }, {
                default: S(() => [
                  x(h(B.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              y(o(Z), { severity: "warn" }, {
                default: S(() => [
                  x(h(B.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          y(o(Hn), {
            modelValue: o(r).state.search,
            "onUpdate:modelValue": p[0] || (p[0] = (m) => o(r).state.search = m),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", lo, [
          y(o(ce), {
            modelValue: o(r).state.source,
            "onUpdate:modelValue": p[1] || (p[1] = (m) => o(r).state.source = m),
            options: b,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          y(o(ce), {
            modelValue: o(r).state.provider,
            "onUpdate:modelValue": p[2] || (p[2] = (m) => o(r).state.provider = m),
            options: u.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          y(o(ce), {
            modelValue: o(r).state.capability,
            "onUpdate:modelValue": p[3] || (p[3] = (m) => o(r).state.capability = m),
            options: v.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          y(o(ce), {
            modelValue: o(r).state.klass,
            "onUpdate:modelValue": p[4] || (p[4] = (m) => o(r).state.klass = m),
            options: _.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          o(r).activeCount.value ? (i(), C(o(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: p[5] || (p[5] = (m) => o(r).reset())
          })) : $("", !0)
        ])
      ]),
      e.models.length ? o(r).filtered.value.length ? (i(), d("div", po, [
        p[9] || (p[9] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), d(j, null, q(o(r).visible.value, (m) => (i(), C(to, {
          key: m.name,
          model: m,
          "provider-icon": o(s).providerIcon(m.provider_id, m.provider_profile_id),
          "provider-title": o(s).adapterTitle(m.provider_id),
          "profile-title": o(s).profileTitle(m.provider_profile_id),
          probing: e.probingModel === m.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === m.name,
          busy: e.busy,
          onEdit: (F) => a("edit", m),
          onDelete: (F) => a("delete", m),
          onProbe: (F) => a("probe", m),
          onToggleProbeDetails: (F) => a("toggle-probe-details", m),
          onToggleEnabled: (F) => a("toggle-enabled", m)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        o(r).hasMore.value ? (i(), d("div", bo, [
          y(o(_e), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: p[7] || (p[7] = (m) => o(r).more())
          }, {
            default: S(() => [
              x(" Show more (" + h(o(r).filtered.value.length - o(r).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : $("", !0)
      ])) : (i(), d("div", uo, [
        y(o(xe), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), d("div", co, [
        y(o(xe), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually.",
          cta: "Add provider",
          "cta-icon": "tabler:plus",
          onCta: p[6] || (p[6] = (m) => a("add"))
        })
      ]))
    ]));
  }
}), vo = { class: "km-classes kx-system-pane" }, mo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, ho = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, yo = { class: "km-class-head" }, ko = { class: "km-class-head-text" }, go = { class: "km-class-title" }, wo = {
  key: 0,
  class: "km-class-desc"
}, $o = { class: "km-class-meta" }, Co = { class: "km-class-count" }, xo = {
  key: 0,
  class: "km-class-members"
}, So = {
  key: 1,
  class: "km-class-rank"
}, Bo = { class: "km-class-member-name kx-cut" }, To = { class: "km-class-member-pri" }, _o = {
  key: 1,
  class: "km-class-empty"
}, Lo = /* @__PURE__ */ D({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), d("div", vo, [
      e.classes.length ? (i(), d("div", ho, [
        (i(!0), d(j, null, q(e.classes, (a) => (i(), d("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", yo, [
            y(o(Te), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", ko, [
              l("div", go, h(a.title || a.name), 1),
              a.description ? (i(), d("div", wo, h(a.description), 1)) : $("", !0)
            ]),
            l("div", $o, [
              l("span", Co, h(a.models.length) + " model" + h(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), d("div", xo, [
            (i(!0), d(j, null, q(a.models, (s, r) => (i(), d("div", {
              key: s.name,
              class: M(["km-class-member", { top: r === 0 }])
            }, [
              r === 0 ? (i(), C(o(Z), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...n[0] || (n[0] = [
                  x("active", -1)
                ])]),
                _: 1
              })) : (i(), d("span", So, h(r + 1), 1)),
              A((i(), d("span", Bo, [
                x(h(s.title || s.name), 1)
              ])), [
                [o(R)]
              ]),
              l("span", To, "priority " + h(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), d("div", _o, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), d("div", mo, [
        y(o(xe), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Po = { class: "km-picker" }, Eo = {
  key: 0,
  class: "km-picker-sec"
}, Io = { class: "km-picker-list" }, Oo = ["onClick"], Ao = { class: "km-picker-ico" }, Do = { class: "km-picker-body" }, Fo = { class: "km-picker-name kx-cut" }, Vo = { class: "km-picker-desc kx-cut" }, zo = {
  key: 1,
  class: "km-picker-sec"
}, No = { class: "km-picker-list" }, Ko = ["onClick"], Ro = { class: "km-picker-ico" }, jo = { class: "km-picker-body" }, Mo = { class: "km-picker-name kx-cut" }, Uo = { class: "km-picker-desc kx-cut" }, Ho = /* @__PURE__ */ D({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = w(() => n.presets.filter((b) => !Ve(b))), r = w(() => n.presets.filter(Ve));
    return (b, u) => (i(), d("div", Po, [
      s.value.length ? (i(), d("section", Eo, [
        u[0] || (u[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", Io, [
          (i(!0), d(j, null, q(s.value, (v) => (i(), d("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (_) => a("pick", v)
          }, [
            l("span", Ao, [
              y(o(V), {
                icon: o(ze)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Do, [
              A((i(), d("span", Fo, [
                x(h(v.title), 1)
              ])), [
                [o(R)]
              ]),
              A((i(), d("span", Vo, [
                x(h(v.description), 1)
              ])), [
                [o(R)]
              ])
            ]),
            y(o(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Oo))), 128))
        ])
      ])) : $("", !0),
      r.value.length ? (i(), d("section", zo, [
        u[1] || (u[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", No, [
          (i(!0), d(j, null, q(r.value, (v) => (i(), d("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (_) => a("pick", v)
          }, [
            l("span", Ro, [
              y(o(V), {
                icon: o(ze)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", jo, [
              A((i(), d("span", Mo, [
                x(h(v.title), 1)
              ])), [
                [o(R)]
              ]),
              A((i(), d("span", Uo, [
                x(h(v.config?.base_url || v.description), 1)
              ])), [
                [o(R)]
              ])
            ]),
            y(o(V), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Ko))), 128))
        ])
      ])) : $("", !0)
    ]));
  }
}), Wo = { class: "km" }, Zo = { class: "kx-rail-body" }, qo = /* @__PURE__ */ D({
  __name: "models",
  setup(e) {
    const t = Xt(), { adapters: n, presets: a, profiles: s, models: r, classes: b, loading: u, saving: v, discovering: _, probing: B, error: f } = t, p = K("models"), m = Le(() => n.value, () => s.value), F = K("all"), E = K("none"), U = K("create"), N = K(null), I = K(null), k = K(null), L = K({ status: "idle" }), H = K({ status: "idle" }), J = K(""), G = K(null), W = K("");
    function tt(c) {
      const g = /* @__PURE__ */ new Set();
      for (const P of r.value) for (const ie of c(P) ?? []) g.add(ie);
      return Array.from(g).sort();
    }
    const nt = w(() => tt((c) => c.capabilities)), at = w(() => {
      const c = /* @__PURE__ */ new Set();
      for (const g of b.value) g.name && c.add(g.name);
      for (const g of r.value) for (const P of g.class ?? []) c.add(P);
      return Array.from(c).sort();
    }), be = w(() => m.adapterFor(I.value?.provider_id || N.value?.provider_id)), fe = w(() => Nt(N.value, be.value)), ot = w(() => Kt(fe.value)), rt = w(() => Rt(fe.value)), it = w(() => E.value !== "none"), ve = w(() => E.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : E.value === "provider" ? U.value === "edit" ? { title: I.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: N.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : E.value === "model" ? { title: k.value?.title || k.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function Q() {
      v.value || (E.value = "none", N.value = null, I.value = null, k.value = null, L.value = { status: "idle" });
    }
    function me() {
      U.value = "create", N.value = null, I.value = null, E.value = "pick";
    }
    function st(c) {
      N.value = c, E.value = "provider";
    }
    function lt() {
      N.value = null, E.value = "pick";
    }
    function dt(c) {
      U.value = "edit", N.value = null, I.value = c, L.value = { status: "idle" }, E.value = "provider";
    }
    async function Pe() {
      if (!I.value) return;
      L.value = { status: "testing" };
      const c = await t.testProfile(I.value.id);
      L.value = { status: c.ok ? "ok" : "fail", message: c.message };
    }
    function ct(c) {
      k.value = c, E.value = "model";
    }
    async function Ee(c) {
      const g = c?.detail ?? c;
      await t.saveProfile(U.value, I.value?.id || "", g) && Q();
    }
    async function ut(c) {
      await t.saveCard(c) && Q();
    }
    function pt(c) {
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
    async function bt(c) {
      await t.saveCard(pt(c));
    }
    async function ft(c) {
      J.value = "", H.value = { status: "testing", model: c.name, message: `Probing ${c.title || c.name}` };
      const g = await t.testModel(c.name);
      H.value = {
        status: g.ok ? "ok" : "fail",
        model: c.name,
        message: g.message,
        data: g.data
      };
    }
    function vt(c) {
      H.value.model === c.name && (H.value.status !== "ok" && H.value.status !== "fail" || (J.value = J.value === c.name ? "" : c.name));
    }
    async function mt() {
      const c = await t.exportSetup();
      if (!c) return;
      const g = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), P = document.createElement("a");
      P.href = g, P.download = "models-export.json", P.click(), URL.revokeObjectURL(g);
    }
    function Ie(c, g) {
      return `${c}: ${g.created.length} created, ${g.updated.length} updated, ${g.unchanged.length} unchanged`;
    }
    async function ht(c) {
      const g = c.target, P = g.files?.[0];
      if (g.value = "", !P) return;
      W.value = "";
      let ie;
      try {
        ie = JSON.parse(await P.text());
      } catch {
        f.value = `${P.name} is not valid JSON`;
        return;
      }
      const he = await t.importSetup(ie);
      he && (W.value = `${Ie("Providers", he.profiles)}. ${Ie("Models", he.cards)}.`);
    }
    async function yt(c) {
      await Fe.confirm({
        header: "Delete provider",
        message: `Remove “${c.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(c.id);
    }
    async function kt(c) {
      if (c.source === "registry") return;
      const g = c.title || c.name;
      await Fe.confirm({
        header: "Delete model",
        message: `Remove “${g}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(c.name);
    }
    return Ze(p, (c) => {
      c === "classes" && t.loadClasses();
    }), It(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (c, g) => (i(), d("div", Wo, [
      y(An, {
        value: p.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: o(r).length },
          { value: "classes", label: "Classes", count: o(b).length }
        ],
        "onUpdate:value": g[0] || (g[0] = (P) => p.value = P)
      }, null, 8, ["value", "items"]),
      o(f) ? (i(), C(o(Ne), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: g[1] || (g[1] = (P) => f.value = "")
      }, {
        default: S(() => [
          x(h(o(f)), 1)
        ]),
        _: 1
      })) : $("", !0),
      W.value ? (i(), C(o(Ne), {
        key: 1,
        class: "km-top-notice",
        onDismiss: g[2] || (g[2] = (P) => W.value = "")
      }, {
        default: S(() => [
          x(h(W.value), 1)
        ]),
        _: 1
      })) : $("", !0),
      o(u) && !o(r).length && !o(s).length ? (i(), C(o(Yt), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(o(Vn), { key: 3 }, {
        rail: S(() => [
          y(o(jn), {
            title: "Providers",
            count: o(s).length
          }, {
            actions: S(() => [
              y(o(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: o(v),
                onClick: me
              }, null, 8, ["disabled"]),
              y(o(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: o(u),
                spin: o(u),
                onClick: o(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              y(o(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: o(v),
                onClick: mt
              }, null, 8, ["disabled"]),
              y(o(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: o(v),
                onClick: g[3] || (g[3] = (P) => G.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: G,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: ht
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", Zo, [
            y(Va, {
              profiles: o(s),
              adapters: o(n),
              "selected-id": F.value,
              discovering: o(_),
              busy: o(v),
              onSelect: g[4] || (g[4] = (P) => F.value = P),
              onAdd: me,
              onEdit: dt,
              onDiscover: g[5] || (g[5] = (P) => o(t).discover(P.id)),
              onDelete: yt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          p.value === "models" ? (i(), C(fo, {
            key: 0,
            "selected-profile-id": F.value,
            models: o(r),
            profiles: o(s),
            adapters: o(n),
            "probing-model": o(B),
            "probe-state": H.value,
            "probe-details-model": J.value,
            busy: o(v),
            onEdit: ct,
            onDelete: kt,
            onProbe: ft,
            onToggleProbeDetails: vt,
            onToggleEnabled: bt,
            onAdd: me
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Lo, {
            key: 1,
            classes: o(b)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      y(o(Sa), {
        open: it.value,
        title: ve.value.title,
        icon: ve.value.icon,
        back: ve.value.back,
        onClose: Q,
        onBack: lt
      }, {
        default: S(() => [
          E.value === "pick" ? (i(), C(Ho, {
            key: 0,
            presets: o(a),
            onPick: st
          }, null, 8, ["presets"])) : E.value === "provider" && rt.value ? (i(), C(jt, {
            key: 1,
            "spec-key": ot.value,
            mode: U.value,
            adapter: be.value || void 0,
            preset: N.value || void 0,
            profile: I.value,
            saving: o(v),
            "test-state": L.value,
            onSave: Ee,
            onCancel: Q,
            onTest: Pe
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "provider" ? (i(), C(en, {
            key: 2,
            tag: fe.value,
            mode: U.value,
            adapter: be.value || void 0,
            preset: N.value || void 0,
            profile: I.value,
            saving: o(v),
            "test-state": L.value,
            onSave: Ee,
            onCancel: Q,
            onTest: Pe
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "model" ? (i(), C(tn, {
            key: 3,
            model: k.value,
            profiles: o(s),
            saving: o(v),
            "capability-options": nt.value,
            "class-options": at.value,
            onSave: ut,
            onCancel: Q
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : $("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), tr = {
  rootComponent: qo,
  plugins: [Ot]
};
export {
  tr as mountConfig
};
//# sourceMappingURL=lazy-mount-BULyO5vw.js.map
