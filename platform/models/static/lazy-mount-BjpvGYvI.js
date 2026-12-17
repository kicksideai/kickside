import { B as Y, R as He, s as ie, f as be, k as $t, b as X, Q as le, z as pe, a as We, c as ke, T as Ct, C as St, K as de, v as xt, V as De, L as _t, d as ee, e as Tt, U as Bt, I as Fe, g as Lt, h as Pt, r as Ze, i as Et, j as At, x as ge, m as Ot, u as It, P as Dt } from "./wc-runtime-DYOSFvWw.js";
import { mergeProps as T, resolveDirective as Te, withDirectives as j, openBlock as i, createBlock as C, resolveDynamicComponent as ne, withCtx as S, renderSlot as O, normalizeClass as W, createElementBlock as c, createElementVNode as l, createCommentVNode as $, defineComponent as I, unref as r, createVNode as y, Fragment as R, renderList as Z, createTextVNode as _, toDisplayString as h, getCurrentInstance as Ft, computed as w, createSlots as qe, resolveComponent as ze, Transition as zt, normalizeStyle as Vt, reactive as Nt, toRef as Rt, watch as Je, ref as N } from "vue";
import { host as Ve } from "@wippy-fe/proxy";
import { Icon as F } from "@iconify/vue";
import { s as Be, _ as Le, a as Pe, e as jt, b as Kt, i as Mt, c as Ut } from "./ProviderProfileEditor.vue_vue_type_script_setup_true_lang-Bp65wQ0Y.js";
import { s as Ht, a as Wt, p as Zt, h as qt, b as Jt, m as Ee, c as Gt, o as Qt, d as Xt, e as Yt, f as ce, _ as ue, i as Ne, g as Re, u as en, j as je, k as tn, l as nn, n as an } from "./useModelsApi-CGaJqVLu.js";
var on = {
  root: function(t) {
    var n = t.instance, a = t.props;
    return ["p-tab", {
      "p-tab-active": n.active,
      "p-disabled": a.disabled
    }];
  }
}, rn = Y.extend({
  name: "tab",
  classes: on
}), sn = {
  name: "BaseTab",
  extends: ie,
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
  style: rn,
  provide: function() {
    return {
      $pcTab: this,
      $parentInstance: this
    };
  }
}, Ge = {
  name: "Tab",
  extends: sn,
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
      return be({
        active: this.active
      });
    }
  },
  directives: {
    ripple: He
  }
};
function ln(e, t, n, a, s, o) {
  var b = Te("ripple");
  return e.asChild ? O(e.$slots, "default", {
    key: 1,
    dataP: o.dataP,
    class: W(e.cx("root")),
    active: o.active,
    a11yAttrs: o.a11yAttrs,
    onClick: o.onClick
  }) : j((i(), C(ne(e.as), T({
    key: 0,
    class: e.cx("root"),
    "data-p": o.dataP,
    onClick: o.onClick
  }, o.attrs), {
    default: S(function() {
      return [O(e.$slots, "default")];
    }),
    _: 3
  }, 16, ["class", "data-p", "onClick"])), [[b]]);
}
Ge.render = ln;
var Qe = {
  name: "ChevronLeftIcon",
  extends: We
};
function dn(e) {
  return bn(e) || pn(e) || un(e) || cn();
}
function cn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function un(e, t) {
  if (e) {
    if (typeof e == "string") return Se(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Se(e, t) : void 0;
  }
}
function pn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function bn(e) {
  if (Array.isArray(e)) return Se(e);
}
function Se(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function fn(e, t, n, a, s, o) {
  return i(), c("svg", T({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), dn(t[0] || (t[0] = [l("path", {
    d: "M9.61296 13C9.50997 13.0005 9.40792 12.9804 9.3128 12.9409C9.21767 12.9014 9.13139 12.8433 9.05902 12.7701L3.83313 7.54416C3.68634 7.39718 3.60388 7.19795 3.60388 6.99022C3.60388 6.78249 3.68634 6.58325 3.83313 6.43628L9.05902 1.21039C9.20762 1.07192 9.40416 0.996539 9.60724 1.00012C9.81032 1.00371 10.0041 1.08597 10.1477 1.22959C10.2913 1.37322 10.3736 1.56698 10.3772 1.77005C10.3808 1.97313 10.3054 2.16968 10.1669 2.31827L5.49496 6.99022L10.1669 11.6622C10.3137 11.8091 10.3962 12.0084 10.3962 12.2161C10.3962 12.4238 10.3137 12.6231 10.1669 12.7701C10.0945 12.8433 10.0083 12.9014 9.91313 12.9409C9.81801 12.9804 9.71596 13.0005 9.61296 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Qe.render = fn;
var Xe = {
  name: "ChevronRightIcon",
  extends: We
};
function vn(e) {
  return kn(e) || yn(e) || hn(e) || mn();
}
function mn() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hn(e, t) {
  if (e) {
    if (typeof e == "string") return xe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? xe(e, t) : void 0;
  }
}
function yn(e) {
  if (typeof Symbol < "u" && e[Symbol.iterator] != null || e["@@iterator"] != null) return Array.from(e);
}
function kn(e) {
  if (Array.isArray(e)) return xe(e);
}
function xe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, a = Array(t); n < t; n++) a[n] = e[n];
  return a;
}
function gn(e, t, n, a, s, o) {
  return i(), c("svg", T({
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg"
  }, e.pti()), vn(t[0] || (t[0] = [l("path", {
    d: "M4.38708 13C4.28408 13.0005 4.18203 12.9804 4.08691 12.9409C3.99178 12.9014 3.9055 12.8433 3.83313 12.7701C3.68634 12.6231 3.60388 12.4238 3.60388 12.2161C3.60388 12.0084 3.68634 11.8091 3.83313 11.6622L8.50507 6.99022L3.83313 2.31827C3.69467 2.16968 3.61928 1.97313 3.62287 1.77005C3.62645 1.56698 3.70872 1.37322 3.85234 1.22959C3.99596 1.08597 4.18972 1.00371 4.3928 1.00012C4.59588 0.996539 4.79242 1.07192 4.94102 1.21039L10.1669 6.43628C10.3137 6.58325 10.3962 6.78249 10.3962 6.99022C10.3962 7.19795 10.3137 7.39718 10.1669 7.54416L4.94102 12.7701C4.86865 12.8433 4.78237 12.9014 4.68724 12.9409C4.59212 12.9804 4.49007 13.0005 4.38708 13Z",
    fill: "currentColor"
  }, null, -1)])), 16);
}
Xe.render = gn;
var wn = {
  root: "p-tablist",
  content: "p-tablist-content p-tablist-viewport",
  tabList: "p-tablist-tab-list",
  activeBar: "p-tablist-active-bar",
  prevButton: "p-tablist-prev-button p-tablist-nav-button",
  nextButton: "p-tablist-next-button p-tablist-nav-button"
}, $n = Y.extend({
  name: "tablist",
  classes: wn
}), Cn = {
  name: "BaseTabList",
  extends: ie,
  props: {},
  style: $n,
  provide: function() {
    return {
      $pcTabList: this,
      $parentInstance: this
    };
  }
}, Ye = {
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
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, b = s - o, u = Math.max(b, 0);
      t.scrollLeft = De(t) ? -1 * u : u;
    },
    onNextButtonClick: function() {
      var t = this.$refs.content, n = this.getVisibleButtonWidths(), a = ke(t) - n, s = Math.abs(t.scrollLeft), o = a * 0.8, b = s + o, u = t.scrollWidth - a, v = Math.min(b, u);
      t.scrollLeft = De(t) ? -1 * v : v;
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
        this.$pcTabs.isVertical() ? (a.style.height = St(o) + "px", a.style.top = de(o).top - de(s).top + "px") : (a.style.width = xt(o) + "px", a.style.left = de(o).left - de(s).left + "px");
      }
    },
    updateButtonState: function() {
      var t = this.$refs, n = t.list, a = t.content, s = a.scrollTop, o = a.scrollWidth, b = a.scrollHeight, u = a.offsetWidth, v = a.offsetHeight, B = Math.abs(a.scrollLeft), x = [ke(a), Ct(a)], f = x[0], p = x[1];
      this.$pcTabs.isVertical() ? (this.isPrevButtonEnabled = s !== 0, this.isNextButtonEnabled = n.offsetHeight >= v && parseInt(s) !== b - p) : (this.isPrevButtonEnabled = B !== 0, this.isNextButtonEnabled = n.offsetWidth >= u && parseInt(B) !== o - f);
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
    ChevronLeftIcon: Qe,
    ChevronRightIcon: Xe
  },
  directives: {
    ripple: He
  }
}, Sn = ["data-p"], xn = ["aria-label", "tabindex"], _n = ["data-p"], Tn = ["aria-orientation"], Bn = ["aria-label", "tabindex"];
function Ln(e, t, n, a, s, o) {
  var b = Te("ripple");
  return i(), c("div", T({
    ref: "list",
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [o.showNavigators && s.isPrevButtonEnabled ? j((i(), c("button", T({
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
  }), [(i(), C(ne(o.templates.previcon || "ChevronLeftIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("prevIcon")), null, 16))], 16, xn)), [[b]]) : $("", !0), l("div", T({
    ref: "content",
    class: e.cx("content"),
    onScroll: t[1] || (t[1] = function() {
      return o.onScroll && o.onScroll.apply(o, arguments);
    }),
    "data-p": o.dataP
  }, e.ptm("content")), [l("div", T({
    ref: "tabs",
    class: e.cx("tabList"),
    role: "tablist",
    "aria-orientation": o.$pcTabs.orientation || "horizontal"
  }, e.ptm("tabList")), [O(e.$slots, "default"), l("span", T({
    ref: "inkbar",
    class: e.cx("activeBar"),
    role: "presentation",
    "aria-hidden": "true"
  }, e.ptm("activeBar")), null, 16)], 16, Tn)], 16, _n), o.showNavigators && s.isNextButtonEnabled ? j((i(), c("button", T({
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
  }), [(i(), C(ne(o.templates.nexticon || "ChevronRightIcon"), T({
    "aria-hidden": "true"
  }, e.ptm("nextIcon")), null, 16))], 16, Bn)), [[b]]) : $("", !0)], 16, Sn);
}
Ye.render = Ln;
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
`, En = {
  root: function(t) {
    var n = t.props;
    return ["p-tabs p-component", {
      "p-tabs-scrollable": n.scrollable
    }];
  }
}, An = Y.extend({
  name: "tabs",
  style: Pn,
  classes: En
}), On = {
  name: "BaseTabs",
  extends: ie,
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
  style: An,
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
function In(e, t, n, a, s, o) {
  return i(), c("div", T({
    class: e.cx("root")
  }, e.ptmi("root")), [O(e.$slots, "default")], 16);
}
et.render = In;
const Dn = {
  key: 0,
  class: "kx-system-tab-count"
}, Fn = /* @__PURE__ */ I({
  __name: "SystemTabs",
  props: {
    value: {},
    label: {},
    items: {}
  },
  emits: ["update:value"],
  setup(e) {
    return (t, n) => (i(), C(r(et), {
      class: "kx-system-tabs",
      "data-kx-separator": "surface",
      value: e.value,
      "onUpdate:value": n[0] || (n[0] = (a) => t.$emit("update:value", String(a)))
    }, {
      default: S(() => [
        y(r(Ye), {
          pt: { tabList: { "aria-label": e.label } }
        }, {
          default: S(() => [
            (i(!0), c(R, null, Z(e.items, (a) => (i(), C(r(Ge), T({
              key: a.value,
              value: a.value
            }, { ref_for: !0 }, a.controls ? { "aria-controls": a.controls } : {}), {
              default: S(() => [
                _(h(a.label), 1),
                a.count !== void 0 ? (i(), c("b", Dn, h(a.count), 1)) : $("", !0)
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
}), zn = { class: "kx-shell" }, Vn = { class: "kx-rail" }, Nn = { class: "kx-main" }, Rn = /* @__PURE__ */ I({
  __name: "Shell",
  setup(e) {
    return (t, n) => (i(), c("div", zn, [
      l("aside", Vn, [
        O(t.$slots, "rail")
      ]),
      l("main", Nn, [
        O(t.$slots, "default")
      ])
    ]));
  }
}), jn = { class: "kx-railhead" }, Kn = { class: "kx-railhead-title" }, Mn = { key: 0 }, Un = { class: "kx-railhead-acts" }, Hn = /* @__PURE__ */ I({
  __name: "RailHeader",
  props: {
    title: {},
    count: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", jn, [
      l("span", Kn, [
        _(h(e.title), 1),
        e.count !== void 0 ? (i(), c("b", Mn, h(e.count), 1)) : $("", !0)
      ]),
      l("div", Un, [
        O(t.$slots, "actions")
      ])
    ]));
  }
}), z = /* @__PURE__ */ I({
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
    const n = e, a = t, s = Ft(), o = w(
      () => Object.prototype.hasOwnProperty.call(s?.vnode.props ?? {}, "active")
    ), b = w(() => {
      if (n.severity) return n.severity;
      if (n.variant === "danger") return "danger";
      if (n.variant === "bordered") return "secondary";
    }), u = w(
      () => n.size === "sm" ? "small" : n.size === "lg" ? "large" : void 0
    );
    return (v, B) => (i(), C(r(Be), {
      severity: b.value,
      text: e.variant !== "bordered" && !e.active,
      outlined: e.variant === "bordered",
      size: u.value,
      loading: e.spin,
      disabled: e.disabled || e.spin,
      pt: {
        root: {
          "aria-label": e.label,
          "aria-pressed": o.value ? String(e.active) : void 0,
          title: e.label
        }
      },
      onClick: B[0] || (B[0] = (x) => a("click"))
    }, {
      icon: S(() => [
        y(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      _: 1
    }, 8, ["severity", "text", "outlined", "size", "loading", "disabled", "pt"]));
  }
}), Wn = { class: "km-search" }, Zn = ["value", "placeholder"], qn = /* @__PURE__ */ I({
  __name: "SearchField",
  props: {
    modelValue: {},
    placeholder: {}
  },
  emits: ["update:modelValue"],
  setup(e, { emit: t }) {
    const n = t;
    return (a, s) => (i(), c("div", Wn, [
      y(r(F), {
        icon: "tabler:search",
        class: "km-search-ico",
        "aria-hidden": "true"
      }),
      l("input", {
        class: "km-search-input",
        value: e.modelValue,
        placeholder: e.placeholder || "Search",
        onInput: s[0] || (s[0] = (o) => n("update:modelValue", o.target.value))
      }, null, 40, Zn),
      e.modelValue ? (i(), c("button", {
        key: 0,
        class: "km-search-clear",
        "aria-label": "Clear search",
        onClick: s[1] || (s[1] = (o) => n("update:modelValue", ""))
      }, [
        y(r(F), {
          icon: "tabler:x",
          "aria-hidden": "true"
        })
      ])) : $("", !0)
    ]));
  }
});
var Jn = `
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
`, Gn = {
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
}, Qn = Y.extend({
  name: "tag",
  style: Jn,
  classes: Gn
}), Xn = {
  name: "BaseTag",
  extends: ie,
  props: {
    value: null,
    severity: null,
    rounded: Boolean,
    icon: String
  },
  style: Qn,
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
function Yn(e, t, n) {
  return (t = ea(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function ea(e) {
  var t = ta(e, "string");
  return ae(t) == "symbol" ? t : t + "";
}
function ta(e, t) {
  if (ae(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (ae(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var tt = {
  name: "Tag",
  extends: Xn,
  inheritAttrs: !1,
  computed: {
    dataP: function() {
      return be(Yn({
        rounded: this.rounded
      }, this.severity, this.severity));
    }
  }
}, na = ["data-p"];
function aa(e, t, n, a, s, o) {
  return i(), c("span", T({
    class: e.cx("root"),
    "data-p": o.dataP
  }, e.ptmi("root")), [e.$slots.icon ? (i(), C(ne(e.$slots.icon), T({
    key: 0,
    class: e.cx("icon")
  }, e.ptm("icon")), null, 16, ["class"])) : e.icon ? (i(), c("span", T({
    key: 1,
    class: [e.cx("icon"), e.icon]
  }, e.ptm("icon")), null, 16)) : $("", !0), e.value != null || e.$slots.default ? O(e.$slots, "default", {
    key: 2
  }, function() {
    return [l("span", T({
      class: e.cx("label")
    }, e.ptm("label")), h(e.value), 17)];
  }) : $("", !0)], 16, na);
}
tt.render = aa;
const te = "data-kx-cut-title";
function oa(e) {
  return e.scrollWidth > e.clientWidth + 1 ? !0 : e.scrollHeight > e.clientHeight + 1;
}
function we(e, t) {
  const n = (t ?? e.textContent ?? "").replace(/\s+/g, " ").trim();
  if (n && oa(e))
    e.hasAttribute(te) || e.setAttribute(te, e.getAttribute("title") ?? ""), e.setAttribute("title", n);
  else if (e.hasAttribute(te)) {
    const a = e.getAttribute(te) ?? "";
    a ? e.setAttribute("title", a) : e.removeAttribute("title"), e.removeAttribute(te);
  }
}
const G = {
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
}, ra = {
  key: 0,
  class: "km-pill-dot",
  "aria-hidden": "true"
}, H = /* @__PURE__ */ I({
  __name: "Pill",
  props: {
    severity: { default: "secondary" },
    dot: { type: Boolean },
    icon: {}
  },
  setup(e) {
    return (t, n) => j((i(), C(r(tt), {
      severity: e.severity || void 0,
      class: "km-pill kx-tag-sm"
    }, {
      default: S(() => [
        e.dot ? (i(), c("span", ra)) : e.icon ? (i(), C(r(F), {
          key: 1,
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])) : $("", !0),
        O(t.$slots, "default")
      ]),
      _: 3
    }, 8, ["severity"])), [
      [r(G)]
    ]);
  }
}), ia = { class: "kx-empty" }, sa = { class: "kx-empty-ico" }, la = { class: "kx-empty-title" }, da = {
  key: 0,
  class: "kx-empty-sub"
}, _e = /* @__PURE__ */ I({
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
    return (t, n) => (i(), c("div", ia, [
      l("div", sa, [
        y(r(F), {
          icon: e.icon,
          "aria-hidden": "true"
        }, null, 8, ["icon"])
      ]),
      l("div", la, h(e.title), 1),
      e.hint || t.$slots.hint ? (i(), c("p", da, [
        O(t.$slots, "hint", {}, () => [
          _(h(e.hint), 1)
        ])
      ])) : $("", !0),
      e.cta ? (i(), C(r(Be), {
        key: 1,
        label: e.cta,
        onClick: n[0] || (n[0] = (a) => t.$emit("cta"))
      }, qe({ _: 2 }, [
        e.ctaIcon ? {
          name: "icon",
          fn: S(({ class: a }) => [
            y(r(F), {
              icon: e.ctaIcon,
              class: W(a),
              "aria-hidden": "true"
            }, null, 8, ["icon", "class"])
          ]),
          key: "0"
        } : void 0
      ]), 1032, ["label"])) : $("", !0)
    ]));
  }
});
var ca = Y.extend({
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
      pa(e, a, n[a]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ke(Object(n)).forEach(function(a) {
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
      var a = this, s = n.value || {}, o = s.onFocusIn, b = s.onFocusOut;
      t.$_pfocustrap_mutationobserver = new MutationObserver(function(u) {
        u.forEach(function(v) {
          if (v.type === "childList" && !t.contains(document.activeElement)) {
            var B = function(f) {
              var p = Fe(f) ? Fe(f, a.getComputedSelector(t.$_pfocustrap_focusableselector)) ? f : ee(t, a.getComputedSelector(t.$_pfocustrap_focusableselector)) : ee(f);
              return Lt(p) ? p : f.nextSibling && B(f.nextSibling);
            };
            X(B(v.nextSibling));
          }
        });
      }), t.$_pfocustrap_mutationobserver.disconnect(), t.$_pfocustrap_mutationobserver.observe(t, {
        childList: !0
      }), t.$_pfocustrap_focusinlistener = function(u) {
        return o && o(u);
      }, t.$_pfocustrap_focusoutlistener = function(u) {
        return b && b(u);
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
      var a = n.value || {}, s = a.autoFocusSelector, o = s === void 0 ? "" : s, b = a.firstFocusableSelector, u = b === void 0 ? "" : b, v = a.autoFocus, B = v === void 0 ? !1 : v, x = ee(t, "[autofocus]".concat(this.getComputedSelector(o)));
      B && !x && (x = ee(t, this.getComputedSelector(u))), X(x);
    },
    onFirstHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_lasthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? ee(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_lasthiddenfocusableelement;
      X(o);
    },
    onLastHiddenElementFocus: function(t) {
      var n, a = t.currentTarget, s = t.relatedTarget, o = s === a.$_pfocustrap_firsthiddenfocusableelement || !((n = this.$el) !== null && n !== void 0 && n.contains(s)) ? _t(a.parentElement, this.getComputedSelector(a.$_pfocustrap_focusableselector)) : a.$_pfocustrap_firsthiddenfocusableelement;
      X(o);
    },
    createHiddenFocusableElements: function(t, n) {
      var a = this, s = n.value || {}, o = s.tabIndex, b = o === void 0 ? 0 : o, u = s.firstFocusableSelector, v = u === void 0 ? "" : u, B = s.lastFocusableSelector, x = B === void 0 ? "" : B, f = function(E) {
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
      p.$_pfocustrap_lasthiddenfocusableelement = m, p.$_pfocustrap_focusableselector = v, p.setAttribute("data-pc-section", "firstfocusableelement"), m.$_pfocustrap_firsthiddenfocusableelement = p, m.$_pfocustrap_focusableselector = x, m.setAttribute("data-pc-section", "lastfocusableelement"), t.prepend(p), t.append(m);
    }
  }
});
function ma() {
  Et({
    variableName: Ze("scrollbar.width").name
  });
}
function ha() {
  Pt({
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
    var n = t.instance, a = t.props, s = ["left", "right", "top", "bottom"], o = s.find(function(b) {
      return b === a.position;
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
}, wa = Y.extend({
  name: "drawer",
  style: ya,
  classes: ga,
  inlineStyles: ka
}), $a = {
  name: "BaseDrawer",
  extends: ie,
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
function re(e) {
  "@babel/helpers - typeof";
  return re = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(t) {
    return typeof t;
  } : function(t) {
    return t && typeof Symbol == "function" && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : typeof t;
  }, re(e);
}
function $e(e, t, n) {
  return (t = Ca(t)) in e ? Object.defineProperty(e, t, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : e[t] = n, e;
}
function Ca(e) {
  var t = Sa(e, "string");
  return re(t) == "symbol" ? t : t + "";
}
function Sa(e, t) {
  if (re(e) != "object" || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var a = n.call(e, t);
    if (re(a) != "object") return a;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var nt = {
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
      this.modal && !this.isUnstyled && Ot(this.mask, "p-overlay-mask-leave-active"), this.$emit("before-hide");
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
      n || (n = this.$slots.default && t(this.container), n || (n = this.$slots.footer && t(this.footerContainer), n || (n = this.closeButton))), n && X(n);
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
      return be($e($e($e({
        "full-screen": this.position === "full"
      }, this.position, this.position), "open", this.containerVisible), "modal", this.modal));
    }
  },
  directives: {
    focustrap: va
  },
  components: {
    Button: Be,
    Portal: At,
    TimesIcon: Ht
  }
}, xa = ["data-p"], _a = ["role", "aria-modal", "data-p"];
function Ta(e, t, n, a, s, o) {
  var b = ze("Button"), u = ze("Portal"), v = Te("focustrap");
  return i(), C(u, null, {
    default: S(function() {
      return [s.containerVisible ? (i(), c("div", T({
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
      }, e.ptm("mask")), [y(zt, T({
        name: "p-drawer",
        onEnter: o.onEnter,
        onAfterEnter: o.onAfterEnter,
        onBeforeLeave: o.onBeforeLeave,
        onLeave: o.onLeave,
        onAfterLeave: o.onAfterLeave,
        appear: ""
      }, e.ptm("transition")), {
        default: S(function() {
          return [e.visible ? j((i(), c("div", T({
            key: 0,
            ref: o.containerRef,
            class: e.cx("root"),
            style: e.sx("root"),
            role: e.modal ? "dialog" : "complementary",
            "aria-modal": e.modal ? !0 : void 0,
            "data-p": o.dataP
          }, e.ptmi("root")), [e.$slots.container ? O(e.$slots, "container", {
            key: 0,
            closeCallback: o.hide
          }) : (i(), c(R, {
            key: 1
          }, [l("div", T({
            ref: o.headerContainerRef,
            class: e.cx("header")
          }, e.ptm("header")), [O(e.$slots, "header", {
            class: W(e.cx("title"))
          }, function() {
            return [e.header ? (i(), c("div", T({
              key: 0,
              class: e.cx("title")
            }, e.ptm("title")), h(e.header), 17)) : $("", !0)];
          }), e.showCloseIcon ? O(e.$slots, "closebutton", {
            key: 0,
            closeCallback: o.hide
          }, function() {
            return [y(b, T({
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
              icon: S(function(B) {
                return [O(e.$slots, "closeicon", {}, function() {
                  return [(i(), C(ne(e.closeIcon ? "span" : "TimesIcon"), T({
                    class: [e.closeIcon, B.class]
                  }, e.ptm("pcCloseButton").icon), null, 16, ["class"]))];
                })];
              }),
              _: 3
            }, 16, ["class", "aria-label", "unstyled", "onClick", "pt"])];
          }) : $("", !0)], 16), l("div", T({
            ref: o.contentRef,
            class: e.cx("content")
          }, e.ptm("content")), [O(e.$slots, "default")], 16), e.$slots.footer ? (i(), c("div", T({
            key: 0,
            ref: o.footerContainerRef,
            class: e.cx("footer")
          }, e.ptm("footer")), [O(e.$slots, "footer")], 16)) : $("", !0)], 64))], 16, _a)), [[v]]) : $("", !0)];
        }),
        _: 3
      }, 16, ["onEnter", "onAfterEnter", "onBeforeLeave", "onLeave", "onAfterLeave"])], 16, xa)) : $("", !0)];
    }),
    _: 3
  });
}
nt.render = Ta;
const Ba = { class: "km-drawer-title" }, La = /* @__PURE__ */ I({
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
    function o(b) {
      b || a("close");
    }
    return (b, u) => (i(), C(r(nt), {
      visible: e.open,
      position: "right",
      modal: !0,
      pt: { content: { class: "km-drawer-content" } },
      dismissable: !0,
      "close-on-escape": !0,
      style: Vt({ width: s.value }),
      "aria-label": e.title,
      "onUpdate:visible": o
    }, qe({
      header: S(() => [
        e.back ? (i(), C(z, {
          key: 0,
          icon: "tabler:chevron-left",
          label: "Back",
          onClick: u[0] || (u[0] = (v) => a("back"))
        })) : $("", !0),
        l("span", Ba, [
          e.icon ? (i(), C(r(F), {
            key: 0,
            icon: e.icon,
            "aria-hidden": "true"
          }, null, 8, ["icon"])) : $("", !0),
          _(h(e.title), 1)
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
const Aa = ["title"], Oa = { class: "km-prow-text" }, Ia = { class: "km-prow-name" }, Da = ["title", "aria-label"], Fa = { class: "km-prow-sub" }, za = { class: "km-prow-acts" }, Va = /* @__PURE__ */ I({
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
      const b = Wt(n.profile.status);
      return n.profile.message ? `${b}: ${n.profile.message}` : b;
    }), o = w(() => {
      if (!n.discoverable) return "Automatic model discovery is not available for this provider";
      const b = Ea(n.profile.last_discovered_at);
      return b ? `Discover models (last ${b})` : "Discover models";
    });
    return (b, u) => (i(), c("div", {
      class: W(["km-prow", { on: e.selected }])
    }, [
      l("button", {
        class: "km-prow-main",
        title: r(Zt)(e.profile),
        onClick: u[0] || (u[0] = (v) => a("select"))
      }, [
        y(r(Le), {
          icon: e.providerIcon,
          size: "sm"
        }, null, 8, ["icon"]),
        l("span", Oa, [
          l("span", Ia, [
            j((i(), c("span", null, [
              _(h(e.profile.name), 1)
            ])), [
              [r(G)]
            ]),
            r(qt)(e.profile) ? (i(), C(r(F), {
              key: 0,
              icon: "tabler:key",
              class: "km-prow-cred",
              title: "Credentials stored",
              "aria-hidden": "true"
            })) : $("", !0),
            l("span", {
              class: W(["km-prow-dot", r(Jt)(e.profile.status)]),
              role: "img",
              title: s.value,
              "aria-label": s.value
            }, null, 10, Da)
          ]),
          j((i(), c("span", Fa, [
            _(h(e.adapterTitle), 1)
          ])), [
            [r(G)]
          ])
        ]),
        e.profile.enabled ? $("", !0) : (i(), C(r(H), {
          key: 0,
          severity: "warn"
        }, {
          default: S(() => [...u[4] || (u[4] = [
            _("off", -1)
          ])]),
          _: 1
        }))
      ], 8, Aa),
      l("div", za, [
        y(r(z), {
          icon: "tabler:radar-2",
          label: o.value,
          size: "sm",
          disabled: !e.discoverable || e.discovering || e.busy,
          spin: e.discovering,
          onClick: u[1] || (u[1] = (v) => a("discover"))
        }, null, 8, ["label", "disabled", "spin"]),
        y(r(z), {
          icon: "tabler:edit",
          label: "Edit provider",
          size: "sm",
          disabled: e.busy,
          onClick: u[2] || (u[2] = (v) => a("edit"))
        }, null, 8, ["disabled"]),
        y(r(z), {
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
}), Na = { class: "km-plist" }, Ra = {
  key: 0,
  class: "km-plist-empty"
}, ja = /* @__PURE__ */ I({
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
    return (o, b) => (i(), c("div", Na, [
      l("button", {
        class: W(["km-plist-all", { on: e.selectedId === "all" }]),
        onClick: b[0] || (b[0] = (u) => a("select", "all"))
      }, " All providers ", 2),
      e.profiles.length ? $("", !0) : (i(), c("div", Ra, [
        b[3] || (b[3] = l("p", null, "No providers connected.", -1)),
        y(r(Pe), {
          small: "",
          icon: "tabler:plus",
          onClick: b[1] || (b[1] = (u) => a("add"))
        }, {
          default: S(() => [...b[2] || (b[2] = [
            _("Add provider", -1)
          ])]),
          _: 1
        })
      ])),
      (i(!0), c(R, null, Z(e.profiles, (u) => (i(), C(Va, {
        key: u.id,
        profile: u,
        "provider-icon": r(s).providerIcon(u.provider_id, u.id),
        "adapter-title": r(s).adapterTitle(u.provider_id),
        selected: e.selectedId === u.id,
        discoverable: r(s).isDiscoverable(u),
        discovering: e.discovering === u.id,
        busy: e.busy,
        onSelect: (v) => a("select", u.id),
        onEdit: (v) => a("edit", u),
        onDiscover: (v) => a("discover", u),
        onDelete: (v) => a("delete", u)
      }, null, 8, ["profile", "provider-icon", "adapter-title", "selected", "discoverable", "discovering", "busy", "onSelect", "onEdit", "onDiscover", "onDelete"]))), 128))
    ]));
  }
}), Ka = { class: "km-mrow-id" }, Ma = { class: "km-mrow-title" }, Ua = { class: "km-mrow-title-text" }, Ha = { class: "km-mrow-sub" }, Wa = { class: "km-mrow-prov" }, Za = { class: "km-mrow-mono" }, qa = { class: "km-mrow-tags" }, Ja = { class: "km-mrow-limits" }, Ga = {
  class: "km-mrow-limit-chips",
  "aria-label": "Token limits"
}, Qa = { class: "km-mrow-acts" }, Xa = { class: "km-mrow-probe-head" }, Ya = { class: "km-mrow-probe-msg" }, eo = {
  key: 0,
  class: "km-probe-time"
}, to = {
  key: 0,
  class: "km-mrow-probe-body"
}, no = {
  key: 0,
  class: "km-probe-tokens"
}, ao = {
  key: 1,
  class: "km-probe-out"
}, oo = {
  key: 2,
  class: "km-probe-out"
}, Ue = 3, ro = /* @__PURE__ */ I({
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
    const n = e, a = t, s = w(() => n.model.capabilities ?? []), o = w(() => {
      const A = [];
      for (const k of n.model.class ?? []) A.push({ key: `k-${k}`, label: k, severity: "", icon: "tabler:category-2" });
      v.value && A.push({ key: "reasoning", label: "reasoning", severity: "info", icon: "tabler:bulb" });
      for (const k of s.value) A.push({ key: `c-${k}`, label: k, severity: "secondary", icon: Gt(k) || void 0 });
      return A;
    }), b = w(() => o.value.slice(0, Ue)), u = w(() => o.value.slice(Ue)), v = w(() => s.value.includes("reasoning") || s.value.includes("extended_thinking") || Qt(n.model, "reasoning_model_request") === "true"), B = w(() => n.model.enabled !== !1 && (s.value.includes("generate") || s.value.includes("tool_use"))), x = w(() => n.probeState?.model === n.model.name ? n.probeState : null), f = w(() => x.value?.status || "idle"), p = w(() => f.value === "ok" || f.value === "fail"), m = w(() => f.value === "ok" ? "tabler:circle-check" : f.value === "fail" ? "tabler:circle-x" : "tabler:activity-heartbeat"), D = w(() => {
      if (f.value === "ok") return "success";
      if (f.value === "fail") return "danger";
    }), E = w(() => n.probing ? `Checking ${n.model.title || n.model.name}` : f.value === "ok" ? "Model check succeeded. View details" : f.value === "fail" ? "Model check failed. View details" : "Run model check"), K = w(() => {
      const A = x.value?.data?.tokens;
      if (!A) return [];
      const k = ["prompt_tokens", "completion_tokens", "total_tokens", "thinking_tokens"], L = /* @__PURE__ */ new Set(), M = [], q = (J) => {
        const U = A[J];
        typeof U == "number" && U > 0 && !L.has(J) && (L.add(J), M.push({ label: J.replace(/_tokens$/, "").replace(/_input$/, "").replace(/_/g, " "), value: U }));
      };
      return k.forEach(q), Object.keys(A).forEach(q), M;
    });
    function V() {
      p.value ? a("toggle-probe-details") : a("probe");
    }
    return (A, k) => (i(), c("div", {
      class: W(["km-mrow", { "km-mrow-off": e.model.enabled === !1 }])
    }, [
      y(r(Le), { icon: e.providerIcon }, null, 8, ["icon"]),
      l("div", Ka, [
        l("div", Ma, [
          j((i(), c("span", Ua, [
            _(h(e.model.title || e.model.name), 1)
          ])), [
            [r(G)]
          ]),
          y(r(H), {
            severity: r(Xt)(e.model.source)
          }, {
            default: S(() => [
              _(h(r(Yt)(e.model.source)), 1)
            ]),
            _: 1
          }, 8, ["severity"]),
          e.model.enabled === !1 ? (i(), C(r(H), {
            key: 0,
            severity: "secondary",
            icon: "tabler:ban"
          }, {
            default: S(() => [...k[4] || (k[4] = [
              _("disabled", -1)
            ])]),
            _: 1
          })) : $("", !0)
        ]),
        j((i(), c("div", Ha, [
          l("span", Wa, h(e.providerTitle || "—"), 1),
          e.model.provider_profile_id ? (i(), c(R, { key: 0 }, [
            _(" · " + h(e.profileTitle), 1)
          ], 64)) : $("", !0),
          l("span", Za, " · " + h(e.model.name), 1)
        ])), [
          [r(G)]
        ])
      ]),
      l("div", qa, [
        (i(!0), c(R, null, Z(b.value, (L) => (i(), C(r(H), {
          key: L.key,
          severity: L.severity,
          icon: L.icon
        }, {
          default: S(() => [
            _(h(L.label), 1)
          ]),
          _: 2
        }, 1032, ["severity", "icon"]))), 128)),
        u.value.length ? (i(), C(r(H), {
          key: 0,
          severity: "secondary",
          title: u.value.map((L) => L.label).join(", ")
        }, {
          default: S(() => [
            _("+" + h(u.value.length), 1)
          ]),
          _: 1
        }, 8, ["title"])) : $("", !0)
      ]),
      l("div", Ja, [
        l("span", null, [
          l("b", null, h(r(ce)(e.model.max_tokens)), 1),
          k[5] || (k[5] = _(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(r(ce)(e.model.output_tokens)), 1),
          k[6] || (k[6] = _(" out", -1))
        ])
      ]),
      l("div", Ga, [
        l("span", null, [
          l("b", null, h(r(ce)(e.model.max_tokens)), 1),
          k[7] || (k[7] = _(" ctx", -1))
        ]),
        l("span", null, [
          l("b", null, h(r(ce)(e.model.output_tokens)), 1),
          k[8] || (k[8] = _(" out", -1))
        ])
      ]),
      l("div", Qa, [
        B.value ? (i(), C(r(z), {
          key: 0,
          icon: m.value,
          label: E.value,
          size: "sm",
          variant: "bordered",
          severity: D.value,
          active: p.value && e.probeDetailsOpen,
          spin: e.probing,
          disabled: e.probing || !p.value && e.busy,
          onClick: V
        }, null, 8, ["icon", "label", "severity", "active", "spin", "disabled"])) : $("", !0),
        y(r(z), {
          icon: e.model.enabled === !1 ? "tabler:circle-check" : "tabler:circle-minus",
          label: e.model.enabled === !1 ? "Enable model" : "Disable model",
          size: "sm",
          variant: "bordered",
          disabled: e.busy,
          onClick: k[0] || (k[0] = (L) => a("toggle-enabled"))
        }, null, 8, ["icon", "label", "disabled"]),
        y(r(z), {
          icon: "tabler:adjustments",
          label: "Edit model",
          size: "sm",
          variant: "bordered",
          onClick: k[1] || (k[1] = (L) => a("edit"))
        }),
        e.model.source !== "registry" ? (i(), C(r(z), {
          key: 1,
          icon: "tabler:trash",
          label: "Delete model",
          size: "sm",
          variant: "bordered",
          severity: "danger",
          onClick: k[2] || (k[2] = (L) => a("delete"))
        })) : $("", !0)
      ]),
      e.probeDetailsOpen && p.value ? (i(), c("div", {
        key: 0,
        class: W(["km-mrow-probe", f.value])
      }, [
        l("div", Xa, [
          y(r(F), {
            icon: f.value === "ok" ? "tabler:circle-check" : "tabler:circle-x",
            "aria-hidden": "true"
          }, null, 8, ["icon"]),
          l("span", Ya, h(f.value === "ok" ? "Model works" : "Model check failed"), 1),
          x.value?.data && x.value.data.elapsed_ms != null ? (i(), c("span", eo, h(x.value.data.elapsed_ms) + " ms", 1)) : $("", !0),
          y(r(Pe), {
            icon: "tabler:activity-heartbeat",
            variant: "ghost",
            small: "",
            disabled: e.probing || e.busy,
            onClick: k[3] || (k[3] = (L) => a("probe"))
          }, {
            default: S(() => [...k[9] || (k[9] = [
              _(" Run again ", -1)
            ])]),
            _: 1
          }, 8, ["disabled"])
        ]),
        x.value?.data ? (i(), c("div", to, [
          K.value.length ? (i(), c("div", no, [
            k[10] || (k[10] = l("span", { class: "km-probe-tokens-l" }, "Tokens", -1)),
            (i(!0), c(R, null, Z(K.value, (L) => (i(), c("span", {
              key: L.label,
              class: "km-probe-tok"
            }, [
              l("b", null, h(L.value), 1),
              _(" " + h(L.label), 1)
            ]))), 128))
          ])) : $("", !0),
          x.value.data.output ? (i(), c("div", ao, [
            k[11] || (k[11] = l("span", null, "Output", -1)),
            l("pre", null, h(x.value.data.output), 1)
          ])) : $("", !0),
          x.value.data.error ? (i(), c("div", oo, [
            k[12] || (k[12] = l("span", null, "Error", -1)),
            l("pre", null, h(x.value.data.error), 1)
          ])) : $("", !0)
        ])) : $("", !0)
      ], 2)) : $("", !0)
    ], 2));
  }
}), Ce = 120;
function io(e) {
  const t = Nt({
    search: "",
    source: "all",
    capability: "all",
    klass: "all",
    profile: "all",
    provider: "all",
    limit: Ce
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
  }), o = w(() => {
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
  }), b = w(() => o.value.slice(0, t.limit)), u = w(() => b.value.length < o.value.length), v = w(
    () => (t.source !== "all" ? 1 : 0) + (t.capability !== "all" ? 1 : 0) + (t.klass !== "all" ? 1 : 0) + (t.profile !== "all" ? 1 : 0) + (t.provider !== "all" ? 1 : 0) + (t.search.trim() ? 1 : 0)
  );
  function B() {
    t.limit += Ce;
  }
  function x() {
    t.search = "", t.source = "all", t.capability = "all", t.klass = "all", t.profile = "all", t.provider = "all", t.limit = Ce;
  }
  return {
    state: t,
    capabilityOptions: n,
    classOptions: a,
    providerOptions: s,
    filtered: o,
    visible: b,
    hasMore: u,
    activeCount: v,
    more: B,
    reset: x
  };
}
const so = { class: "km-pool kx-system-pane" }, lo = { class: "km-pool-head kx-system-tools" }, co = { class: "km-pool-head-top" }, uo = { class: "km-pool-title" }, po = { class: "km-pool-counts" }, bo = { class: "km-pool-filters" }, fo = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, vo = {
  key: 1,
  class: "km-pool-body kx-system-body"
}, mo = {
  key: 2,
  class: "km-pool-table kx-system-body"
}, ho = {
  key: 0,
  class: "km-pool-more"
}, yo = /* @__PURE__ */ I({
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
    const n = e, a = t, s = Ee(() => n.adapters, () => n.profiles), o = io(Rt(n, "models")), b = [
      { label: "All sources", value: "all" },
      { label: "Built-in", value: "registry" },
      { label: "Discovered", value: "discovered" },
      { label: "Overlay", value: "overlay" }
    ], u = w(() => [
      { label: "All providers", value: "all" },
      ...o.providerOptions.value.map((f) => ({ label: s.adapterTitle(f), value: f }))
    ]), v = w(() => [
      { label: "All capabilities", value: "all" },
      ...o.capabilityOptions.value.map((f) => ({ label: f, value: f }))
    ]), B = w(() => [
      { label: "All classes", value: "all" },
      ...o.classOptions.value.map((f) => ({ label: f, value: f }))
    ]), x = w(() => {
      let f = 0, p = 0, m = 0;
      for (const D of n.models)
        D.source === "registry" ? f++ : D.source === "discovered" ? p++ : m++;
      return { registry: f, discovered: p, overlay: m };
    });
    return Je(() => n.selectedProfileId, (f) => {
      o.state.profile = f || "all";
    }, { immediate: !0 }), (f, p) => (i(), c("div", so, [
      l("header", lo, [
        l("div", co, [
          l("div", uo, [
            p[8] || (p[8] = l("span", null, "Model pool", -1)),
            l("span", po, [
              y(r(H), { severity: "info" }, {
                default: S(() => [
                  _(h(x.value.registry) + " built-in", 1)
                ]),
                _: 1
              }),
              y(r(H), { severity: "success" }, {
                default: S(() => [
                  _(h(x.value.discovered) + " discovered", 1)
                ]),
                _: 1
              }),
              y(r(H), { severity: "warn" }, {
                default: S(() => [
                  _(h(x.value.overlay) + " overlay", 1)
                ]),
                _: 1
              })
            ])
          ]),
          y(r(qn), {
            modelValue: r(o).state.search,
            "onUpdate:modelValue": p[0] || (p[0] = (m) => r(o).state.search = m),
            placeholder: "Search models"
          }, null, 8, ["modelValue"])
        ]),
        l("div", bo, [
          y(r(ue), {
            modelValue: r(o).state.source,
            "onUpdate:modelValue": p[1] || (p[1] = (m) => r(o).state.source = m),
            options: b,
            "aria-label": "Source"
          }, null, 8, ["modelValue"]),
          y(r(ue), {
            modelValue: r(o).state.provider,
            "onUpdate:modelValue": p[2] || (p[2] = (m) => r(o).state.provider = m),
            options: u.value,
            "aria-label": "Provider"
          }, null, 8, ["modelValue", "options"]),
          y(r(ue), {
            modelValue: r(o).state.capability,
            "onUpdate:modelValue": p[3] || (p[3] = (m) => r(o).state.capability = m),
            options: v.value,
            "aria-label": "Capability"
          }, null, 8, ["modelValue", "options"]),
          y(r(ue), {
            modelValue: r(o).state.klass,
            "onUpdate:modelValue": p[4] || (p[4] = (m) => r(o).state.klass = m),
            options: B.value,
            "aria-label": "Class"
          }, null, 8, ["modelValue", "options"]),
          r(o).activeCount.value ? (i(), C(r(z), {
            key: 0,
            icon: "tabler:filter-off",
            label: "Clear filters",
            variant: "bordered",
            onClick: p[5] || (p[5] = (m) => r(o).reset())
          })) : $("", !0)
        ])
      ]),
      e.models.length ? r(o).filtered.value.length ? (i(), c("div", mo, [
        p[9] || (p[9] = l("div", { class: "km-pool-cols" }, [
          l("span"),
          l("span", null, "Model"),
          l("span", null, "Capabilities & classes"),
          l("span", { class: "km-pool-cols-r" }, "Limits"),
          l("span")
        ], -1)),
        (i(!0), c(R, null, Z(r(o).visible.value, (m) => (i(), C(ro, {
          key: m.name,
          model: m,
          "provider-icon": r(s).providerIcon(m.provider_id, m.provider_profile_id),
          "provider-title": r(s).adapterTitle(m.provider_id),
          "profile-title": r(s).profileTitle(m.provider_profile_id),
          probing: e.probingModel === m.name,
          "probe-state": e.probeState,
          "probe-details-open": e.probeDetailsModel === m.name,
          busy: e.busy,
          onEdit: (D) => a("edit", m),
          onDelete: (D) => a("delete", m),
          onProbe: (D) => a("probe", m),
          onToggleProbeDetails: (D) => a("toggle-probe-details", m),
          onToggleEnabled: (D) => a("toggle-enabled", m)
        }, null, 8, ["model", "provider-icon", "provider-title", "profile-title", "probing", "probe-state", "probe-details-open", "busy", "onEdit", "onDelete", "onProbe", "onToggleProbeDetails", "onToggleEnabled"]))), 128)),
        r(o).hasMore.value ? (i(), c("div", ho, [
          y(r(Pe), {
            variant: "ghost",
            icon: "tabler:chevron-down",
            onClick: p[7] || (p[7] = (m) => r(o).more())
          }, {
            default: S(() => [
              _(" Show more (" + h(r(o).filtered.value.length - r(o).visible.value.length) + ") ", 1)
            ]),
            _: 1
          })
        ])) : $("", !0)
      ])) : (i(), c("div", vo, [
        y(r(_e), {
          icon: "tabler:search-off",
          title: "No models match",
          hint: "Adjust the search or filters."
        })
      ])) : (i(), c("div", fo, [
        y(r(_e), {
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
}), ko = { class: "km-classes kx-system-pane" }, go = {
  key: 0,
  class: "km-pool-body kx-system-body"
}, wo = {
  key: 1,
  class: "km-pool-table km-classes-list kx-system-body"
}, $o = { class: "km-class-head" }, Co = { class: "km-class-head-text" }, So = { class: "km-class-title" }, xo = {
  key: 0,
  class: "km-class-desc"
}, _o = { class: "km-class-meta" }, To = { class: "km-class-count" }, Bo = {
  key: 0,
  class: "km-class-members"
}, Lo = {
  key: 1,
  class: "km-class-rank"
}, Po = { class: "km-class-member-name" }, Eo = { class: "km-class-member-pri" }, Ao = {
  key: 1,
  class: "km-class-empty"
}, Oo = /* @__PURE__ */ I({
  __name: "ModelClasses",
  props: {
    classes: {}
  },
  setup(e) {
    return (t, n) => (i(), c("div", ko, [
      e.classes.length ? (i(), c("div", wo, [
        (i(!0), c(R, null, Z(e.classes, (a) => (i(), c("article", {
          key: a.name,
          class: "km-class"
        }, [
          l("div", $o, [
            y(r(Le), {
              icon: a.icon || "tabler:category",
              size: "sm"
            }, null, 8, ["icon"]),
            l("div", Co, [
              l("div", So, h(a.title || a.name), 1),
              a.description ? (i(), c("div", xo, h(a.description), 1)) : $("", !0)
            ]),
            l("div", _o, [
              l("span", To, h(a.models.length) + " model" + h(a.models.length === 1 ? "" : "s"), 1)
            ])
          ]),
          a.models.length ? (i(), c("div", Bo, [
            (i(!0), c(R, null, Z(a.models, (s, o) => (i(), c("div", {
              key: s.name,
              class: W(["km-class-member", { top: o === 0 }])
            }, [
              o === 0 ? (i(), C(r(H), {
                key: 0,
                severity: "success",
                icon: "tabler:check"
              }, {
                default: S(() => [...n[0] || (n[0] = [
                  _("active", -1)
                ])]),
                _: 1
              })) : (i(), c("span", Lo, h(o + 1), 1)),
              l("span", Po, h(s.title || s.name), 1),
              l("span", Eo, "priority " + h(s.priority ?? 0), 1)
            ], 2))), 128))
          ])) : (i(), c("div", Ao, "No models assigned to this class yet."))
        ]))), 128))
      ])) : (i(), c("div", go, [
        y(r(_e), {
          icon: "tabler:category-2",
          title: "No model classes",
          hint: "Classes group models by purpose. The highest-priority model in each class is selected automatically."
        })
      ]))
    ]));
  }
}), Io = { class: "km-picker" }, Do = {
  key: 0,
  class: "km-picker-sec"
}, Fo = { class: "km-picker-list" }, zo = ["onClick"], Vo = { class: "km-picker-ico" }, No = { class: "km-picker-body" }, Ro = { class: "km-picker-name" }, jo = { class: "km-picker-desc" }, Ko = {
  key: 1,
  class: "km-picker-sec"
}, Mo = { class: "km-picker-list" }, Uo = ["onClick"], Ho = { class: "km-picker-ico" }, Wo = { class: "km-picker-body" }, Zo = { class: "km-picker-name" }, qo = { class: "km-picker-desc" }, Jo = /* @__PURE__ */ I({
  __name: "ProviderPicker",
  props: {
    presets: {}
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, a = t, s = w(() => n.presets.filter((b) => !Ne(b))), o = w(() => n.presets.filter(Ne));
    return (b, u) => (i(), c("div", Io, [
      s.value.length ? (i(), c("section", Do, [
        u[0] || (u[0] = l("div", { class: "km-picker-sec-title" }, "Native providers", -1)),
        l("div", Fo, [
          (i(!0), c(R, null, Z(s.value, (v) => (i(), c("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (B) => a("pick", v)
          }, [
            l("span", Vo, [
              y(r(F), {
                icon: r(Re)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", No, [
              l("span", Ro, h(v.title), 1),
              j((i(), c("span", jo, [
                _(h(v.description), 1)
              ])), [
                [r(G)]
              ])
            ]),
            y(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, zo))), 128))
        ])
      ])) : $("", !0),
      o.value.length ? (i(), c("section", Ko, [
        u[1] || (u[1] = l("div", { class: "km-picker-sec-title" }, "OpenAI-compatible", -1)),
        l("div", Mo, [
          (i(!0), c(R, null, Z(o.value, (v) => (i(), c("button", {
            key: v.id,
            class: "km-picker-item",
            onClick: (B) => a("pick", v)
          }, [
            l("span", Ho, [
              y(r(F), {
                icon: r(Re)(v),
                "aria-hidden": "true"
              }, null, 8, ["icon"])
            ]),
            l("span", Wo, [
              l("span", Zo, h(v.title), 1),
              j((i(), c("span", qo, [
                _(h(v.config?.base_url || v.description), 1)
              ])), [
                [r(G)]
              ])
            ]),
            y(r(F), {
              icon: "tabler:chevron-right",
              class: "km-picker-go",
              "aria-hidden": "true"
            })
          ], 8, Uo))), 128))
        ])
      ])) : $("", !0)
    ]));
  }
}), Go = { class: "km" }, Qo = { class: "kx-rail-body" }, Xo = /* @__PURE__ */ I({
  __name: "models",
  setup(e) {
    const t = en(), { adapters: n, presets: a, profiles: s, models: o, classes: b, loading: u, saving: v, discovering: B, probing: x, error: f } = t, p = N("models"), m = Ee(() => n.value, () => s.value), D = N("all"), E = N("none"), K = N("create"), V = N(null), A = N(null), k = N(null), L = N({ status: "idle" }), M = N({ status: "idle" }), q = N(""), J = N(null), U = N("");
    function at(d) {
      const g = /* @__PURE__ */ new Set();
      for (const P of o.value) for (const se of d(P) ?? []) g.add(se);
      return Array.from(g).sort();
    }
    const ot = w(() => at((d) => d.capabilities)), rt = w(() => {
      const d = /* @__PURE__ */ new Set();
      for (const g of b.value) g.name && d.add(g.name);
      for (const g of o.value) for (const P of g.class ?? []) d.add(P);
      return Array.from(d).sort();
    }), fe = w(() => m.adapterFor(A.value?.provider_id || V.value?.provider_id)), ve = w(() => jt(V.value, fe.value)), it = w(() => Kt(ve.value)), st = w(() => Mt(ve.value)), lt = w(() => E.value !== "none"), me = w(() => E.value === "pick" ? { title: "Add provider", icon: "tabler:plug-connected", back: !1 } : E.value === "provider" ? K.value === "edit" ? { title: A.value?.name || "Edit provider", icon: "tabler:plug-connected", back: !1 } : { title: V.value?.title || "Add provider", icon: "tabler:plug-connected", back: !0 } : E.value === "model" ? { title: k.value?.title || k.value?.name || "Edit model", icon: "tabler:adjustments", back: !1 } : { title: "", icon: "", back: !1 });
    function Q() {
      v.value || (E.value = "none", V.value = null, A.value = null, k.value = null, L.value = { status: "idle" });
    }
    function he() {
      K.value = "create", V.value = null, A.value = null, E.value = "pick";
    }
    function dt(d) {
      V.value = d, E.value = "provider";
    }
    function ct() {
      V.value = null, E.value = "pick";
    }
    function ut(d) {
      K.value = "edit", V.value = null, A.value = d, L.value = { status: "idle" }, E.value = "provider";
    }
    async function Ae() {
      if (!A.value) return;
      L.value = { status: "testing" };
      const d = await t.testProfile(A.value.id);
      L.value = { status: d.ok ? "ok" : "fail", message: d.message };
    }
    function pt(d) {
      k.value = d, E.value = "model";
    }
    async function Oe(d) {
      const g = d?.detail ?? d;
      await t.saveProfile(K.value, A.value?.id || "", g) && Q();
    }
    async function bt(d) {
      await t.saveCard(d) && Q();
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
      q.value = "", M.value = { status: "testing", model: d.name, message: `Probing ${d.title || d.name}` };
      const g = await t.testModel(d.name);
      M.value = {
        status: g.ok ? "ok" : "fail",
        model: d.name,
        message: g.message,
        data: g.data
      };
    }
    function ht(d) {
      M.value.model === d.name && (M.value.status !== "ok" && M.value.status !== "fail" || (q.value = q.value === d.name ? "" : d.name));
    }
    async function yt() {
      const d = await t.exportSetup();
      if (!d) return;
      const g = URL.createObjectURL(new Blob([JSON.stringify(d, null, 2)], { type: "application/json" })), P = document.createElement("a");
      P.href = g, P.download = "models-export.json", P.click(), URL.revokeObjectURL(g);
    }
    function Ie(d, g) {
      return `${d}: ${g.created.length} created, ${g.updated.length} updated, ${g.unchanged.length} unchanged`;
    }
    async function kt(d) {
      const g = d.target, P = g.files?.[0];
      if (g.value = "", !P) return;
      U.value = "";
      let se;
      try {
        se = JSON.parse(await P.text());
      } catch {
        f.value = `${P.name} is not valid JSON`;
        return;
      }
      const ye = await t.importSetup(se);
      ye && (U.value = `${Ie("Providers", ye.profiles)}. ${Ie("Models", ye.cards)}.`);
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
      const g = d.title || d.name;
      await Ve.confirm({
        header: "Delete model",
        message: `Remove “${g}”? This cannot be undone.`,
        icon: "tabler:trash",
        acceptLabel: "Delete",
        rejectLabel: "Cancel",
        acceptClass: "p-button-danger"
      }) && await t.deleteCard(d.name);
    }
    return Je(p, (d) => {
      d === "classes" && t.loadClasses();
    }), It(async () => {
      await Promise.all([t.load(), t.loadClasses()]);
    }), (d, g) => (i(), c("div", Go, [
      y(Fn, {
        value: p.value,
        label: "Model sections",
        items: [
          { value: "models", label: "Models", count: r(o).length },
          { value: "classes", label: "Classes", count: r(b).length }
        ],
        "onUpdate:value": g[0] || (g[0] = (P) => p.value = P)
      }, null, 8, ["value", "items"]),
      r(f) ? (i(), C(r(je), {
        key: 0,
        severity: "danger",
        class: "km-top-notice",
        onDismiss: g[1] || (g[1] = (P) => f.value = "")
      }, {
        default: S(() => [
          _(h(r(f)), 1)
        ]),
        _: 1
      })) : $("", !0),
      U.value ? (i(), C(r(je), {
        key: 1,
        class: "km-top-notice",
        onDismiss: g[2] || (g[2] = (P) => U.value = "")
      }, {
        default: S(() => [
          _(h(U.value), 1)
        ]),
        _: 1
      })) : $("", !0),
      r(u) && !r(o).length && !r(s).length ? (i(), C(r(tn), {
        key: 2,
        label: "Loading models…"
      })) : (i(), C(r(Rn), { key: 3 }, {
        rail: S(() => [
          y(r(Hn), {
            title: "Providers",
            count: r(s).length
          }, {
            actions: S(() => [
              y(r(z), {
                icon: "tabler:plus",
                label: "Add provider",
                disabled: r(v),
                onClick: he
              }, null, 8, ["disabled"]),
              y(r(z), {
                icon: "tabler:refresh",
                label: "Refresh",
                disabled: r(u),
                spin: r(u),
                onClick: r(t).load
              }, null, 8, ["disabled", "spin", "onClick"]),
              y(r(z), {
                icon: "tabler:download",
                label: "Export models",
                disabled: r(v),
                onClick: yt
              }, null, 8, ["disabled"]),
              y(r(z), {
                icon: "tabler:upload",
                label: "Import models",
                disabled: r(v),
                onClick: g[3] || (g[3] = (P) => J.value?.click())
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
          l("div", Qo, [
            y(ja, {
              profiles: r(s),
              adapters: r(n),
              "selected-id": D.value,
              discovering: r(B),
              busy: r(v),
              onSelect: g[4] || (g[4] = (P) => D.value = P),
              onAdd: he,
              onEdit: ut,
              onDiscover: g[5] || (g[5] = (P) => r(t).discover(P.id)),
              onDelete: gt
            }, null, 8, ["profiles", "adapters", "selected-id", "discovering", "busy"])
          ])
        ]),
        default: S(() => [
          p.value === "models" ? (i(), C(yo, {
            key: 0,
            "selected-profile-id": D.value,
            models: r(o),
            profiles: r(s),
            adapters: r(n),
            "probing-model": r(x),
            "probe-state": M.value,
            "probe-details-model": q.value,
            busy: r(v),
            onEdit: pt,
            onDelete: wt,
            onProbe: mt,
            onToggleProbeDetails: ht,
            onToggleEnabled: vt,
            onAdd: he
          }, null, 8, ["selected-profile-id", "models", "profiles", "adapters", "probing-model", "probe-state", "probe-details-model", "busy"])) : (i(), C(Oo, {
            key: 1,
            classes: r(b)
          }, null, 8, ["classes"]))
        ]),
        _: 1
      })),
      y(r(La), {
        open: lt.value,
        title: me.value.title,
        icon: me.value.icon,
        back: me.value.back,
        onClose: Q,
        onBack: ct
      }, {
        default: S(() => [
          E.value === "pick" ? (i(), C(Jo, {
            key: 0,
            presets: r(a),
            onPick: dt
          }, null, 8, ["presets"])) : E.value === "provider" && st.value ? (i(), C(Ut, {
            key: 1,
            "spec-key": it.value,
            mode: K.value,
            adapter: fe.value || void 0,
            preset: V.value || void 0,
            profile: A.value,
            saving: r(v),
            "test-state": L.value,
            onSave: Oe,
            onCancel: Q,
            onTest: Ae
          }, null, 8, ["spec-key", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "provider" ? (i(), C(nn, {
            key: 2,
            tag: ve.value,
            mode: K.value,
            adapter: fe.value || void 0,
            preset: V.value || void 0,
            profile: A.value,
            saving: r(v),
            "test-state": L.value,
            onSave: Oe,
            onCancel: Q,
            onTest: Ae
          }, null, 8, ["tag", "mode", "adapter", "preset", "profile", "saving", "test-state"])) : E.value === "model" ? (i(), C(an, {
            key: 3,
            model: k.value,
            profiles: r(s),
            saving: r(v),
            "capability-options": ot.value,
            "class-options": rt.value,
            onSave: bt,
            onCancel: Q
          }, null, 8, ["model", "profiles", "saving", "capability-options", "class-options"])) : $("", !0)
        ]),
        _: 1
      }, 8, ["open", "title", "icon", "back"])
    ]));
  }
}), rr = {
  rootComponent: Xo,
  plugins: [Dt]
};
export {
  rr as mountConfig
};
//# sourceMappingURL=lazy-mount-BjpvGYvI.js.map
