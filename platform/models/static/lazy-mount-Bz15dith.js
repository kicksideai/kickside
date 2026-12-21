import { B as X, R as He, s as le, f as fe, k as $t, b as Q, Q as de, z as be, a as We, c as ke, T as Ct, C as St, K as ce, v as xt, V as De, L as Tt, d as te, e as Bt, U as _t, I as Fe, g as Lt, h as Pt, r as Ze, i as Et, j as At, x as ge, m as It, u as Ot, P as Dt } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as _, resolveDirective as Be, withDirectives as Z, openBlock as i, createBlock as C, resolveDynamicComponent as ae, withCtx as x, renderSlot as A, normalizeClass as M, createElementBlock as c, createElementVNode as l, createCommentVNode as g, defineComponent as O, unref as o, createVNode as k, Fragment as N, renderList as K, createTextVNode as B, toDisplayString as m, getCurrentInstance as Ft, computed as $, createSlots as qe, resolveComponent as ze, Transition as zt, normalizeStyle as Vt, reactive as Nt, toRef as Rt, watch as Je, ref as V } from "vue";
import { host as Ve } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as _e, _ as Le, a as Pe, e as jt, b as Kt, i as Mt, c as Ut } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-fPIC5aAP.js";
import { s as Ht, p as Wt, h as Zt, a as qt, b as Jt, m as Ee, o as Gt, c as Qt, d as Xt, e as Yt, f as ue, _ as pe, i as Ne, g as Re, u as en, j as je, k as tn, l as nn, n as an, q as on } from "./useModelsApi-DB0329Kj.js";
var rn = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, sn = X.extend({
  name: "tab",
  classes: rn
}), ln = {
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
  style: sn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ge = {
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
      return a ? de(a, "data-p-disabled") || de(a, "data-pc-section") === "activebar" ? this.findNextTab(a) : be(a, '[data-pc-name="tab"]') : null;
    },
    findPrevTab: function(t) {
      var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, a = n ? t : t.previousElementSibling;
      return a ? de(a, "data-p-disabled") || de(a, "data-pc-section") === "activebar" ? this.findPrevTab(a) : be(a, '[data-pc-name="tab"]') : null;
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
      return $t((t = this.$pcTabs) === null || t === void 0 ? void 0 : t.d_value, this.value);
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
      return fe({
        active: this.active
      });
    }
  },
  directives: {
    ripple: He
  }
};
function dn(e, t, n, a, s, r) {
  var u = Be("ripple");
  return e.asChild ? A(e.$slots, "default", {
    key: 1,
    dataP: r.dataP,
    class: M(e.cx("root")),
    active: r.active,
    a11yAttrs: r.a11yAttrs,
    onClick: r.onClick
  }) : Z((i(), C(ae(e.as), _({
    key: 0,
    class: e.cx("root"),
    "data-p": r.dataP,
    onClick: r.onClick
  }, r.attrs), {
    default: x(function() {
      return [A(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[u]]);
}
Ge.render = dn;
var Qe = {
  name: "ChevronLeftIcon",
  extends: We
};
function cn(e) {
  return fn(e) || bn(e) || pn(e) || un();
}
function un() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pn(e, t) {
  if (e) {
    if (typeof e == "string") return Se(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0;
  }
}
function bn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function fn(e) {
  if (Array.isArray(e)) return Se(e);
}
function Se(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function vn(e, t, n, a, s, r) {
  return i(), c("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), cn(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = vn;
var Xe = {
  name: "ChevronRightIcon",
  extends: We
};
function mn(e) {
  return gn(e) || kn(e) || yn(e) || hn();
}
function hn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function yn(e, t) {
  if (e) {
    if (typeof e == "string") return xe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xe(e, t) : void 0;
  }
}
function kn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function gn(e) {
  if (Array.isArray(e)) return xe(e);
}
function xe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function wn(e, t, n, a, s, r) {
  return i(), c("svg", _({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), mn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = wn;
var $n = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, Cn = X.extend({
  name: "tablist",
  classes: $n
}), Sn = {
  name: "BaseTabList",
  extends: le,
  props: {},
  style: Cn,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ye = {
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), r = a * 0.8, u = s - r, b = Math.max(u, 0);
      t.scrollLeft = De(t) ? -1 * b : b;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), r = a * 0.8, u = s + r, b = t.scrollWidth - a, f = Math.min(u, b);
      t.scrollLeft = De(t) ? -1 * f : f;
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
      var n = this.$refs.content, a = be(n, '[data-pc-name="tab"][data-p-active="true"]');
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
        var r = be(n, '[data-pc-name="tab"][data-p-active="true"]');
        this.$pcTabs.isVertical() ? (a.style.height = St(r) + "px", a.style.top = ce(r).top - ce(s).top + "px") : (a.style.width = xt(r) + "px", a.style.left = ce(r).left - ce(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, r = a.scrollWidth, u = a.scrollHeight, b = a.offsetWidth, f = a.offsetHeight, S = Math.abs(a.scrollLeft), T = [ke(a), Ct(a)], v = T[0], p = T[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= f && parseInt(s) !== u - p) : (this.isPrevButtonEnabled = S !== 0, this.isNextButtonEnabled = n.offsetWidth >= b && parseInt(S) !== r - v);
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
      return fe({
        scrollable: this.$pcTabs.scrollable
      });
    }
  },
  components: {
    ChevronLeftIcon: Qe,
    ChevronRightIcon: Xe
  },
  directives: {
    ripple: He
  }
}, xn = ["data-p"], Tn = ["aria-label", "tabindex"], Bn = ["data-p"], _n = ["aria-orientation"], Ln = ["aria-label", "tabindex"];
function Pn(e, t, n, a, s, r) {
  var u = Be("ripple");
  return i(), c("div", _({
    ref: "list",
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [r.showNavigators && s.isPrevButtonEnabled ? Z((i(), c("button", _({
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
  }), [(i(), C(ae(r.templates.previcon || "ChevronLeftIcon"), _({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, Tn)), [[u]]) : g("", !0), l("div", _({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return r.onScroll && r.onScroll.apply(r, arguments);
    }),
    "data-p": r.dataP
  }, e.ptm("content")), [l("div", _({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": r.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [A(e.$slots, "default"), l("span", _({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, _n)], 16, Bn), r.showNavigators && s.isNextButtonEnabled ? Z((i(), c("button", _({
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
  }), [(i(), C(ae(r.templates.nexticon || "ChevronRightIcon"), _({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Ln)), [[u]]) : g("", !0)], 16, xn);
}
Ye.render = Pn;
var En = `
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
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, In = X.extend({
  name: "tabs",
  style: En,
  classes: An
}), On = {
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
  style: In,
  provide: function() {
    return {
      $pcTabs: this,
      $parentInstance: this
    };
  }
}, et = {
  name: "Tabs",
  extends: On,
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
function Dn(e, t, n, a, s, r) {
  return i(), c("div", _({
    class: e.cx("root")
  }, e.ptmi("root")), [A(e.$slots, "default")], 16);
}
et.render = Dn;
const Fn = {
  key: 0,
  class: "kx-system-tab-count"
}, zn = /* @__PURE__ */ O({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), C(o(et), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: x(() => [
        k(o(Ye), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: x(() => [
            (i(!0), c(N, null, K(e.items, (a) => (i(), C(o(Ge), _({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: x(() => [
                B(m(a.label), 1),
                a.count !== void 0 ? (i(), c("b", Fn, m(a.count), 1)) : g("", !0)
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
}), Vn = { class: "kx-shell" }, Nn = { class: "kx-rail" }, Rn = { class: "kx-main" }, jn = /* @__PURE__ */ O({
  __name: "Shell",
  setup(e) {
    return (t, n) => (i(), c("div", Vn, [
      l("aside", Nn, [
        A(t.$slots, "rail")
      ]),
      l("main", Rn, [
        A(t.$slots, "default")
      ])
    ]));
  }
}), Kn = { class: "kx-railhead" }, Mn = { class: "kx-railhead-title" }, Un = { key: 0 }, Hn = { class: "kx-railhead-acts" }, Wn = /* @__PURE__ */ O({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", Kn, [
      l("span", Mn, [
        B(m(e.title), 1),
        e.count !== void 0 ? (i(), c("b", Un, m(e.count), 1)) : g("", !0)
      ]),
      l("div", Hn, [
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
    const n = e, a = t, s = Ft(), r = $(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), u = $(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), b = $(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (f, S) => (i(), C(o(_e), {
      severity: u.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: b.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": r.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: S[0] || (S[0] = (T) => a("click"))
    }, {
      icon: x(() => [
        k(o(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Zn = { class: "km-search" }, qn = ["value", "placeholder"], Jn = /* @__PURE__ */ O({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), c("div", Zn, [
      k(o(F), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "km-search-input",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (r) => n("update:modelValue", r.target.value))
      }, null, 40, qn),
      e.modelValue ? (i(), c("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (r) => n("update:modelValue", ""))
      }, [
        k(o(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : g("", !0)
    ]));
  }
});
var Gn = `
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
`, Qn = {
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
}, Xn = X.extend({
  name: "tag",
  style: Gn,
  classes: Qn
}), Yn = {
  name: "BaseTag",
  extends: le,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Xn,
  provide: function() {
    return {
      $pcTag: this,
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
function ea(e, t, n) {
  return (t = ta(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ta(e) {
  var t = na(e, "string");
  return oe(t) == "symbol" ? t : t + "";
}
function na(e, t) {
  if (oe(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (oe(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "Tag",
  extends: Yn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return fe(ea({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, aa = ["data-p"];
function oa(e, t, n, a, s, r) {
  return i(), c("span", _({
    class: e.cx("root"),
    "data-p": r.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(ae(e.$slots.icon), _({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", _({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : g("", !0), e.value != null || e.$slots.default ? A(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", _({
      class: e.cx("label")
    }, e.ptm("label")), m(e.value), 17)];
  }) : g("", !0)], 16, aa);
}
tt.render = oa;
const ra = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, R = /* @__PURE__ */ O({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => (i(), C(o(tt), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: x(() => [
        e.dot ? (i(), c("span", ra)) : e.icon ? (i(), C(o(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : g("", !0),
        A(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"]));
  }
}), ia = ["role"], sa = { class: "kx-empty-title" }, la = {
  key: 0,
  class: "kx-empty-sub"
}, Te = /* @__PURE__ */ O({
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
      l("div", {
        class: M(["kx-empty-ico", e.tone])
      }, [
        k(o(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ], 2),
      l("div", sa, m(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", la, [
        A(t.$slots, "hint", {}, () => [
          B(m(e.hint), 1)
        ])
      ])) : g("", !0),
      e.cta ? (i(), C(o(_e), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, qe({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: x(({ class: a }) => [
            k(o(F), {
              icon: e.ctaIcon,
              class: M(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : g("", !0)
    ], 8, ia));
  }
});
var da = X.extend({
  name: "focustrap-directive"
}), ca = Bt.extend({
  style: da
});
function re(e) {
  "@babel/helpers - typeof";
  return re = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, re(e);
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
function Me(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Ke(Object(n), !0).forEach(function(a) {
      ua(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ke(Object(n)).forEach(function(a) {
      Object.defineProperty(e, a, Object.getOwnPropertyDescriptor(n, a));
    });
  }
  return e;
}
function ua(e, t, n) {
  return (t = pa(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function pa(e) {
  var t = ba(e, "string");
  return re(t) == "symbol" ? t : t + "";
}
function ba(e, t) {
  if (re(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (re(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var fa = ca.extend("focustrap", {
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
      var a = this, s = n.value || {}, r = s.onFocusIn, u = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(b) {
        b.forEach(function(f) {
          if (f.type === "childList" && !t.contains(document.activeElement)) {
            var S = function(v) {
              var p = Fe(v) ? Fe(v, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? v : te(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : te(v);
              return Lt(p) ? p : v.nextSibling && S(v.nextSibling);
            };
            Q(S(f.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(b) {
        return r && r(b);
      }, t.$_pfocustrap_focusoutlistener = function(b) {
        return u && u(b);
      }, t.addEventListener("focusin", t.$_pfocustrap_focusinlistener), t.addEventListener("focusout", t.$_pfocustrap_focusoutlistener);
    },
    unbind: function(t) {
      t.$_pfocustrap_mutationobserver && t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_focusinlistener && t.removeEventListener("focusin", t.$_pfocustrap_focusinlistener) && (t.$_pfocustrap_focusinlistener = null), t.$_pfocustrap_focusoutlistener && t.removeEventListener("focusout", t.$_pfocustrap_focusoutlistener) && (t.$_pfocustrap_focusoutlistener = null);
    },
    autoFocus: function(t) {
      this.autoElementFocus(this.$el, {
        value: Me(Me({}, t), {}, {
          autoFocus: !0
        })
      });
    },
    autoElementFocus: function(t, n) {
      var a = n.value || {}, s = a.autoFocusSelector, r = s === void 0 ? "" : s, u = a.firstFocusableSelector, b = u === void 0 ? "" : u, f = a.autoFocus, S = f === void 0 ? !1 : f, T = te(t, "[autofocus]".concat(this.getComputedSelector(r)));
      S && !T && (T = te(t, this.getComputedSelector(b))), Q(T);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, r = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? te(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      Q(r);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, r = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? Tt(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      Q(r);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, r = s.tabIndex, u = r === void 0 ? 0 : r, b = s.firstFocusableSelector, f = b === void 0 ? "" : b, S = s.lastFocusableSelector, T = S === void 0 ? "" : S, v = function(E) {
        return _t("span", {
          class: "p-hidden-accessible p-hidden-focusable",
          tabIndex: u,
          role: "presentation",
          "aria-hidden": !0,
          "data-p-hidden-accessible": !0,
          "data-p-hidden-focusable": !0,
          onFocus: E?.bind(a)
        });
      }, p = v(this.onFirstHiddenElementFocus), h = v(this.onLastHiddenElementFocus);
      p.$_pfocustrap_lasthiddenfocusableelement = h, p.$_pfocustrap_focusableselector = f, p.setAttribute("data-pc-section", "firstfocusableelement"), h.$_pfocustrap_firsthiddenfocusableelement = p, h.$_pfocustrap_focusableselector = T, h.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(p), t.append(h);
    }
  }
});
function va() {
  Et({
    variableName: Ze("scrollbar.width").name
  });
}
function ma() {
  Pt({
    variableName: Ze("scrollbar.width").name
  });
}
var ha = `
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
`, ya = {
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
}, ka = {
  mask: function(t) {
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], r = s.find(function(u) {
      return u === a.position;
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
}, ga = X.extend({
  name: "drawer",
  style: ha,
  classes: ka,
  inlineStyles: ya
}), wa = {
  name: "BaseDrawer",
  extends: le,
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
  style: ga,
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
function we(e, t, n) {
  return (t = $a(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function $a(e) {
  var t = Ca(e, "string");
  return ie(t) == "symbol" ? t : t + "";
}
function Ca(e, t) {
  if (ie(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ie(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nt = {
  name: "Drawer",
  extends: wa,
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
    this.disableDocumentSettings(), this.mask && this.autoZIndex && ge.clear(this.mask), this.container = null, this.mask = null;
  },
  methods: {
    hide: function() {
      this.$emit("update:visible", !1);
    },
    onEnter: function() {
      this.$emit("show"), this.focus(), this.bindDocumentKeyDownListener(), this.autoZIndex && ge.set("modal", this.mask, this.baseZIndex || this.$primevue.config.zIndex.modal);
    },
    onAfterEnter: function() {
      this.enableDocumentSettings(), this.$emit("after-show");
    },
    onBeforeLeave: function() {
      this.modal && !this.isUnstyled && It(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
    },
    onLeave: function() {
      this.$emit("hide");
    },
    onAfterLeave: function() {
      this.autoZIndex && ge.clear(this.mask), this.unbindDocumentKeyDownListener(), this.containerVisible = !1, this.disableDocumentSettings(), this.$emit("after-hide");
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
      this.dismissable && !this.modal && this.bindOutsideClickListener(), this.blockScroll && va();
    },
    disableDocumentSettings: function() {
      this.unbindOutsideClickListener(), this.blockScroll && ma();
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
      return fe(we(we(we({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: fa
  },
  components: {
    Button: _e,
    Portal: At,
    TimesIcon: Ht
  }
}, Sa = ["data-p"], xa = ["role", "aria-modal", "data-p"];
function Ta(e, t, n, a, s, r) {
  var u = ze("Button"), b = ze("Portal"), f = Be("focustrap");
  return i(), C(b, null, {
    default: x(function() {
      return [s.containerVisible ? (i(), c("div", _({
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
      }, e.ptm("mask")), [k(zt, _({
        name: "p-drawer",
        onEnter: r.onEnter,
        onAfterEnter: r.onAfterEnter,
        onBeforeLeave: r.onBeforeLeave,
        onLeave: r.onLeave,
        onAfterLeave: r.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: x(function() {
          return [e.visible ? Z((i(), c("div", _({
            key: 0,
            ref: r.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": r.dataP
          }, e.ptmi("root")), [e.$slots.container ? A(e.$slots, "container", {
            key: 0,
            closeCallback: r.hide
          }) : (i(), c(N, {
            key: 1
          }, [l("div", _({
            ref: r.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [A(e.$slots, "header", {
            class: M(e.cx("title"))
          }, function() {
            return [e.header ? (i(), c("div", _({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), m(e.header), 17)) : g("", !0)];
          }), e.showCloseIcon ? A(e.$slots, "closebutton", {
            key: 0,
            closeCallback: r.hide
          }, function() {
            return [k(u, _({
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
              icon: x(function(S) {
                return [A(e.$slots, "closeicon", {}, function() {
                  return [(i(), C(ae(e.closeIcon ? "span" : "TimesIcon"), _({
                    class: [e.closeIcon, S.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : g("", !0)], 16), l("div", _({
            ref: r.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [A(e.$slots, "default")], 16), e.$slots.footer ? (i(), c("div", _({
            key: 0,
            ref: r.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [A(e.$slots, "footer")], 16)) : g("", !0)], 64))], 16, xa)), [[f]]) : g("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, Sa)) : g("", !0)];
    }),
    _: 3
  });
}
nt.render = Ta;
const Ba = { class: "km-drawer-title" }, _a = /* @__PURE__ */ O({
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
    function r(u) {
      u || a("close");
    }
    return (u, b) => (i(), C(o(nt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Vt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": r
    }, qe({
      header: x(() => [
        e.back ? (i(), C(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: b[0] || (b[0] = (f) => a("back"))
        })) : g("", !0),
        l("span", Ba, [
          e.icon ? (i(), C(o(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : g("", !0),
          B(m(e.title), 1)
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
}), ne = "data-kx-cut-title";
function La(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function $e(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && La(e))
    e.hasAttribute(ne) || e.setAttribute(ne, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(ne)) {
    const a = e.getAttribute(ne) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(ne);
  }
}
const se = {
  mounted(e, t) {
    const n = { observer: null, text: t.value };
    e.__kxCut = n, typeof ResizeObserver < "u" && (n.observer = new ResizeObserver(() => $e(e, n.text)), n.observer.observe(e)), $e(e, n.text);
  },
  updated(e, t) {
    const n = e.__kxCut;
    n && (n.text = t.value), $e(e, t.value);
  },
  unmounted(e) {
    e.__kxCut?.observer?.disconnect(), delete e.__kxCut;
  }
};
function Pa(e) {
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
function Ea(e) {
  const t = Pa(e);
  return t === null ? "" : new Date(t).toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
const Aa = ["title"], Ia = { class: "km-prow-text" }, Oa = { class: "km-prow-name" }, Da = ["title"], Fa = { class: "km-prow-sub" }, za = { class: "km-prow-acts" }, Va = {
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
    const n = e, a = t, s = $(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const r = Ea(n.profile.last_discovered_at);
      return r ? `Discover models (last ${r})` : "Discover models";
    });
    return (r, u) => (i(), c("div", {
      class: M(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: o(Wt)(e.profile),
        onClick: u[0] || (u[0] = (b) => a("select"))
      }, [
        k(o(Le), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Ia, [
          l("span", Oa, [
            l("span", null, m(e.profile.name), 1),
            o(Zt)(e.profile) ? (i(), C(o(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : g("", !0),
            l("span", {
              class: M(["km-prow-dot", o(Jt)(e.profile.status)]),
              title: o(qt)(e.profile.status),
              "aria-hidden": "true"
            }, null, 10, Da)
          ]),
          l("span", Fa, m(e.adapterTitle), 1)
        ]),
        e.profile.enabled ? g("", !0) : (i(), C(o(R), {
          key: 0,
          severity: "warn"
        }, {
          default: x(() => [...u[4] || (u[4] = [
            B("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Aa),
      l("div", za, [
        k(o(z), {
          icon: "tabler:radar-2",
          label: s.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (b) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        k(o(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (b) => a("edit"))
        }, null, 8, ["disabled"]),
        k(o(z), {
          icon: "tabler:trash",
          label: "Delete provider",
          size: "sm",
          variant: "danger",
          disabled: e.busy,
          onClick: u[3] || (u[3] = (b) => a("delete"))
        }, null, 8, ["disabled"])
      ]),
      e.profile.message ? Z((i(), c("div", Va, [
        B(m(e.profile.message), 1)
      ])), [
        [o(se)]
      ]) : g("", !0)
    ], 2));
  }
}), Ra = { class: "km-plist" }, ja = {
  key: 0,
  class: "km-plist-empty"
}, Ka = /* @__PURE__ */ O({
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
    return (r, u) => (i(), c("div", Ra, [
      l("button", {
        class: M(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: u[0] || (u[0] = (b) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? g("", !0) : (i(), c("div", ja, [
        u[3] || (u[3] = l("p", null, "No providers connected.", -1)),
        k(o(Pe), {
          small: "",
          icon: "tabler:plus",
          onClick: u[1] || (u[1] = (b) => a("add"))
        }, {
          default: x(() => [...u[2] || (u[2] = [
            B("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), c(N, null, K(e.profiles, (b) => (i(), C(Na, {
        key: b.id,
        profile: b,
        "provider-icon": o(s).providerIcon(b.provider_id, b.id),
        "adapter-title": o(s).adapterTitle(b.provider_id),
        selected: e.selectedId === b.id,
        discoverable: o(s).isDiscoverable(b),
        discovering: e.discovering === b.id,
        busy: e.busy,
        onSelect: (f) => a("select", b.id),
        onEdit: (f) => a("edit", b),
        onDiscover: (f) => a("discover", b),
        onDelete: (f) => a("delete", b)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ma = { class: "km-mrow-id" }, Ua = { class: "km-mrow-title" }, Ha = { class: "km-mrow-title-text" }, Wa = { class: "km-mrow-sub" }, Za = { class: "km-mrow-prov" }, qa = { class: "km-mrow-mono" }, Ja = { class: "km-mrow-tags" }, Ga = {
  key: 0,
  class: "km-tag-group km-tag-classes"
}, Qa = { class: "km-tag-group km-tag-caps" }, Xa = { class: "km-mrow-limits" }, Ya = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, eo = { class: "km-mrow-acts" }, to = { class: "km-mrow-probe-head" }, no = { class: "km-mrow-probe-msg" }, ao = {
  key: 0,
  class: "km-probe-time"
}, oo = {
  key: 0,
  class: "km-mrow-probe-body"
}, ro = {
  key: 0,
  class: "km-probe-tokens"
}, io = {
  key: 1,
  class: "km-probe-out"
}, so = {
  key: 2,
  class: "km-probe-out"
}, Ue = 5, lo = /* @__PURE__ */ O({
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
    const n = e, a = t, s = $(() => n.model.capabilities ?? []), r = $(() => s.value.slice(0, Ue)), u = $(() => Math.max(0, s.value.length - Ue)), b = $(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Gt(n.model, "reasoning_model_request") === "true"), f = $(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), S = $(() => n.probeState?.model === n.model.name ? n.probeState : null), T = $(() => S.value?.status || "idle"), v = $(() => T.value === "ok" || T.value === "fail"), p = $(() => T.value === "ok" ? "tabler:circle-check" : T.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), h = $(() => {
      if (T.value === "ok") return "success";
      if (T.value === "fail") return "danger";
    }), D = $(() => n.probing ? `Checking ${n.model.title || n.model.name}` : T.value === "ok" ? "Model check succeeded. View details" : T.value === "fail" ? "Model check failed. View details" : "Run model check"), E = $(() => {
      const I = S.value?.data?.tokens;
      if (!I) return [];
      const w = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], P = /* @__PURE__ */ new Set(), U = [], H = (W) => {
        const J = I[W];
        typeof J == "number" && J > 0 && !P.has(W) && (P.add(W), U.push({ label: W.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: J }));
      };
      return w.forEach(H), Object.keys(I).forEach(H), U;
    });
    function q() {
      v.value ? a("toggle-probe-details") : a("probe");
    }
    return (I, w) => (i(), c("div", {
      class: M(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      k(o(Le), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", Ma, [
        l("div", Ua, [
          Z((i(), c("span", Ha, [
            B(m(e.model.title || e.model.name), 1)
          ])), [
            [o(se)]
          ]),
          k(o(R), {
            severity: o(Qt)(e.model.source)
          }, {
            default: x(() => [
              B(m(o(Xt)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(o(R), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: x(() => [...w[4] || (w[4] = [
              B("disabled", -1)
            ])]),
            _: 1
          })) : g("", !0)
        ]),
        Z((i(), c("div", Wa, [
          l("span", Za, m(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(N, { key: 0 }, [
            B(" · " + m(e.profileTitle), 1)
          ], 64)) : g("", !0),
          l("span", qa, " · " + m(e.model.name), 1)
        ])), [
          [o(se)]
        ])
      ]),
      l("div", Ja, [
        (e.model.class || []).length ? (i(), c("span", Ga, [
          (i(!0), c(N, null, K(e.model.class || [], (P) => (i(), C(o(R), {
            key: `k-${P}`,
            severity: "",
            icon: "tabler:category-2"
          }, {
            default: x(() => [
              B(m(P), 1)
            ]),
            _: 2
          }, 1024))), 128))
        ])) : g("", !0),
        l("span", Qa, [
          b.value ? (i(), C(o(R), {
            key: 0,
            severity: "info",
            icon: "tabler:bulb"
          }, {
            default: x(() => [...w[5] || (w[5] = [
              B("reasoning", -1)
            ])]),
            _: 1
          })) : g("", !0),
          (i(!0), c(N, null, K(r.value, (P) => (i(), C(o(R), {
            key: `c-${P}`,
            severity: "secondary",
            icon: o(Yt)(P) || void 0
          }, {
            default: x(() => [
              B(m(P), 1)
            ]),
            _: 2
          }, 1032, ["icon"]))), 128)),
          u.value ? (i(), C(o(R), {
            key: 1,
            severity: "secondary"
          }, {
            default: x(() => [
              B("+" + m(u.value), 1)
            ]),
            _: 1
          })) : g("", !0)
        ])
      ]),
      l("div", Xa, [
        l("span", null, [
          l("b", null, m(o(ue)(e.model.max_tokens)), 1),
          w[6] || (w[6] = B(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(o(ue)(e.model.output_tokens)), 1),
          w[7] || (w[7] = B(" out", -1))
        ])
      ]),
      l("div", Ya, [
        l("span", null, [
          l("b", null, m(o(ue)(e.model.max_tokens)), 1),
          w[8] || (w[8] = B(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, m(o(ue)(e.model.output_tokens)), 1),
          w[9] || (w[9] = B(" out", -1))
        ])
      ]),
      l("div", eo, [
        f.value ? (i(), C(o(z), {
          key: 0,
          icon: p.value,
          label: D.value,
          size: "sm",
          variant: "bordered",
          severity: h.value,
          active: v.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !v.value && e.busy,
          onClick: q
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : g("", !0),
        k(o(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: w[0] || (w[0] = (P) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        k(o(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: w[1] || (w[1] = (P) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(o(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: w[2] || (w[2] = (P) => a("delete"))
        })) : g("", !0)
      ]),
      e.probeDetailsOpen && v.value ? (i(), c("div", {
        key: 0,
        class: M(["km-mrow-probe", T.value])
      }, [
        l("div", to, [
          k(o(F), {
            icon: T.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", no, m(T.value === "ok" ? "Model works" : "Model check failed"), 1),
          S.value?.data && S.value.data.elapsed_ms != null ? (i(), c("span", ao, m(S.value.data.elapsed_ms) + " ms", 1)) : g("", !0),
          k(o(Pe), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: w[3] || (w[3] = (P) => a("probe"))
          }, {
            default: x(() => [...w[10] || (w[10] = [
              B(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        S.value?.data ? (i(), c("div", oo, [
          E.value.length ? (i(), c("div", ro, [
            w[11] || (w[11] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(N, null, K(E.value, (P) => (i(), c("span", {
              key: P.label,
              class: "km-probe-tok"
            }, [
              l("b", null, m(P.value), 1),
              B(" " + m(P.label), 1)
            ]))), 128))
          ])) : g("", !0),
          S.value.data.output ? (i(), c("div", io, [
            w[12] || (w[12] = l("span", null, "Output", -1)),
            l("pre", null, m(S.value.data.output), 1)
          ])) : g("", !0),
          S.value.data.error ? (i(), c("div", so, [
            w[13] || (w[13] = l("span", null, "Error", -1)),
            l("pre", null, m(S.value.data.error), 1)
          ])) : g("", !0)
        ])) : g("", !0)
      ], 2)) : g("", !0)
    ], 2));
  }
}), Ce = 120;
function co(e) {
  const t = Nt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: Ce
  }), n = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.capabilities ?? []) v.add(h);
    return Array.from(v).sort();
  }), a = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) for (const h of p.class ?? []) v.add(h);
    return Array.from(v).sort();
  }), s = $(() => {
    const v = /* @__PURE__ */ new Set();
    for (const p of e.value) p.provider_id && v.add(p.provider_id);
    return Array.from(v).sort();
  }), r = $(() => {
    const v = t.search.trim().toLowerCase();
    return e.value.filter((p) => t.source !== "all" && p.source !== t.source || t.capability !== "all" && !(p.capabilities ?? []).includes(t.capability) || t.klass !== "all" && !(p.class ?? []).includes(t.klass) || t.profile !== "all" && (p.provider_profile_id || "") !== t.profile || t.provider !== "all" && (p.provider_id || "") !== t.provider ? !1 : v ? [
      p.name,
      p.title,
      p.provider_model,
      p.provider_id,
      p.provider_profile_id,
      ...p.capabilities ?? [],
      ...p.class ?? []
    ].filter(Boolean).some((h) => String(h).toLowerCase().includes(v)) : !0);
  }), u = $(() => r.value.slice(0, t.limit)), b = $(() => u.value.length < r.value.length), f = $(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function S() {
    t.limit += Ce;
  }
  function T() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = Ce;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: r,
    visible: u,
    hasMore: b,
    activeCount: f,
    more: S,
    reset: T
  };
}
const uo = { class: "km-pool kx-system-pane" }, po = { class: "km-pool-head kx-system-tools" }, bo = { class: "km-pool-head-top" }, fo = { class: "km-pool-title" }, vo = { class: "km-pool-counts" }, mo = { class: "km-pool-filters" }, ho = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, yo = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, ko = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, go = {
  key: 0,
  class: "km-pool-more"
}, wo = /* @__PURE__ */ O({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles), r = co(Rt(n, "models")), u = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], b = $(() => [
      { label: "All providers", value: "all" },
      ...r.providerOptions.value.map((v) => ({ label: s.adapterTitle(v), value: v }))
    ]), f = $(() => [
      { label: "All capabilities", value: "all" },
      ...r.capabilityOptions.value.map((v) => ({ label: v, value: v }))
    ]), S = $(() => [
      { label: "All classes", value: "all" },
      ...r.classOptions.value.map((v) => ({ label: v, value: v }))
    ]), T = $(() => {
      let v = 0, p = 0, h = 0;
      for (const D of n.models)
        D.source === "registry" ? v++ : D.source === "discovered" ? p++ : h++;
      return { registry: v, discovered: p, overlay: h };
    });
    return Je(() => n.selectedProfileId, (v) => {
      r.state.profile = v || "all";
    }, { immediate: !0 }), (v, p) => (i(), c("div", uo, [
      l("header", po, [
        l("div", bo, [
          l("div", fo, [
            p[7] || (p[7] = l("span", null, "Model pool", -1)),
            l("span", vo, [
              k(o(R), { severity: "info" }, {
                default: x(() => [
                  B(m(T.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              k(o(R), { severity: "success" }, {
                default: x(() => [
                  B(m(T.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              k(o(R), { severity: "warn" }, {
                default: x(() => [
                  B(m(T.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          k(o(Jn), {
            modelValue: o(r).state.search,
            "onUpdate:modelValue": p[0] || (p[0] = (h) => o(r).state.search = h),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", mo, [
          k(o(pe), {
            modelValue: o(r).state.source,
            "onUpdate:modelValue": p[1] || (p[1] = (h) => o(r).state.source = h),
            options: u,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          k(o(pe), {
            modelValue: o(r).state.provider,
            "onUpdate:modelValue": p[2] || (p[2] = (h) => o(r).state.provider = h),
            options: b.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          k(o(pe), {
            modelValue: o(r).state.capability,
            "onUpdate:modelValue": p[3] || (p[3] = (h) => o(r).state.capability = h),
            options: f.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          k(o(pe), {
            modelValue: o(r).state.klass,
            "onUpdate:modelValue": p[4] || (p[4] = (h) => o(r).state.klass = h),
            options: S.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          o(r).activeCount.value ? (i(), C(o(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: p[5] || (p[5] = (h) => o(r).reset())
          })) : g("", !0)
        ])
      ]),
      e.models.length ? o(r).filtered.value.length ? (i(), c("div", ko, [
        p[8] || (p[8] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), c(N, null, K(o(r).visible.value, (h) => (i(), C(lo, {
          key: h.name,
          model: h,
          "provider-icon": o(s).providerIcon(h.provider_id, h.provider_profile_id),
          "provider-title": o(s).adapterTitle(h.provider_id),
          "profile-title": o(s).profileTitle(h.provider_profile_id),
          probing: e.probingModel === h.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === h.name,
          busy: e.busy,
          onEdit: (D) => a("edit", h),
          onDelete: (D) => a("delete", h),
          onProbe: (D) => a("probe", h),
          onToggleProbeDetails: (D) => a("toggle-probe-details", h),
          onToggleEnabled: (D) => a("toggle-enabled", h)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        o(r).hasMore.value ? (i(), c("div", go, [
          k(o(Pe), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: p[6] || (p[6] = (h) => o(r).more())
          }, {
            default: x(() => [
              B(" Show more (" + m(o(r).filtered.value.length - o(r).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : g("", !0)
      ])) : (i(), c("div", yo, [
        k(o(Te), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", ho, [
        k(o(Te), {
          icon: "tabler:cpu",
          title: "No models yet",
          hint: "Connect a provider and discover its models, or add one manually."
        })
      ]))
    ]));
  }
}), $o = { class: "km-classes kx-system-pane" }, Co = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, So = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, xo = { class: "km-class-head" }, To = { class: "km-class-head-text" }, Bo = { class: "km-class-title" }, _o = {
  key: 0,
  class: "km-class-desc"
}, Lo = { class: "km-class-meta" }, Po = { class: "km-class-count" }, Eo = {
  key: 0,
  class: "km-class-members"
}, Ao = {
  key: 1,
  class: "km-class-rank"
}, Io = { class: "km-class-member-name" }, Oo = { class: "km-class-member-pri" }, Do = {
  key: 1,
  class: "km-class-empty"
}, Fo = /* @__PURE__ */ O({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", $o, [
      e.classes.length ? (i(), c("div", So, [
        (i(!0), c(N, null, K(e.classes, (a) => (i(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", xo, [
            k(o(Le), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", To, [
              l("div", Bo, m(a.title || a.name), 1),
              a.description ? (i(), c("div", _o, m(a.description), 1)) : g("", !0)
            ]),
            l("div", Lo, [
              l("span", Po, m(a.models.length) + " model" + m(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), c("div", Eo, [
            (i(!0), c(N, null, K(a.models, (s, r) => (i(), c("div", {
              key: s.name,
              class: M(["km-class-member", { top: r === 0 }])
            }, [
              r === 0 ? (i(), C(o(R), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: x(() => [...n[0] || (n[0] = [
                  B("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", Ao, m(r + 1), 1)),
              l("span", Io, m(s.title || s.name), 1),
              l("span", Oo, "priority " + m(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Do, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", Co, [
        k(o(Te), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), zo = { class: "km-picker" }, Vo = {
  key: 0,
  class: "km-picker-sec"
}, No = { class: "km-picker-list" }, Ro = ["onClick"], jo = { class: "km-picker-ico" }, Ko = { class: "km-picker-body" }, Mo = { class: "km-picker-name" }, Uo = { class: "km-picker-desc" }, Ho = {
  key: 1,
  class: "km-picker-sec"
}, Wo = { class: "km-picker-list" }, Zo = ["onClick"], qo = { class: "km-picker-ico" }, Jo = { class: "km-picker-body" }, Go = { class: "km-picker-name" }, Qo = { class: "km-picker-desc" }, Xo = /* @__PURE__ */ O({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = $(() => n.presets.filter((u) => !Ne(u))), r = $(() => n.presets.filter(Ne));
    return (u, b) => (i(), c("div", zo, [
      s.value.length ? (i(), c("section", Vo, [
        b[0] || (b[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", No, [
          (i(!0), c(N, null, K(s.value, (f) => (i(), c("button", {
            key: f.id,
            class: "km-picker-item",
            onClick: (S) => a("pick", f)
          }, [
            l("span", jo, [
              k(o(F), {
                icon: o(Re)(f),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Ko, [
              l("span", Mo, m(f.title), 1),
              Z((i(), c("span", Uo, [
                B(m(f.description), 1)
              ])), [
                [o(se)]
              ])
            ]),
            k(o(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Ro))), 128))
        ])
      ])) : g("", !0),
      r.value.length ? (i(), c("section", Ho, [
        b[1] || (b[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Wo, [
          (i(!0), c(N, null, K(r.value, (f) => (i(), c("button", {
            key: f.id,
            class: "km-picker-item",
            onClick: (S) => a("pick", f)
          }, [
            l("span", qo, [
              k(o(F), {
                icon: o(Re)(f),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Jo, [
              l("span", Go, m(f.title), 1),
              Z((i(), c("span", Qo, [
                B(m(f.config?.base_url || f.description), 1)
              ])), [
                [o(se)]
              ])
            ]),
            k(o(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Zo))), 128))
        ])
      ])) : g("", !0)
    ]));
  }
}), Yo = { class: "km" }, er = { class: "kx-rail-body" }, tr = /* @__PURE__ */ O({
  __name: "models",
  setup(e) {
    const t = en(), { adapters: n, presets: a, profiles: s, models: r, classes: u, loading: b, saving: f, discovering: S, probing: T, error: v } = t, p = V("models"), h = Ee(() => n.value, () => s.value), D = V("all"), E = V("none"), q = V("create"), I = V(null), w = V(null), P = V(null), U = V({ status: "idle" }), H = V({ status: "idle" }), W = V(""), J = V(null), Y = V("");
    function at(d) {
      const y = /* @__PURE__ */ new Set();
      for (const L of r.value) for (const j of d(L) ?? []) y.add(j);
      return Array.from(y).sort();
    }
    const ot = $(() => at((d) => d.capabilities)), rt = $(() => {
      const d = /* @__PURE__ */ new Set();
      for (const y of u.value) y.name && d.add(y.name);
      for (const y of r.value) for (const L of y.class ?? []) d.add(L);
      return Array.from(d).sort();
    }), ve = $(() => h.adapterFor(w.value?.provider_id || I.value?.provider_id)), me = $(() => jt(I.value, ve.value)), it = $(() => Kt(me.value)), st = $(() => Mt(me.value)), lt = $(() => E.value !== "none"), he = $(() => E.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : E.value === "provider" ? q.value === "edit" ? { title: w.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: I.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : E.value === "model" ? { title: P.value?.title || P.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function G() {
      f.value || (E.value = "none", I.value = null, w.value = null, P.value = null, U.value = { status: "idle" });
    }
    function ye() {
      q.value = "create", I.value = null, w.value = null, E.value = "pick";
    }
    function dt(d) {
      I.value = d, E.value = "provider";
    }
    function ct() {
      I.value = null, E.value = "pick";
    }
    function ut(d) {
      q.value = "edit", I.value = null, w.value = d, U.value = { status: "idle" }, E.value = "provider";
    }
    async function Ae(d) {
      const y = w.value;
      if (!y) return;
      const L = d instanceof Event ? d.detail : d;
      U.value = { status: "testing" };
      const j = await t.testProfile(y.id, !1, L && typeof L == "object" ? L : void 0), ee = j.ok ? j.message : on(j.message, j.errorType, y.provider_id).message;
      U.value = { status: j.ok ? "ok" : "fail", message: ee };
    }
    function pt(d) {
      P.value = d, E.value = "model";
    }
    async function Ie(d) {
      const y = d?.detail ?? d;
      await t.saveProfile(q.value, w.value?.id || "", y) && G();
    }
    async function bt(d) {
      await t.saveCard(d) && G();
    }
    function ft(d) {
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
    async function vt(d) {
      await t.saveCard(ft(d));
    }
    async function mt(d) {
      W.value = "", H.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const y = await t.testModel(d.name);
      H.value = {
        status: y.ok ? "ok" : "fail",
        model: d.name,
        message: y.message,
        data: y.data
      };
    }
    function ht(d) {
      H.value.model === d.name && (H.value.status !== "ok" && H.value.status !== "fail" || (W.value = W.value === d.name ? "" : d.name));
    }
    async function yt() {
      const d = await t.exportSetup();
      if (!d) return;
      const y = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), L = document.createElement("a");
      L.href = y, L.download = "models-export.json", L.click(), URL.revokeObjectURL(y);
    }
    function Oe(d, y) {
      return `${d}: ${y.created.length} created, ${y.updated.length} updated, ${y.unchanged.length} unchanged`;
    }
    async function kt(d) {
      const y = d.target, L = y.files?.[0];
      if (y.value = "", !L) return;
      Y.value = "";
      let j;
      try {
        j = JSON.parse(await L.text());
      } catch {
        v.value = `${L.name} is not valid JSON`;
        return;
      }
      const ee = await t.importSetup(j);
      ee && (Y.value = `${Oe("Providers", ee.profiles)}. ${Oe("Models", ee.cards)}.`);
    }
    async function gt(d) {
      await Ve.confirm({
        header: "Delete provider",
        message: `Remove “${d.name}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteProfile(d.id);
    }
    async function wt(d) {
      if (d.source === "registry") return;
      const y = d.title || d.name;
      await Ve.confirm({
        header: "Delete model",
        message: `Remove “${y}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    return Je(p, (d) => {
      d === "classes" && t.loadClasses();
    }), Ot(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, y) => (i(), c("div", Yo, [
      k(zn, {
        value: p.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: o(r).length },
          { value: "classes", label: "Classes", count: o(u).length }
        ],
        "onUpdate:value": y[0] || (y[0] = (L) => p.value = L)
      }, null, 8, ["value", "items"]),
      o(v) ? (i(), C(o(je), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: y[1] || (y[1] = (L) => v.value = "")
      }, {
        default: x(() => [
          B(m(o(v)), 1)
        ]),
        _: 1
      })) : g("", !0),
      Y.value ? (i(), C(o(je), {
        key: 1,
        class: "km-top-notice",
        onDismiss: y[2] || (y[2] = (L) => Y.value = "")
      }, {
        default: x(() => [
          B(m(Y.value), 1)
        ]),
        _: 1
      })) : g("", !0),
      o(b) && !o(r).length && !o(s).length ? (i(), C(o(tn), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(o(jn), { key: 3 }, {
        rail: x(() => [
          k(o(Wn), {
            title: "Providers",
            count: o(s).length
          }, {
            actions: x(() => [
              k(o(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: o(f),
                onClick: ye
              }, null, 8, ["disabled"]),
              k(o(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: o(b),
                spin: o(b),
                onClick: o(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              k(o(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: o(f),
                onClick: yt
              }, null, 8, ["disabled"]),
              k(o(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: o(f),
                onClick: y[3] || (y[3] = (L) => J.value?.click())
              }, null, 8, ["disabled"]),
              l("input", {
                ref_key: "importInput",
                ref: J,
                type: "file",
                accept: "application/json,.json",
                hidden: "",
                onChange: kt
              }, null, 544)
            ]),
            _: 1
          }, 8, ["count"]),
          l("div", er, [
            k(Ka, {
              profiles: o(s),
              adapters: o(n),
              "selected-id": D.value,
              discovering: o(S),
              busy: o(f),
              onSelect: y[4] || (y[4] = (L) => D.value = L),
              onAdd: ye,
              onEdit: ut,
              onDiscover: y[5] || (y[5] = (L) => o(t).discover(L.id)),
              onDelete: gt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: x(() => [
          p.value === "models" ? (i(), C(wo, {
            key: 0,
            "selected-profile-id": D.value,
            models: o(r),
            profiles: o(s),
            adapters: o(n),
            "probing-model": o(T),
            "probe-state": H.value,
            "probe-details-model": W.value,
            busy: o(f),
            onEdit: pt,
            onDelete: wt,
            onProbe: mt,
            onToggleProbeDetails: ht,
            onToggleEnabled: vt,
            onAdd: ye
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Fo, {
            key: 1,
            classes: o(u)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      k(o(_a), {
        open: lt.value,
        title: he.value.title,
        icon: he.value.icon,
        back: he.value.back,
        onClose: G,
        onBack: ct
      }, {
        default: x(() => [
          E.value === "pick" ? (i(), C(Xo, {
            key: 0,
            presets: o(a),
            onPick: dt
          }, null, 8, ["presets"])) : E.value === "provider" && st.value ? (i(), C(Ut, {
            key: 1,
            "spec-key": it.value,
            mode: q.value,
            adapter: ve.value || void 0,
            preset: I.value || void 0,
            profile: w.value,
            saving: o(f),
            "test-state": U.value,
            onSave: Ie,
            onCancel: G,
            onTest: Ae
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "provider" ? (i(), C(nn, {
            key: 2,
            tag: me.value,
            mode: q.value,
            adapter: ve.value || void 0,
            preset: I.value || void 0,
            profile: w.value,
            saving: o(f),
            "test-state": U.value,
            onSave: Ie,
            onCancel: G,
            onTest: Ae
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "model" ? (i(), C(an, {
            key: 3,
            model: P.value,
            profiles: o(s),
            saving: o(f),
            "capability-options": ot.value,
            "class-options": rt.value,
            onSave: bt,
            onCancel: G
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : g("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), lr = {
  rootComponent: tr,
  plugins: [Dt]
};
export {
  lr as mountConfig
};
//# sourceMappingURL=lazy-mount-Bz15dith.js.map
