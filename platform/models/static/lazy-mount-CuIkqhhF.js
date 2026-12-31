import { B as X, R as Je, s as de, f as me, k as Tt, b as Q, Q as ue, z as ve, a as Ge, c as $e, T as Bt, C as Lt, K as pe, v as _t, V as je, L as Pt, d as ae, e as Et, U as At, I as Ke, g as Ot, h as It, r as Qe, i as Dt, j as Ft, x as Ce, m as zt, u as Vt, P as Rt } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as L, resolveDirective as Ee, withDirectives as N, openBlock as i, createBlock as x, resolveDynamicComponent as re, withCtx as S, renderSlot as P, normalizeClass as V, createElementBlock as c, createElementVNode as d, createCommentVNode as g, defineComponent as A, unref as r, createVNode as y, Fragment as j, renderList as U, createTextVNode as T, toDisplayString as h, getCurrentInstance as Nt, computed as $, createSlots as Xe, resolveComponent as Me, Transition as jt, normalizeStyle as Kt, ref as O, onMounted as Mt, onBeforeUnmount as Ut, watch as Ae, nextTick as Ht, reactive as Wt, toRef as Zt } from "vue";
import { host as Ue } from "@wippy-fe/proxy";
import { Icon as D } from "@iconify/vue";
import { s as Oe, _ as Ie, a as De, e as qt, b as Jt, i as Gt, c as Qt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as Xt, p as Yt, h as en, a as tn, b as nn, m as Fe, o as an, c as on, d as rn, f as be, _ as fe, i as He, e as We, u as sn, g as ln, j as xe, k as dn, l as cn, n as un, q as pn } from "./useModelsApi-BCgH37T9.js";
var bn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, fn = X.extend({
  name: "tab",
  classes: bn
}), vn = {
  name: "BaseTab",
  extends: de,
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
  style: fn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ye = {
  name: "Tab",
  extends: vn,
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
      return a ? ue(a, "data-p-disabled") || ue(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : ve(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? ue(a, "data-p-disabled") || ue(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : ve(a, '[data-pc-name="tab"]') : null;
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
      Q(n), this.scrollInView(n);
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
      return Tt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return L(this.asAttrs, this.a11yAttrs, this.ptmi("root", this.ptParams));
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
      return me({
        active: this.active
      });
    }
  },
  directives: {
    ripple: Je
  }
};
function mn(e, t, n, a, s, o) {
  var p = Ee("ripple");
  return e.asChild ? P(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: V(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : N((i(), x(re(e.as), L({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: S(function() {
      return [P(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[p]]);
}
Ye.render = mn;
var et = {
  name: "ChevronLeftIcon",
  extends: Ge
};
function hn(e) {
  return wn(e) || gn(e) || kn(e) || yn();
}
function yn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function kn(e, t) {
  if (e) {
    if (typeof e == "string") return Le(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Le(e, t) : void 0;
  }
}
function gn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function wn(e) {
  if (Array.isArray(e)) return Le(e);
}
function Le(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function $n(e, t, n, a, s, o) {
  return i(), c("svg", L({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), hn(t[0] || (t[0] = [d("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
et.render = $n;
var tt = {
  name: "ChevronRightIcon",
  extends: Ge
};
function Cn(e) {
  return Bn(e) || Tn(e) || Sn(e) || xn();
}
function xn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Sn(e, t) {
  if (e) {
    if (typeof e == "string") return _e(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _e(e, t) : void 0;
  }
}
function Tn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function Bn(e) {
  if (Array.isArray(e)) return _e(e);
}
function _e(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function Ln(e, t, n, a, s, o) {
  return i(), c("svg", L({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), Cn(t[0] || (t[0] = [d("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
tt.render = Ln;
var _n = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Pn = X.extend({
  name: "tablist",
  classes: _n
}), En = {
  name: "BaseTabList",
  extends: de,
  props: {},
  style: Pn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, nt = {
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = $e(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, p = s - o, f = Math.max(p, 0);
      t.scrollLeft = je(t) ? -1 * f : f;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = $e(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, p = s + o, f = t.scrollWidth - a, b = Math.min(p, f);
      t.scrollLeft = je(t) ? -1 * b : b;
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
      var n = this.$refs.content, a = ve(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var o = ve(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = Lt(o) + "px", a.style.top = pe(o).top - pe(s).top + "px") : (a.style.width = _t(o) + "px", a.style.left = pe(o).left - pe(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, p = a.scrollHeight, f = a.offsetWidth, b = a.offsetHeight, w = Math.abs(a.scrollLeft), C = [$e(a), Bt(a)], v = C[0], u = C[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= b && parseInt(s) !== p - u) : (this.isPrevButtonEnabled = w !== 0, this.isNextButtonEnabled = n.offsetWidth >= f && parseInt(w) !== o - v);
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
      return me({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: et,
    ChevronRightIcon: tt
  },
  directives: {
    ripple: Je
  }
}, An = ["data-p"], On = ["aria-label", "tabindex"], In = ["data-p"], Dn = ["aria-orientation"], Fn = ["aria-label", "tabindex"];
function zn(e, t, n, a, s, o) {
  var p = Ee("ripple");
  return i(), c("div", L({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? N((i(), c("button", L({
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
  }), [(i(), x(re(o.templates.previcon || "ChevronLeftIcon"), L({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, On)), [[p]]) : g("", !0), d("div", L({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [d("div", L({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [P(e.$slots, "default"), d("span", L({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Dn)], 16, In), o.showNavigators && s.isNextButtonEnabled ? N((i(), c("button", L({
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
  }), [(i(), x(re(o.templates.nexticon || "ChevronRightIcon"), L({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Fn)), [[p]]) : g("", !0)], 16, An);
}
nt.render = zn;
var Vn = `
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
`, Rn = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, Nn = X.extend({
  name: "tabs",
  style: Vn,
  classes: Rn
}), jn = {
  name: "BaseTabs",
  extends: de,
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
}, at = {
  name: "Tabs",
  extends: jn,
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
function Kn(e, t, n, a, s, o) {
  return i(), c("div", L({
    class: e.cx("root")
  }, e.ptmi("root")), [P(e.$slots, "default")], 16);
}
at.render = Kn;
const Mn = {
  key: 0,
  class: "kx-system-tab-count"
}, Un = /* @__PURE__ */ A({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), x(r(at), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: S(() => [
        y(r(nt), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), c(j, null, U(e.items, (a) => (i(), x(r(Ye), L({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: S(() => [
                T(h(a.label), 1),
                a.count !== void 0 ? (i(), c("b", Mn, h(a.count), 1)) : g("", !0)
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
}), Hn = { class: "kx-shell" }, Wn = { class: "kx-rail" }, Zn = { class: "kx-main" }, qn = /* @__PURE__ */ A({
  __name: "Shell",
  setup(e) {
    return (t, n) => (i(), c("div", Hn, [
      d("aside", Wn, [
        P(t.$slots, "rail")
      ]),
      d("main", Zn, [
        P(t.$slots, "default")
      ])
    ]));
  }
}), Jn = { class: "kx-railhead" }, Gn = { class: "kx-railhead-title" }, Qn = { key: 0 }, Xn = { class: "kx-railhead-acts" }, Yn = /* @__PURE__ */ A({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", Jn, [
      d("span", Gn, [
        T(h(e.title), 1),
        e.count !== void 0 ? (i(), c("b", Qn, h(e.count), 1)) : g("", !0)
      ]),
      d("div", Xn, [
        P(t.$slots, "actions")
      ])
    ]));
  }
}), F = /* @__PURE__ */ A({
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
    const n = e, a = t, s = Nt(), o = $(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), p = $(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), f = $(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (b, w) => (i(), x(r(Oe), {
      severity: p.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: f.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": o.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: w[0] || (w[0] = (C) => a("click"))
    }, {
      icon: S(() => [
        y(r(D), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), ea = { class: "kx-search" }, ta = ["aria-label", "value", "placeholder"], na = /* @__PURE__ */ A({
  __name: "KxSearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), c("div", ea, [
      y(r(D), {
        icon: "tabler:search",
        class: "kx-search-ico",
        "aria-hidden": "true"
      }),
      d("input", {
        class: "kx-search-input",
        type: "search",
        "aria-label": e.placeholder || "Search",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (o) => n("update:modelValue", o.target.value))
      }, null, 40, ta),
      e.modelValue ? (i(), c("button", {
        key: 0,
        type: "button",
        class: "kx-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (o) => n("update:modelValue", ""))
      }, [
        y(r(D), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : g("", !0)
    ]));
  }
});
var aa = `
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
`, oa = {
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
}, ra = X.extend({
  name: "tag",
  style: aa,
  classes: oa
}), ia = {
  name: "BaseTag",
  extends: de,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: ra,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ie(e) {
  "@babel/helpers - typeof";
  return ie = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ie(e);
}
function sa(e, t, n) {
  return (t = la(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function la(e) {
  var t = da(e, "string");
  return ie(t) == "symbol" ? t : t + "";
}
function da(e, t) {
  if (ie(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ie(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ot = {
  name: "Tag",
  extends: ia,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return me(sa({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, ca = ["data-p"];
function ua(e, t, n, a, s, o) {
  return i(), c("span", L({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), x(re(e.$slots.icon), L({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", L({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : g("", !0), e.value != null || e.$slots.default ? P(e.$slots, "default", {
    key: 2
  }, function() {
    return [d("span", L({
      class: e.cx("label")
    }, e.ptm("label")), h(e.value), 17)];
  }) : g("", !0)], 16, ca);
}
ot.render = ua;
const pa = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, Z = /* @__PURE__ */ A({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (i(), x(r(ot), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: S(() => [
        e.dot ? (i(), c("span", pa)) : e.icon ? (i(), x(r(D), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        P(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), ba = ["role"], fa = { class: "kx-empty-title" }, va = {
  key: 0,
  class: "kx-empty-sub"
}, Pe = /* @__PURE__ */ A({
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
      d("div", {
        class: V(["kx-empty-ico", e.tone])
      }, [
        y(r(D), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      d("div", fa, h(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", va, [
        P(t.$slots, "hint", {}, () => [
          T(h(e.hint), 1)
        ])
      ])) : g("", !0),
      e.cta ? (i(), x(r(Oe), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, Xe({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: S(({ class: a }) => [
            y(r(D), {
              icon: e.ctaIcon,
              class: V(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : g("", !0)
    ], 8, ba));
  }
});
var ma = X.extend({
  name: "focustrap-directive"
}), ha = Et.extend({
  style: ma
});
function se(e) {
  "@babel/helpers - typeof";
  return se = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, se(e);
}
function Ze(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function qe(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ze(Object(n), !0).forEach(function(a) {
      ya(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ze(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function ya(e, t, n) {
  return (t = ka(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ka(e) {
  var t = ga(e, "string");
  return se(t) == "symbol" ? t : t + "";
}
function ga(e, t) {
  if (se(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (se(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wa = ha.extend("focustrap", {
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
      var a = this, s = n.value || {}, o = s.onFocusIn, p = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(b) {
          if (b.type === "childList" && !t.contains(document.activeElement)) {
            var w = function(v) {
              var u = Ke(v) ? Ke(v, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? v : ae(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ae(v);
              return Ot(u) ? u : v.nextSibling && w(v.nextSibling);
            };
            Q(w(b.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(f) {
        return o && o(f);
      }, t.$_pfocustrap_focusoutlistener = function(f) {
        return p && p(f);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: qe(qe({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, p = a.firstFocusableSelector, f = p === void 0 ? "" : p, b = a.autoFocus, w = b === void 0 ? !1 : b, C = ae(t, "[autofocus]".concat(this.getComputedSelector(o)));
      w && !C && (C = ae(t, this.getComputedSelector(f))), Q(C);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ae(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      Q(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Pt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      Q(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, p = o === void 0 ? 0 : o, f = s.firstFocusableSelector, b = f === void 0 ? "" : f, w = s.lastFocusableSelector, C = w === void 0 ? "" : w, v = function(W) {
        return At("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: p,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: W?.bind(a)
        });
      }, u = v(this.onFirstHiddenElementFocus), _ = v(this.onLastHiddenElementFocus);
      u.$_pfocustrap_lasthiddenfocusableelement = _, u.$_pfocustrap_focusableselector = b, u.setAttribute("data-pc-section", "firstfocusableelement"), _.$_pfocustrap_firsthiddenfocusableelement = u, _.$_pfocustrap_focusableselector = C, _.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(u), t.append(_);
    }
  }
});
function $a() {
  Dt({
    variableName: Qe("scrollbar.width").name
  });
}
function Ca() {
  It({
    variableName: Qe("scrollbar.width").name
  });
}
var xa = `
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
`, Sa = {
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
}, Ta = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], o = s.find(function(p) {
      return p === a.position;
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
}, Ba = X.extend({
  name: "drawer",
  style: xa,
  classes: Ta,
  inlineStyles: Sa
}), La = {
  name: "BaseDrawer",
  extends: de,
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
  style: Ba,
  provide: function() {
    return {
      $pcDrawer: this,
      $parentInstance: this
    };
  }
};
function le(e) {
  "@babel/helpers - typeof";
  return le = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, le(e);
}
function Se(e, t, n) {
  return (t = _a(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function _a(e) {
  var t = Pa(e, "string");
  return le(t) == "symbol" ? t : t + "";
}
function Pa(e, t) {
  if (le(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (le(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var rt = {
  name: "Drawer",
  extends: La,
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
    this.disableDocumentSettings(), this.mask && this.autoZIndex && Ce.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && Ce.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && zt(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && Ce.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
    },
    onMaskClick: function(t) {
      this.dismissable && this.modal && this.mask === t.target && this.hide();
    },
    focus: function() {
      var t = function(s) {
        return s && s.querySelector("[autofocus]");
      }, n = this.$slots.header && t(this.headerContainer);
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && Q(n);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && $a();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && Ca();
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
      return me(Se(Se(Se({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: wa
  },
  components: {
    Button: Oe,
    Portal: Ft,
    TimesIcon: Xt
  }
}, Ea = ["data-p"], Aa = ["role", "aria-modal", "data-p"];
function Oa(e, t, n, a, s, o) {
  var p = Me("Button"), f = Me("Portal"), b = Ee("focustrap");
  return i(), x(f, null, {
    default: S(function() {
      return [s.containerVisible ? (i(), c("div", L({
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
      }, e.ptm("mask")), [y(jt, L({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: S(function() {
          return [e.visible ? N((i(), c("div", L({
            key: 0,
            ref: o.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": o.dataP
          }, e.ptmi("root")), [e.$slots.container ? P(e.$slots, "container", {
            key: 0,
            closeCallback: o.hide
          }) : (i(), c(j, {
            key: 1
          }, [d("div", L({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [P(e.$slots, "header", {
            class: V(e.cx("title"))
          }, function() {
            return [e.header ? (i(), c("div", L({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), h(e.header), 17)) : g("", !0)];
          }), e.showCloseIcon ? P(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [y(p, L({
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
              icon: S(function(w) {
                return [P(e.$slots, "closeicon", {}, function() {
                  return [(i(), x(re(e.closeIcon ? "span" : "TimesIcon"), L({
                    class: [e.closeIcon, w.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : g("", !0)], 16), d("div", L({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [P(e.$slots, "default")], 16), e.$slots.footer ? (i(), c("div", L({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [P(e.$slots, "footer")], 16)) : g("", !0)], 64))], 16, Aa)), [[b]]) : g("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Ea)) : g("", !0)];
    }),
    _: 3
  });
}
rt.render = Oa;
const Ia = { class: "km-drawer-title" }, Da = /* @__PURE__ */ A({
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
    const n = e, a = t, s = $(() => n.wide ? "min(720px, calc(100vw - 36px))" : "min(560px, calc(100vw - 36px))");
    function o(p) {
      p || a("close");
    }
    return (p, f) => (i(), x(r(rt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Kt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, Xe({
      header: S(() => [
        e.back ? (i(), x(F, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: f[0] || (f[0] = (b) => a("back"))
        })) : g("", !0),
        d("span", Ia, [
          e.icon ? (i(), x(r(D), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : g("", !0),
          T(h(e.title), 1)
        ])
      ]),
      default: S(() => [
        P(p.$slots, "default")
      ]),
      _: 2
    }, [
      p.$slots.footer ? {
        name: "footer",
        fn: S(() => [
          P(p.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
}), oe = "data-kx-cut-title";
function Fa(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function Te(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Fa(e))
    e.hasAttribute(oe) || e.setAttribute(oe, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(oe)) {
    const a = e.getAttribute(oe) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(oe);
  }
}
const q = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => Te(e, n.text)), n.observer.observe(e)), Te(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), Te(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function za(e) {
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
function Va(e) {
  const t = za(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Ra = ["title"], Na = { class: "km-prow-text" }, ja = { class: "km-prow-name" }, Ka = ["title"], Ma = { class: "km-prow-sub" }, Ua = { class: "km-prow-acts" }, Ha = {
  key: 0,
  class: "km-prow-msg"
}, Wa = /* @__PURE__ */ A({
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
    const n = e, a = t, s = $(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const o = Va(n.profile.last_discovered_at);
      return o ? `Discover models (last ${o})` : "Discover models";
    });
    return (o, p) => (i(), c("div", {
      class: V(["km-prow", { on: e.selected }])
    }, [
      d("button", {
        class: "km-prow-main",
        title: r(Yt)(e.profile),
        onClick: p[0] || (p[0] = (f) => a("select"))
      }, [
        y(r(Ie), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        d("span", Na, [
          d("span", ja, [
            N((i(), c("span", null, [
              T(h(e.profile.name), 1)
            ])), [
              [r(q)]
            ]),
            r(en)(e.profile) ? (i(), x(r(D), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : g("", !0),
            d("span", {
              class: V(["km-prow-dot", r(nn)(e.profile.status)]),
              title: r(tn)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, Ka)
          ]),
          N((i(), c("span", Ma, [
            T(h(e.adapterTitle), 1)
          ])), [
            [r(q)]
          ])
        ]),
        e.profile.enabled ? g("", !0) : (i(), x(r(Z), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...p[4] || (p[4] = [
            T("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Ra),
      d("div", Ua, [
        y(r(F), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: p[1] || (p[1] = (f) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        y(r(F), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: p[2] || (p[2] = (f) => a("edit"))
        }, null, 8, ["disabled"]),
        y(r(F), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: p[3] || (p[3] = (f) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? N((i(), c("div", Ha, [
        T(h(e.profile.message), 1)
      ])), [
        [r(q)]
      ]) : g("", !0)
    ], 2));
  }
}), Za = { class: "km-plist" }, qa = {
  key: 0,
  class: "km-plist-empty"
}, Ja = /* @__PURE__ */ A({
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
    const n = e, a = t, s = Fe(() => n.adapters, () => n.profiles);
    return (o, p) => (i(), c("div", Za, [
      d("button", {
        class: V(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: p[0] || (p[0] = (f) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? g("", !0) : (i(), c("div", qa, [
        p[3] || (p[3] = d("p", null, "No providers connected.", -1)),
        y(r(De), {
          small: "",
          icon: "tabler:plus",
          onClick: p[1] || (p[1] = (f) => a("add"))
        }, {
          default: S(() => [...p[2] || (p[2] = [
            T("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), c(j, null, U(e.profiles, (f) => (i(), x(Wa, {
        key: f.id,
        profile: f,
        "provider-icon": r(s).providerIcon(f.provider_id, f.id),
        "adapter-title": r(s).adapterTitle(f.provider_id),
        selected: e.selectedId === f.id,
        discoverable: r(s).isDiscoverable(f),
        discovering: e.discovering === f.id,
        busy: e.busy,
        onSelect: (b) => a("select", f.id),
        onEdit: (b) => a("edit", f),
        onDiscover: (b) => a("discover", f),
        onDelete: (b) => a("delete", f)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ga = ["title"], Qa = 44, Xa = /* @__PURE__ */ A({
  __name: "ChipLine",
  props: {
    items: {},
    chipClass: {}
  },
  setup(e) {
    const t = e, n = O(null), a = O(t.items.length);
    let s = null, o = !1;
    async function p() {
      const f = n.value;
      if (!f || o) return;
      o = !0, a.value = t.items.length, await Ht();
      const b = Array.from(f.querySelectorAll("[data-chip]")), w = f.clientWidth, C = (u) => u.offsetLeft + u.offsetWidth - b[0].offsetLeft;
      let v = b.length;
      if (b.length && C(b[b.length - 1]) > w) {
        v = 0;
        for (const u of b) {
          if (C(u) > w - Qa) break;
          v++;
        }
      }
      a.value = v, o = !1;
    }
    return Mt(() => {
      typeof ResizeObserver < "u" && n.value && (s = new ResizeObserver(() => {
        p();
      }), s.observe(n.value)), p();
    }), Ut(() => s?.disconnect()), Ae(() => t.items, () => {
      p();
    }), (f, b) => (i(), c("div", {
      ref_key: "line",
      ref: n,
      class: "kx-chipline"
    }, [
      (i(!0), c(j, null, U(e.items.slice(0, a.value), (w, C) => (i(), c("span", {
        key: C,
        "data-chip": "",
        class: V(e.chipClass)
      }, h(w), 3))), 128)),
      a.value < e.items.length ? (i(), c("span", {
        key: 0,
        class: V(["kx-chipline-more", e.chipClass]),
        title: e.items.slice(a.value).join(", ")
      }, "+" + h(e.items.length - a.value), 11, Ga)) : g("", !0)
    ], 512));
  }
}), Ya = { class: "km-mrow-id" }, eo = { class: "km-mrow-title" }, to = { class: "km-mrow-title-text" }, no = { class: "km-mrow-sub" }, ao = { class: "km-mrow-prov" }, oo = { class: "km-mrow-mono" }, ro = { class: "km-mrow-limits" }, io = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, so = { class: "km-mrow-acts" }, lo = { class: "km-mrow-probe-head" }, co = { class: "km-mrow-probe-msg" }, uo = {
  key: 0,
  class: "km-probe-time"
}, po = {
  key: 0,
  class: "km-mrow-probe-body"
}, bo = {
  key: 0,
  class: "km-probe-tokens"
}, fo = {
  key: 1,
  class: "km-probe-out"
}, vo = {
  key: 2,
  class: "km-probe-out"
}, mo = /* @__PURE__ */ A({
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
    const n = e, a = t, s = $(() => n.model.capabilities ?? []), o = $(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || an(n.model, "reasoning_model_request") === "true"), p = $(() => [.../* @__PURE__ */ new Set([
      ...n.model.class ?? [],
      ...o.value ? ["reasoning"] : [],
      ...s.value
    ])]), f = $(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), b = $(() => n.probeState?.model === n.model.name ? n.probeState : null), w = $(() => b.value?.status || "idle"), C = $(() => w.value === "ok" || w.value === "fail"), v = $(() => w.value === "ok" ? "tabler:circle-check" : w.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), u = $(() => {
      if (w.value === "ok") return "success";
      if (w.value === "fail") return "danger";
    }), _ = $(() => n.probing ? `Checking ${n.model.title || n.model.name}` : w.value === "ok" ? "Model check succeeded. View details" : w.value === "fail" ? "Model check failed. View details" : "Run model check"), Y = $(() => {
      const H = b.value?.data?.tokens;
      if (!H) return [];
      const k = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], E = /* @__PURE__ */ new Set(), z = [], R = (K) => {
        const M = H[K];
        typeof M == "number" && M > 0 && !E.has(K) && (E.add(K), z.push({ label: K.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: M }));
      };
      return k.forEach(R), Object.keys(H).forEach(R), z;
    });
    function W() {
      C.value ? a("toggle-probe-details") : a("probe");
    }
    return (H, k) => (i(), c("div", {
      class: V(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      y(r(Ie), { icon: e.providerIcon }, null, 8, ["icon"]),
      d("div", Ya, [
        d("div", eo, [
          N((i(), c("span", to, [
            T(h(e.model.title || e.model.name), 1)
          ])), [
            [r(q)]
          ]),
          y(r(Z), {
            severity: r(on)(e.model.source)
          }, {
            default: S(() => [
              T(h(r(rn)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), x(r(Z), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...k[4] || (k[4] = [
              T("disabled", -1)
            ])]),
            _: 1
          })) : g("", !0)
        ]),
        N((i(), c("div", no, [
          d("span", ao, h(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(j, { key: 0 }, [
            T(" · " + h(e.profileTitle), 1)
          ], 64)) : g("", !0),
          d("span", oo, " · " + h(e.model.name), 1)
        ])), [
          [r(q)]
        ])
      ]),
      y(Xa, {
        class: "km-mrow-tags",
        items: p.value,
        "chip-class": "kx-tag-sm km-mrow-tag"
      }, null, 8, ["items"]),
      d("div", ro, [
        d("span", null, [
          d("b", null, h(r(be)(e.model.max_tokens)), 1),
          k[5] || (k[5] = T(" ctx", -1))
        ]),
        d("span", null, [
          d("b", null, h(r(be)(e.model.output_tokens)), 1),
          k[6] || (k[6] = T(" out", -1))
        ])
      ]),
      d("div", io, [
        d("span", null, [
          d("b", null, h(r(be)(e.model.max_tokens)), 1),
          k[7] || (k[7] = T(" ctx", -1))
        ]),
        d("span", null, [
          d("b", null, h(r(be)(e.model.output_tokens)), 1),
          k[8] || (k[8] = T(" out", -1))
        ])
      ]),
      d("div", so, [
        f.value ? (i(), x(r(F), {
          key: 0,
          icon: v.value,
          label: _.value,
          size: "sm",
          variant: "bordered",
          severity: u.value,
          active: C.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !C.value && e.busy,
          onClick: W
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : g("", !0),
        y(r(F), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: k[0] || (k[0] = (E) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        y(r(F), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: k[1] || (k[1] = (E) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), x(r(F), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: k[2] || (k[2] = (E) => a("delete"))
        })) : g("", !0)
      ]),
      e.probeDetailsOpen && C.value ? (i(), c("div", {
        key: 0,
        class: V(["km-mrow-probe", w.value])
      }, [
        d("div", lo, [
          y(r(D), {
            icon: w.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          d("span", co, h(w.value === "ok" ? "Model works" : "Model check failed"), 1),
          b.value?.data && b.value.data.elapsed_ms != null ? (i(), c("span", uo, h(b.value.data.elapsed_ms) + " ms", 1)) : g("", !0),
          y(r(De), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: k[3] || (k[3] = (E) => a("probe"))
          }, {
            default: S(() => [...k[9] || (k[9] = [
              T(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        b.value?.data ? (i(), c("div", po, [
          Y.value.length ? (i(), c("div", bo, [
            k[10] || (k[10] = d("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(j, null, U(Y.value, (E) => (i(), c("span", {
              key: E.label,
              class: "km-probe-tok"
            }, [
              d("b", null, h(E.value), 1),
              T(" " + h(E.label), 1)
            ]))), 128))
          ])) : g("", !0),
          b.value.data.output ? (i(), c("div", fo, [
            k[11] || (k[11] = d("span", null, "Output", -1)),
            d("pre", null, h(b.value.data.output), 1)
          ])) : g("", !0),
          b.value.data.error ? (i(), c("div", vo, [
            k[12] || (k[12] = d("span", null, "Error", -1)),
            d("pre", null, h(b.value.data.error), 1)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 2)) : g("", !0)
    ], 2));
  }
}), Be = 120;
function ho(e) {
  const t = Wt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: Be
  }), n = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) for (const _ of u.capabilities ?? []) v.add(_);
    return Array.from(v).sort();
  }), a = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) for (const _ of u.class ?? []) v.add(_);
    return Array.from(v).sort();
  }), s = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const u of e.value) u.provider_id && v.add(u.provider_id);
    return Array.from(v).sort();
  }), o = $(() => {
    const v = t.search.trim().toLowerCase();
    return e.value.filter((u) => t.source !== "all" && u.source !== t.source || t.capability !== "all" && !(u.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(u.class ?? []).includes(t.klass) || t.profile !== "all" && (u.provider_profile_id || "") !== t.profile || t.provider !== "all" && (u.provider_id || "") !== t.provider ? !1 : v ? [
      u.name,
      u.title,
      u.provider_model,
      u.provider_id,
      u.provider_profile_id,
      ...u.capabilities ?? [],
      ...u.class ?? []
    ].filter(Boolean).some((_) => String(_).toLowerCase().includes(v)) : !0);
  }), p = $(() => o.value.slice(0, t.limit)), f = $(() => p.value.length < o.value.length), b = $(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function w() {
    t.limit += Be;
  }
  function C() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = Be;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: p,
    hasMore: f,
    activeCount: b,
    more: w,
    reset: C
  };
}
const yo = { class: "km-pool kx-system-pane" }, ko = { class: "km-pool-head kx-system-tools" }, go = { class: "km-pool-filters" }, wo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, $o = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, Co = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, xo = {
  key: 0,
  class: "km-pool-more"
}, So = /* @__PURE__ */ A({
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
    const n = e, a = t, s = Fe(() => n.adapters, () => n.profiles), o = ho(Zt(n, "models")), p = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], f = $(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((C) => ({ label: s.adapterTitle(C), value: C }))
    ]), b = $(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((C) => ({ label: C, value: C }))
    ]), w = $(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((C) => ({ label: C, value: C }))
    ]);
    return Ae(() => n.selectedProfileId, (C) => {
      o.state.profile = C || "all";
    }, { immediate: !0 }), (C, v) => (i(), c("div", yo, [
      d("header", ko, [
        d("div", go, [
          y(r(na), {
            modelValue: r(o).state.search,
            "onUpdate:modelValue": v[0] || (v[0] = (u) => r(o).state.search = u),
            placeholder: "Search models",
            class: "km-pool-search"
          }, null, 8, ["modelValue"]),
          y(r(fe), {
            modelValue: r(o).state.source,
            "onUpdate:modelValue": v[1] || (v[1] = (u) => r(o).state.source = u),
            options: p,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          y(r(fe), {
            modelValue: r(o).state.provider,
            "onUpdate:modelValue": v[2] || (v[2] = (u) => r(o).state.provider = u),
            options: f.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          y(r(fe), {
            modelValue: r(o).state.capability,
            "onUpdate:modelValue": v[3] || (v[3] = (u) => r(o).state.capability = u),
            options: b.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          y(r(fe), {
            modelValue: r(o).state.klass,
            "onUpdate:modelValue": v[4] || (v[4] = (u) => r(o).state.klass = u),
            options: w.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          r(o).activeCount.value ? (i(), x(r(F), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: v[5] || (v[5] = (u) => r(o).reset())
          })) : g("", !0)
        ])
      ]),
      e.models.length ? r(o).filtered.value.length ? (i(), c("div", Co, [
        v[7] || (v[7] = d("div", { class: "km-pool-cols" }, [
          d("span"),
          d("span", null, "Model"),
          d("span", null, "Capabilities & classes"),
          d("span", { class: "km-pool-cols-r" }, "Limits"),
          d("span")
        ], -1)),
        (i(!0), c(j, null, U(r(o).visible.value, (u) => (i(), x(mo, {
          key: u.name,
          model: u,
          "provider-icon": r(s).providerIcon(u.provider_id, u.provider_profile_id),
          "provider-title": r(s).adapterTitle(u.provider_id),
          "profile-title": r(s).profileTitle(u.provider_profile_id),
          probing: e.probingModel === u.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === u.name,
          busy: e.busy,
          onEdit: (_) => a("edit", u),
          onDelete: (_) => a("delete", u),
          onProbe: (_) => a("probe", u),
          onToggleProbeDetails: (_) => a("toggle-probe-details", u),
          onToggleEnabled: (_) => a("toggle-enabled", u)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        r(o).hasMore.value ? (i(), c("div", xo, [
          y(r(De), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: v[6] || (v[6] = (u) => r(o).more())
          }, {
            default: S(() => [
              T(" Show more (" + h(r(o).filtered.value.length - r(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : g("", !0)
      ])) : (i(), c("div", $o, [
        y(r(Pe), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", wo, [
        y(r(Pe), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), To = { class: "km-classes kx-system-pane" }, Bo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, Lo = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, _o = { class: "km-class-head" }, Po = { class: "km-class-head-text" }, Eo = { class: "km-class-title" }, Ao = {
  key: 0,
  class: "km-class-desc"
}, Oo = { class: "km-class-meta" }, Io = { class: "km-class-count" }, Do = {
  key: 0,
  class: "km-class-members"
}, Fo = {
  key: 1,
  class: "km-class-rank"
}, zo = { class: "km-class-member-name" }, Vo = { class: "km-class-member-pri" }, Ro = {
  key: 1,
  class: "km-class-empty"
}, No = /* @__PURE__ */ A({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", To, [
      e.classes.length ? (i(), c("div", Lo, [
        (i(!0), c(j, null, U(e.classes, (a) => (i(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          d("div", _o, [
            y(r(Ie), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            d("div", Po, [
              d("div", Eo, h(a.title || a.name), 1),
              a.description ? (i(), c("div", Ao, h(a.description), 1)) : g("", !0)
            ]),
            d("div", Oo, [
              d("span", Io, h(a.models.length) + " model" + h(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), c("div", Do, [
            (i(!0), c(j, null, U(a.models, (s, o) => (i(), c("div", {
              key: s.name,
              class: V(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (i(), x(r(Z), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...n[0] || (n[0] = [
                  T("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", Fo, h(o + 1), 1)),
              d("span", zo, h(s.title || s.name), 1),
              d("span", Vo, "priority " + h(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Ro, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", Bo, [
        y(r(Pe), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), jo = { class: "km-picker" }, Ko = {
  key: 0,
  class: "km-picker-sec"
}, Mo = { class: "km-picker-list" }, Uo = ["onClick"], Ho = { class: "km-picker-ico" }, Wo = { class: "km-picker-body" }, Zo = { class: "km-picker-name" }, qo = { class: "km-picker-desc" }, Jo = {
  key: 1,
  class: "km-picker-sec"
}, Go = { class: "km-picker-list" }, Qo = ["onClick"], Xo = { class: "km-picker-ico" }, Yo = { class: "km-picker-body" }, er = { class: "km-picker-name" }, tr = { class: "km-picker-desc" }, nr = /* @__PURE__ */ A({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.presets.filter((p) => !He(p))), o = $(() => n.presets.filter(He));
    return (p, f) => (i(), c("div", jo, [
      s.value.length ? (i(), c("section", Ko, [
        f[0] || (f[0] = d("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        d("div", Mo, [
          (i(!0), c(j, null, U(s.value, (b) => (i(), c("button", {
            key: b.id,
            class: "km-picker-item",
            onClick: (w) => a("pick", b)
          }, [
            d("span", Ho, [
              y(r(D), {
                icon: r(We)(b),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            d("span", Wo, [
              d("span", Zo, h(b.title), 1),
              N((i(), c("span", qo, [
                T(h(b.description), 1)
              ])), [
                [r(q)]
              ])
            ]),
            y(r(D), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Uo))), 128))
        ])
      ])) : g("", !0),
      o.value.length ? (i(), c("section", Jo, [
        f[1] || (f[1] = d("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        d("div", Go, [
          (i(!0), c(j, null, U(o.value, (b) => (i(), c("button", {
            key: b.id,
            class: "km-picker-item",
            onClick: (w) => a("pick", b)
          }, [
            d("span", Xo, [
              y(r(D), {
                icon: r(We)(b),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            d("span", Yo, [
              d("span", er, h(b.title), 1),
              N((i(), c("span", tr, [
                T(h(b.config?.base_url || b.description), 1)
              ])), [
                [r(q)]
              ])
            ]),
            y(r(D), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Qo))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), ar = { class: "km" }, or = { class: "kx-system-row" }, rr = {
  key: 0,
  class: "kx-system-row-end"
}, ir = { class: "km-pool-counts" }, sr = { class: "kx-rail-body" }, lr = /* @__PURE__ */ A({
  __name: "models",
  setup(e) {
    const t = sn(), { adapters: n, presets: a, profiles: s, models: o, classes: p, loading: f, saving: b, discovering: w, probing: C, error: v } = t, u = O("models"), _ = Fe(() => n.value, () => s.value), { generateModels: Y, autoSelectDefaults: W } = ln(t, _), H = O("all"), k = O("none"), E = O("create"), z = O(null), R = O(null), K = O(null), M = O({ status: "idle" }), J = O({ status: "idle" }), ce = O(""), ze = O(null), ee = O(""), te = O("");
    function it(l) {
      const m = /* @__PURE__ */ new Set();
      for (const B of o.value) for (const I of l(B) ?? []) m.add(I);
      return Array.from(m).sort();
    }
    const st = $(() => it((l) => l.capabilities)), lt = $(() => {
      const l = /* @__PURE__ */ new Set();
      for (const m of p.value) m.name && l.add(m.name);
      for (const m of o.value) for (const B of m.class ?? []) l.add(B);
      return Array.from(l).sort();
    }), he = $(() => _.adapterFor(R.value?.provider_id || z.value?.provider_id)), ye = $(() => qt(z.value, he.value)), dt = $(() => Jt(ye.value)), ct = $(() => Gt(ye.value)), ut = $(() => k.value !== "none"), ke = $(() => k.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : k.value === "provider" ? E.value === "edit" ? { title: "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: "Connect provider", icon: "tabler:plug-connected", back: !0 } : k.value === "model" ? { title: K.value?.title || K.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function G() {
      b.value || (k.value = "none", z.value = null, R.value = null, K.value = null, M.value = { status: "idle" });
    }
    function ge() {
      E.value = "create", z.value = null, R.value = null, k.value = "pick";
    }
    function pt(l) {
      z.value = l, k.value = "provider";
    }
    function bt() {
      z.value = null, k.value = "pick";
    }
    function ft(l) {
      E.value = "edit", z.value = null, R.value = l, M.value = { status: "idle" }, k.value = "provider";
    }
    async function Ve(l) {
      const m = R.value;
      if (!m) return;
      const B = l instanceof Event ? l.detail : l;
      M.value = { status: "testing" };
      const I = await t.testProfile(m.id, !1, B && typeof B == "object" ? B : void 0), ne = I.ok ? I.message : pn(I.message, I.errorType, m.provider_id).message;
      M.value = { status: I.ok ? "ok" : "fail", message: ne };
    }
    function vt(l) {
      K.value = l, k.value = "model";
    }
    async function Re(l) {
      const m = l?.detail ?? l;
      await t.saveProfile(E.value, R.value?.id || "", m) && G();
    }
    async function mt(l) {
      await t.saveCard(l) && G();
    }
    function ht(l) {
      return {
        name: l.name,
        title: l.title || l.name,
        description: l.description || "",
        provider_id: l.provider_id,
        provider_profile_id: l.provider_profile_id || void 0,
        provider_model: l.provider_model || l.name,
        capabilities: [...l.capabilities ?? []],
        classes: [...l.class ?? []],
        priority: Number(l.priority ?? 10),
        pricing: l.pricing ?? {},
        options: l.options ?? {},
        metadata: l.metadata ?? {},
        source: l.source === "registry" ? "overlay" : l.source || "overlay",
        enabled: l.enabled === !1
      };
    }
    async function yt(l) {
      await t.saveCard(ht(l));
    }
    async function kt(l) {
      ce.value = "", J.value = { status: "testing", model: l.name, message: `Probing ${l.title || l.name}` };
      const m = await t.testModel(l.name);
      J.value = {
        status: m.ok ? "ok" : "fail",
        model: l.name,
        message: m.message,
        data: m.data
      };
    }
    function gt(l) {
      J.value.model === l.name && (J.value.status !== "ok" && J.value.status !== "fail" || (ce.value = ce.value === l.name ? "" : l.name));
    }
    async function wt(l) {
      te.value = "", (await t.discover(l.id)).ok && (await t.loadClasses(), await W(!1), Y.value.length || (te.value = `${l.name} has no model for text. Agents need one: add a provider that offers it.`));
    }
    async function $t() {
      const l = await t.exportSetup();
      if (!l) return;
      const m = URL.createObjectURL(new Blob([JSON.stringify(l, null, 2)], { type: "application/json" })), B = document.createElement("a");
      B.href = m, B.download = "models-export.json", B.click(), URL.revokeObjectURL(m);
    }
    function Ne(l, m) {
      return `${l}: ${m.created.length} created, ${m.updated.length} updated, ${m.unchanged.length} unchanged`;
    }
    async function Ct(l) {
      const m = l.target, B = m.files?.[0];
      if (m.value = "", !B) return;
      ee.value = "";
      let I;
      try {
        I = JSON.parse(await B.text());
      } catch {
        v.value = `${B.name} is not valid JSON`;
        return;
      }
      const ne = await t.importSetup(I);
      ne && (ee.value = `${Ne("Providers", ne.profiles)}. ${Ne("Models", ne.cards)}.`);
    }
    async function xt(l) {
      await Ue.confirm({
        header: "Delete provider",
        message: `Remove “${l.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await t.deleteProfile(l.id);
    }
    async function St(l) {
      if (l.source === "registry") return;
      const m = l.title || l.name;
      await Ue.confirm({
        header: "Delete model",
        message: `Remove “${m}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptProps: { severity: "danger" },
        rejectProps: { severity: "secondary", outlined: !0 }
      }) && await t.deleteCard(l.name);
    }
    const we = $(() => {
      let l = 0, m = 0, B = 0;
      for (const I of o.value)
        I.source === "registry" ? l++ : I.source === "discovered" ? m++ : B++;
      return { registry: l, discovered: m, overlay: B };
    });
    return Ae(u, (l) => {
      l === "classes" && t.loadClasses();
    }), Vt(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (l, m) => (i(), c("div", ar, [
      d("div", or, [
        y(Un, {
          value: u.value,
          label: "Model sections",
          items: [
            { value: "models", label: "Models", count: r(o).length },
            { value: "classes", label: "Classes", count: r(p).length }
          ],
          "onUpdate:value": m[0] || (m[0] = (B) => u.value = B)
        }, null, 8, ["value", "items"]),
        u.value === "models" ? (i(), c("div", rr, [
          m[6] || (m[6] = d("span", { class: "km-pool-label" }, "Model pool", -1)),
          d("span", ir, [
            y(r(Z), { severity: "info" }, {
              default: S(() => [
                T(h(we.value.registry) + " built-in", 1)
              ]),
              _: 1
            }),
            y(r(Z), { severity: "success" }, {
              default: S(() => [
                T(h(we.value.discovered) + " discovered", 1)
              ]),
              _: 1
            }),
            y(r(Z), { severity: "warn" }, {
              default: S(() => [
                T(h(we.value.overlay) + " overlay", 1)
              ]),
              _: 1
            })
          ])
        ])) : g("", !0)
      ]),
      r(v) ? (i(), x(r(xe), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: m[1] || (m[1] = (B) => v.value = "")
      }, {
        default: S(() => [
          T(h(r(v)), 1)
        ]),
        _: 1
      })) : g("", !0),
      ee.value ? (i(), x(r(xe), {
        key: 1,
        class: "km-top-notice",
        onDismiss: m[2] || (m[2] = (B) => ee.value = "")
      }, {
        default: S(() => [
          T(h(ee.value), 1)
        ]),
        _: 1
      })) : g("", !0),
      te.value ? (i(), x(r(xe), {
        key: 2,
        class: "km-top-notice",
        onDismiss: m[3] || (m[3] = (B) => te.value = "")
      }, {
        default: S(() => [
          T(h(te.value), 1)
        ]),
        _: 1
      })) : g("", !0),
      r(f) && !r(o).length && !r(s).length ? (i(), x(r(dn), {
        key: 3,
        label: "Loading models…"
      })) : (i(), x(r(qn), { key: 4 }, {
        rail: S(() => [
          y(r(Yn), {
            title: "Providers",
            count: r(s).length
          }, {
            actions: S(() => [
              y(r(F), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: r(b),
                onClick: ge
              }, null, 8, ["disabled"]),
              y(r(F), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: r(f),
                spin: r(f),
                onClick: r(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              y(r(F), {
                icon: "tabler:download",
                label: "Export models",
                disabled: r(b),
                onClick: $t
              }, null, 8, ["disabled"]),
              y(r(F), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: r(b),
                onClick: m[4] || (m[4] = (B) => ze.value?.click())
              }, null, 8, ["disabled"]),
              d("input", {
                ref_key: "importInput",
                ref: ze,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: Ct
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          d("div", sr, [
            y(Ja, {
              profiles: r(s),
              adapters: r(n),
              "selected-id": H.value,
              discovering: r(w),
              busy: r(b),
              onSelect: m[5] || (m[5] = (B) => H.value = B),
              onAdd: ge,
              onEdit: ft,
              onDiscover: wt,
              onDelete: xt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          u.value === "models" ? (i(), x(So, {
            key: 0,
            "selected-profile-id": H.value,
            models: r(o),
            profiles: r(s),
            adapters: r(n),
            "probing-model": r(C),
            "probe-state": J.value,
            "probe-details-model": ce.value,
            busy: r(b),
            onEdit: vt,
            onDelete: St,
            onProbe: kt,
            onToggleProbeDetails: gt,
            onToggleEnabled: yt,
            onAdd: ge
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), x(No, {
            key: 1,
            classes: r(p)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      y(r(Da), {
        open: ut.value,
        title: ke.value.title,
        icon: ke.value.icon,
        back: ke.value.back,
        onClose: G,
        onBack: bt
      }, {
        default: S(() => [
          k.value === "pick" ? (i(), x(nr, {
            key: 0,
            presets: r(a),
            onPick: pt
          }, null, 8, ["presets"])) : k.value === "provider" && ct.value ? (i(), x(Qt, {
            key: 1,
            "spec-key": dt.value,
            mode: E.value,
            adapter: he.value || void 0,
            preset: z.value || void 0,
            profile: R.value,
            saving: r(b),
            "test-state": M.value,
            onSave: Re,
            onCancel: G,
            onTest: Ve
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : k.value === "provider" ? (i(), x(cn, {
            key: 2,
            tag: ye.value,
            mode: E.value,
            adapter: he.value || void 0,
            preset: z.value || void 0,
            profile: R.value,
            saving: r(b),
            "test-state": M.value,
            onSave: Re,
            onCancel: G,
            onTest: Ve
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : k.value === "model" ? (i(), x(un, {
            key: 3,
            model: K.value,
            profiles: r(s),
            saving: r(b),
            "capability-options": st.value,
            "class-options": lt.value,
            onSave: mt,
            onCancel: G
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : g("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), vr = {
  rootComponent: lr,
  plugins: [Rt]
};
export {
  vr as mountConfig
};
//# sourceMappingURL=lazy-mount-CuIkqhhF.js.map
