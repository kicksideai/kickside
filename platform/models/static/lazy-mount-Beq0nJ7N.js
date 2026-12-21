import { B as Q, R as He, s as se, f as be, k as wt, b as G, Q as le, z as pe, a as We, c as ye, T as $t, C as Ct, K as de, v as St, V as Fe, L as xt, d as ee, e as Tt, U as Bt, I as ze, g as Lt, h as _t, r as Ze, i as Pt, j as Et, x as ke, m as At, u as Ot, P as It } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as B, resolveDirective as Te, withDirectives as U, openBlock as r, createBlock as S, resolveDynamicComponent as ne, withCtx as x, renderSlot as A, normalizeClass as V, createElementBlock as d, createElementVNode as l, createCommentVNode as w, defineComponent as O, unref as i, createVNode as h, Fragment as j, renderList as H, createTextVNode as _, toDisplayString as m, getCurrentInstance as Dt, computed as C, createSlots as qe, resolveComponent as Ve, Transition as Ft, normalizeStyle as zt, ref as D, onMounted as Vt, onBeforeUnmount as Rt, watch as Be, nextTick as Nt, reactive as jt, toRef as Kt } from "vue";
import { host as Re } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as Le, _ as _e, a as Pe, e as Mt, b as Ut, i as Ht, c as Wt } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as Zt, p as qt, h as Jt, a as Gt, b as Qt, m as Ee, o as Xt, c as Yt, d as en, f as ce, _ as ue, i as Ne, e as je, u as tn, g as Ke, j as nn, k as an, l as on, n as rn } from "./useModelsApi-BcU-aJ7Q.js";
var sn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, ln = Q.extend({
  name: "tab",
  classes: sn
}), dn = {
  name: "BaseTab",
  extends: se,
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
}, Je = {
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
      return a ? le(a, "data-p-disabled") || le(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : pe(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? le(a, "data-p-disabled") || le(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : pe(a, '[data-pc-name="tab"]') : null;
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
      G(n), this.scrollInView(n);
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
      return wt((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return be({
        active: this.active
      });
    }
  },
  directives: {
    ripple: He
  }
};
function cn(e, t, n, a, s, o) {
  var u = Te("ripple");
  return e.asChild ? A(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: V(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : U((r(), S(ne(e.as), B({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: x(function() {
      return [A(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[u]]);
}
Je.render = cn;
var Ge = {
  name: "ChevronLeftIcon",
  extends: We
};
function un(e) {
  return vn(e) || fn(e) || bn(e) || pn();
}
function pn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function bn(e, t) {
  if (e) {
    if (typeof e == "string") return Ce(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ce(e, t) : void 0;
  }
}
function fn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function vn(e) {
  if (Array.isArray(e)) return Ce(e);
}
function Ce(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function mn(e, t, n, a, s, o) {
  return r(), d("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), un(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Ge.render = mn;
var Qe = {
  name: "ChevronRightIcon",
  extends: We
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
    if (typeof e == "string") return Se(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0;
  }
}
function gn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function wn(e) {
  if (Array.isArray(e)) return Se(e);
}
function Se(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function $n(e, t, n, a, s, o) {
  return r(), d("svg", B({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), hn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = $n;
var Cn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Sn = Q.extend({
  name: "tablist",
  classes: Cn
}), xn = {
  name: "BaseTabList",
  extends: se,
  props: {},
  style: Sn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Xe = {
  name: "TabList",
  extends: xn,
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ye(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s - o, f = Math.max(u, 0);
      t.scrollLeft = Fe(t) ? -1 * f : f;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ye(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, u = s + o, f = t.scrollWidth - a, p = Math.min(u, f);
      t.scrollLeft = Fe(t) ? -1 * p : p;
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
      var n = this.$refs.content, a = pe(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var o = pe(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = Ct(o) + "px", a.style.top = de(o).top - de(s).top + "px") : (a.style.width = St(o) + "px", a.style.left = de(o).left - de(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, u = a.scrollHeight, f = a.offsetWidth, p = a.offsetHeight, g = Math.abs(a.scrollLeft), T = [ye(a), $t(a)], v = T[0], b = T[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= p && parseInt(s) !== u - b) : (this.isPrevButtonEnabled = g !== 0, this.isNextButtonEnabled = n.offsetWidth >= f && parseInt(g) !== o - v);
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
      return be({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Ge,
    ChevronRightIcon: Qe
  },
  directives: {
    ripple: He
  }
}, Tn = ["data-p"], Bn = ["aria-label", "tabindex"], Ln = ["data-p"], _n = ["aria-orientation"], Pn = ["aria-label", "tabindex"];
function En(e, t, n, a, s, o) {
  var u = Te("ripple");
  return r(), d("div", B({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? U((r(), d("button", B({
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
  }), [(r(), S(ne(o.templates.previcon || "ChevronLeftIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Bn)), [[u]]) : w("", !0), l("div", B({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [l("div", B({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [A(e.$slots, "default"), l("span", B({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, _n)], 16, Ln), o.showNavigators && s.isNextButtonEnabled ? U((r(), d("button", B({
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
  }), [(r(), S(ne(o.templates.nexticon || "ChevronRightIcon"), B({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Pn)), [[u]]) : w("", !0)], 16, Tn);
}
Xe.render = En;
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
`, On = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, In = Q.extend({
  name: "tabs",
  style: An,
  classes: On
}), Dn = {
  name: "BaseTabs",
  extends: se,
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
}, Ye = {
  name: "Tabs",
  extends: Dn,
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
function Fn(e, t, n, a, s, o) {
  return r(), d("div", B({
    class: e.cx("root")
  }, e.ptmi("root")), [A(e.$slots, "default")], 16);
}
Ye.render = Fn;
const zn = {
  key: 0,
  class: "kx-system-tab-count"
}, Vn = /* @__PURE__ */ O({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (r(), S(i(Ye), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: x(() => [
        h(i(Xe), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: x(() => [
            (r(!0), d(j, null, H(e.items, (a) => (r(), S(i(Je), B({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: x(() => [
                _(m(a.label), 1),
                a.count !== void 0 ? (r(), d("b", zn, m(a.count), 1)) : w("", !0)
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
}), Rn = { class: "kx-shell" }, Nn = { class: "kx-rail" }, jn = { class: "kx-main" }, Kn = /* @__PURE__ */ O({
  __name: "Shell",
  setup(e) {
    return (t, n) => (r(), d("div", Rn, [
      l("aside", Nn, [
        A(t.$slots, "rail")
      ]),
      l("main", jn, [
        A(t.$slots, "default")
      ])
    ]));
  }
}), Mn = { class: "kx-railhead" }, Un = { class: "kx-railhead-title" }, Hn = { key: 0 }, Wn = { class: "kx-railhead-acts" }, Zn = /* @__PURE__ */ O({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (r(), d("div", Mn, [
      l("span", Un, [
        _(m(e.title), 1),
        e.count !== void 0 ? (r(), d("b", Hn, m(e.count), 1)) : w("", !0)
      ]),
      l("div", Wn, [
        A(t.$slots, "actions")
      ])
    ]));
  }
}), z = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Dt(), o = C(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), u = C(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), f = C(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (p, g) => (r(), S(i(Le), {
      severity: u.value,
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
      onClick: g[0] || (g[0] = (T) => a("click"))
    }, {
      icon: x(() => [
        h(i(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), qn = { class: "km-search" }, Jn = ["value", "placeholder"], Gn = /* @__PURE__ */ O({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (r(), d("div", qn, [
      h(i(F), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "km-search-input",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (o) => n("update:modelValue", o.target.value))
      }, null, 40, Jn),
      e.modelValue ? (r(), d("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (o) => n("update:modelValue", ""))
      }, [
        h(i(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : w("", !0)
    ]));
  }
});
var Qn = `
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
`, Xn = {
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
}, Yn = Q.extend({
  name: "tag",
  style: Qn,
  classes: Xn
}), ea = {
  name: "BaseTag",
  extends: se,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Yn,
  provide: function() {
    return {
      $pcTag: this,
      $parentInstance: this
    };
  }
};
function ae(e) {
  "@babel/helpers - typeof";
  return ae = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, ae(e);
}
function ta(e, t, n) {
  return (t = na(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function na(e) {
  var t = aa(e, "string");
  return ae(t) == "symbol" ? t : t + "";
}
function aa(e, t) {
  if (ae(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ae(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var et = {
  name: "Tag",
  extends: ea,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return be(ta({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, oa = ["data-p"];
function ia(e, t, n, a, s, o) {
  return r(), d("span", B({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (r(), S(ne(e.$slots.icon), B({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (r(), d("span", B({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : w("", !0), e.value != null || e.$slots.default ? A(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", B({
      class: e.cx("label")
    }, e.ptm("label")), m(e.value), 17)];
  }) : w("", !0)], 16, oa);
}
et.render = ia;
const ra = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, q = /* @__PURE__ */ O({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (r(), S(i(et), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: x(() => [
        e.dot ? (r(), d("span", ra)) : e.icon ? (r(), S(i(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : w("", !0),
        A(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), sa = ["role"], la = { class: "kx-empty-title" }, da = {
  key: 0,
  class: "kx-empty-sub"
}, xe = /* @__PURE__ */ O({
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
    return (t, n) => (r(), d("div", {
      class: "kx-empty",
      role: e.tone === "error" ? "alert" : void 0
    }, [
      l("div", {
        class: V(["kx-empty-ico", e.tone])
      }, [
        h(i(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", la, m(e.title), 1),
      e.hint || t.$slots.hint ? (r(), d("p", da, [
        A(t.$slots, "hint", {}, () => [
          _(m(e.hint), 1)
        ])
      ])) : w("", !0),
      e.cta ? (r(), S(i(Le), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, qe({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: x(({ class: a }) => [
            h(i(F), {
              icon: e.ctaIcon,
              class: V(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : w("", !0)
    ], 8, sa));
  }
});
var ca = Q.extend({
  name: "focustrap-directive"
}), ua = Tt.extend({
  style: ca
});
function oe(e) {
  "@babel/helpers - typeof";
  return oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, oe(e);
}
function Me(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    t && (a = a.filter(function(s) {
      return Object.getOwnPropertyDescriptor(e, s).enumerable;
    })), n.push.apply(n, a);
  }
  return n;
}
function Ue(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Me(Object(n), !0).forEach(function(a) {
      pa(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Me(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function pa(e, t, n) {
  return (t = ba(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ba(e) {
  var t = fa(e, "string");
  return oe(t) == "symbol" ? t : t + "";
}
function fa(e, t) {
  if (oe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (oe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var va = ua.extend("focustrap", {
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
      var a = this, s = n.value || {}, o = s.onFocusIn, u = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(f) {
        f.forEach(function(p) {
          if (p.type === "childList" && !t.contains(document.activeElement)) {
            var g = function(v) {
              var b = ze(v) ? ze(v, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? v : ee(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ee(v);
              return Lt(b) ? b : v.nextSibling && g(v.nextSibling);
            };
            G(g(p.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(f) {
        return o && o(f);
      }, t.$_pfocustrap_focusoutlistener = function(f) {
        return u && u(f);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Ue(Ue({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, u = a.firstFocusableSelector, f = u === void 0 ? "" : u, p = a.autoFocus, g = p === void 0 ? !1 : p, T = ee(t, "[autofocus]".concat(this.getComputedSelector(o)));
      g && !T && (T = ee(t, this.getComputedSelector(f))), G(T);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ee(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      G(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? xt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      G(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, u = o === void 0 ? 0 : o, f = s.firstFocusableSelector, p = f === void 0 ? "" : f, g = s.lastFocusableSelector, T = g === void 0 ? "" : g, v = function(P) {
        return Bt("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: u,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: P?.bind(a)
        });
      }, b = v(this.onFirstHiddenElementFocus), y = v(this.onLastHiddenElementFocus);
      b.$_pfocustrap_lasthiddenfocusableelement = y, b.$_pfocustrap_focusableselector = p, b.setAttribute("data-pc-section", "firstfocusableelement"), y.$_pfocustrap_firsthiddenfocusableelement = b, y.$_pfocustrap_focusableselector = T, y.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(b), t.append(y);
    }
  }
});
function ma() {
  Pt({
    variableName: Ze("scrollbar.width").name
  });
}
function ha() {
  _t({
    variableName: Ze("scrollbar.width").name
  });
}
var ya = `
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
`, ka = {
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
}, ga = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], o = s.find(function(u) {
      return u === a.position;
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
}, wa = Q.extend({
  name: "drawer",
  style: ya,
  classes: ga,
  inlineStyles: ka
}), $a = {
  name: "BaseDrawer",
  extends: se,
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
  style: wa,
  provide: function() {
    return {
      $pcDrawer: this,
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
function ge(e, t, n) {
  return (t = Ca(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ca(e) {
  var t = Sa(e, "string");
  return ie(t) == "symbol" ? t : t + "";
}
function Sa(e, t) {
  if (ie(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ie(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "Drawer",
  extends: $a,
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
      this.modal && !this.isUnstyled && At(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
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
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && G(n);
    },
    enableDocumentSettings: function() {
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && ma();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && ha();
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
      return be(ge(ge(ge({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: va
  },
  components: {
    Button: Le,
    Portal: Et,
    TimesIcon: Zt
  }
}, xa = ["data-p"], Ta = ["role", "aria-modal", "data-p"];
function Ba(e, t, n, a, s, o) {
  var u = Ve("Button"), f = Ve("Portal"), p = Te("focustrap");
  return r(), S(f, null, {
    default: x(function() {
      return [s.containerVisible ? (r(), d("div", B({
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
      }, e.ptm("mask")), [h(Ft, B({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: x(function() {
          return [e.visible ? U((r(), d("div", B({
            key: 0,
            ref: o.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": o.dataP
          }, e.ptmi("root")), [e.$slots.container ? A(e.$slots, "container", {
            key: 0,
            closeCallback: o.hide
          }) : (r(), d(j, {
            key: 1
          }, [l("div", B({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [A(e.$slots, "header", {
            class: V(e.cx("title"))
          }, function() {
            return [e.header ? (r(), d("div", B({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), m(e.header), 17)) : w("", !0)];
          }), e.showCloseIcon ? A(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [h(u, B({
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
              icon: x(function(g) {
                return [A(e.$slots, "closeicon", {}, function() {
                  return [(r(), S(ne(e.closeIcon ? "span" : "TimesIcon"), B({
                    class: [e.closeIcon, g.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : w("", !0)], 16), l("div", B({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [A(e.$slots, "default")], 16), e.$slots.footer ? (r(), d("div", B({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [A(e.$slots, "footer")], 16)) : w("", !0)], 64))], 16, Ta)), [[p]]) : w("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, xa)) : w("", !0)];
    }),
    _: 3
  });
}
tt.render = Ba;
const La = { class: "km-drawer-title" }, _a = /* @__PURE__ */ O({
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
    const n = e, a = t, s = C(() => n.wide ? "min(720px, calc(100vw - 36px))" : "min(560px, calc(100vw - 36px))");
    function o(u) {
      u || a("close");
    }
    return (u, f) => (r(), S(i(tt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: zt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, qe({
      header: x(() => [
        e.back ? (r(), S(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: f[0] || (f[0] = (p) => a("back"))
        })) : w("", !0),
        l("span", La, [
          e.icon ? (r(), S(i(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : w("", !0),
          _(m(e.title), 1)
        ])
      ]),
      default: x(() => [
        A(u.$slots, "default")
      ]),
      _: 2
    }, [
      u.$slots.footer ? {
        name: "footer",
        fn: x(() => [
          A(u.$slots, "footer")
        ]),
        key: "0"
      } : void 0
    ]), 1032, ["visible", "style", "aria-label"]));
  }
}), te = "data-kx-cut-title";
function Pa(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function we(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && Pa(e))
    e.hasAttribute(te) || e.setAttribute(te, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(te)) {
    const a = e.getAttribute(te) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(te);
  }
}
const re = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => we(e, n.text)), n.observer.observe(e)), we(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), we(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function Ea(e) {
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
function Aa(e) {
  const t = Ea(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Oa = ["title"], Ia = { class: "km-prow-text" }, Da = { class: "km-prow-name" }, Fa = ["title"], za = { class: "km-prow-sub" }, Va = { class: "km-prow-acts" }, Ra = {
  key: 0,
  class: "km-prow-msg"
}, Na = /* @__PURE__ */ O({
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
    const n = e, a = t, s = C(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const o = Aa(n.profile.last_discovered_at);
      return o ? `Discover models (last ${o})` : "Discover models";
    });
    return (o, u) => (r(), d("div", {
      class: V(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: i(qt)(e.profile),
        onClick: u[0] || (u[0] = (f) => a("select"))
      }, [
        h(i(_e), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Ia, [
          l("span", Da, [
            l("span", null, m(e.profile.name), 1),
            i(Jt)(e.profile) ? (r(), S(i(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : w("", !0),
            l("span", {
              class: V(["km-prow-dot", i(Qt)(e.profile.status)]),
              title: i(Gt)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, Fa)
          ]),
          l("span", za, m(e.adapterTitle), 1)
        ]),
        e.profile.enabled ? w("", !0) : (r(), S(i(q), {
          key: 0,
          severity: "warn"
        }, {
          default: x(() => [...u[4] || (u[4] = [
            _("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Oa),
      l("div", Va, [
        h(i(z), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (f) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        h(i(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (f) => a("edit"))
        }, null, 8, ["disabled"]),
        h(i(z), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: u[3] || (u[3] = (f) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? U((r(), d("div", Ra, [
        _(m(e.profile.message), 1)
      ])), [
        [i(re)]
      ]) : w("", !0)
    ], 2));
  }
}), ja = { class: "km-plist" }, Ka = {
  key: 0,
  class: "km-plist-empty"
}, Ma = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles);
    return (o, u) => (r(), d("div", ja, [
      l("button", {
        class: V(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: u[0] || (u[0] = (f) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? w("", !0) : (r(), d("div", Ka, [
        u[3] || (u[3] = l("p", null, "No providers connected.", -1)),
        h(i(Pe), {
          small: "",
          icon: "tabler:plus",
          onClick: u[1] || (u[1] = (f) => a("add"))
        }, {
          default: x(() => [...u[2] || (u[2] = [
            _("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (r(!0), d(j, null, H(e.profiles, (f) => (r(), S(Na, {
        key: f.id,
        profile: f,
        "provider-icon": i(s).providerIcon(f.provider_id, f.id),
        "adapter-title": i(s).adapterTitle(f.provider_id),
        selected: e.selectedId === f.id,
        discoverable: i(s).isDiscoverable(f),
        discovering: e.discovering === f.id,
        busy: e.busy,
        onSelect: (p) => a("select", f.id),
        onEdit: (p) => a("edit", f),
        onDiscover: (p) => a("discover", f),
        onDelete: (p) => a("delete", f)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ua = ["title"], Ha = 44, Wa = /* @__PURE__ */ O({
  __name: "ChipLine",
  props: {
    items: {},
    chipClass: {}
  },
  setup(e) {
    const t = e, n = D(null), a = D(t.items.length);
    let s = null, o = !1;
    async function u() {
      const f = n.value;
      if (!f || o) return;
      o = !0, a.value = t.items.length, await Nt();
      const p = Array.from(f.querySelectorAll("[data-chip]")), g = f.clientWidth, T = (b) => b.offsetLeft + b.offsetWidth - p[0].offsetLeft;
      let v = p.length;
      if (p.length && T(p[p.length - 1]) > g) {
        v = 0;
        for (const b of p) {
          if (T(b) > g - Ha) break;
          v++;
        }
      }
      a.value = v, o = !1;
    }
    return Vt(() => {
      typeof ResizeObserver < "u" && n.value && (s = new ResizeObserver(() => {
        u();
      }), s.observe(n.value)), u();
    }), Rt(() => s?.disconnect()), Be(() => t.items, () => {
      u();
    }), (f, p) => (r(), d("div", {
      ref_key: "line",
      ref: n,
      class: "kx-chipline"
    }, [
      (r(!0), d(j, null, H(e.items.slice(0, a.value), (g, T) => (r(), d("span", {
        key: T,
        "data-chip": "",
        class: V(e.chipClass)
      }, m(g), 3))), 128)),
      a.value < e.items.length ? (r(), d("span", {
        key: 0,
        class: V(["kx-chipline-more", e.chipClass]),
        title: e.items.slice(a.value).join(", ")
      }, "+" + m(e.items.length - a.value), 11, Ua)) : w("", !0)
    ], 512));
  }
}), Za = { class: "km-mrow-id" }, qa = { class: "km-mrow-title" }, Ja = { class: "km-mrow-title-text" }, Ga = { class: "km-mrow-sub" }, Qa = { class: "km-mrow-prov" }, Xa = { class: "km-mrow-mono" }, Ya = { class: "km-mrow-limits" }, eo = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, to = { class: "km-mrow-acts" }, no = { class: "km-mrow-probe-head" }, ao = { class: "km-mrow-probe-msg" }, oo = {
  key: 0,
  class: "km-probe-time"
}, io = {
  key: 0,
  class: "km-mrow-probe-body"
}, ro = {
  key: 0,
  class: "km-probe-tokens"
}, so = {
  key: 1,
  class: "km-probe-out"
}, lo = {
  key: 2,
  class: "km-probe-out"
}, co = /* @__PURE__ */ O({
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
    const n = e, a = t, s = C(() => n.model.capabilities ?? []), o = C(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Xt(n.model, "reasoning_model_request") === "true"), u = C(() => [.../* @__PURE__ */ new Set([
      ...n.model.class ?? [],
      ...o.value ? ["reasoning"] : [],
      ...s.value
    ])]), f = C(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), p = C(() => n.probeState?.model === n.model.name ? n.probeState : null), g = C(() => p.value?.status || "idle"), T = C(() => g.value === "ok" || g.value === "fail"), v = C(() => g.value === "ok" ? "tabler:circle-check" : g.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), b = C(() => {
      if (g.value === "ok") return "success";
      if (g.value === "fail") return "danger";
    }), y = C(() => n.probing ? `Checking ${n.model.title || n.model.name}` : g.value === "ok" ? "Model check succeeded. View details" : g.value === "fail" ? "Model check failed. View details" : "Run model check"), I = C(() => {
      const R = p.value?.data?.tokens;
      if (!R) return [];
      const $ = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], E = /* @__PURE__ */ new Set(), W = [], M = (N) => {
        const Z = R[N];
        typeof Z == "number" && Z > 0 && !E.has(N) && (E.add(N), W.push({ label: N.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: Z }));
      };
      return $.forEach(M), Object.keys(R).forEach(M), W;
    });
    function P() {
      T.value ? a("toggle-probe-details") : a("probe");
    }
    return (R, $) => (r(), d("div", {
      class: V(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      h(i(_e), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", Za, [
        l("div", qa, [
          U((r(), d("span", Ja, [
            _(m(e.model.title || e.model.name), 1)
          ])), [
            [i(re)]
          ]),
          h(i(q), {
            severity: i(Yt)(e.model.source)
          }, {
            default: x(() => [
              _(m(i(en)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (r(), S(i(q), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: x(() => [...$[4] || ($[4] = [
              _("disabled", -1)
            ])]),
            _: 1
          })) : w("", !0)
        ]),
        U((r(), d("div", Ga, [
          l("span", Qa, m(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (r(), d(j, { key: 0 }, [
            _(" · " + m(e.profileTitle), 1)
          ], 64)) : w("", !0),
          l("span", Xa, " · " + m(e.model.name), 1)
        ])), [
          [i(re)]
        ])
      ]),
      h(Wa, {
        class: "km-mrow-tags",
        items: u.value,
        "chip-class": "kx-tag-sm km-mrow-tag"
      }, null, 8, ["items"]),
      l("div", Ya, [
        l("span", null, [
          l("b", null, m(i(ce)(e.model.max_tokens)), 1),
          $[5] || ($[5] = _(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(i(ce)(e.model.output_tokens)), 1),
          $[6] || ($[6] = _(" out", -1))
        ])
      ]),
      l("div", eo, [
        l("span", null, [
          l("b", null, m(i(ce)(e.model.max_tokens)), 1),
          $[7] || ($[7] = _(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(i(ce)(e.model.output_tokens)), 1),
          $[8] || ($[8] = _(" out", -1))
        ])
      ]),
      l("div", to, [
        f.value ? (r(), S(i(z), {
          key: 0,
          icon: v.value,
          label: y.value,
          size: "sm",
          variant: "bordered",
          severity: b.value,
          active: T.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !T.value && e.busy,
          onClick: P
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : w("", !0),
        h(i(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: $[0] || ($[0] = (E) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        h(i(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: $[1] || ($[1] = (E) => a("edit"))
        }),
        e.model.source !== "registry" ? (r(), S(i(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: $[2] || ($[2] = (E) => a("delete"))
        })) : w("", !0)
      ]),
      e.probeDetailsOpen && T.value ? (r(), d("div", {
        key: 0,
        class: V(["km-mrow-probe", g.value])
      }, [
        l("div", no, [
          h(i(F), {
            icon: g.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", ao, m(g.value === "ok" ? "Model works" : "Model check failed"), 1),
          p.value?.data && p.value.data.elapsed_ms != null ? (r(), d("span", oo, m(p.value.data.elapsed_ms) + " ms", 1)) : w("", !0),
          h(i(Pe), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: $[3] || ($[3] = (E) => a("probe"))
          }, {
            default: x(() => [...$[9] || ($[9] = [
              _(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        p.value?.data ? (r(), d("div", io, [
          I.value.length ? (r(), d("div", ro, [
            $[10] || ($[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (r(!0), d(j, null, H(I.value, (E) => (r(), d("span", {
              key: E.label,
              class: "km-probe-tok"
            }, [
              l("b", null, m(E.value), 1),
              _(" " + m(E.label), 1)
            ]))), 128))
          ])) : w("", !0),
          p.value.data.output ? (r(), d("div", so, [
            $[11] || ($[11] = l("span", null, "Output", -1)),
            l("pre", null, m(p.value.data.output), 1)
          ])) : w("", !0),
          p.value.data.error ? (r(), d("div", lo, [
            $[12] || ($[12] = l("span", null, "Error", -1)),
            l("pre", null, m(p.value.data.error), 1)
          ])) : w("", !0)
        ])) : w("", !0)
      ], 2)) : w("", !0)
    ], 2));
  }
}), $e = 120;
function uo(e) {
  const t = jt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: $e
  }), n = C(() => {
    const v = /* @__PURE__ */ new Set();
    for (const b of e.value) for (const y of b.capabilities ?? []) v.add(y);
    return Array.from(v).sort();
  }), a = C(() => {
    const v = /* @__PURE__ */ new Set();
    for (const b of e.value) for (const y of b.class ?? []) v.add(y);
    return Array.from(v).sort();
  }), s = C(() => {
    const v = /* @__PURE__ */ new Set();
    for (const b of e.value) b.provider_id && v.add(b.provider_id);
    return Array.from(v).sort();
  }), o = C(() => {
    const v = t.search.trim().toLowerCase();
    return e.value.filter((b) => t.source !== "all" && b.source !== t.source || t.capability !== "all" && !(b.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(b.class ?? []).includes(t.klass) || t.profile !== "all" && (b.provider_profile_id || "") !== t.profile || t.provider !== "all" && (b.provider_id || "") !== t.provider ? !1 : v ? [
      b.name,
      b.title,
      b.provider_model,
      b.provider_id,
      b.provider_profile_id,
      ...b.capabilities ?? [],
      ...b.class ?? []
    ].filter(Boolean).some((y) => String(y).toLowerCase().includes(v)) : !0);
  }), u = C(() => o.value.slice(0, t.limit)), f = C(() => u.value.length < o.value.length), p = C(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function g() {
    t.limit += $e;
  }
  function T() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = $e;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: u,
    hasMore: f,
    activeCount: p,
    more: g,
    reset: T
  };
}
const po = { class: "km-pool kx-system-pane" }, bo = { class: "km-pool-head kx-system-tools" }, fo = { class: "km-pool-head-top" }, vo = { class: "km-pool-title" }, mo = { class: "km-pool-counts" }, ho = { class: "km-pool-filters" }, yo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, ko = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, go = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, wo = {
  key: 0,
  class: "km-pool-more"
}, $o = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles), o = uo(Kt(n, "models")), u = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], f = C(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((v) => ({ label: s.adapterTitle(v), value: v }))
    ]), p = C(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((v) => ({ label: v, value: v }))
    ]), g = C(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((v) => ({ label: v, value: v }))
    ]), T = C(() => {
      let v = 0, b = 0, y = 0;
      for (const I of n.models)
        I.source === "registry" ? v++ : I.source === "discovered" ? b++ : y++;
      return { registry: v, discovered: b, overlay: y };
    });
    return Be(() => n.selectedProfileId, (v) => {
      o.state.profile = v || "all";
    }, { immediate: !0 }), (v, b) => (r(), d("div", po, [
      l("header", bo, [
        l("div", fo, [
          l("div", vo, [
            b[7] || (b[7] = l("span", null, "Model pool", -1)),
            l("span", mo, [
              h(i(q), { severity: "info" }, {
                default: x(() => [
                  _(m(T.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              h(i(q), { severity: "success" }, {
                default: x(() => [
                  _(m(T.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              h(i(q), { severity: "warn" }, {
                default: x(() => [
                  _(m(T.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          h(i(Gn), {
            modelValue: i(o).state.search,
            "onUpdate:modelValue": b[0] || (b[0] = (y) => i(o).state.search = y),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", ho, [
          h(i(ue), {
            modelValue: i(o).state.source,
            "onUpdate:modelValue": b[1] || (b[1] = (y) => i(o).state.source = y),
            options: u,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          h(i(ue), {
            modelValue: i(o).state.provider,
            "onUpdate:modelValue": b[2] || (b[2] = (y) => i(o).state.provider = y),
            options: f.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          h(i(ue), {
            modelValue: i(o).state.capability,
            "onUpdate:modelValue": b[3] || (b[3] = (y) => i(o).state.capability = y),
            options: p.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          h(i(ue), {
            modelValue: i(o).state.klass,
            "onUpdate:modelValue": b[4] || (b[4] = (y) => i(o).state.klass = y),
            options: g.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          i(o).activeCount.value ? (r(), S(i(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: b[5] || (b[5] = (y) => i(o).reset())
          })) : w("", !0)
        ])
      ]),
      e.models.length ? i(o).filtered.value.length ? (r(), d("div", go, [
        b[8] || (b[8] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (r(!0), d(j, null, H(i(o).visible.value, (y) => (r(), S(co, {
          key: y.name,
          model: y,
          "provider-icon": i(s).providerIcon(y.provider_id, y.provider_profile_id),
          "provider-title": i(s).adapterTitle(y.provider_id),
          "profile-title": i(s).profileTitle(y.provider_profile_id),
          probing: e.probingModel === y.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === y.name,
          busy: e.busy,
          onEdit: (I) => a("edit", y),
          onDelete: (I) => a("delete", y),
          onProbe: (I) => a("probe", y),
          onToggleProbeDetails: (I) => a("toggle-probe-details", y),
          onToggleEnabled: (I) => a("toggle-enabled", y)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        i(o).hasMore.value ? (r(), d("div", wo, [
          h(i(Pe), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: b[6] || (b[6] = (y) => i(o).more())
          }, {
            default: x(() => [
              _(" Show more (" + m(i(o).filtered.value.length - i(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : w("", !0)
      ])) : (r(), d("div", ko, [
        h(i(xe), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (r(), d("div", yo, [
        h(i(xe), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), Co = { class: "km-classes kx-system-pane" }, So = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, xo = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, To = { class: "km-class-head" }, Bo = { class: "km-class-head-text" }, Lo = { class: "km-class-title" }, _o = {
  key: 0,
  class: "km-class-desc"
}, Po = { class: "km-class-meta" }, Eo = { class: "km-class-count" }, Ao = {
  key: 0,
  class: "km-class-members"
}, Oo = {
  key: 1,
  class: "km-class-rank"
}, Io = { class: "km-class-member-name" }, Do = { class: "km-class-member-pri" }, Fo = {
  key: 1,
  class: "km-class-empty"
}, zo = /* @__PURE__ */ O({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (r(), d("div", Co, [
      e.classes.length ? (r(), d("div", xo, [
        (r(!0), d(j, null, H(e.classes, (a) => (r(), d("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", To, [
            h(i(_e), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", Bo, [
              l("div", Lo, m(a.title || a.name), 1),
              a.description ? (r(), d("div", _o, m(a.description), 1)) : w("", !0)
            ]),
            l("div", Po, [
              l("span", Eo, m(a.models.length) + " model" + m(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (r(), d("div", Ao, [
            (r(!0), d(j, null, H(a.models, (s, o) => (r(), d("div", {
              key: s.name,
              class: V(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (r(), S(i(q), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: x(() => [...n[0] || (n[0] = [
                  _("active", -1)
                ])]),
                _: 1
              })) : (r(), d("span", Oo, m(o + 1), 1)),
              l("span", Io, m(s.title || s.name), 1),
              l("span", Do, "priority " + m(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (r(), d("div", Fo, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (r(), d("div", So, [
        h(i(xe), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Vo = { class: "km-picker" }, Ro = {
  key: 0,
  class: "km-picker-sec"
}, No = { class: "km-picker-list" }, jo = ["onClick"], Ko = { class: "km-picker-ico" }, Mo = { class: "km-picker-body" }, Uo = { class: "km-picker-name" }, Ho = { class: "km-picker-desc" }, Wo = {
  key: 1,
  class: "km-picker-sec"
}, Zo = { class: "km-picker-list" }, qo = ["onClick"], Jo = { class: "km-picker-ico" }, Go = { class: "km-picker-body" }, Qo = { class: "km-picker-name" }, Xo = { class: "km-picker-desc" }, Yo = /* @__PURE__ */ O({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = C(() => n.presets.filter((u) => !Ne(u))), o = C(() => n.presets.filter(Ne));
    return (u, f) => (r(), d("div", Vo, [
      s.value.length ? (r(), d("section", Ro, [
        f[0] || (f[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", No, [
          (r(!0), d(j, null, H(s.value, (p) => (r(), d("button", {
            key: p.id,
            class: "km-picker-item",
            onClick: (g) => a("pick", p)
          }, [
            l("span", Ko, [
              h(i(F), {
                icon: i(je)(p),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Mo, [
              l("span", Uo, m(p.title), 1),
              U((r(), d("span", Ho, [
                _(m(p.description), 1)
              ])), [
                [i(re)]
              ])
            ]),
            h(i(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, jo))), 128))
        ])
      ])) : w("", !0),
      o.value.length ? (r(), d("section", Wo, [
        f[1] || (f[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Zo, [
          (r(!0), d(j, null, H(o.value, (p) => (r(), d("button", {
            key: p.id,
            class: "km-picker-item",
            onClick: (g) => a("pick", p)
          }, [
            l("span", Jo, [
              h(i(F), {
                icon: i(je)(p),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Go, [
              l("span", Qo, m(p.title), 1),
              U((r(), d("span", Xo, [
                _(m(p.config?.base_url || p.description), 1)
              ])), [
                [i(re)]
              ])
            ]),
            h(i(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, qo))), 128))
        ])
      ])) : w("", !0)
    ]));
  }
}), ei = { class: "km" }, ti = { class: "kx-rail-body" }, ni = /* @__PURE__ */ O({
  __name: "models",
  setup(e) {
    const t = tn(), { adapters: n, presets: a, profiles: s, models: o, classes: u, loading: f, saving: p, discovering: g, probing: T, error: v } = t, b = D("models"), y = Ee(() => n.value, () => s.value), I = D("all"), P = D("none"), R = D("create"), $ = D(null), E = D(null), W = D(null), M = D({ status: "idle" }), N = D({ status: "idle" }), Z = D(""), Ae = D(null), X = D("");
    function nt(c) {
      const k = /* @__PURE__ */ new Set();
      for (const L of o.value) for (const K of c(L) ?? []) k.add(K);
      return Array.from(k).sort();
    }
    const at = C(() => nt((c) => c.capabilities)), ot = C(() => {
      const c = /* @__PURE__ */ new Set();
      for (const k of u.value) k.name && c.add(k.name);
      for (const k of o.value) for (const L of k.class ?? []) c.add(L);
      return Array.from(c).sort();
    }), fe = C(() => y.adapterFor(E.value?.provider_id || $.value?.provider_id)), ve = C(() => Mt($.value, fe.value)), it = C(() => Ut(ve.value)), rt = C(() => Ht(ve.value)), st = C(() => P.value !== "none"), me = C(() => P.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : P.value === "provider" ? R.value === "edit" ? { title: E.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: $.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : P.value === "model" ? { title: W.value?.title || W.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function J() {
      p.value || (P.value = "none", $.value = null, E.value = null, W.value = null, M.value = { status: "idle" });
    }
    function he() {
      R.value = "create", $.value = null, E.value = null, P.value = "pick";
    }
    function lt(c) {
      $.value = c, P.value = "provider";
    }
    function dt() {
      $.value = null, P.value = "pick";
    }
    function ct(c) {
      R.value = "edit", $.value = null, E.value = c, M.value = { status: "idle" }, P.value = "provider";
    }
    async function Oe(c) {
      const k = E.value;
      if (!k) return;
      const L = c instanceof Event ? c.detail : c;
      M.value = { status: "testing" };
      const K = await t.testProfile(k.id, !1, L && typeof L == "object" ? L : void 0), Y = K.ok ? K.message : rn(K.message, K.errorType, k.provider_id).message;
      M.value = { status: K.ok ? "ok" : "fail", message: Y };
    }
    function ut(c) {
      W.value = c, P.value = "model";
    }
    async function Ie(c) {
      const k = c?.detail ?? c;
      await t.saveProfile(R.value, E.value?.id || "", k) && J();
    }
    async function pt(c) {
      await t.saveCard(c) && J();
    }
    function bt(c) {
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
    async function ft(c) {
      await t.saveCard(bt(c));
    }
    async function vt(c) {
      Z.value = "", N.value = { status: "testing", model: c.name, message: `Probing ${c.title || c.name}` };
      const k = await t.testModel(c.name);
      N.value = {
        status: k.ok ? "ok" : "fail",
        model: c.name,
        message: k.message,
        data: k.data
      };
    }
    function mt(c) {
      N.value.model === c.name && (N.value.status !== "ok" && N.value.status !== "fail" || (Z.value = Z.value === c.name ? "" : c.name));
    }
    async function ht() {
      const c = await t.exportSetup();
      if (!c) return;
      const k = URL.createObjectURL(new Blob([JSON.stringify(c, null, 2)], { type: "application/json" })), L = document.createElement("a");
      L.href = k, L.download = "models-export.json", L.click(), URL.revokeObjectURL(k);
    }
    function De(c, k) {
      return `${c}: ${k.created.length} created, ${k.updated.length} updated, ${k.unchanged.length} unchanged`;
    }
    async function yt(c) {
      const k = c.target, L = k.files?.[0];
      if (k.value = "", !L) return;
      X.value = "";
      let K;
      try {
        K = JSON.parse(await L.text());
      } catch {
        v.value = `${L.name} is not valid JSON`;
        return;
      }
      const Y = await t.importSetup(K);
      Y && (X.value = `${De("Providers", Y.profiles)}. ${De("Models", Y.cards)}.`);
    }
    async function kt(c) {
      await Re.confirm({
        header: "Delete provider",
        message: `Remove “${c.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(c.id);
    }
    async function gt(c) {
      if (c.source === "registry") return;
      const k = c.title || c.name;
      await Re.confirm({
        header: "Delete model",
        message: `Remove “${k}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(c.name);
    }
    return Be(b, (c) => {
      c === "classes" && t.loadClasses();
    }), Ot(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (c, k) => (r(), d("div", ei, [
      h(Vn, {
        value: b.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: i(o).length },
          { value: "classes", label: "Classes", count: i(u).length }
        ],
        "onUpdate:value": k[0] || (k[0] = (L) => b.value = L)
      }, null, 8, ["value", "items"]),
      i(v) ? (r(), S(i(Ke), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: k[1] || (k[1] = (L) => v.value = "")
      }, {
        default: x(() => [
          _(m(i(v)), 1)
        ]),
        _: 1
      })) : w("", !0),
      X.value ? (r(), S(i(Ke), {
        key: 1,
        class: "km-top-notice",
        onDismiss: k[2] || (k[2] = (L) => X.value = "")
      }, {
        default: x(() => [
          _(m(X.value), 1)
        ]),
        _: 1
      })) : w("", !0),
      i(f) && !i(o).length && !i(s).length ? (r(), S(i(nn), {
        key: 2,
        label: "Loading models…"
      })) : (r(), S(i(Kn), { key: 3 }, {
        rail: x(() => [
          h(i(Zn), {
            title: "Providers",
            count: i(s).length
          }, {
            actions: x(() => [
              h(i(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: i(p),
                onClick: he
              }, null, 8, ["disabled"]),
              h(i(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: i(f),
                spin: i(f),
                onClick: i(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              h(i(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: i(p),
                onClick: ht
              }, null, 8, ["disabled"]),
              h(i(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: i(p),
                onClick: k[3] || (k[3] = (L) => Ae.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: Ae,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: yt
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", ti, [
            h(Ma, {
              profiles: i(s),
              adapters: i(n),
              "selected-id": I.value,
              discovering: i(g),
              busy: i(p),
              onSelect: k[4] || (k[4] = (L) => I.value = L),
              onAdd: he,
              onEdit: ct,
              onDiscover: k[5] || (k[5] = (L) => i(t).discover(L.id)),
              onDelete: kt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: x(() => [
          b.value === "models" ? (r(), S($o, {
            key: 0,
            "selected-profile-id": I.value,
            models: i(o),
            profiles: i(s),
            adapters: i(n),
            "probing-model": i(T),
            "probe-state": N.value,
            "probe-details-model": Z.value,
            busy: i(p),
            onEdit: ut,
            onDelete: gt,
            onProbe: vt,
            onToggleProbeDetails: mt,
            onToggleEnabled: ft,
            onAdd: he
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (r(), S(zo, {
            key: 1,
            classes: i(u)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      h(i(_a), {
        open: st.value,
        title: me.value.title,
        icon: me.value.icon,
        back: me.value.back,
        onClose: J,
        onBack: dt
      }, {
        default: x(() => [
          P.value === "pick" ? (r(), S(Yo, {
            key: 0,
            presets: i(a),
            onPick: lt
          }, null, 8, ["presets"])) : P.value === "provider" && rt.value ? (r(), S(Wt, {
            key: 1,
            "spec-key": it.value,
            mode: R.value,
            adapter: fe.value || void 0,
            preset: $.value || void 0,
            profile: E.value,
            saving: i(p),
            "test-state": M.value,
            onSave: Ie,
            onCancel: J,
            onTest: Oe
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : P.value === "provider" ? (r(), S(an, {
            key: 2,
            tag: ve.value,
            mode: R.value,
            adapter: fe.value || void 0,
            preset: $.value || void 0,
            profile: E.value,
            saving: i(p),
            "test-state": M.value,
            onSave: Ie,
            onCancel: J,
            onTest: Oe
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : P.value === "model" ? (r(), S(on, {
            key: 3,
            model: W.value,
            profiles: i(s),
            saving: i(p),
            "capability-options": at.value,
            "class-options": ot.value,
            onSave: pt,
            onCancel: J
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : w("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), di = {
  rootComponent: ni,
  plugins: [It]
};
export {
  di as mountConfig
};
//# sourceMappingURL=lazy-mount-Beq0nJ7N.js.map
